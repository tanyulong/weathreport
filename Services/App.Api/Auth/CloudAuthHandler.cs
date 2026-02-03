using App.ServiceInvoker.Interfaces;
using App.ServiceInvoker.Reflection;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using System.Text.Json;
using App.Api.Utilities;

// for UserContextService, etc.
// IAuthHandler

// MethodMetadata

namespace App.Api.Auth
{
    public class CloudAuthHandler : IAuthHandler
    {
        private readonly IHttpContextAccessor _httpContextAccessor;
        private readonly UserContextService _userContextService;
        private readonly AppConfiguration _appConfiguration;
        private readonly ILogger<CloudAuthHandler> _logger;

        public CloudAuthHandler(IHttpContextAccessor httpContextAccessor, UserContextService userContextService, AppConfiguration appConfiguration)
        {
            _httpContextAccessor = httpContextAccessor;
            _userContextService = userContextService;
            _appConfiguration = appConfiguration;
        }

        public void ValidateAccess(MethodMetadata methodMetadata)
        {
            // Example checks:

            // 1) If method requires authentication:
            if (methodMetadata.RequireAuthenticated != null)
            {
                var user = _httpContextAccessor.HttpContext?.User;
                if (user == null || !user.Identity.IsAuthenticated)
                {
                    throw new UnauthorizedAccessException("User is not authenticated.");
                }
            }

            // 2) If method requires certain roles:
            if (methodMetadata.RequireRole != null)
            {
                var rolesNeeded = methodMetadata.RequireRole.Roles;
                var userRoles = _userContextService.UserRoles; // e.g. from your DB or token

                if (!userRoles.Intersect(rolesNeeded).Any())
                {
                    throw new UnauthorizedAccessException("User lacks required role(s).");
                }
            }
        }

        public void ParseToken(HttpRequest request)
        {
            string authorizationHeader = request.Headers["Authorization"];
            if (!string.IsNullOrEmpty(authorizationHeader) && authorizationHeader.StartsWith("Bearer "))
            {
                string token = authorizationHeader.Substring("Bearer ".Length).Trim();

                var tokenHandler = new JwtSecurityTokenHandler();
                var validationParameters = new TokenValidationParameters
                {
                    ValidateIssuer = true,
                    ValidIssuer = $"https://{_appConfiguration.SupabaseId}.supabase.co/auth/v1",
                    ValidateAudience = true,
                    ValidAudience = "authenticated",
                    ValidateIssuerSigningKey = true,
                    IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_appConfiguration.SupabaseJwtKey)),
                    ValidateLifetime = true
                };
                tokenHandler.ValidateToken(token, validationParameters, out SecurityToken validatedToken);

                var jwtToken = tokenHandler.ReadJwtToken(token);
                var claimsIdentity = new ClaimsIdentity(jwtToken.Claims, "jwt");
                request.HttpContext.User = new ClaimsPrincipal(claimsIdentity);

                SetUserContext(request.HttpContext.User);
            }
        }

        private void SetUserContext(ClaimsPrincipal user)
        {
            var userEmail = user.Claims.FirstOrDefault(c => c.Type == "email")?.Value;
            var userIdClaim = user.Claims.FirstOrDefault(c => c.Type == "sub" || c.Type == "uid");

            var userMetaData = user.Claims.FirstOrDefault(c => c.Type == "user_metadata")?.Value;
            var userRoles = new List<string>();
            if (!string.IsNullOrEmpty(userMetaData))
            {
                try
                {
                    using (JsonDocument doc = JsonDocument.Parse(userMetaData))
                    {
                        if (doc.RootElement.TryGetProperty("roles", out JsonElement rolesElement) && rolesElement.ValueKind == JsonValueKind.Array)
                        {
                            userRoles = rolesElement.EnumerateArray().Select(role => role.GetString()).ToList();
                        }
                    }
                }
                catch (JsonException ex)
                {
                    _logger.LogError(ex, "Failed to deserialize user_metadata.");
                }
            }

            // Update the user context with the parsed information
            _userContextService.UserId = userIdClaim?.Value;
            _userContextService.UserEmail = userEmail;
            _userContextService.UserRoles = userRoles;
        }
    }
}