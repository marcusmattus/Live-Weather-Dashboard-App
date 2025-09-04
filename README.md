# Live Weather Dashboard

This project implements a basic **weather dashboard** that obtains the user’s location, calls a back‑end API and displays real‑time weather information.  Weather dashboards are a great way to practise geolocation, API handling and responsive UI design【191241741022925†L71-L87】.

## Features

* **Location input** – the front‑end can determine the user’s city via the Geolocation API or accept a city name manually.
* **Weather API endpoint** – the back‑end exposes `/api/weather` which currently returns mocked weather data.  Replace this stub with calls to services like OpenWeatherMap or WeatherStack【191241741022925†L84-L86】.
* **Responsive dashboard** – the front‑end displays the current temperature, description, humidity and wind speed in a simple card layout.
* **Forecast extension** – the design leaves room to add daily and weekly forecasts in future iterations【191241741022925†L87-L88】.

## Getting started

1. Install dependencies: `npm install`.
2. Start the server: `npm start`.
3. Open `http://localhost:3000` in your browser and either allow geolocation or enter a location manually.

## Ideas for improvement

* Connect the server to a real weather API and return live data【191241741022925†L84-L87】.
* Add a seven‑day forecast and visualisations like charts or icons.
* Provide weather tips based on conditions (e.g. bring an umbrella if it’s likely to rain)【191241741022925†L85-L89】.

This project offers an accessible introduction to consuming third‑party APIs and presenting data dynamically on the front end.