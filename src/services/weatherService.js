
const API_BASE_URL =
    import.meta.env.VITE_API_URL || "http://localhost:5000";

async function request(endpoint) {
    const response = await fetch(
        `${API_BASE_URL}/api/weather/${endpoint}`
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Unable to fetch data");
    }

    return data;
}

export function getCurrentWeather(city) {
    return request(`current?city=${encodeURIComponent(city)}`);
}

export function getForecast(city) {
    return request(`forecast?city=${encodeURIComponent(city)}`);
}

export function getAirQuality(lat, lon) {
    return request(`air?lat=${lat}&lon=${lon}`);
}
