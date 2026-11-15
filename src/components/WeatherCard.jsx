
function WeatherCard({ title, value, unit, icon }) {
  return (
    <div className="col-12 col-sm-6 col-lg-3">
      <div className="card weather-card shadow-sm h-100">
        <div className="card-body text-center">

          <div className="weather-icon">
            {icon}
          </div>

          <h5 className="card-title mt-3">
            {title}
          </h5>

          <h2 className="text-primary fw-bold">
            {value} {unit}
          </h2>

        </div>
      </div>
    </div>
  )
}

export default WeatherCard
