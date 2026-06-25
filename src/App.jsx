import { useEffect, useState } from 'react'

const API_KEY = "6c9465284353b0f6f61436bd8df391cc"
const CITY = "Raipur"

function App() {
	const [weather, setWeather] = useState(null)

	useEffect(() => {
		// Async/Await Function 
		async function fetchWeather() {
			const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${CITY}&appid=${API_KEY}&units=metric`);
			const data = await res.json();
			setWeather(data);
		}

		fetchWeather();
	}, [])

	if (!weather) return <div>Loading....</div>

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
