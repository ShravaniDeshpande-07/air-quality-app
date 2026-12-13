
import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

function HistoricalTrends() {
  const [readings, setReadings] = useState([]);
  const [limit, setLimit] = useState(24);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchHistory() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`/api/history?limit=${limit}`);

        if (!response.ok) {
          throw new Error("Could not load historical readings.");
        }

        const data = await response.json();

        const formattedData = data.readings
          .slice()
          .reverse()
          .map((item) => ({
            ...item,
            time: new Date(item.reading_time).toLocaleString(
              "en-IN",
              {
                day: "numeric",
                month: "short",
                hour: "2-digit",
                minute: "2-digit",
              }
            ),
          }));

        setReadings(formattedData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchHistory();
    const intervalId = setInterval(fetchHistory, 60000);

    return () => clearInterval(intervalId);
  }, [limit]);

  return (
    <section className="trends-section">
      <div className="trends-header">
        <div>
          <h2>Historical Air Quality</h2>
          <p>Track pollution levels over time</p>
        </div>

        <select
          value={limit}
          onChange={(e) => setLimit(Number(e.target.value))}
        >
          <option value={24}>Last 24 readings</option>
          <option value={168}>Last 7 days</option>
          <option value={720}>Last 30 days</option>
        </select>
      </div>

      {loading && <p>Loading historical data...</p>}
      {error && <p role="alert">{error}</p>}

      {!loading && !error && readings.length === 0 && (
        <p>No historical readings available yet.</p>
      )}

      {!loading && !error && readings.length > 0 && (
        <>
          <div className="chart-card">
            <h3>PM2.5 Levels</h3>

            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={readings}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                    dataKey="time"
                    tick={{ fontSize: 11 }}
                    interval="preserveStartEnd"
                    minTickGap={30}
                />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="pm25"
                  name="PM2.5"
                  stroke="#2563eb"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-card">
            <h3>PM10 Levels</h3>

            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={readings}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="time"
                  tick={{ fontSize: 11 }}
                  interval="preserveStartEnd"
                  minTickGap={30}
                />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="pm10"
                  name="PM10"
                  stroke="#0d9488"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </section>
  );
}

export default HistoricalTrends;
