
const API_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=24.8607&longitude=67.0011&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m&timezone=auto'

// GET: Fetch current weather information
export async function getWeather() {
  const response = await fetch(API_URL)

  // Check if the HTTP response was successful
  if (!response.ok) {
    throw new Error('Unable to fetch weather data')
  }

  // Convert JSON response into JavaScript data
  const data = await response.json()

  return data
}
