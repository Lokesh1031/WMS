
import { useEffect, useState } from "react";
import {
    getCurrentWeather,
    getForecast,
    getAirQuality
} from "./services/weatherService";
import "./App.css";

function App() {
    const [city, setCity] = useState("Hyderabad");
    const [weather, setWeather] = useState(null);
    const [forecast, setForecast] = useState(null);
    const [air, setAir] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function fetchData(searchCity = city) {
        if (!searchCity.trim()) {
            setError("Please enter a city name");
            return;
        }

        setLoading(true);
        setError("");

        try {
            const currentData = await getCurrentWeather(searchCity.trim());

            setWeather(currentData);
            setCity(currentData.name);

            const [forecastData, airData] = await Promise.all([
                getForecast(currentData.name),
                getAirQuality(
                    currentData.coord.lat,
                    currentData.coord.lon
                )
            ]);

            setForecast(forecastData);
            setAir(airData);
        } catch (err) {
            setError(err.message || "Unable to fetch weather data");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchData("Hyderabad");
    }, []);

    function getLocalDate(timestamp, offset) {
        return new Date((timestamp + offset) * 1000)
            .toLocaleDateString("en-IN", { timeZone: "UTC" });
    }

    function getLocalTime(timestamp, offset) {
        return new Date((timestamp + offset) * 1000)
            .toLocaleTimeString("en-IN", {
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
                timeZone: "UTC"
            });
    }

    function getForecastDays() {
        if (!forecast) return [];

        const days = {};

        forecast.list.forEach(item => {
            const date = new Date(
                (item.dt + forecast.city.timezone) * 1000
            ).toISOString().split("T")[0];

            if (!days[date]) {
                days[date] = item;
            } else {
                const oldHour = new Date(
                    (days[date].dt + forecast.city.timezone) * 1000
                ).getUTCHours();

                const newHour = new Date(
                    (item.dt + forecast.city.timezone) * 1000
                ).getUTCHours();

                if (Math.abs(newHour - 12) < Math.abs(oldHour - 12)) {
                    days[date] = item;
                }
            }
        });

        return Object.entries(days).slice(0, 5);
    }

    function getTodayForecast() {
        if (!forecast) return [];

        const offset = forecast.city.timezone;

        const today = new Date(Date.now() + offset * 1000)
            .toISOString().split("T")[0];

        return forecast.list.filter(item => {
            const date = new Date(
                (item.dt + offset) * 1000
            ).toISOString().split("T")[0];

            return date === today;
        });
    }

    function weatherIcon(icon) {
        return `https://openweathermap.org/img/wn/${icon}.png`;
    }

    function handleSearch(event) {
        event.preventDefault();
        fetchData(city);
    }

    return (
        <div className="weatherApp">

            {/* Search Bar */}
            <form className="searchBar" onSubmit={handleSearch}>
                <div className="searchBarParentDiv">
                    <input
                        type="text"
                        className="inputfield"
                        placeholder="Search City"
                        value={city}
                        onChange={e => setCity(e.target.value)}
                    />

                    <button type="submit" className="searchButton">
                        <img src="/search.png" alt="Search" width="35" />
                    </button>
                </div>
            </form>

            {error && <p className="errorMessage">{error}</p>}
            {loading && <p className="loadingMessage">Loading weather data...</p>}

            {/* Main Content */}
            <div className="mainContentParentDiv">

                {/* Left Side */}
                <div className="leftDiv">

                    {/* Current Weather */}
                    <div className="currentTempDiv leftChild p-3 d-flex flex-column gap-2">
                        <h6 className="m-0" id="cityName">
                            {weather?.name || "City Name"}
                        </h6>

                        <h5 className="m-0">
                            {weather ? `${weather.main.temp.toFixed(1)} °C` : "-"}
                        </h5>

                        <h6 className="m-0">
                            {weather?.weather[0].description || "Sky Description"}
                        </h6>

                        <hr />

                        <div className="d-flex gap-2">
                            <img src="/calendar.png" alt="" width="25" />
                            <h6 className="m-0">
                                {weather
                                    ? getLocalDate(weather.dt, weather.timezone)
                                    : "Date"}
                            </h6>
                        </div>

                        <div className="d-flex gap-2">
                            <img src="/time.png" alt="" width="25" />
                            <h6 className="m-0">
                                {weather
                                    ? getLocalTime(weather.dt, weather.timezone)
                                    : "Time"}
                            </h6>
                        </div>
                    </div>

                    <div className="nextFiveDays leftChild p-3 d-flex flex-column gap-2">
                        <h6 className="m-0" id="comingFiveDaysTitle">
                            Coming 5 Days
                        </h6>

                        <div className="d-flex flex-column gap-1">
                            {getForecastDays().map(([date, item]) => (
                                <div
                                    className="forecastRow d-flex align-items-center justify-content-between"
                                    key={date}
                                >
                                    <div className="d-flex gap-1 align-items-center">
                                        <img
                                            src={weatherIcon(item.weather[0].icon)}
                                            alt="Weather"
                                            width="35"
                                        />
                                        <h6 className="m-0">
                                            {item.main.temp.toFixed(1)} °C
                                        </h6>
                                    </div>

                                    <h6 className="m-0">
                                        {new Date(
                                            `${date}T12:00:00`
                                        ).toLocaleDateString("en-US", {
                                            weekday: "long",
                                            timeZone: "UTC"
                                        })}
                                    </h6>

                                    <h6 className="m-0">{date}</h6>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Side */}
                <div className="rightDiv">

                    {/* Weather Metrics */}
                    <div className="rightRow rowOne d-flex gap-2 justify-content-between align-items-center">

                        <div className="extraMetric d-flex gap-3">
                            <img src="/flood.png" alt="" width="35" />
                            <div>
                                <h6 className="m-0">Humidity</h6>
                                <h6 className="m-0">
                                    {weather ? `${weather.main.humidity} %` : "-"}
                                </h6>
                            </div>
                        </div>

                        <div className="extraMetric d-flex gap-3">
                            <img src="/wind%20(1).png" alt="" width="35" />
                            <div>
                                <h6 className="m-0">Pressure</h6>
                                <h6 className="m-0">
                                    {weather ? `${weather.main.pressure} hPa` : "-"}
                                </h6>
                            </div>
                        </div>

                        <div className="extraMetric d-flex gap-3">
                            <img src="/hot%20.png" alt="" width="35" />
                            <div>
                                <h6 className="m-0">Feels like</h6>
                                <h6 className="m-0">
                                    {weather
                                        ? `${weather.main.feels_like.toFixed(1)} °C`
                                        : "-"}
                                </h6>
                            </div>
                        </div>

                        <div className="extraMetric d-flex gap-3">
                            <img src="/eye.png" alt="" width="35" />
                            <div>
                                <h6 className="m-0">Visibility</h6>
                                <h6 className="m-0">
                                    {weather
                                        ? `${(weather.visibility / 1000).toFixed(1)} km`
                                        : "-"}
                                </h6>
                            </div>
                        </div>
                    </div>

                    {/* AQI and Sunrise Sunset */}
                    <div className="rightRow rowTwo d-flex justify-content-between align-items-center">

                        <div className="AQI rowTwoDiv p-3 d-flex flex-column gap-2">
                            <h5>Air Quality Index (AQI)</h5>

                            <div className="d-flex align-items-center justify-content-between">
                                <img src="/wind%20(2).png" alt="" width="40" />

                                {["co", "so2", "o3", "no2"].map(key => (
                                    <div className="text-center" key={key}>
                                        <h6>{key.toUpperCase()}</h6>
                                        <h6>
                                            {air?.list?.[0]?.components?.[key] ?? "-"}
                                        </h6>
                                    </div>
                                ))}
                            </div>

                            <small>
                                AQI: {air?.list?.[0]?.main?.aqi ?? "-"} / 5
                            </small>
                        </div>

                        <div className="sunRise rowTwoDiv p-3">
                            <h5 className="m-0">Sunrise & Sunset</h5>

                            <div className="d-flex justify-content-between">
                                <div className="sunriseDiv d-flex gap-2 align-items-center">
                                    <img src="/sun.png" alt="" width="65" />
                                    <div>
                                        <h6 className="m-0">Sunrise</h6>
                                        <h5 className="m-0">
                                            {weather
                                                ? getLocalTime(
                                                    weather.sys.sunrise,
                                                    weather.timezone
                                                )
                                                : "-"}
                                        </h5>
                                    </div>
                                </div>

                                <div className="sunsetDiv d-flex gap-2 align-items-center">
                                    <img src="/moon.png" alt="" width="60" />
                                    <div>
                                        <h6 className="m-0">Sunset</h6>
                                        <h5 className="m-0">
                                            {weather
                                                ? getLocalTime(
                                                    weather.sys.sunset,
                                                    weather.timezone
                                                )
                                                : "-"}
                                        </h5>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Today's Forecast */}
                    <div className="rightRow rowThree d-flex flex-column gap-2">
                        <h5 className="m-0">Today</h5>

                        <div className="todayTempParentDiv">
                            {getTodayForecast().map(item => (
                                <div className="todayTemp" key={item.dt}>
                                    <h6 className="m-0">
                                        {getLocalTime(item.dt, forecast.city.timezone)}
                                    </h6>

                                    <img
                                        src={weatherIcon(item.weather[0].icon)}
                                        alt={item.weather[0].description}
                                        width="35"
                                    />

                                    <h5>{item.main.temp.toFixed(1)} °C</h5>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;
