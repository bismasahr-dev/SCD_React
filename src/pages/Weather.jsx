
import { useState, useEffect } from 'react'
import WeatherCard from '../components/WeatherCard'
import { getWeather } from '../services/weatherService'

function Weather() {

  // Store weather API response
  const [weather, setWeather] = useState(null)

  // Track API loading status
  const [loading, setLoading] = useState(true)

  // Store error message
  const [error, setError] = useState('')

  // Run API request when component loads
  useEffect(() => {

    async function loadWeather() {
      try {
        setLoading(true)
        setError('')

        // Call GET API function from weatherService
        const data = await getWeather()

        // Store API response in state
        setWeather(data)

      } catch (err) {
        setError(err.message)

      } finally {
        setLoading(false)
      }
    }

    loadWeather()

  }, [])

  return (
    <div className="weather-page">

      {/* Navbar */}
      <nav className="navbar navbar-dark bg-primary shadow-sm">
        <div className="container">
          <span className="navbar-brand fw-bold">
            Weather App
          </span>

          <span className="text-white">
            React API Integration
          </span>
        </div>
      </nav>

      <div className="container py-5">

        {/* Heading */}
        <div className="text-center mb-5">
          <h1 className="fw-bold">
            Weather Dashboard
          </h1>

          <p className="text-muted">
            Live weather information for Karachi
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center py-5">
            <div
              className="spinner-border text-primary"
              role="status"
            >
              <span className="visually-hidden">
                Loading...
              </span>
            </div>

            <p className="mt-3">
              Fetching weather information...
            </p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="alert alert-danger text-center">
            {error}
          </div>
        )}

        {/* Weather Data */}
        {weather && !loading && !error && (
          <>
            <div className="text-center mb-4">
              <h3>Karachi, Pakistan</h3>

              <p className="text-muted">
                Last updated: {weather.current.time}
              </p>
            </div>

            <div className="row g-4">

              <WeatherCard
                title="Temperature"
                value={weather.current.temperature_2m}
                unit={weather.current_units.temperature_2m}
                icon="🌡️"
              />

              <WeatherCard
                title="Feels Like"
                value={weather.current.apparent_temperature}
                unit={weather.current_units.apparent_temperature}
                icon="☀️"
              />

              <WeatherCard
                title="Humidity"
                value={weather.current.relative_humidity_2m}
                unit={weather.current_units.relative_humidity_2m}
                icon="💧"
              />

              <WeatherCard
                title="Wind Speed"
                value={weather.current.wind_speed_10m}
                unit={weather.current_units.wind_speed_10m}
                icon="💨"
              />

            </div>
          </>
        )}

      </div>

      <footer className="text-center text-muted py-4">
        <small>
          Weather data provided by Open-Meteo
        </small>
      </footer>

    </div>
  )
}

export default Weather
