# WeatherReport Application

This is a full-stack weather reporting application featuring:

- **Frontend**: Vue 3 + TypeScript + Pinia
- **Backend**: Java Spring Boot API
- **Database**: PostgreSQL with JPA
- **Authentication**: Supabase integration

## Features

- Real-time weather data visualization
- User authentication and profiles
- Weather data management
- Responsive UI for all devices

## Project Structure

- `backend-java/` - Java Spring Boot backend implementation
- `frontend-vue/` - Vue 3 frontend application
- `react-app/` - Legacy React frontend (deprecated)
- `Services/` - Legacy .NET backend (deprecated)

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- Java JDK 17
- Maven 3.x
- PostgreSQL (or use embedded H2 for development)

### Backend Setup

1. Navigate to `backend-java/` directory
2. Configure database settings in `src/main/resources/application.properties`
3. Run `mvn spring-boot:run` to start the backend server

### Frontend Setup

1. Navigate to `frontend-vue/` directory
2. Install dependencies: `npm install`
3. Run development server: `npm run dev`

## Configuration

Environment variables can be set in:

- Backend: `src/main/resources/application.properties`
- Frontend: `.env` files

## API Documentation

The backend provides REST APIs under the `/api/` endpoint.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request