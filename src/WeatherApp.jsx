// import { useState } from "react";
// import SearchBox from "./SearchBox";
// import InfoBox from "./InfoBox";

// export default function WeatherApp() {
//   const [weatherInfo, setWeatherInfo] = useState({
//     city: "Delhi",
//     feelslike: 24.84,
//     temp: 25.06,
//     tempMin: 25.05,
//     tempMax: 25.05,
//     humidity: 47,
//     weather: "haze"
//   });

//   const updateInfo = (newInfo) => {
//     if (newInfo) {
//       setWeatherInfo(newInfo);
//     }
//   };

//   return (
//     <div style={{ textAlign: "center", fontFamily: "Arial" }}>
//       <h2>🌦️ Live Weather Forecast</h2>
//       <SearchBox updateInfo={updateInfo} />
//       <InfoBox info={weatherInfo} />
//     </div>
//   );
// }






import { useState, useEffect } from "react";
import SearchBox from "./components/SearchBox";
import WeatherCard from "./components/WeatherCard";
import "./styles/WeatherApp.css";

export default function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState(null);

  const updateInfo = (data) => {
    setWeatherInfo(data);
  };

  // 📍 Auto location effect
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        const API_KEY = "5c6f386497577721ae5fb01cd422cbef";

        try {
          const res = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
          );
          const data = await res.json();

          if (data.cod === 200) {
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
          }
        } catch (err) {
          console.error("Failed to get location weather", err);
        }
      });
    } else {
      console.log("Geolocation not supported by browser");
    }
  }, []);

  return (
    <div className="weather-app">
      <h1>🌦 Weather Forecast</h1>
      <SearchBox updateInfo={updateInfo} />
      {weatherInfo && <WeatherCard info={weatherInfo} />}
    </div>
  );
}
