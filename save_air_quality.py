
import sqlite3
from datetime import datetime, timezone
from pathlib import Path

import httpx

from fetch_air_quality import URL, params

DB_PATH = Path(__file__).parent / "air_quality.db"


def main():
    # Fetch the latest available air-quality data.
    try:
        response = httpx.get(URL, params=params, timeout=30.0)
        response.raise_for_status()
        data = response.json()

        current = data["current"]

        # Convert the API's local timestamp to UTC.
        local_time = datetime.fromisoformat(current["time"])
        offset = data["utc_offset_seconds"]

        timestamp = (
            local_time.replace(tzinfo=timezone.utc).timestamp() - offset
        )

        reading_time = datetime.fromtimestamp(
            timestamp, tz=timezone.utc
        ).isoformat()

        fetched_at = datetime.now(timezone.utc).isoformat()

        # Collect all six pollutant readings.
        pollutants = {
            "pm25": current.get("pm2_5"),
            "pm10": current.get("pm10"),
            "carbon_monoxide": current.get("carbon_monoxide"),
            "nitrogen_dioxide": current.get("nitrogen_dioxide"),
            "sulphur_dioxide": current.get("sulphur_dioxide"),
            "ozone": current.get("ozone"),
        }

        pm25 = pollutants["pm25"]
        pm10 = pollutants["pm10"]

        if pm25 is None or pm10 is None:
            print("Missing PM2.5 or PM10 data; no reading saved.")
            return

    except (httpx.HTTPError, KeyError, ValueError, TypeError) as error:
        print(f"Could not fetch a valid reading: {error}")
        return

    # Create or update the SQLite database.
    with sqlite3.connect(DB_PATH) as connection:

        # Create the readings table if it does not exist.
        connection.execute("""
            CREATE TABLE IF NOT EXISTS readings (
                city TEXT NOT NULL,
                reading_time TEXT NOT NULL,
                fetched_at TEXT NOT NULL,
                pm25 REAL NOT NULL,
                pm10 REAL NOT NULL,
                carbon_monoxide REAL,
                nitrogen_dioxide REAL,
                sulphur_dioxide REAL,
                ozone REAL,
                PRIMARY KEY (city, reading_time)
            )
        """)

        # Check which columns already exist.
        existing_columns = {
            row[1]
            for row in connection.execute(
                "PRAGMA table_info(readings)"
            )
        }

        # Add missing pollutant columns to existing databases.
        new_columns = {
            "carbon_monoxide": "REAL",
            "nitrogen_dioxide": "REAL",
            "sulphur_dioxide": "REAL",
            "ozone": "REAL",
        }

        for column, data_type in new_columns.items():
            if column not in existing_columns:
                connection.execute(
                    f"ALTER TABLE readings ADD COLUMN {column} {data_type}"
                )

        # Insert or update all six pollutant readings.
        connection.execute("""
            INSERT INTO readings (
                city,
                reading_time,
                fetched_at,
                pm25,
                pm10,
                carbon_monoxide,
                nitrogen_dioxide,
                sulphur_dioxide,
                ozone
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)

            ON CONFLICT(city, reading_time) DO UPDATE SET
                fetched_at = excluded.fetched_at,
                pm25 = excluded.pm25,
                pm10 = excluded.pm10,
                carbon_monoxide = excluded.carbon_monoxide,
                nitrogen_dioxide = excluded.nitrogen_dioxide,
                sulphur_dioxide = excluded.sulphur_dioxide,
                ozone = excluded.ozone
        """, (
            "Pune",
            reading_time,
            fetched_at,
            pollutants["pm25"],
            pollutants["pm10"],
            pollutants["carbon_monoxide"],
            pollutants["nitrogen_dioxide"],
            pollutants["sulphur_dioxide"],
            pollutants["ozone"],
        ))

        # Count total stored readings.
        count = connection.execute(
            "SELECT COUNT(*) FROM readings"
        ).fetchone()[0]

    # Display the results.
    print(f"\nSaved Pune reading for {reading_time}")

    units = data["current_units"]

    for field, label in [
        ("pm25", "PM2.5"),
        ("pm10", "PM10"),
        ("carbon_monoxide", "Carbon Monoxide"),
        ("nitrogen_dioxide", "Nitrogen Dioxide"),
        ("sulphur_dioxide", "Sulphur Dioxide"),
        ("ozone", "Ozone"),
    ]:
        value = pollutants[field]

        if value is None:
            print(f"{label}: unavailable")
        else:
            api_field = {
                "pm25": "pm2_5",
                "pm10": "pm10",
            }.get(field, field)

            print(
                f"{label}: {value} "
                f"{units.get(api_field, '')}"
            )

    print(f"\nTotal stored readings: {count}")
    print(f"Database: {DB_PATH}")


if __name__ == "__main__":
    main()
