# Productivity Dashboard

A modern, premium-quality, responsive Productivity Dashboard built specifically as a Single Page Web Application (SPA). This project focuses on beautiful UI/UX utilizing premium glassmorphism, dynamic backgrounds, and smooth animations while remaining extremely lightweight—powered solely by HTML, CSS, and Vanilla JavaScript.

## Features

- **Dashboard Navigation**: Seamless SPA routing without page reloads.
- **Todo List**: Full task management with drag-and-drop sorting, categories, mandatory due dates, search, and importance marking.
- **Daily Planner**: Dynamic hourly planner with custom task entry and auto-save.
- **Pomodoro Timer**: Custom focus timer featuring visual feedback, sound, and system notifications.
- **Daily Goals**: Track core objectives with an animated progress circle and celebratory confetti upon completion.
- **Weather Widget**: Real-time location-based weather using the free Open-Meteo API and Nominatim reverse geocoding (no API keys required!).
- **Motivation Quotes**: Dynamic daily quotes using the DummyJSON API with an offline cache of 30+ unique quotes.
- **Dynamic Theming**: Dark/Light mode toggle and a background gradient that changes based on the time of day.
- **Offline & PWA Support**: Installable as a Progressive Web App (PWA) with a service worker for offline caching.
- **Data Management**: Export your productivity data as JSON, import backups, or clear it completely—all safely stored in `localStorage`.

## Technologies Used

- **HTML5**: Semantic and accessible markup.
- **CSS3 (Vanilla)**: Custom properties (variables), Flexbox/Grid, Animations, Advanced Glassmorphism.
- **JavaScript (Vanilla)**: ES6+, DOM manipulation, Fetch API, LocalStorage, Web Audio API, Notification API.
- **Icons**: [Lucide Icons](https://lucide.dev/) via CDN.

## Installation

1. **Clone the repository or download the source code.**
2. **Serve the files:** Because this app uses ES modules and Service Workers, it should ideally be run via a local server rather than directly opening the `index.html` file via the `file://` protocol.
   - Example using Python: `python -m http.server 8000`
   - Example using Node.js: `npx serve .`
   - Example using VS Code: Install the **Live Server** extension and click "Go Live".
3. **Open your browser** and navigate to `http://localhost:8000` (or the respective port).

## APIs Used

- **[Open-Meteo](https://open-meteo.com/)**: Used for the Weather Widget (Free, no API key).
- **[Nominatim](https://nominatim.org/)**: Used for reverse geocoding coordinates to city names (Free).
- **[DummyJSON Quotes](https://dummyjson.com/docs/quotes)**: Used for random motivational quotes.

---
*Designed & Developed as a Premium Portfolio Project.*
