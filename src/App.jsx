import { useEffect, useState } from 'react'
import './button.css'

const API_KEY = "6c9465284353b0f6f61436bd8df391cc";

// Map weather conditions to a background gradient and emoji
function getVibes(condition) {
	const c = condition.toLowerCase()
	if (c.includes("clear")) return { bg: "linear-gradient(135deg, #f6d365, #fda085)", emoji: "☀️", label: "Sunny" }
	if (c.includes("cloud")) return { bg: "linear-gradient(135deg, #c9d6ff, #e2e2e2)", emoji: "☁️", label: "Cloudy" }
	if (c.includes("rain")) return { bg: "linear-gradient(135deg, #4facfe, #00f2fe)", emoji: "🌧️", label: "Rainy" }
	if (c.includes("thunder")) return { bg: "linear-gradient(135deg, #373b44, #4286f4)", emoji: "⛈️", label: "Stormy" }
	if (c.includes("snow")) return { bg: "linear-gradient(135deg, #e0eafc, #cfdef3)", emoji: "❄️", label: "Snowy" }
	if (c.includes("mist") || c.includes("haze") || c.includes("fog"))
		return { bg: "linear-gradient(135deg, #bdc3c7, #2c3e50)", emoji: "🌫️", label: "Misty" }
	return { bg: "linear-gradient(135deg, #89f7fe, #66a6ff)", emoji: "🌤️", label: "Mixed" }
}

const QUICK_CITIES = ["Raipur", "Bhilai", "Nagpur", "Akola", "Tokyo", "New York", "Patna"];

function App() {
	const [query, setQuery] = useState("Raipur")
	const [city, setCity] = useState("Raipur")
	const [weather, setWeather] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		// Async/Await Function 
		async function fetchWeather() {
			try {
				setLoading(true);
				setError(null);

				const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);

				// fetch() doesn't throw on 404/500/etc - we have to manually check
				if (!res.ok) {
					throw new Error(`⚠ City ${city} not found`);
				}

				const data = await res.json();
				console.log(data);
				setWeather(data);
			} catch (err) {
				setError(err.message);
			} finally {
				setLoading(false);
			}
		}

		fetchWeather();
	}, [city]);
	// City in the dependency array  - re runs when city changes

	function handleSearch() {
		const trimmed = query.trim();
		if (trimmed) setCity(trimmed);
	}

	function handleKeyDown(e) {
		if (e.key === "Enter") handleSearch();
	}

	function handleQuickSelect(cityName) {
		setCity(cityName)
		setQuery(cityName)
	}

	const vibes = weather ? getVibes(weather.weather[0].description) : null;
	const bg = vibes?.bg ?? "linear-gradient(135deg, #c9d6ff, #e2e2e2)";

	return (
		<>
			<div style={{
				minHeight: "93vh",
				background: bg,
				transition: "background 0.8s ease",
				display: "flex",
				flexDirection: "row",
				alignItems: "center",
				justifyContent: "center",
				fontFamily: "sans-serif",
				padding: "24px",
				gap: "22px",

			}} >

				{/* City Options */}
				<div style={{ display: "flex", flexDirection: "column", gap: "5px", border: "1px solid #b7b7b7", padding: "5px" }}>
					<h4 style={{ margin: "12px 14px 0", color: "#34363d" }}>City Suggestions:</h4>
					{
						QUICK_CITIES.map((cityName) => (
							<div className='btn' onClick={() => handleQuickSelect(cityName)} key={cityName}>{cityName}</div>
						))
					}
				</div>

				{/* Search Bar */}
				<div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>

					<input type="text"
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						onKeyDown={handleKeyDown}
						style={{ padding: "12px 18px", fontSize: "16px", borderRadius: "12px", border: "none", outline: "none" }}
					/>

					<button
						onClick={handleSearch}
						style={{ padding: "12px 20px", fontSize: "16px", borderRadius: "12px", border: "none", background: "#333", color: "#fff", cursor: "pointer" }}
					>
						Search
					</button>

					{/* States */}
					{loading && <p style={{ fontSize: "18px", color: "#fff" }}>Fetching vibes... ⏳</p>}
					{error && <p style={{ fontSize: "18px", color: "#fff", background: "rgba(0,0,0,0.3)", padding: "12px 20px", borderRadius: "12px" }}>❌ {error}</p>}

					{/* Weather Card */}
					{!loading && !error && weather && (
						<div style={{
							background: "rgba(255,255,255,0.25)",
							backdropFilter: "blur(12px)",
							borderRadius: "24px",
							padding: "40px 48px",
							textAlign: "center",
							color: "#fff",
							minWidth: "280px",
							background: "rgba(255, 255, 255, 0.15)",
							backdropFilter: "blur(12px)",
							border: "1px solid rgba(255, 255, 255, 0.2)",
							borderRadius: "16px",
							boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.2)",
						}}>
							<div style={{ fontSize: "72px", marginBottom: "8px" }}>{vibes.emoji}</div>
							<div style={{ fontSize: "18px", marginBottom: "8px" }}>{weather.weather[0].description}</div>
							<h1 style={{ fontSize: "36px", margin: "0 0 4px" }}>{weather.name}</h1>
							<p style={{ fontSize: "18px", margin: "0 0 15px", opacity: 0.85 }}>{weather.sys.country}</p>

							<div style={{ fontSize: "64px", fontWeight: "bold", margin: "0 0 8px" }}>
								{Math.round(weather.main.temp)}°C
							</div>

							<div style={{ display: "flex", gap: "24px", justifyContent: "center", fontSize: "15px", opacity: 0.9, marginBottom: "20px", color: "#34363d" }}>
								<div>💧 {weather.main.humidity}%<br /><small>Humidity</small></div>
								<div>🌡️ {Math.round(weather.main.feels_like)}°C<br /><small>Feels like</small></div>
								<div>💨 {weather.wind.speed} m/s<br /><small>Wind</small></div>
							</div>

							<div style={{ display: "flex", gap: "24px", justifyContent: "center", fontSize: "15px", opacity: 0.9, color: "#34363d" }}>
								<div>🌄 {new Date(weather.sys.sunrise * 1000).toLocaleTimeString()}<br /><small>Sun Rise</small></div>
								<div>🌆 {new Date(weather.sys.sunset * 1000).toLocaleTimeString()}<br /><small>Sun Set</small></div>
							</div>
						</div>
					)}
				</div>

			</div>
		</>
	)
}

export default App
