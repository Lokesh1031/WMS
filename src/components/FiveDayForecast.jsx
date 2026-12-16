
function FiveDayForecast({ forecast }) {
    if (!forecast?.list) return null;

    const timezone = forecast.city?.timezone || 0;

    const days = {};

    forecast.list.forEach((item) => {
        const localDate = new Date(
            (item.dt + timezone) * 1000
        );

        const key = localDate.toISOString().slice(0, 10);

        if (!days[key]) {
            days[key] = [];
        }

        days[key].push(item);
    });

    const today = new Date(
        (forecast.list[0].dt + timezone) * 1000
    ).toISOString().slice(0, 10);

    const dailyForecast = Object.entries(days)
        .filter(([date]) => date !== today)
        .slice(0, 5)
        .map(([date, items]) => {
            const midday =
                items.find((item) =>
                    item.dt_txt.includes("12:00:00")
                ) || items[Math.floor(items.length / 2)];

            return {
                date,
                item: midday
            };
        });

    return (
        <section className="panel">
            <h3>5-Day Forecast</h3>

            <div className="five-day-list">
                {dailyForecast.map(({ date, item }) => (
                    <div className="forecast-day" key={date}>
                        <div>
                            <strong>
                                {new Date(date + "T00:00:00Z")
                                    .toLocaleDateString("en-US", {
                                        weekday: "short",
                                        timeZone: "UTC"
                                    })}
                            </strong>

                            <small>{date}</small>
                        </div>

                        <img
                            src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`}
                            alt={item.weather[0].description}
                        />

                        <span>
                            {Math.round(item.main.temp)}°C
                        </span>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default FiveDayForecast;
