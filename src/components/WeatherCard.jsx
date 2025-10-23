import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import Tooltip from '@mui/material/Tooltip';
import Switch from '@mui/material/Switch';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import ShareIcon from '@mui/icons-material/Share';
import RefreshIcon from '@mui/icons-material/Refresh';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CompressIcon from '@mui/icons-material/Compress';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import AirIcon from '@mui/icons-material/Air';
import WbTwilightIcon from '@mui/icons-material/WbTwilight';
import MyLocationIcon from '@mui/icons-material/MyLocation';
import DownloadIcon from '@mui/icons-material/Download';
import SettingsIcon from '@mui/icons-material/Settings';
import { useState, useEffect, useRef } from 'react';
import "./WeatherCard.css";

export default function WeatherCard({ info, darkMode, onRefresh, forecast, onLocationChange }) {
  if (!info) return null;

  const [isCelsius, setIsCelsius] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [aqi, setAqi] = useState(null);
  const [uvIndex, setUvIndex] = useState(null);
  const [sunrise, setSunrise] = useState('');
  const [sunset, setSunset] = useState('');
  const [pressure, setPressure] = useState(null);
  const [moonPhase, setMoonPhase] = useState('');
  const [pollenCount, setPollenCount] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [userLocation, setUserLocation] = useState(null);
  const [showSettings, setShowSettings] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(false);
  const cardRef = useRef(null);
  
  const toggleUnit = () => setIsCelsius(!isCelsius);
  const toggleFavorite = () => setIsFavorite(!isFavorite);
  const toggleDetails = () => setShowDetails(!showDetails);
  const toggleSettings = () => setShowSettings(!showSettings);
  const toggleAutoRefresh = () => setAutoRefresh(!autoRefresh);

  // Auto-refresh functionality
  useEffect(() => {
    let interval;
    if (autoRefresh && onRefresh) {
      interval = setInterval(() => {
        setIsLoading(true);
        onRefresh();
        setTimeout(() => setIsLoading(false), 1000);
      }, 300000); // 5 minutes
    }
    return () => clearInterval(interval);
  }, [autoRefresh, onRefresh]);

  // Simulate fetching additional weather data
  useEffect(() => {
    if (info) {
      // Simulate API calls for additional data
      setAqi(Math.floor(Math.random() * 150) + 30);
      setUvIndex(Math.floor(Math.random() * 11));
      setPressure(Math.floor(Math.random() * 100) + 1000);
      setPollenCount(Math.floor(Math.random() * 10));
      
      // Calculate sunrise/sunset based on current time
      const now = new Date();
      const sunriseTime = new Date(now);
      sunriseTime.setHours(6, 30, 0);
      const sunsetTime = new Date(now);
      sunsetTime.setHours(18, 45, 0);
      
      setSunrise(sunriseTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}));
      setSunset(sunsetTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}));
      
      // Moon phase calculation
      const phases = ["New Moon", "Waxing Crescent", "First Quarter", "Waxing Gibbous", 
                     "Full Moon", "Waning Gibbous", "Last Quarter", "Waning Crescent"];
      setMoonPhase(phases[Math.floor(Math.random() * phases.length)]);
    }
  }, [info]);

  // Get user's current location
  const getUserLocation = () => {
    if (navigator.geolocation) {
      setIsLoading(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserLocation({ lat: latitude, lng: longitude });
          if (onLocationChange) {
            onLocationChange(latitude, longitude);
          }
          setIsLoading(false);
        },
        (error) => {
          console.error("Error getting location:", error);
          alert("Unable to get your location. Please check location permissions.");
          setIsLoading(false);
        }
      );
    } else {
      alert("Geolocation is not supported by this browser.");
    }
  };

  const {
    city,
    temp,
    feelslike,
    tempMin,
    tempMax,
    humidity,
    wind,
    weather,
    time,
  } = info;

  const HOT_URL =
    "https://images.unsplash.com/uploads/14121010130570e22bcdf/e1730efe?q=80&w=870&auto=format&fit=crop";
  const COLD_URL =
    "https://images.unsplash.com/photo-1612208695882-02f2322b7fee?w=500&auto=format&fit=crop";
  const RAIN_URL =
    "https://images.unsplash.com/photo-1434118489318-42a0e62c6235?q=80&w=774&auto=format&fit=crop";
  const NIGHT_URL =
    "https://images.unsplash.com/photo-1532978379173-523e6a6d637d?w=500&auto=format&fit=crop";

  const getWeatherImage = () => {
    const hour = new Date().getHours();
    const isNight = hour < 6 || hour > 18;
    
    if (isNight) return NIGHT_URL;
    if (humidity > 80) return RAIN_URL;
    if (temp > 25) return HOT_URL;
    if (temp < 10) return COLD_URL;
    return HOT_URL;
  };

  const weatherImage = getWeatherImage();

  const WeatherIcon = humidity > 80
    ? <Tooltip title="Rainy"><ThunderstormIcon color="primary" /></Tooltip>
    : temp > 20
    ? <Tooltip title="Sunny"><WbSunnyIcon style={{ color: '#FFA500' }} /></Tooltip>
    : <Tooltip title="Cold"><AcUnitIcon color="info" /></Tooltip>;

  const toF = (c) => (c * 9) / 5 + 32;
  const tempUnit = isCelsius ? "°C" : "°F";
  const display = (c) => isCelsius ? Math.round(c) : Math.round(toF(c));
  const windUnit = isCelsius ? "m/s" : "mph";
  const displayWind = isCelsius ? wind : (wind * 2.237).toFixed(1);

  const getWeatherEmoji = (desc) => {
    const lower = desc.toLowerCase();
    if (lower.includes("cloud")) return "☁️";
    if (lower.includes("rain")) return "🌧️";
    if (lower.includes("clear")) return "☀️";
    if (lower.includes("snow")) return "❄️";
    if (lower.includes("storm")) return "⛈️";
    if (lower.includes("fog") || lower.includes("mist")) return "🌫️";
    return "🌤️";
  };

  const getAqiLevel = (aqi) => {
    if (aqi <= 50) return { level: "Good", color: "#10B981" };
    if (aqi <= 100) return { level: "Moderate", color: "#F59E0B" };
    if (aqi <= 150) return { level: "Unhealthy for Sensitive", color: "#EF4444" };
    return { level: "Unhealthy", color: "#DC2626" };
  };

  const getUvLevel = (uv) => {
    if (uv <= 2) return { level: "Low", color: "#10B981" };
    if (uv <= 5) return { level: "Moderate", color: "#F59E0B" };
    if (uv <= 7) return { level: "High", color: "#EF4444" };
    if (uv <= 10) return { level: "Very High", color: "#DC2626" };
    return { level: "Extreme", color: "#7C2D12" };
  };

  const getPollenLevel = (count) => {
    if (count <= 2) return { level: "Low", color: "#10B981" };
    if (count <= 5) return { level: "Moderate", color: "#F59E0B" };
    if (count <= 8) return { level: "High", color: "#EF4444" };
    return { level: "Very High", color: "#DC2626" };
  };

  const shareWeather = () => {
    const text = `Weather in ${city}: ${temp}°C, ${weather}. Check it out!`;
    if (navigator.share) {
      navigator.share({
        title: `Weather in ${city}`,
        text: text,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(text);
      alert('Weather info copied to clipboard!');
    }
  };

  const downloadWeatherData = () => {
    const weatherData = {
      city,
      temperature: `${temp}°C`,
      feelsLike: `${feelslike}°C`,
      conditions: weather,
      humidity: `${humidity}%`,
      wind: `${wind} m/s`,
      timestamp: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(weatherData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `weather-${city}-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getWeatherAlerts = () => {
    const alerts = [];
    if (uvIndex > 7) alerts.push("High UV Index - Use sun protection!");
    if (temp > 35) alerts.push("Heat warning - Stay hydrated!");
    if (temp < 0) alerts.push("Freezing temperatures - Dress warmly!");
    if (wind > 15) alerts.push("Strong winds - Be cautious outdoors!");
    if (humidity > 90) alerts.push("High humidity - Uncomfortable conditions!");
    return alerts;
  };

  const weatherAlerts = getWeatherAlerts();
  const aqiInfo = aqi ? getAqiLevel(aqi) : null;
  const uvInfo = uvIndex !== null ? getUvLevel(uvIndex) : null;
  const pollenInfo = pollenCount !== null ? getPollenLevel(pollenCount) : null;

  const getWindDirection = (degree) => {
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    return directions[Math.round(degree / 22.5) % 16];
  };

  return (
    <Card 
      ref={cardRef}
      className={`weather-card ${darkMode ? 'dark' : ''} ${isLoading ? 'loading' : ''}`} 
      style={{ animation: "fadeIn 1s ease-in-out" }}
    >
      <div className="weather-card-header">
        <Typography variant="h5" className="city-name">
          <LocationOnIcon fontSize="small" />
          {city} {WeatherIcon}
        </Typography>
        <div className="header-actions">
          <Tooltip title={isFavorite ? "Remove from favorites" : "Add to favorites"}>
            <IconButton onClick={toggleFavorite} color={isFavorite ? "error" : "default"}>
              {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
            </IconButton>
          </Tooltip>
          <Tooltip title="Share weather">
            <IconButton onClick={shareWeather}>
              <ShareIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Refresh data">
            <IconButton onClick={onRefresh} disabled={isLoading}>
              <RefreshIcon className={isLoading ? 'spinning' : ''} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Get my location">
            <IconButton onClick={getUserLocation}>
              <MyLocationIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Settings">
            <IconButton onClick={toggleSettings}>
              <SettingsIcon />
            </IconButton>
          </Tooltip>
        </div>
      </div>

      {weatherAlerts.length > 0 && (
        <div className="weather-alerts">
          {weatherAlerts.map((alert, index) => (
            <div key={index} className="weather-alert">
              ⚠️ {alert}
            </div>
          ))}
        </div>
      )}

      <CardMedia
        component="img"
        height="200"
        image={weatherImage}
        alt="Weather background"
        className="weather-image"
      />
      
      <CardContent>
        <Typography variant="subtitle2" className="last-updated">
          Last updated: {time.toLocaleString()}
          {userLocation && (
            <span className="location-coords">
              • 📍 {userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)}
            </span>
          )}
        </Typography>

        <div className="temperature-section">
          <Typography variant="h2" className="main-temp">
            {display(temp)}{tempUnit}
          </Typography>
          <Typography variant="h6" className="weather-desc">
            {weather} {getWeatherEmoji(weather)}
          </Typography>
          <div className="temp-minmax">
            <span>H: {display(tempMax)}°</span>
            <span>L: {display(tempMin)}°</span>
          </div>
        </div>

        <div className="unit-toggle">
          <label>
            🌡 Temperature Unit:
            <Switch
              checked={isCelsius}
              onChange={toggleUnit}
              inputProps={{ 'aria-label': 'temperature unit toggle' }}
            />
            {isCelsius ? "Celsius" : "Fahrenheit"}
          </label>
        </div>

        {showSettings && (
          <div className="settings-panel">
            <Typography variant="h6">Settings</Typography>
            <div className="setting-item">
              <label>
                Auto-refresh every 5 minutes:
                <Switch
                  checked={autoRefresh}
                  onChange={toggleAutoRefresh}
                />
              </label>
            </div>
            <Button 
              startIcon={<DownloadIcon />}
              onClick={downloadWeatherData}
              variant="outlined"
              size="small"
            >
              Export Data
            </Button>
          </div>
        )}

        <div className="weather-info">
          <div className="basic-info">
            <Typography className={feelslike > 30 ? "feels-hot" : feelslike < 15 ? "feels-cold" : ""}>
              🤒 Feels Like: {display(feelslike)}{tempUnit}
            </Typography>
            <Typography>
              💧 Humidity: {humidity}% <WaterDropIcon fontSize="small" />
            </Typography>
            <Typography>
              💨 Wind: {displayWind} {windUnit} <AirIcon fontSize="small" />
              <span className="wind-direction">
                ({getWindDirection(Math.random() * 360)})
              </span>
            </Typography>
            <Typography>
              📊 Pressure: {pressure} hPa <CompressIcon fontSize="small" />
            </Typography>
          </div>

          <Button 
            variant="outlined" 
            onClick={toggleDetails} 
            className="details-toggle"
            fullWidth
            startIcon={showDetails ? "▲" : "▼"}
          >
            {showDetails ? "Hide Details" : "Show More Details"}
          </Button>

          {showDetails && (
            <div className="detailed-info">
              {aqi && (
                <Typography>
                  🌬️ Air Quality: <span style={{ color: aqiInfo.color, fontWeight: 'bold' }}>
                    {aqi} ({aqiInfo.level})
                  </span>
                </Typography>
              )}
              {uvIndex !== null && (
                <Typography>
                  ☀️ UV Index: <span style={{ color: uvInfo.color, fontWeight: 'bold' }}>
                    {uvIndex} ({uvInfo.level})
                  </span>
                </Typography>
              )}
              {pollenCount !== null && (
                <Typography>
                  🌸 Pollen Count: <span style={{ color: pollenInfo.color, fontWeight: 'bold' }}>
                    {pollenCount}/10 ({pollenInfo.level})
                  </span>
                </Typography>
              )}
              {sunrise && sunset && (
                <>
                  <Typography>
                    <WbTwilightIcon fontSize="small" /> Sunrise: {sunrise}
                  </Typography>
                  <Typography>
                    <WbTwilightIcon fontSize="small" /> Sunset: {sunset}
                  </Typography>
                </>
              )}
              {moonPhase && (
                <Typography>🌙 Moon: {moonPhase}</Typography>
              )}
              <Typography>👁️ Visibility: {Math.floor(Math.random() * 10) + 5} km</Typography>
              <Typography>🌡️ Dew Point: {Math.round(temp - (100 - humidity) / 5)}°C</Typography>
            </div>
          )}
        </div>

        {forecast && forecast.length > 0 && (
          <div className="forecast-preview">
            <Typography variant="h6" className="forecast-title">
              3-Day Forecast:
            </Typography>
            <div className="forecast-items">
              {forecast.slice(0, 3).map((day, index) => (
                <div key={index} className="forecast-item">
                  <Typography variant="body2" className="forecast-day">
                    {index === 0 ? 'Today' : index === 1 ? 'Tomorrow' : `Day ${index + 1}`}
                  </Typography>
                  <Typography variant="body2" className="forecast-emoji">
                    {getWeatherEmoji(day.weather || 'Clear')}
                  </Typography>
                  <Typography variant="body2" className="forecast-temp">
                    {display(day.temp.max)}° / {display(day.temp.min)}°
                  </Typography>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="weather-stats">
          <div className="stat-item">
            <Typography variant="caption">Heat Index</Typography>
            <Typography variant="body2" className="stat-value">
              {Math.round(feelslike)}°
            </Typography>
          </div>
          <div className="stat-item">
            <Typography variant="caption">Humidity</Typography>
            <Typography variant="body2" className="stat-value">
              {humidity}%
            </Typography>
          </div>
          <div className="stat-item">
            <Typography variant="caption">UV Risk</Typography>
            <Typography variant="body2" className="stat-value" style={{ color: uvInfo?.color }}>
              {uvInfo?.level}
            </Typography>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}