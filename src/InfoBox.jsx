 import Card from '@mui/material/Card';
  import CardContent from '@mui/material/CardContent';
  import CardMedia from '@mui/material/CardMedia';
  import Typography from '@mui/material/Typography';
  import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
  import AcUnitIcon from '@mui/icons-material/AcUnit';
  import WbSunnyIcon from '@mui/icons-material/WbSunny';
  import "./InfoBox.css";
  
  export default function InfoBox({ info }) {
    if (!info) return <h3>No data</h3>;
  
   
   const HOT_URL = "https://images.unsplash.com/photo-1672226405717-697c84f48f9e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGR1c3R5JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";
   const COLD_URL = "https://images.unsplash.com/photo-1742997761985-6b534c453de7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fENPTER3ZWF0aGVyfGVufDB8fDB8fHww";
   const RAIN_URL = "https://media.istockphoto.com/id/1257951336/photo/transparent-umbrella-under-rain-against-water-drops-splash-background-rainy-weather-concept.webp?a=1&b=1&s=612x612&w=0&k=20&c=sw_CRZcGopaGHDWqtT1M8y64k5uCcq-nro55Bw3YzyQ=";
   
  
    const weatherImage =
      info.humidity > 80 ? RAIN_URL : info.temp > 15 ? HOT_URL : COLD_URL;
  
    const WeatherIcon =
      info.humidity > 80 ? <ThunderstormIcon /> :
      info.temp > 15 ? <WbSunnyIcon /> : <AcUnitIcon />;
  
    return (
      <div className="InfoBox">
        <div className="cardContainer">
          <Card sx={{ maxWidth: 345, margin: "auto", borderRadius: 2, boxShadow: 3 }}>
            <CardMedia
              component="img"
              height="200"
              image={weatherImage}
              alt="Weather"
            />
            <CardContent>
              <Typography variant="h5">{info.city} {WeatherIcon}</Typography>
              <Typography variant="body2" color="text.secondary">
                <div>🌡️ Temperature: {info.temp}&deg;C</div>
                <div>🥵 Feels Like: {info.feelslike}&deg;C</div>
                <div>📉 Min: {info.tempMin}&deg;C | 📈 Max: {info.tempMax}&deg;C</div>
                <div>💧 Humidity: {info.humidity}%</div>
                <div>🌤 Description: <i>{info.weather}</i></div>
              </Typography>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }
  