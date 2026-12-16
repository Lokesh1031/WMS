
function TodayForecast({ forecast }) {
    if (!forecast?.list) return null;

    const timezone = forecast.city?.timezone || 0;

    const today = new Date(
        (forecast.list[0].dt + timezone) * 1000
    ).toISOString().slice(0, 10);

    const todayItems = forecast.list
        .filter((item) => {
            const localDate = new Date(
                (item.dt + timezone) * 1000
            ).toISOString().slice(0, 10);

            return localDate === today;
        })
        .slice(0, 6);

    return (
        <section className="panel">
            <h3>Today's Forecast</h3>

            <div className="today-list">
                {todayItems.length === 0 ? (
                    <p>No more forecast intervals available today.</p>
                ) : (
                    todayItems.map((item) => {
                        const localTime = new Date(
                            (item.dt + timezone) * 1000
                        );

                        return (
                            <div className="today-card" key={item.dt}>
                                <p>
                                    {localTime.toLocaleTimeString("en-IN", {
                                        hour: "numeric",
                                        minute: "2-digit",
                                        hour12: true,
                                        timeZone: "UTC"
                                    })}
                                </p>

                                <img
                                    src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                                    alt={item.weather[0].description}
                                />

                                <strong>
                                    {Math.round(item.main.temp)}°C
                                </strong>

                                <small>{item.weather[0].description}</small>
                            </div>
                        );
                    })
                )}
            </div>
        </section>
    );
}

export default TodayForecast;
