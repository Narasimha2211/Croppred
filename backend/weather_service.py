import os
import requests
import logging
from typing import Dict, Optional
from datetime import datetime

try:
    from dotenv import load_dotenv
    load_dotenv()
except ImportError:
    pass

logger = logging.getLogger(__name__)

class WeatherService:
    def __init__(self):
        self.api_key = os.getenv("OPENWEATHER_API_KEY", "")
        self.base_url = "https://api.openweathermap.org/data/2.5"
        
    def get_weather_data(self, city: str) -> Dict:
        """Fetch weather data from OpenWeatherMap API"""
        try:
            # Current weather
            current_url = f"{self.base_url}/weather"
            params = {
                'q': city,
                'appid': self.api_key,
                'units': 'metric'
            }
            
            response = requests.get(current_url, params=params, timeout=10)
            response.raise_for_status()
            
            data = response.json()
            
            # Process weather data
            weather_info = {
                'city': data['name'],
                'country': data['sys']['country'],
                'temperature': round(data['main']['temp'], 1),
                'feels_like': round(data['main']['feels_like'], 1),
                'humidity': data['main']['humidity'],
                'pressure': data['main']['pressure'],
                'wind_speed': round(data['wind']['speed'] * 3.6, 1),  # Convert m/s to km/h
                'wind_direction': data['wind'].get('deg', 0),
                'visibility': data.get('visibility', 0) / 1000,  # Convert to km
                'weather': data['weather'][0]['main'],
                'description': data['weather'][0]['description'].title(),
                'icon': data['weather'][0]['icon'],
                'clouds': data['clouds']['all'],
                'timestamp': datetime.now().isoformat(),
                'status': 'success'
            }
            
            # Add farming conditions
            farming_conditions = self._analyze_farming_conditions(weather_info)
            weather_info['farming_conditions'] = farming_conditions
            
            return weather_info
            
        except requests.exceptions.RequestException as e:
            logger.error(f"Weather API error for {city}: {str(e)}")
            return {
                'status': 'error',
                'message': f'Failed to fetch weather data for {city}',
                'city': city
            }
        except Exception as e:
            logger.error(f"Unexpected error: {str(e)}")
            return {
                'status': 'error',
                'message': 'Weather service temporarily unavailable',
                'city': city
            }
    
    def _analyze_farming_conditions(self, weather_data: Dict) -> Dict:
        """Analyze weather conditions for farming recommendations"""
        temp = weather_data['temperature']
        humidity = weather_data['humidity']
        wind_speed = weather_data['wind_speed']
        weather_main = weather_data['weather']
        
        conditions = {
            'overall': 'favorable',
            'irrigation_advice': '',
            'sowing_conditions': '',
            'harvesting_conditions': '',
            'pest_disease_risk': '',
            'recommendations': [],
            'risk_factors': []
        }
        
        # Temperature analysis
        if temp < 10:
            conditions['overall'] = 'unfavorable'
            conditions['risk_factors'].append('Very cold temperatures - risk of frost damage')
            conditions['recommendations'].append('Cover crops and protect from frost')
        elif 10 <= temp <= 15:
            conditions['sowing_conditions'] = 'Good for cool season crops (wheat, barley, peas)'
            conditions['recommendations'].append('Ideal time for Rabi crop sowing')
        elif 16 <= temp <= 25:
            conditions['sowing_conditions'] = 'Excellent for most crops'
            conditions['recommendations'].append('Perfect temperature for seed germination')
        elif 26 <= temp <= 35:
            conditions['sowing_conditions'] = 'Good for warm season crops (rice, cotton, maize)'
            conditions['recommendations'].append('Suitable for Kharif crop cultivation')
        else:
            conditions['overall'] = 'caution'
            conditions['risk_factors'].append('High temperature - heat stress possible')
            conditions['recommendations'].append('Provide shade and increase irrigation')
        
        # Humidity analysis
        if humidity < 40:
            conditions['irrigation_advice'] = 'Increase irrigation frequency - low humidity'
            conditions['recommendations'].append('Mulching recommended to retain moisture')
        elif 40 <= humidity <= 70:
            conditions['irrigation_advice'] = 'Normal irrigation schedule'
        else:
            conditions['pest_disease_risk'] = 'High humidity - increased fungal disease risk'
            conditions['recommendations'].append('Ensure proper ventilation and drainage')
        
        # Weather-specific advice
        if weather_main == 'Rain':
            conditions['irrigation_advice'] = 'Reduce or skip irrigation today'
            conditions['harvesting_conditions'] = 'Delay harvesting until weather clears'
            conditions['recommendations'].append('Check for waterlogging in fields')
        elif weather_main == 'Clear':
            conditions['sowing_conditions'] = 'Excellent conditions for sowing'
            conditions['harvesting_conditions'] = 'Good conditions for harvesting'
        elif weather_main == 'Clouds':
            conditions['sowing_conditions'] = 'Good conditions for sowing'
            conditions['recommendations'].append('Cloudy weather reduces heat stress')
        
        # Wind analysis
        if wind_speed > 25:
            conditions['risk_factors'].append('High wind speed - risk of crop damage')
            conditions['recommendations'].append('Provide windbreaks for sensitive crops')
        
        # Seasonal recommendations
        current_month = datetime.now().month
        if current_month in [6, 7, 8, 9]:  # Monsoon season
            conditions['recommendations'].append('Kharif season - good for rice, cotton, sugarcane')
        elif current_month in [10, 11, 12, 1, 2, 3]:  # Winter season
            conditions['recommendations'].append('Rabi season - ideal for wheat, barley, mustard')
        else:  # Summer season
            conditions['recommendations'].append('Summer season - focus on irrigation management')
        
        return conditions

# Create global instance
weather_service = WeatherService()