const form = document.getElementById('locationForm');
const input = document.getElementById('locationInput');
const weatherDiv = document.getElementById('weather');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const location = input.value.trim();
  await fetchWeather(location);
});

// Try to fetch weather on load if geolocation is available
window.addEventListener('load', () => {
  if ('geolocation' in navigator) {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const coords = `${pos.coords.latitude.toFixed(2)},${pos.coords.longitude.toFixed(2)}`;
      await fetchWeather(coords);
    });
  }
});

async function fetchWeather(location) {
  weatherDiv.innerHTML = '<p>Fetching weather...</p>';
  try {
    const locParam = location ? `?location=${encodeURIComponent(location)}` : '';
    const response = await fetch(`/api/weather${locParam}`);
    const data = await response.json();
    weatherDiv.innerHTML = `
      <h2>Weather for ${data.location}</h2>
      <p><strong>Temperature:</strong> ${data.temperature}</p>
      <p><strong>Description:</strong> ${data.description}</p>
      <p><strong>Humidity:</strong> ${data.humidity}</p>
      <p><strong>Wind speed:</strong> ${data.windSpeed}</p>
    `;
  } catch (err) {
    console.error(err);
    weatherDiv.innerHTML = '<p>Failed to fetch weather data.</p>';
  }
}