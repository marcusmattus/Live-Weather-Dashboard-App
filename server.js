const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Serve static front‑end files
app.use(express.static('frontend'));

/**
 * GET /api/weather
 * Accepts a `location` query parameter and returns dummy weather data.
 * To make this functional, integrate a weather API like OpenWeatherMap
 * or WeatherStack on the server side and forward the request parameters.
 */
app.get('/api/weather', (req, res) => {
  const location = req.query.location || 'Unknown';
  // Return mocked weather data
  const weather = {
    location,
    temperature: '22°C',
    description: 'Partly cloudy',
    humidity: '60%',
    windSpeed: '5 km/h'
  };
  res.json(weather);
});

app.listen(PORT, () => {
  console.log(`Live Weather Dashboard server running on port ${PORT}`);
});