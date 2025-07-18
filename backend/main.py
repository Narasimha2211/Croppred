from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from motor.motor_asyncio import AsyncIOMotorClient
from datetime import datetime
import random
import os

app = FastAPI(title="CropPred API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database connection
MONGODB_URL = os.getenv("MONGODB_URL", "mongodb://localhost:27017")
client = AsyncIOMotorClient(MONGODB_URL)
db = client.croppred

# Pydantic models
class PredictionRequest(BaseModel):
    n: float
    p: float
    k: float
    temperature: float
    humidity: float
    ph: float
    rainfall: float
    location: Optional[str] = None
    acres: float
    phone_number: Optional[str] = None
    notification_preference: Optional[str] = "no"
    selected_crops: List[str]

class YieldData(BaseModel):
    yield_per_acre: float
    revenue_per_acre: float
    estimated_cost: float
    profit_per_acre: float
    total_yield: float
    total_revenue: float
    total_cost: float
    total_profit: float
    acres: float

class CropPrediction(BaseModel):
    crop: str
    confidence: float
    season: str
    growth_period: str
    water_need: str
    soil_type: str
    yield_data: YieldData
    tips: List[str]

class SoilAnalysis(BaseModel):
    nitrogen_level: str
    phosphorus_level: str
    potassium_level: str
    ph_level: str
    overall_rating: str

class StateInfo(BaseModel):
    climate: str
    annual_rainfall: str
    major_crops: List[str]

class PredictionResponse(BaseModel):
    predictions: List[CropPrediction]
    soil_analysis: SoilAnalysis
    state_info: Optional[StateInfo] = None

# Comprehensive crop data
CROP_DATA = {
    'Rice': {
        'season': 'Kharif',
        'growth_period': '120-150 days',
        'water_need': 'High',
        'soil_type': 'Clay, Loam',
        'base_yield': 5.5,  # tonnes per acre
        'price_per_kg': 25,
        'cost_per_acre': 35000,
        'tips': [
            'Maintain water level of 2-5 cm during growing season',
            'Apply nitrogen fertilizer in split doses',
            'Monitor for blast disease and brown planthopper',
            'Harvest when 80% of grains turn golden yellow'
        ]
    },
    'Wheat': {
        'season': 'Rabi',
        'growth_period': '120-140 days',
        'water_need': 'Medium',
        'soil_type': 'Loam, Clay Loam',
        'base_yield': 4.2,
        'price_per_kg': 22,
        'cost_per_acre': 30000,
        'tips': [
            'Sow seeds at 2-3 cm depth for optimal germination',
            'Apply phosphorus fertilizer at sowing time',
            'Monitor for rust diseases and aphids',
            'Harvest when moisture content is 12-14%'
        ]
    },
    'Maize': {
        'season': 'Kharif/Rabi',
        'growth_period': '90-120 days',
        'water_need': 'Medium',
        'soil_type': 'Well-drained Loam',
        'base_yield': 6.8,
        'price_per_kg': 20,
        'cost_per_acre': 25000,
        'tips': [
            'Maintain adequate moisture during tasseling stage',
            'Apply nitrogen fertilizer in 2-3 split doses',
            'Monitor for stem borer and fall armyworm',
            'Harvest when kernels reach physiological maturity'
        ]
    },
    'Cotton': {
        'season': 'Kharif',
        'growth_period': '180-200 days',
        'water_need': 'Medium',
        'soil_type': 'Black Cotton Soil',
        'base_yield': 2.5,
        'price_per_kg': 55,
        'cost_per_acre': 45000,
        'tips': [
            'Maintain soil moisture during flowering and boll formation',
            'Apply potassium fertilizer for better fiber quality',
            'Monitor for bollworm and whitefly',
            'Pick cotton when bolls are fully opened'
        ]
    },
    'Sugarcane': {
        'season': 'Year-round',
        'growth_period': '300-365 days',
        'water_need': 'High',
        'soil_type': 'Deep Loam',
        'base_yield': 65.0,
        'price_per_kg': 3.5,
        'cost_per_acre': 60000,
        'tips': [
            'Maintain consistent moisture throughout growing season',
            'Apply heavy doses of nitrogen and potassium',
            'Monitor for red rot and smut diseases',
            'Harvest when sugar content reaches 18-20%'
        ]
    },
    'Jute': {
        'season': 'Kharif',
        'growth_period': '120-150 days',
        'water_need': 'High',
        'soil_type': 'Alluvial Soil',
        'base_yield': 3.2,
        'price_per_kg': 35,
        'cost_per_acre': 28000,
        'tips': [
            'Maintain high humidity and moisture levels',
            'Apply nitrogen fertilizer for better fiber quality',
            'Monitor for stem weevil and semilooper',
            'Harvest when plants start flowering'
        ]
    },
    'Groundnut': {
        'season': 'Kharif/Rabi',
        'growth_period': '90-120 days',
        'water_need': 'Low-Medium',
        'soil_type': 'Sandy Loam',
        'base_yield': 2.8,
        'price_per_kg': 50,
        'cost_per_acre': 22000,
        'tips': [
            'Avoid waterlogging during pod development',
            'Apply gypsum for better pod filling',
            'Monitor for leaf spot and rust diseases',
            'Harvest when pods are fully mature'
        ]
    },
    'Barley': {
        'season': 'Rabi',
        'growth_period': '100-120 days',
        'water_need': 'Low',
        'soil_type': 'Light Loam',
        'base_yield': 3.5,
        'price_per_kg': 18,
        'cost_per_acre': 20000,
        'tips': [
            'Tolerates drought better than wheat',
            'Apply phosphorus fertilizer at sowing',
            'Monitor for yellow rust and powdery mildew',
            'Harvest when grains are hard and golden'
        ]
    },
    'Chickpea': {
        'season': 'Rabi',
        'growth_period': '90-120 days',
        'water_need': 'Low',
        'soil_type': 'Clay Loam',
        'base_yield': 2.2,
        'price_per_kg': 60,
        'cost_per_acre': 18000,
        'tips': [
            'Avoid excessive moisture during flowering',
            'Inoculate seeds with rhizobium bacteria',
            'Monitor for wilt and pod borer',
            'Harvest when pods turn brown and dry'
        ]
    },
    'Lentil': {
        'season': 'Rabi',
        'growth_period': '95-110 days',
        'water_need': 'Low',
        'soil_type': 'Well-drained Loam',
        'base_yield': 1.8,
        'price_per_kg': 70,
        'cost_per_acre': 15000,
        'tips': [
            'Requires well-drained soil to prevent root rot',
            'Apply phosphorus and potassium fertilizers',
            'Monitor for rust and aphids',
            'Harvest when pods are dry and rattle'
        ]
    }
}

# State information
STATE_INFO = {
    'Andhra Pradesh': {
        'climate': 'Tropical',
        'annual_rainfall': '900-1200 mm',
        'major_crops': ['Rice', 'Cotton', 'Sugarcane', 'Groundnut']
    },
    'Karnataka': {
        'climate': 'Tropical/Subtropical',
        'annual_rainfall': '600-3000 mm',
        'major_crops': ['Rice', 'Cotton', 'Sugarcane', 'Maize']
    },
    'Tamil Nadu': {
        'climate': 'Tropical',
        'annual_rainfall': '800-1200 mm',
        'major_crops': ['Rice', 'Cotton', 'Sugarcane', 'Groundnut']
    },
    'Maharashtra': {
        'climate': 'Tropical/Subtropical',
        'annual_rainfall': '400-3000 mm',
        'major_crops': ['Cotton', 'Sugarcane', 'Wheat', 'Rice']
    },
    'Punjab': {
        'climate': 'Continental',
        'annual_rainfall': '300-700 mm',
        'major_crops': ['Wheat', 'Rice', 'Maize', 'Cotton']
    },
    'Uttar Pradesh': {
        'climate': 'Subtropical',
        'annual_rainfall': '600-1200 mm',
        'major_crops': ['Wheat', 'Rice', 'Sugarcane', 'Maize']
    },
    'West Bengal': {
        'climate': 'Tropical',
        'annual_rainfall': '1200-1800 mm',
        'major_crops': ['Rice', 'Jute', 'Wheat', 'Maize']
    },
    'Rajasthan': {
        'climate': 'Arid/Semi-arid',
        'annual_rainfall': '100-600 mm',
        'major_crops': ['Wheat', 'Barley', 'Maize', 'Cotton']
    }
}

def analyze_soil_conditions(n, p, k, ph):
    """Analyze soil conditions based on NPK and pH values"""
    
    def get_nutrient_level(value, optimal_range):
        if optimal_range[0] <= value <= optimal_range[1]:
            return "Optimal"
        elif value < optimal_range[0]:
            return "Low"
        else:
            return "High"
    
    # Optimal ranges for different nutrients
    nitrogen_level = get_nutrient_level(n, (40, 80))
    phosphorus_level = get_nutrient_level(p, (25, 55))
    potassium_level = get_nutrient_level(k, (35, 75))
    
    # pH level analysis
    if 6.0 <= ph <= 7.5:
        ph_level = "Optimal"
    elif ph < 6.0:
        ph_level = "Acidic"
    else:
        ph_level = "Alkaline"
    
    # Overall rating
    optimal_count = sum([
        nitrogen_level == "Optimal",
        phosphorus_level == "Optimal", 
        potassium_level == "Optimal",
        ph_level == "Optimal"
    ])
    
    if optimal_count >= 3:
        overall_rating = "Excellent"
    elif optimal_count >= 2:
        overall_rating = "Good"
    elif optimal_count >= 1:
        overall_rating = "Average"
    else:
        overall_rating = "Poor"
    
    return SoilAnalysis(
        nitrogen_level=nitrogen_level,
        phosphorus_level=phosphorus_level,
        potassium_level=potassium_level,
        ph_level=ph_level,
        overall_rating=overall_rating
    )

def calculate_crop_suitability(crop_name, n, p, k, ph, temperature, humidity, rainfall):
    """Calculate crop suitability based on environmental conditions"""
    
    # Base confidence score
    confidence = 70.0
    
    # Adjust based on NPK levels
    if crop_name in ['Rice', 'Wheat', 'Maize']:
        if n >= 50:
            confidence += 10
        if p >= 30:
            confidence += 5
        if k >= 40:
            confidence += 5
    
    # Adjust based on pH
    if 6.0 <= ph <= 7.5:
        confidence += 10
    elif ph < 5.5 or ph > 8.5:
        confidence -= 15
    
    # Adjust based on temperature
    if crop_name in ['Rice', 'Cotton', 'Sugarcane']:
        if 25 <= temperature <= 35:
            confidence += 10
        elif temperature < 15 or temperature > 40:
            confidence -= 20
    elif crop_name in ['Wheat', 'Barley', 'Chickpea']:
        if 15 <= temperature <= 25:
            confidence += 10
        elif temperature > 30:
            confidence -= 15
    
    # Adjust based on rainfall
    if crop_name in ['Rice', 'Jute', 'Sugarcane']:
        if rainfall >= 150:
            confidence += 10
        elif rainfall < 100:
            confidence -= 20
    elif crop_name in ['Wheat', 'Barley', 'Groundnut']:
        if 50 <= rainfall <= 150:
            confidence += 10
        elif rainfall > 200:
            confidence -= 10
    
    # Adjust based on humidity
    if crop_name in ['Rice', 'Jute']:
        if humidity >= 70:
            confidence += 5
    elif crop_name in ['Cotton', 'Groundnut']:
        if humidity <= 70:
            confidence += 5
    
    return min(95, max(30, confidence))

def calculate_yield_and_economics(crop_name, base_conditions, acres, confidence):
    """Calculate yield and economic data for a crop based on acres"""
    
    crop_info = CROP_DATA[crop_name]
    
    # Adjust yield based on confidence
    yield_multiplier = confidence / 100
    yield_per_acre = crop_info['base_yield'] * yield_multiplier
    
    # Add some randomness for realistic variation
    yield_per_acre *= random.uniform(0.85, 1.15)
    
    # Calculate economics based on acres
    total_yield = yield_per_acre * acres
    revenue_per_acre = yield_per_acre * 1000 * crop_info['price_per_kg']  # Convert tonnes to kg
    total_revenue = revenue_per_acre * acres
    cost_per_acre = crop_info['cost_per_acre']
    total_cost = cost_per_acre * acres
    profit_per_acre = revenue_per_acre - cost_per_acre
    total_profit = profit_per_acre * acres
    
    return YieldData(
        yield_per_acre=round(yield_per_acre, 2),
        revenue_per_acre=round(revenue_per_acre, 2),
        estimated_cost=round(cost_per_acre, 2),
        profit_per_acre=round(profit_per_acre, 2),
        total_yield=round(total_yield, 2),
        total_revenue=round(total_revenue, 2),
        total_cost=round(total_cost, 2),
        total_profit=round(total_profit, 2),
        acres=acres
    )

@app.post("/predict", response_model=PredictionResponse)
async def predict_crops(request: PredictionRequest):
    """
    Predict crop suitability and store in MongoDB
    """
    try:
        print(f"Received prediction request for {request.acres} acres")
        
        # Analyze soil conditions
        soil_analysis = analyze_soil_conditions(request.n, request.p, request.k, request.ph)
        
        # Get state information
        state_info = None
        if request.location and request.location in STATE_INFO:
            state_data = STATE_INFO[request.location]
            state_info = StateInfo(**state_data)
        
        # Generate predictions for selected crops
        predictions = []
        
        for crop_name in request.selected_crops:
            if crop_name in CROP_DATA:
                # Calculate suitability
                confidence = calculate_crop_suitability(
                    crop_name, request.n, request.p, request.k, request.ph,
                    request.temperature, request.humidity, request.rainfall
                )
                
                # Get crop information
                crop_info = CROP_DATA[crop_name]
                
                # Calculate yield and economics based on acres
                yield_data = calculate_yield_and_economics(
                    crop_name, request, request.acres, confidence
                )
                
                prediction = CropPrediction(
                    crop=crop_name,
                    confidence=round(confidence, 1),
                    season=crop_info['season'],
                    growth_period=crop_info['growth_period'],
                    water_need=crop_info['water_need'],
                    soil_type=crop_info['soil_type'],
                    yield_data=yield_data,
                    tips=crop_info['tips']
                )
                
                predictions.append(prediction)
        
        # Sort predictions by confidence
        predictions.sort(key=lambda x: x.confidence, reverse=True)
        
        # FIXED: Store prediction in MongoDB with proper structure
        prediction_record = {
            "input_data": {
                "n": request.n,
                "p": request.p,
                "k": request.k,
                "temperature": request.temperature,
                "humidity": request.humidity,
                "ph": request.ph,
                "rainfall": request.rainfall,
                "location": request.location,
                "acres": request.acres,
                "phone_number": request.phone_number,
                "notification_preference": request.notification_preference,
                "selected_crops": request.selected_crops
            },
            "predictions": [
                {
                    "crop": p.crop,
                    "confidence": p.confidence,
                    "season": p.season,
                    "growth_period": p.growth_period,
                    "water_need": p.water_need,
                    "soil_type": p.soil_type,
                    "yield_data": {
                        "yield_per_acre": p.yield_data.yield_per_acre,
                        "revenue_per_acre": p.yield_data.revenue_per_acre,
                        "estimated_cost": p.yield_data.estimated_cost,
                        "profit_per_acre": p.yield_data.profit_per_acre,
                        "total_yield": p.yield_data.total_yield,
                        "total_revenue": p.yield_data.total_revenue,
                        "total_cost": p.yield_data.total_cost,
                        "total_profit": p.yield_data.total_profit,
                        "acres": p.yield_data.acres
                    },
                    "tips": p.tips
                } for p in predictions
            ],
            "soil_analysis": {
                "nitrogen_level": soil_analysis.nitrogen_level,
                "phosphorus_level": soil_analysis.phosphorus_level,
                "potassium_level": soil_analysis.potassium_level,
                "ph_level": soil_analysis.ph_level,
                "overall_rating": soil_analysis.overall_rating
            },
            "state_info": state_info.dict() if state_info else None,
            "created_at": datetime.utcnow(),
            "timestamp": datetime.utcnow().isoformat()
        }
        
        # Insert into MongoDB
        result = await db.predictions.insert_one(prediction_record)
        print(f"Prediction stored in MongoDB with ID: {result.inserted_id}")
        
        # Send SMS notification if requested
        if request.phone_number and request.notification_preference == "yes":
            print(f"SMS notification would be sent to: {request.phone_number}")
        
        return PredictionResponse(
            predictions=predictions,
            soil_analysis=soil_analysis,
            state_info=state_info
        )
        
    except Exception as e:
        print(f"Prediction error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")

@app.get("/predictions/history")
async def get_prediction_history(limit: int = 10):
    """Get recent prediction history from MongoDB"""
    try:
        predictions = []
        async for prediction in db.predictions.find().sort("created_at", -1).limit(limit):
            prediction["_id"] = str(prediction["_id"])
            predictions.append(prediction)
        
        return {"predictions": predictions, "total": len(predictions)}
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch predictions: {str(e)}")

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "timestamp": datetime.utcnow()}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
