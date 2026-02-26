# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a full-stack application with:
- Frontend: Vue 3 + TypeScript + Pinia (previously React + TypeScript + Material UI)
- Backend: Java Spring Boot API (previously .NET 8 Web API)
- Authentication/Storage: Supabase
- Document Database: PostgreSQL

## Architecture

### Backend Structure (Java)
- `backend-java/`: New Java Spring Boot backend
  - `src/main/java/com/codebuddy/api/`: Main Java source code
    - `controller/`: REST controllers
    - `service/`: Business logic services
    - `repository/`: Data access repositories
    - `model/`: Entity models
    - `dto/`: Data transfer objects
    - `config/`: Configuration classes
  - `src/main/resources/`: Configuration files
  - `pom.xml`: Maven dependency configuration

### Frontend Structure (Vue)
- `frontend-vue/`: New Vue 3 frontend application
  - `src/components/`: Reusable Vue components
  - `src/views/`: Page-level components
  - `src/stores/`: Pinia state management stores
  - `src/router/`: Vue Router configuration
  - `src/assets/`: Static assets and styles
  - `vite.config.js`: Vite build configuration
  - `package.json`: NPM dependencies

## Development Commands

### Frontend (Vue)
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

### Backend (Java)
- `mvn spring-boot:run` - Run the API in development mode
- `mvn clean install` - Build the project
- `mvn test` - Run tests
- `java -jar target/app-api-0.3.15.jar` - Run the packaged application

### Solution-wide
- Use IntelliJ IDEA, Eclipse, or VS Code for Java development
- Use VS Code or Vetur/Volar-compatible editor for Vue development
- The Java backend runs on port 8080 by default
- Frontend typically runs on port 3000 and proxies API requests to port 8080

## Key Patterns

1. **Vue 3 Architecture**: Standard Vue 3 patterns with Composition API, Pinia for state management, and Vue Router
   - Components use Composition API with `<script setup>`
   - Stores manage application state with Pinia
   - Router handles navigation and protected routes

2. **Spring Boot Architecture**: Standard Spring Boot patterns with MVC, JPA, and Security
   - Controllers handle HTTP requests
   - Services contain business logic
   - Repositories manage data access
   - DTOs handle data transfer between layers

3. **Authentication**: Integration with Supabase for authentication
   - `/api/auth/` endpoints for login, registration, and logout
   - JWT-based authentication (implementation required)

4. **Data Access**: Using Spring Data JPA with PostgreSQL
   - Repository interfaces extending JpaRepository
   - Entity classes mapped to database tables

## Important Directories and Files

- `backend-java/src/main/java/com/codebuddy/api/AppApiApplication.java` - Main Spring Boot application entry point
- `backend-java/src/main/resources/application.properties` - Configuration properties
- `backend-java/pom.xml` - Maven dependencies and build configuration
- `frontend-vue/src/main.js` - Main Vue application entry point
- `frontend-vue/vite.config.js` - Vite build configuration
- `frontend-vue/package.json` - Frontend dependencies

## Migration Notes

The original React frontend (`react-app/` directory) and .NET 8 backend (`Services/` directory) have been replaced with:
- Vue 3 + TypeScript + Pinia frontend implementation
- Java Spring Boot backend implementation
- New REST API endpoints available at `/api/users/` and `/api/auth/`
- Database migration from MartenDB to PostgreSQL using JPA
- Updated authentication flow to integrate with Supabase

## Configuration

The Java backend supports configuration through environment variables and application.properties:
- SPRING_DATASOURCE_URL: PostgreSQL connection URL
- SPRING_DATASOURCE_USERNAME: Database username
- SPRING_DATASOURCE_PASSWORD: Database password
- SUPABASE_URL: Supabase project URL
- SUPABASE_KEY: Supabase anon key

The Vue frontend supports configuration through environment variables:
- VITE_API_BASE_URL: Base URL for the backend API (defaults to http://localhost:8080/api)