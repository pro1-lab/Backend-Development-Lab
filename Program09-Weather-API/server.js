const express = require("express");
const axios = require("axios");
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.static("public"));
app.get("/weather", async (req, res) => {
    try {
        const latitude = 12.97, longitude = 77.59;
        const response = await axios.get("https://api.open-meteo.com/v1/forecast", {
            params: {latitude, longitude, current_weather: true}
        });
        const weather = response.data.current_weather;
        if (!weather) return res.status(502).json({message: "Weather data is unavailable."});
        res.json({
            city: "Bengaluru",
            temperature: weather.temperature + " °C",
            windSpeed: weather.windspeed + " km/h",
            weatherCode: weather.weathercode,
            time: weather.time
        });
    } catch (error) {
        res.status(502).json({message: "Unable to fetch weather data.", error: error.message});
    }
});
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
