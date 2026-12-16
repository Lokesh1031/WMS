
function CurrentWeather({ weather }) {
    if (!weather) return null;

    const timezone = weather.timezone || 0;

    const localDate = new Date(
        (weather.dt + timezone) * 1000
    );

    const date = localDate.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        timeZone: "UTC"
    });

    const time = localDate.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: "UTC"
    });

    const icon = weather.weather?.[0]?.icon;

    return (
        <section className="current-card">
            <div className="current-top">
                <div>
                    <p className="small-heading">CURRENT WEATHER</p>

                    <h2>{weather.name}, {weather.sys?.country}</h2>

                    <p className="weather-description">
                        {weather.weather?.[0]?.description}
                    </p>
                </div>

                <img
                    className="current-icon"
                    src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
                    alt="Weather"
                />
            </div>

            <div className="temperature">
                {Math.round(weather.main.temp)}°
                <span>C</span>
            </div>

            <p className="feels-text">
                Feels like {Math.round(weather.main.feels_like)}°C
            </p>

            <div className="date-time">
                <div>
                    <img src="/calendar.png" alt="" />
                    <span>{date}</span>
                </div>

                <div>
                    <img src="/time.png" alt="" />
                    <span>{time}</span>
                </div>
            </div>
        </section>
    );
}

export default CurrentWeather;
