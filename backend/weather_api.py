import os
import requests
from typing import Dict, Any
import logging
from fastapi import HTTPException

# Weather API configuration
try:
    from dotenv import load_dotenv
    load_dotenv()
except ImportError:
    pass

OPENWEATHER_API_KEY = os.getenv("OPENWEATHER_API_KEY", "")
OPENWEATHER_BASE_URL = "http://api.openweathermap.org/data/2.5"

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def get_weather_data(city: str) -> Dict[str, Any]:
    """
    Fetch weather data from OpenWeatherMap API
    """
    try:
        params = {
            "q": f"{city},IN",  # Specify India
            "appid": OPENWEATHER_API_KEY,
            "units": "metric"
        }
        response = requests.get(f"{OPENWEATHER_BASE_URL}/weather", params=params)
        response.raise_for_status()
        data = response.json()

        weather_data = {
            "temperature": round(data["main"]["temp"], 1),
            "humidity": data["main"]["humidity"],
            "description": data["weather"][0]["description"].capitalize(),
            "rainfall_chance": calculate_rain_probability(data),
            "wind_speed": round(data["wind"]["speed"] * 3.6, 1),  # Convert m/s to km/h
            "farming_conditions": get_farming_conditions(data)
        }
        return weather_data

    except requests.RequestException as e:
        logger.error(f"Error fetching weather data for {city}: {str(e)}")
        raise HTTPException(status_code=503, detail="Weather service unavailable")
    except KeyError as e:
        logger.error(f"Invalid data format received for {city}: {str(e)}")
        raise HTTPException(status_code=500, detail="Invalid weather data format")
    except Exception as e:
        logger.error(f"Unexpected error while fetching weather data: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

def calculate_rain_probability(data: Dict[str, Any]) -> float:
    """
    Calculate probability of rain based on weather conditions
    """
    try:
        if "rain" in data:
            return min(round(data["rain"].get("1h", 0) * 10), 100)
        elif "clouds" in data and "all" in data["clouds"]:
            return min(round(data["clouds"]["all"] * 0.8), 100)  # Cloud coverage as rain probability
        return 0
    except Exception:
        return 0

def get_farming_conditions(data: Dict[str, Any]) -> Dict[str, Any]:
    """
    Determine farming conditions based on weather parameters
    Returns detailed farming advice based on current weather conditions
    """
    try:
        temp = data["main"]["temp"]
        humidity = data["main"]["humidity"]
        wind_speed = data["wind"]["speed"]
        
        conditions = {
            "overall": "favorable",
            "irrigation_advice": "Normal irrigation schedule",
            "risk_factors": [],
            "recommendations": []
        }
        
        # Temperature analysis
        if temp < 10:
            conditions["overall"] = "unfavorable"
            conditions["risk_factors"].append("Low temperature")
            conditions["recommendations"].append("Consider protective measures for crops")
        elif temp > 35:
            conditions["overall"] = "caution"
            conditions["risk_factors"].append("High temperature")
            conditions["recommendations"].append("Ensure adequate irrigation")

        # Humidity analysis
        if humidity < 30:
            conditions["irrigation_advice"] = "Increase irrigation frequency"
            conditions["risk_factors"].append("Low humidity")
        elif humidity > 80:
            conditions["risk_factors"].append("High humidity")
            conditions["recommendations"].append("Monitor for fungal diseases")

        # Wind analysis
        if wind_speed > 10:
            conditions["risk_factors"].append("Strong winds")
            conditions["recommendations"].append("Consider wind protection measures")

        # Rain probability analysis
        rain_prob = calculate_rain_probability(data)
        if rain_prob > 70:
            conditions["irrigation_advice"] = "Delay irrigation due to high chance of rain"
            conditions["recommendations"].append("Prepare for rainfall")
        elif rain_prob < 20:
            conditions["irrigation_advice"] = "Regular irrigation recommended"

        # Ensure we have at least one recommendation
        if not conditions["recommendations"]:
            conditions["recommendations"].append("Monitor weather conditions regularly")

        return conditions
    
    except Exception as e:
        logger.error(f"Error analyzing farming conditions: {str(e)}")
        return {
            "overall": "unknown",
            "irrigation_advice": "Monitor weather conditions",
            "risk_factors": ["Weather data unavailable"],
            "recommendations": ["Check weather forecast regularly"]
        }
