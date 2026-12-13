
import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./Components/Sidebar";
import Overview from "./Pages/Overview";
import AirQuality from "./Pages/AirQuality";
import Historical from "./Pages/Historical";

import "./index.css";

function DashboardApp() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function loadReading() {
      try {
        const response = await fetch("/api/latest", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`API returned HTTP ${response.status}`);
        }

        const result = await response.json();
        setData(result);
        setError("");
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      }
    }

    loadReading();

    const timer = setInterval(loadReading, 60_000);

    return () => {
      clearInterval(timer);
      controller.abort();
    };
  }, []);

  function formatTime(value) {
    if (!value) return "Unavailable";

    return new Date(value).toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
    });
  }

  return (
    <div className={`app-layout ${sidebarOpen ? "" : "sidebar-hidden"}`}>
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <main className="dashboard">
        <button
          className="sidebar-toggle"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          {sidebarOpen ? "☰ Hide Menu" : "☰ Show Menu"}
        </button>

        <Routes>
          <Route
            path="/"
            element={
              <Overview
                data={data}
                error={error}
                formatTime={formatTime}
              />
            }
          />

          <Route
            path="/air-quality"
            element={
              <AirQuality
                data={data}
                error={error}
              />
            }
          />

          <Route
            path="/historical"
            element={<Historical />}
          />

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <DashboardApp />
    </BrowserRouter>
  );
}
