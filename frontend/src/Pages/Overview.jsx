
export default function Overview({ data, error, formatTime }) {
  return (
    <>
      <header className="topbar">
        <div>
          <span className="eyebrow">ENVIRONMENTAL MONITORING</span>
          <h1>Dashboard Overview</h1>
          <p>Monitor atmospheric pollutant concentrations.</p>
        </div>

        <div className="location-badge">
          <span>●</span> Pune, India
        </div>
      </header>

      <section className="welcome-section">
        <div>
          <span className="eyebrow">CITY MONITORING</span>
          <h2>Pune Air Quality</h2>
          <p>
            Latest available model-derived air-quality estimates.
          </p>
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
          Loading air-quality readings...
        </div>
      )}

      {data && (
        <>
          <section className="section-heading">
            <div>
              <h2>Latest Readings</h2>
              <p>Current recorded pollutant concentrations</p>
            </div>

            <span className="data-indicator">
              ● Data available
            </span>
          </section>

          <section className="details-card">
            <div className="details-grid">
              <div>
                <span>Reading Time</span>
                <strong>
                  {formatTime(data.reading.reading_time)}
                </strong>
              </div>

              <div>
                <span>Last Collected</span>
                <strong>
                  {formatTime(data.reading.fetched_at)}
                </strong>
              </div>

              <div>
                <span>Data Source</span>
                <strong>{data.source}</strong>
              </div>

              <div>
                <span>Collection Frequency</span>
                <strong>Every hour</strong>
              </div>
            </div>
          </section>
        </>
      )}

      <footer className="dashboard-footer">
        <span>AirWatch · Pune Environmental Analytics</span>
        <span>
          Model-derived estimates, not local sensor readings.
        </span>
      </footer>
    </>
  );
}
