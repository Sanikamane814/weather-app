import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";

export default function TempChart({ forecast, darkMode }) {
  const data = forecast.map((day, i) => ({
    name: `Day ${i + 1}`,
    min: day.temp.min,
    max: day.temp.max,
  }));

  return (
    <Card style={{
      margin: "20px auto",
      padding: "20px",
      maxWidth: 500,
      backgroundColor: darkMode ? "#1e293b" : "#ffffff",
      color: darkMode ? "#f8fafc" : "#000"
    }}>
      <CardContent>
        <Typography variant="h6" align="center" gutterBottom>
          📈 7-Day Forecast
        </Typography>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" stroke={darkMode ? "#f8fafc" : "#333"} />
            <YAxis unit="°C" stroke={darkMode ? "#f8fafc" : "#333"} />
            <Tooltip />
            <Line type="monotone" dataKey="min" stroke="#60a5fa" name="Min Temp" />
            <Line type="monotone" dataKey="max" stroke="#f87171" name="Max Temp" />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
