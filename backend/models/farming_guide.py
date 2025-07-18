from sqlalchemy import Column, Integer, String, Text, JSON, ForeignKey, Float
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import relationship

Base = declarative_base()

class CropGuide(Base):
    __tablename__ = "crop_guides"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), unique=True, index=True)
    category = Column(String(50))
    season = Column(String(50))
    duration = Column(String(50))
    image = Column(String(10))
    introduction = Column(Text)
    
    # Climate requirements
    temperature_range = Column(String(50))
    humidity_range = Column(String(50))
    rainfall_range = Column(String(50))
    sunlight_hours = Column(String(50))
    
    # Soil requirements
    soil_type = Column(String(200))
    ph_range = Column(String(50))
    drainage_requirement = Column(String(100))
    soil_depth = Column(String(50))
    
    # Irrigation
    irrigation_method = Column(String(100))
    irrigation_frequency = Column(String(100))
    water_requirement = Column(String(100))
    critical_irrigation_stages = Column(JSON)
    
    # Harvest
    harvest_indicators = Column(JSON)
    harvest_method = Column(String(200))
    post_harvest_care = Column(Text)
    expected_yield = Column(String(100))
    
    # Economics
    cost_per_hectare = Column(String(50))
    expected_price = Column(String(50))
    profit_per_hectare = Column(String(50))
    market_demand = Column(String(100))
    
    # Relationships
    fertilizers = relationship("FertilizerSchedule", back_populates="crop")
    growth_stages = relationship("GrowthStage", back_populates="crop")
    pests = relationship("PestControl", back_populates="crop")
    diseases = relationship("DiseaseControl", back_populates="crop")

class FertilizerSchedule(Base):
    __tablename__ = "fertilizer_schedules"
    
    id = Column(Integer, primary_key=True, index=True)
    crop_id = Column(Integer, ForeignKey("crop_guides.id"))
    fertilizer_name = Column(String(100))
    quantity = Column(String(50))
    timing = Column(String(200))
    stage = Column(String(50))  # 'pre_planting' or 'growing'
    
    crop = relationship("CropGuide", back_populates="fertilizers")

class GrowthStage(Base):
    __tablename__ = "growth_stages"
    
    id = Column(Integer, primary_key=True, index=True)
    crop_id = Column(Integer, ForeignKey("crop_guides.id"))
    stage_name = Column(String(100))
    duration = Column(String(50))
    description = Column(Text)
    care_instructions = Column(Text)
    stage_order = Column(Integer)
    
    crop = relationship("CropGuide", back_populates="growth_stages")

class PestControl(Base):
    __tablename__ = "pest_controls"
    
    id = Column(Integer, primary_key=True, index=True)
    crop_id = Column(Integer, ForeignKey("crop_guides.id"))
    pest_name = Column(String(100))
    symptoms = Column(Text)
    control_method = Column(Text)
    
    crop = relationship("CropGuide", back_populates="pests")

class DiseaseControl(Base):
    __tablename__ = "disease_controls"
    
    id = Column(Integer, primary_key=True, index=True)
    crop_id = Column(Integer, ForeignKey("crop_guides.id"))
    disease_name = Column(String(100))
    symptoms = Column(Text)
    control_method = Column(Text)
    
    crop = relationship("CropGuide", back_populates="diseases")