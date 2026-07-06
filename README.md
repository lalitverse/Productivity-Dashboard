# Productivity Dashboard

A modern, premium-quality, responsive Productivity Dashboard built specifically as a Single Page Web Application (SPA). This project focuses on beautiful UI/UX utilizing glassmorphism, dynamic backgrounds, and smooth animations while remaining extremely lightweight—powered solely by HTML, CSS, and Vanilla JavaScript.

![Dashboard Preview](assets/images/screenshot-dashboard.jpg)

## Features

- **Dashboard Navigation**: Seamless SPA routing without page reloads.
- **Todo List**: Full task management with drag-and-drop sorting, categories, due dates, search, and importance marking.
- **Daily Planner**: Hourly planner with auto-save to keep track of your daily schedule.
- **Pomodoro Timer**: 25-minute focus timer featuring visual feedback, sound, and system notifications.
- **Daily Goals**: Track core objectives with an animated progress circle and celebratory confetti upon completion.
- **Weather Widget**: Real-time location-based weather using the OpenWeather API with graceful fallbacks.
- **Motivation Quotes**: Dynamic daily quotes from Quotable API with an offline cache of 30+ quotes.
- **Dynamic Theming**: Dark/Light mode toggle and a background gradient that changes based on the time of day.
- **Offline & PWA Support**: Installable as a Progressive Web App (PWA) with a service worker for offline caching.
- **Data Management**: Export your productivity data as JSON, import backups, or clear it completely—all safely stored in `localStorage`.

## Technologies Used

- **HTML5**: Semantic and accessible markup.
- **CSS3 (Vanilla)**: Custom properties (variables), Flexbox/Grid, Animations, Glassmorphism.
- **JavaScript (Vanilla)**: ES6+, DOM manipulation, Fetch API, LocalStorage, Web Audio API, Notification API.
- **Icons**: [Lucide Icons](https://lucide.dev/) via CDN.

## Folder Structure

```
productivity-dashboard/
│── index.html
│── style.css
│── script.js
│── sw.js
│── manifest.json
│── assets/
│     ├── images/
│     ├── icons/
│     ├── backgrounds/
│── README.md
```

## Installation

1. **Clone the repository or download the source code.**
2. **Serve the files:** Because this app uses ES modules (if any in the future) and Service Workers, it should ideally be run via a local server rather than directly opening the `index.html` file via the `file://` protocol.
   - Example using Python: `python -m http.server 8000`
   - Example using Node.js: `npx serve .`
   - Example using VS Code: Install the **Live Server** extension and click "Go Live".
3. **Open your browser** and navigate to `http://localhost:8000` (or the respective port).

## APIs Used

- **[OpenWeather API](https://openweathermap.org/api)**: Used for the Weather Widget. You will need to input your own API Key inside the app's Settings menu to fetch live weather data.
- **[Quotable API](https://github.com/lukePeavey/quotable)**: Used for random motivational quotes.

## Screenshots

### Light Mode & Dark Mode
![Light Mode](assets/images/screenshot-light.jpg)
![Dark Mode](assets/images/screenshot-dark.jpg)

### Feature Modals
![Todo List](assets/images/screenshot-todo.jpg)
![Pomodoro Timer](assets/images/screenshot-pomodoro.jpg)

## Future Improvements

- Sync local data with a cloud database (e.g., Firebase, Supabase).
- Implement custom Pomodoro intervals (e.g., 5 min breaks, 50 min sessions).
- Add rich text formatting to the daily planner slots.
- Implement detailed weekly/monthly productivity charts using Chart.js.

---
*Designed & Developed as a Premium Portfolio Project.*
