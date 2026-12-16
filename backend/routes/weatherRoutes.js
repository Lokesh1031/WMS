
const express = require("express");

const router = express.Router();

const BASE_URL = "https://api.openweathermap.org/data/2.5";

// Common function to call OpenWeatherMap
async function getWeatherData(endpoint, params) {
    const API_KEY = process.env.OPENWEATHER_API_KEY;

    if (!API_KEY) {
        throw new Error("OpenWeatherMap API key is missing");
    }

    const url = new URL(`${BASE_URL}/${endpoint}`);

    Object.entries(params).forEach(([key, value]) => {
        url.searchParams.set(key, value);
    });

    url.searchParams.set("appid", API_KEY);

    const response = await fetch(url);

    const data = await response.json();

    if (!response.ok) {
        const error = new Error(
            data.message || "Weather API request failed"
        );

        error.status = response.status;
        throw error;
    }

    return data;
}

// 1. Current Weather API
router.get("/current", async (req, res) => {
    try {
        const { city } = req.query;

        if (!city || !city.trim()) {
            return res.status(400).json({
                message: "Please enter a city name"
            });
        }

        const data = await getWeatherData("weather", {
            q: city.trim(),
            units: "metric"
        });

        res.json(data);

    } catch (error) {
        console.error("Current weather error:", error.message);

        res.status(error.status || 500).json({
            message: error.message
        });
    }
});

// 2. Five-Day Forecast API
router.get("/forecast", async (req, res) => {
    try {
        const { city } = req.query;

        if (!city || !city.trim()) {
            return res.status(400).json({
                message: "Please enter a city name"
            });
        }

        const data = await getWeatherData("forecast", {
            q: city.trim(),
            units: "metric"
        });

        res.json(data);

    } catch (error) {
        console.error("Forecast error:", error.message);

        res.status(error.status || 500).json({
            message: error.message
        });
    }
});

// 3. Air Quality API
router.get("/air", async (req, res) => {
    try {
        const { lat, lon } = req.query;

        if (lat === undefined || lon === undefined) {
            return res.status(400).json({
                message: "Latitude and longitude are required"
            });
        }

        const latitude = Number(lat);
        const longitude = Number(lon);

        if (
            !Number.isFinite(latitude) ||
            !Number.isFinite(longitude) ||
            latitude < -90 ||
            latitude > 90 ||
            longitude < -180 ||
            longitude > 180
        ) {
            return res.status(400).json({
                message: "Invalid latitude or longitude"
            });
        }

        const data = await getWeatherData("air_pollution", {
            lat: latitude,
            lon: longitude
        });

        res.json(data);

    } catch (error) {
        console.error("Air quality error:", error.message);

        res.status(error.status || 500).json({
            message: error.message
        });
    }
});

module.exports = router;
