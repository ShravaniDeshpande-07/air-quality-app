import httpx

URL = "https://air-quality-api.open-meteo.com/v1/air-quality"

params = {
    "latitude": 18.5204,
    "longitude": 73.8567,
    "current": "pm2_5,pm10,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone",
    "timezone": "Asia/Kolkata",
}



def main():
    try:
        response = httpx.get(URL, params=params, timeout=30.0)
        response.raise_for_status()
        data = response.json()

        current = data["current"]
        units = data["current_units"]

        print("\nPune Air Quality")
        print(f"Time: {current['time']} ({data['timezone']})")

        pollutants = [
            ("pm2_5", "PM2.5"),
            ("pm10", "PM10"),
            ("carbon_monoxide", "Carbon Monoxide"),
            ("nitrogen_dioxide", "Nitrogen Dioxide"),
            ("sulphur_dioxide", "Sulphur Dioxide"),
            ("ozone", "Ozone"),
        ]

        for field, label in pollutants:
            value = current.get(field)

            if value is None:
                print(f"{label}: unavailable")
            else:
                print(f"{label}: {value} {units.get(field, '')}")

        print("\nSource: Open-Meteo / CAMS")
        print("Model-derived estimates, not local sensor readings.")

    except httpx.HTTPStatusError as error:
        print(f"API error: HTTP {error.response.status_code}")
        print(error.response.text)

    except httpx.RequestError as error:
        print(f"Could not connect to the API: {error}")

    except (KeyError, ValueError) as error:
        print(f"Unexpected API response: {error}")


if __name__ == "__main__":
    main()
