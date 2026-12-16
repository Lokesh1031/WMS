
function AirQuality({ air }) {
    const components = air?.list?.[0]?.components;

    if (!components) return null;

    const values = [
        { name: "CO", value: components.co },
        { name: "SO₂", value: components.so2 },
        { name: "O₃", value: components.o3 },
        { name: "NO₂", value: components.no2 }
    ];

    const aqi = air.list[0].main.aqi;

    const aqiLabels = [
        "Unknown",
        "Good",
        "Fair",
        "Moderate",
        "Poor",
        "Very Poor"
    ];

    return (
        <section className="panel">
            <h3>Air Quality Index</h3>

            <div className="aqi-summary">
                <span>AQI Level</span>
                <strong>{aqi} - {aqiLabels[aqi]}</strong>
            </div>

            <div className="aqi-grid">
                {values.map((item) => (
                    <div className="aqi-card" key={item.name}>
                        <strong>{item.name}</strong>
                        <p>{Number(item.value).toFixed(2)}</p>
                        <small>µg/m³</small>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default AirQuality;
