
function WeatherMetrics({ weather }) {
    if (!weather) return null;

    const metrics = [
        {
            title: "Humidity",
            value: `${weather.main.humidity}%`,
            image: "/cloud.png"
        },
        {
            title: "Pressure",
            value: `${weather.main.pressure} hPa`,
            image: "/wind (1).png"
        },
        {
            title: "Feels Like",
            value: `${Math.round(weather.main.feels_like)}°C`,
            image: "/hot .png"
        },
        {
            title: "Visibility",
            value: `${(weather.visibility / 1000).toFixed(1)} km`,
            image: "/eye.png"
        }
    ];

    return (
        <section className="panel">
            <h3>Weather Information</h3>

            <div className="metrics-grid">
                {metrics.map((metric) => (
                    <div className="metric-card" key={metric.title}>
                        <img src={metric.image} alt="" />

                        <div>
                            <p>{metric.title}</p>
                            <strong>{metric.value}</strong>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default WeatherMetrics;
