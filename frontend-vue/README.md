# Vue Frontend for CodeBuddy Project

This is the Vue 3 frontend that replaces the original React frontend.

## Prerequisites

- Node.js 16+
- npm or yarn

## Setup Instructions

1. **Navigate to the frontend directory**
   ```bash
   cd frontend-vue
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Environment Variables**
   Create a `.env` file in the root of the frontend-vue directory:
   ```
   VITE_API_BASE_URL=http://localhost:8080/api
   VITE_MOJI_WEATHER_KEY=your_moji_weather_api_key
   VITE_WECHAT_WORK_CORP_ID=your_corp_id
   VITE_WECHAT_WORK_AGENT_SECRET=your_agent_secret
   VITE_WECHAT_WORK_AGENT_ID=your_agent_id
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Build for production**
   ```bash
   npm run build
   # or
   yarn build
   ```

## Features

- Vue 3 with Composition API
- Vue Router for navigation
- Pinia for state management
- Axios for API requests
- Responsive design
- Authentication flow (login, register, profile)
- Component-based architecture
- **NEW: Abnormal Weather Alert System** - Monitors weather conditions and sends alerts via WeChat Work to property managers

## Weather Alert System

The application includes a sophisticated weather monitoring system that:

- Fetches weather data from Moji Weather API
- Identifies abnormal weather conditions (extreme temperatures, high winds, heavy rain, poor air quality)
- Sends notifications to property managers via WeChat Work
- Provides detailed weather information and recommendations

### Weather Monitoring Capabilities

- Temperature alerts (above 40°C or below -40°C)
- Wind warnings (wind speeds exceeding 17 m/s)
- Rainfall alerts (hourly rainfall exceeding 50mm)
- Air quality warnings (PM2.5 levels above 150)
- Humidity alerts (extremely dry or humid conditions)

### WeChat Work Integration

The system can send notifications to specific users or departments in WeChat Work. The integration includes:

- Text message notifications
- Rich media messages with weather details
- Batch messaging to multiple recipients

## Project Structure

```
src/
├── components/     # Reusable components
├── views/          # Page components
│   └── weather/    # Weather-specific views
├── stores/         # Pinia stores
├── services/       # Service classes (weather, notifications)
├── assets/         # Static assets
├── router/         # Route configuration
├── App.vue         # Root component
└── main.js         # Entry point
```

## API Integration

The frontend connects to the Java Spring Boot backend running on port 8080. All API calls are proxied during development to avoid CORS issues.

## Components

- **Auth System**: Complete authentication flow with login, register, and profile management
- **Navigation**: Protected routes and navigation guards
- **User Management**: Store for managing user data
- **Weather Alert System**: Comprehensive weather monitoring and notification system
- **Responsive Layout**: Mobile-friendly design

## Environment Variables

- `VITE_API_BASE_URL`: Base URL for the backend API (defaults to http://localhost:8080/api)
- `VITE_MOJI_WEATHER_KEY`: API key for Moji Weather service
- `VITE_WECHAT_WORK_CORP_ID`: WeChat Work corporate ID
- `VITE_WECHAT_WORK_AGENT_SECRET`: WeChat Work agent secret
- `VITE_WECHAT_WORK_AGENT_ID`: WeChat Work agent ID