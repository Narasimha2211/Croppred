from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from models.farming_guide import CropGuide, FertilizerSchedule, GrowthStage, PestControl, DiseaseControl
from pydantic import BaseModel
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
import os

router = APIRouter()

# Pydantic models
class FertilizerResponse(BaseModel):
    fertilizer_name: str
    quantity: str
    timing: str
    stage: str

class GrowthStageResponse(BaseModel):
    stage_name: str
    duration: str
    description: str
    care_instructions: str
    stage_order: int

class PestResponse(BaseModel):
    pest_name: str
    symptoms: str
    control_method: str

class DiseaseResponse(BaseModel):
    disease_name: str
    symptoms: str
    control_method: str

class CropGuideResponse(BaseModel):
    id: int
    name: str
    category: str
    season: str
    duration: str
    image: str
    introduction: str
    temperature_range: str
    humidity_range: str
    rainfall_range: str
    sunlight_hours: str
    soil_type: str
    ph_range: str
    drainage_requirement: str
    soil_depth: str
    irrigation_method: str
    irrigation_frequency: str
    water_requirement: str
    critical_irrigation_stages: List[str]
    harvest_indicators: List[str]
    harvest_method: str
    post_harvest_care: str
    expected_yield: str
    cost_per_hectare: str
    expected_price: str
    profit_per_hectare: str
    market_demand: str

class CompleteCropGuideResponse(BaseModel):
    crop: CropGuideResponse
    fertilizers: List[FertilizerResponse]
    growth_stages: List[GrowthStageResponse]
    pests: List[PestResponse]
    diseases: List[DiseaseResponse]

# Database URL - you can modify this according to your database setup
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./farming_guide.db")

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/crops", response_model=List[CropGuideResponse])
def get_all_crops(
    category: Optional[str] = None,
    season: Optional[str] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db)
):
    """Get all crops with optional filtering"""
    query = db.query(CropGuide)
    
    if category and category != "all":
        query = query.filter(CropGuide.category == category)
    
    if season and season != "all":
        query = query.filter(CropGuide.season == season)
    
    if search:
        query = query.filter(CropGuide.name.ilike(f"%{search}%"))
    
    crops = query.all()
    return crops

@router.get("/crop/{crop_name}", response_model=CompleteCropGuideResponse)
def get_crop_guide(crop_name: str, db: Session = Depends(get_db)):
    """Get complete guide for a specific crop"""
    crop = db.query(CropGuide).filter(CropGuide.name == crop_name).first()
    
    if not crop:
        raise HTTPException(status_code=404, detail="Crop not found")
    
    # Get related data
    fertilizers = db.query(FertilizerSchedule).filter(FertilizerSchedule.crop_id == crop.id).all()
    growth_stages = db.query(GrowthStage).filter(GrowthStage.crop_id == crop.id).order_by(GrowthStage.stage_order).all()
    pests = db.query(PestControl).filter(PestControl.crop_id == crop.id).all()
    diseases = db.query(DiseaseControl).filter(DiseaseControl.crop_id == crop.id).all()
    
    return {
        "crop": crop,
        "fertilizers": fertilizers,
        "growth_stages": growth_stages,
        "pests": pests,
        "diseases": diseases
    }

@router.get("/categories")
def get_categories(db: Session = Depends(get_db)):
    """Get all available crop categories"""
    categories = db.query(CropGuide.category).distinct().all()
    return [cat[0] for cat in categories]

@router.get("/seasons")
def get_seasons(db: Session = Depends(get_db)):
    """Get all available seasons"""
    seasons = db.query(CropGuide.season).distinct().all()
    return [season[0] for season in seasons]