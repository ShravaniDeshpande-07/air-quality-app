
import HistoricalTrends from "../HistoricalTrends";

export default function Historical() {
  return (
    <>
      <header className="topbar">
        <div>
          <span className="eyebrow">ENVIRONMENTAL ANALYTICS</span>
          <h1>Historical Trends</h1>
          <p>Explore changes in Pune's pollutant levels over time.</p>
        </div>

        <div className="location-badge">
          <span>●</span> Pune, India
        </div>
      </header>

      <section className="welcome-section">
        <div>
          <span className="eyebrow">HISTORICAL ANALYSIS</span>
          <h2>Pollutant Trends</h2>
          <p>
            Review previously collected air-quality readings.
          </p>
        </div>

        <div className="date-label">
          <span>DATA COLLECTION</span>
          <strong>Hourly</strong>
        </div>
      </section>

      <HistoricalTrends />

      <footer className="dashboard-footer">
        <span>AirWatch · Pune Environmental Analytics</span>
        <span>
          Historical model-derived estimates, not local sensor readings.
        </span>
      </footer>
    </>
  );
}
