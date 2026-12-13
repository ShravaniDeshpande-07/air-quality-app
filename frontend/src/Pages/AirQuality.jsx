
function PollutantCard({ title, value, unit, description }) {
  return (
    <article className="pollutant-card">
      <div className="card-heading">
        <div>
          <span className="eyebrow">POLLUTANT LEVEL</span>
          <h3>{title}</h3>
        </div>
        <span className="card-symbol">◈</span>
      </div>

      <div className="reading">
        {value ?? "—"}
        <span>{unit}</span>
      </div>

      <p className="card-description">{description}</p>
    </article>
  );
}

export default function AirQuality({ data, error }) {
  const pollutants = [
    {
      title: "PM2.5",
      key: "pm25",
      description: "Fine particulate matter",
    },
    {
      title: "PM10",
      key: "pm10",
      description: "Coarse particulate matter",
    },
    {
      title: "Carbon Monoxide",
      key: "carbon_monoxide",
      description: "CO concentration in the atmosphere",
    },
    {
      title: "Nitrogen Dioxide",
      key: "nitrogen_dioxide",
      description: "NO₂ concentration in the atmosphere",
    },
    {
      title: "Sulphur Dioxide",
      key: "sulphur_dioxide",
      description: "SO₂ concentration in the atmosphere",
    },
    {
      title: "Ozone",
      key: "ozone",
      description: "O₃ concentration in the atmosphere",
    },
  ];

  return (
    <>
      <header className="topbar">
        <div>
          <span className="eyebrow">POLLUTANT MONITORING</span>
          <h1>Air Quality</h1>
          <p>Detailed atmospheric pollutant concentrations.</p>
        </div>

        <div className="location-badge">
          <span>●</span> Pune, India
        </div>
      </header>

      <section className="welcome-section">
        <div>
          <span className="eyebrow">CITY MONITORING</span>
          <h2>Pollutant Analysis</h2>
          <p>Latest available readings for six pollutants.</p>
        </div>

        <div className="date-label">
          <span>DATA COLLECTION</span>
          <strong>Hourly</strong>
        </div>
      </section>

      {error && (
        <div className="error-message" role="alert">
          Unable to refresh data: {error}
        </div>
      )}

      {!data && !error && (
        <div className="loading-message">
          Loading pollutant readings...
        </div>
      )}

      {data && (
        <>
          <section className="section-heading">
            <div>
              <h2>Pollutant Overview</h2>
              <p>Latest recorded concentrations</p>
            </div>

            <span className="data-indicator">
              ● Data available
            </span>
          </section>

          <section className="pollutant-grid">
            {pollutants.map((pollutant) => (
              <PollutantCard
                key={pollutant.key}
                title={pollutant.title}
                value={data.reading[pollutant.key]}
                unit={data.units[pollutant.key]}
                description={pollutant.description}
              />
            ))}
          </section>
        </>
      )}

      <footer className="dashboard-footer">
        <span>AirWatch · Pune Environmental Analytics</span>
        <span>
          Pollutant concentrations, not AQI scores or health advice.
        </span>
      </footer>
    </>
  );
}
