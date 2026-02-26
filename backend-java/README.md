# Java Backend for CodeBuddy Project

This is the Java Spring Boot backend that replaces the original .NET 8 backend.

## Prerequisites

- Java 17 or higher
- Maven 3.6.0 or higher
- PostgreSQL database
- Node.js (for the frontend)

## Setup Instructions

1. **Clone the repository**
   ```bash
   # Already done as part of the larger project
   ```

2. **Set up the database**
   - Install and start PostgreSQL
   - Create a database (e.g., `codebuddy_db`)
   - Update the database credentials in `application.properties`

3. **Configure environment variables (optional)**
   ```bash
   export SPRING_DATASOURCE_URL=jdbc:postgresql://localhost:5432/codebuddy_db
   export SPRING_DATASOURCE_USERNAME=your_username
   export SPRING_DATASOURCE_PASSWORD=your_password
   export SUPABASE_URL=https://your-project.supabase.co
   export SUPABASE_KEY=your_supabase_anon_key
   ```

4. **Build and run the application**
   ```bash
   cd backend-java
   mvn clean install
   mvn spring-boot:run
   ```

## API Endpoints

- `GET /api/users` - Get all users
- `GET /api/users/{id}` - Get user by ID
- `GET /api/users/email/{email}` - Get user by email
- `POST /api/users` - Create a new user
- `PUT /api/users/{id}` - Update a user
- `DELETE /api/users/{id}` - Delete a user
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /v3/api-docs` - OpenAPI documentation
- `GET /swagger-ui.html` - Swagger UI

## Technologies Used

- Spring Boot 3.3+
- Spring Web MVC
- Spring Data JPA
- Spring Security
- PostgreSQL
- Hibernate
- Maven
- Validation API
- Supabase Java Client

## Configuration

The application can be configured via:
1. `application.properties` file
2. Environment variables
3. Command-line arguments

Key configuration properties:
- `server.port` - Port on which the application runs (default: 8080)
- `spring.datasource.*` - Database connection settings
- `spring.jpa.*` - JPA/Hibernate settings
- `supabase.*` - Supabase integration settings