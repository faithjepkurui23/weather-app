import React, { useState, useEffect } from 'react';

function App() {
  // 1. State variables
  const [city, setCity] = useState('Nairobi'); // For input field
  const [weather, setWeather] = useState(null); // For fetched weather data
  const [loading, setLoading] = useState(false); // To show loading status

  const API_KEY = 'your_api_key_here'; // Replace with your OpenWeatherMap key

  // 2. Function to fetch weather from the API
  const fetchWeather = async () => {
    setLoading(true); // Show loading
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();
      setWeather(data); // Save the response
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false); // Hide loading
    }
  };

  // 3. useEffect to fetch weather once on load
  useEffect(() => {
    fetchWeather(); // Auto-fetch when the app starts
  }, []);

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>🌤️ Weather App</h1>

      {/* Input field for city */}
      <input
        value={city}
        onChange={(e) => setCity(e.target.value)} // Controlled input
        placeholder="Enter city name"
      />
      <button onClick={fetchWeather}>Get Weather</button>

      {/* Loading indicator */}
      {loading && <p>Loading...</p>}

      {/* Show weather data if available */}
      {weather && weather.main && (
        <div style={{ marginTop: '2rem' }}>
          <h2>{weather.name}</h2>
          <p>🌡️ Temp: {weather.main.temp}°C</p>
          <p>💧 Humidity: {weather.main.humidity}%</p>
          <p>🌥️ Condition: {weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}

export default App;