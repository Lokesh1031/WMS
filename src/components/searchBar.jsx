
import { useState } from "react";

function SearchBar({ onSearch, loading }) {
    const [city, setCity] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        const value = city.trim();

        if (value) {
            onSearch(value);
        }
    }

    return (
        <form className="search-bar" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Search City"
                value={city}
                onChange={(event) => setCity(event.target.value)}
            />

            <button type="submit" disabled={loading}>
                <img src="/search.png" alt="Search" />
                {loading ? "Loading..." : "Search"}
            </button>
        </form>
    );
}

export default SearchBar;
