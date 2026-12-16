
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const weatherRoutes = require("./routes/weatherRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Backend home route
app.get("/", (req, res) => {
    res.json({
        message: "Weather Monitoring System Backend is running"
    });
});

// Weather API routes
app.use("/api/weather", weatherRoutes);

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);

    console.log(
        "API key loaded:",
        Boolean(process.env.OPENWEATHER_API_KEY)
    );
});
