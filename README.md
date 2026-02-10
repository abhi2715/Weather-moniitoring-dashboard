# Advanced Weather Dashboard

Premium, production-ready weather analytics dashboard built with React, Vite, and OpenWeather. It includes live search, current conditions, hourly and 5-day forecasts, interactive charts, air quality, and a dark, glassmorphism UI.

## Features
- City search with auto-suggestions (OpenWeather Geo API)
- Current conditions, hourly outlook, and 5-day forecast
- Chart-based analytics for temperature, humidity, wind, and precipitation
- Live dark-mode map with optional weather overlays
- Alerts with severity tiers and smart warnings
- Air quality index with key pollutants
- Responsive, SaaS-grade layout and micro-interactions
- Loading skeletons and robust error states

## Tech Stack
- React + TypeScript + Vite
- Chart.js via react-chartjs-2
- Leaflet via react-leaflet
- CSS (glassmorphism, gradients, and responsive grid)

## Getting Started
1. Install dependencies:
   
   ```bash
   npm install
   ```

2. Create an environment file:
   
   ```bash
   cp .env.example .env
   ```

3. Add your OpenWeather API key in `.env`:
   
   ```bash
   VITE_OWM_API_KEY=your_openweather_api_key
   ```

4. Start the dev server:
   
   ```bash
   npm run dev
   ```

## Build
```bash
npm run build
```

## Notes
- This project uses the OpenWeather Current Weather and 5-day/3-hour Forecast APIs along with the Geocoding and Air Pollution endpoints (no One Call subscription required).
- Weather map overlays use OpenWeather tile layers.

## Project Structure
```
src/
  api/          OpenWeather API client
  components/   UI building blocks
  hooks/        Shared hooks (debounce)
  styles/       Global styles
  types/        TypeScript types
  utils/        Formatting helpers and alert logic
```
