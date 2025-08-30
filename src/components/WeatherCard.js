import React from 'react';
import './WeatherCard.css'; // Optional: for styling

function WeatherCard({ city, temperature, condition }) {
  const weatherMessage = temperature > 30 ? "Hot Day ❌" : "Cool Day ❄❌";

  return (
    <div className="weather-card">
      <h2>{city}</h2>
      <p>Temperature: {temperature}°C</p>
      <p>Condition: {condition}</p>
      <p>{weatherMessage}</p>
    </div>
  );
}

// Default props
WeatherCard.defaultProps = {
  condition: "Sunny"
};

export default WeatherCard;