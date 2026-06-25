import { useEffect, useState } from 'react'

const API_KEY = "6c9465284353b0f6f61436bd8df391cc";
const CITY = "";

function App() {
	const [weather, setWeather] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		// Async/Await Function 
		async function fetchWeather() {
			try {
				setLoading(true);
				setError(null);

				const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${CITY}&appid=${API_KEY}&units=metric`);

				// fetch() doesn't throw on 404/500/etc - we have to manually check
				if (!res.ok) {
					throw new Error("⚠ City not found");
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
	}, [])

	if (loading) return <div>Loading wheather....</div>
	if (error) return <div>Error: {error}</div>

	return (
		<>
			<h3>Weather Vibes ⛅</h3>
			<h4>{weather.name}</h4>
			<p>{weather.main.temp}°C</p>
			<p>{weather.weather[0].description}</p>
		</>
	)
}

export default App
