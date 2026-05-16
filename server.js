const express = require("express");
const axios = require("axios");
require("dotenv").config();

const app = express();
const PORT = 3000;

app.use(express.static("public"));
app.use(express.json());

app.get("/weather", async (req, res) => {
    const city = req.query.city;

    if (!city) {
        return res.status(400).json({
            error: "City name is required"
        });
    }

    try {
        const apiKey = process.env.API_KEY;
        const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;
        const response = await axios.get(url);
        res.json(response.data);
    } catch (error) {
        res.status(500).json({
            error: "Unable to fetch weather data"
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
