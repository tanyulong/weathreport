using App.ServiceInvoker.Reflection;
using Microsoft.AspNetCore.Http;

namespace App.ServiceInvoker.Interfaces
{
    public interface IAuthHandler
    {
        /// <summary>
        /// Allows the environment to enforce authentication/authorization.
        /// Throw an exception if the current caller is not permitted.
        /// </summary>
        /// <param name="methodMetadata">Metadata for the target method.</param>
        void ValidateAccess(MethodMetadata methodMetadata);

        void ParseToken(HttpRequest request);
    }
}