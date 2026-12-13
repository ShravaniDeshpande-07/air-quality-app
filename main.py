
import sqlite3

from fastapi import FastAPI, HTTPException, Query

from save_air_quality import DB_PATH

app = FastAPI(title="Pune Air Quality API")


POLLUTANT_UNITS = {
    "pm25": "µg/m³",
    "pm10": "µg/m³",
    "carbon_monoxide": "µg/m³",
    "nitrogen_dioxide": "µg/m³",
    "sulphur_dioxide": "µg/m³",
    "ozone": "µg/m³",
}


def read_rows(query, parameters=()):
    if not DB_PATH.exists():
        raise HTTPException(
            status_code=503,
            detail="Database not ready. Run save_air_quality.py first.",
        )

    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row

    try:
        rows = connection.execute(query, parameters).fetchall()
        return [dict(row) for row in rows]
    finally:
        connection.close()


@app.get("/")
def home():
    return {
        "message": "Pune Air Quality API",
        "docs": "/docs",
    }


@app.get("/latest")
def latest():
    rows = read_rows(
        """
        SELECT
            city,
            reading_time,
            fetched_at,
            pm25,
            pm10,
            carbon_monoxide,
            nitrogen_dioxide,
            sulphur_dioxide,
            ozone
        FROM readings
        WHERE city = ?
        ORDER BY reading_time DESC
        LIMIT 1
        """,
        ("Pune",),
    )

    if not rows:
        raise HTTPException(
            status_code=404,
            detail="No readings yet.",
        )

    return {
        "reading": rows[0],
        "units": POLLUTANT_UNITS,
        "source": "Open-Meteo / CAMS (model-derived)",
    }


@app.get("/history")
def history(limit: int = Query(default=24, ge=1, le=1000)):
    rows = read_rows(
        """
        SELECT
            city,
            reading_time,
            fetched_at,
            pm25,
            pm10,
            carbon_monoxide,
            nitrogen_dioxide,
            sulphur_dioxide,
            ozone
        FROM readings
        WHERE city = ?
        ORDER BY reading_time DESC
        LIMIT ?
        """,
        ("Pune", limit),
    )

    return {
        "count": len(rows),
        "readings": rows,
        "units": POLLUTANT_UNITS,
    }
