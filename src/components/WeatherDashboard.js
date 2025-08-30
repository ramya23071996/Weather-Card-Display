import React from 'react';
import WeatherCard from './WeatherCard';

function WeatherDashboard() {
  const cities = [
    { city: "Chennai", temperature: 35, condition: "Sunny" },
    { city: "Mumbai", temperature: 28, condition: "Rainy" },
    { city: "Shimla", temperature: 22, condition: "Cloudy" },
    { city: "Hyderabad", temperature: 33 } // No condition passed
  ];

  return (
    <div>
      <h1>Weather Forecast</h1>
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {cities.map((data, index) => (
          <WeatherCard
            key={index}
            city={data.city}
            temperature={data.temperature}
            condition={data.condition}
          />
        ))}
      </div>
    </div>
  );
}

export default WeatherDashboard;