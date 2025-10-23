import { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';

export default function SearchBox({ updateInfo }) {
  const [city, setCity] = useState("");
  const [error, setError] = useState(false);

  const API_KEY = "5c6f386497577721ae5fb01cd422cbef";

  const getWeather = async () => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();
      if (data.cod !== 200) {
        setError(true);
        return;
      }
      setError(false);
      updateInfo({
        city: data.name,
        temp: data.main.temp,
        feelslike: data.main.feels_like,
        tempMin: data.main.temp_min,
        tempMax: data.main.temp_max,
        humidity: data.main.humidity,
        wind: data.wind.speed,
        weather: data.weather[0].description,
        time: new Date(),
      });
      setCity("");
    } catch {
      setError(true);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) getWeather();
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <TextField
        variant="outlined"
        label="Enter City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <Button variant="contained" type="submit">Search</Button>
      {error && <p className="error-msg">City not found. Try again!</p>}
    </form>
  );
}
