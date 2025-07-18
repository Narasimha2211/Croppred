from fastapi import APIRouter
import json

router = APIRouter()

# Load state-wise crop data
STATE_CROP_DATA = {
    "AP": {"probability": 85, "crops": ["Rice", "Cotton", "Groundnut"]},
    "TN": {"probability": 80, "crops": ["Rice", "Sugarcane", "Cotton"]},
    "KA": {"probability": 75, "crops": ["Ragi", "Coffee", "Sugarcane"]},
    "KL": {"probability": 90, "crops": ["Rice", "Coconut", "Rubber"]},
    "MH": {"probability": 70, "crops": ["Cotton", "Jowar", "Sugarcane"]},
    "GJ": {"probability": 75, "crops": ["Cotton", "Groundnut", "Wheat"]},
    "MP": {"probability": 80, "crops": ["Soybean", "Wheat", "Rice"]},
    "UP": {"probability": 85, "crops": ["Wheat", "Sugarcane", "Rice"]},
    "PB": {"probability": 90, "crops": ["Wheat", "Rice", "Cotton"]},
    "HR": {"probability": 85, "crops": ["Wheat", "Rice", "Sugarcane"]},
    "RJ": {"probability": 65, "crops": ["Bajra", "Wheat", "Cotton"]},
    "BR": {"probability": 80, "crops": ["Rice", "Wheat", "Maize"]},
    "WB": {"probability": 85, "crops": ["Rice", "Jute", "Tea"]},
    "OR": {"probability": 75, "crops": ["Rice", "Sugarcane", "Jute"]},
    "AS": {"probability": 80, "crops": ["Tea", "Rice", "Jute"]},
    "JH": {"probability": 70, "crops": ["Rice", "Maize", "Pulses"]},
    "CT": {"probability": 75, "crops": ["Rice", "Maize", "Pulses"]},
    "TG": {"probability": 80, "crops": ["Cotton", "Rice", "Maize"]}
}

@router.get("/state-crops")
async def get_state_crops():
    """
    Get crop probability and main crops for each state
    """
    return STATE_CROP_DATA
