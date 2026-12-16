
function SunriseSunset({ weather }) {
    if (!weather?.sys) return null;

    const timezone = weather.timezone || 0;

    function formatTime(timestamp) {
        return new Date(
            (timestamp + timezone) * 1000
        ).toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
            timeZone: "UTC"
        });
    }

    return (
        <section className="panel">
            <h3>Sunrise & Sunset</h3>

            <div className="sun-grid">
                <div className="sun-item">
                    <img src="/sun.png" alt="Sunrise" />
                    <div>
                        <p>Sunrise</p>
                        <strong>{formatTime(weather.sys.sunrise)}</strong>
                    </div>
                </div>

                <div className="sun-item">
                    <img src="/moon.png" alt="Sunset" />
                    <div>
                        <p>Sunset</p>
                        <strong>{formatTime(weather.sys.sunset)}</strong>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default SunriseSunset;
