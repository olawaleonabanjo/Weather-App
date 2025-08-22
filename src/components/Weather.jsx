import { useEffect, useState, useRef, useCallback, useMemo } from 'react'
import './Weather.css'
import cloud from '../Assets/cloud.png'
import searchIcon from '../Assets/search.png'
import rain from '../Assets/rain.png'
import snow from '../Assets/snow.png'
import humidity from '../Assets/humidity.png'
import wind from '../Assets/wind.png'
import drizzle from '../Assets/drizzle.png'
import clear from '../Assets/clear.png'

export default function Weather() {
  const inputRef = useRef();
  const [weatherData, setWeatherData] = useState(null);

  const allIcons = useMemo(() => ({
    '01d': clear,
    '01n': clear,
    '02d': cloud,
    '02n': cloud,
    '03d': cloud,
    '03n': cloud,
    '04d': drizzle,
    '04n': drizzle,
    '09d': rain,
    '09n': rain,
    '10d': rain,
    '10n': rain,
    '13d': snow,
    '13n': snow,
  }), []);

  const searchCity = useCallback(async (city) => {
    if (!city) {
      alert("Please enter a city name");
      return;
    }
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
      const response = await fetch(url);
      const data = await response.json();

      if (data.cod !== 200) {
        alert(data.message);
        return;
      }

      const icon = allIcons[data.weather?.[0]?.icon] || clear;

      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temperature: Math.floor(data.main.temp),
        location: data.name,
        icon: icon,
      });
    } catch (error) {
      console.error("Error fetching weather:", error);
    }
  }, [allIcons]);

  useEffect(() => {
    searchCity("New York");
  }, [searchCity]);

  return (
    <div className="weather">
      <div className="search">
        <input ref={inputRef} type="text" placeholder="Enter city name" />
        <img
          src={searchIcon}
          alt="search"
          onClick={() => searchCity(inputRef.current.value)}
        />
      </div>

      {weatherData && (
        <>
          <div className="top">
            <div className="weather-icon">
              <img src={weatherData.icon} alt="weather" />
            </div>
            <div className="temp">
              <h1>{weatherData.temperature}°C</h1>
            </div>
            <div className="location">
              <p>{weatherData.location}</p>
            </div>
          </div>

          <div className="weather-data">
            <div className="col">
              <img src={humidity} alt="humidity" />
              <div>
                <p>{weatherData.humidity}%</p>
                <span>Humidity</span>
              </div>
            </div>
            <div className="col">
              <img src={wind} alt="wind" />
              <div>
                <p>{weatherData.windSpeed} Km/h</p>
                <span>Wind Speed</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
