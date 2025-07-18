import os
from twilio.rest import Client
import json
from typing import Dict, Any
from datetime import datetime

# Twilio configuration
TWILIO_ACCOUNT_SID = "your_account_sid"  # Replace with your Twilio Account SID
TWILIO_AUTH_TOKEN = "your_auth_token"    # Replace with your Twilio Auth Token
TWILIO_PHONE_NUMBER = "your_twilio_number"  # Replace with your Twilio phone number

client = Client(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN)

def format_weather_message(weather_data: Dict[str, Any]) -> str:
    """Format weather data into a readable message"""
    return f"""Weather Update:
Temperature: {weather_data['temperature']}°C
Humidity: {weather_data['humidity']}%
Conditions: {weather_data['description']}
Rainfall Chance: {weather_data['rainfall_chance']}%
Farming Conditions: {weather_data['farming_conditions']['overall']}

{weather_data['farming_conditions']['irrigation_advice']}

Risk Factors:
{', '.join(weather_data['farming_conditions']['risk_factors'])}"""

def format_crop_message(prediction_data: Dict[str, Any]) -> str:
    """Format crop prediction data into a readable message"""
    top_crop = prediction_data['predictions'][0]
    
    message = f"""Crop Recommendation Update:

Top Recommended Crop: {top_crop['crop']}
Confidence: {top_crop['confidence']}%

Key Growing Tips:
"""
    
    for tip in top_crop['tips'][:3]:  # Include top 3 tips
        message += f"- {tip}\n"
        
    message += f"\nSoil Analysis:\n"
    for analysis in prediction_data.get('soil_analysis', [])[:2]:
        message += f"- {analysis}\n"
        
    return message

async def send_notification(phone_number: str, message: str) -> bool:
    """Send SMS notification using Twilio"""
    try:
        message = client.messages.create(
            body=message,
            from_=TWILIO_PHONE_NUMBER,
            to=phone_number
        )
        return True
    except Exception as e:
        print(f"Error sending notification: {str(e)}")
        return False

async def send_weather_notification(phone_number: str, weather_data: Dict[str, Any]) -> bool:
    """Send weather notification"""
    message = format_weather_message(weather_data)
    return await send_notification(phone_number, message)

async def send_crop_notification(phone_number: str, prediction_data: Dict[str, Any]) -> bool:
    """Send crop prediction notification"""
    message = format_crop_message(prediction_data)
    return await send_notification(phone_number, message)

def should_send_notification(user_preferences: Dict[str, Any], notification_type: str) -> bool:
    """Check if notification should be sent based on user preferences"""
    if not user_preferences:
        return False
        
    # Check notification frequency
    last_sent = user_preferences.get(f'last_{notification_type}_notification')
    if last_sent:
        last_sent = datetime.fromisoformat(last_sent)
        hours_diff = (datetime.now() - last_sent).total_seconds() / 3600
        
        if notification_type == 'weather' and hours_diff < 12:  # Weather updates every 12 hours
            return False
        elif notification_type == 'crop' and hours_diff < 24:  # Crop updates every 24 hours
            return False
            
    return user_preferences.get(f'{notification_type}_notifications_enabled', True)
