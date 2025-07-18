from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from models.farming_guide import Base, CropGuide, FertilizerSchedule, GrowthStage, PestControl, DiseaseControl

# Database setup
SQLALCHEMY_DATABASE_URL = "sqlite:///./croppred.db"
engine = create_engine(SQLALCHEMY_DATABASE_URL)
Base.metadata.create_all(bind=engine)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def populate_farming_guide_data():
    db = SessionLocal()
    
    try:
        # Check if data already exists
        if db.query(CropGuide).count() > 0:
            print("Farming guide data already exists")
            return
        
        print("Populating farming guide data...")
        
        # Rice data
        rice = CropGuide(
            name="Rice",
            category="Cereal",
            season="Kharif",
            duration="120-150 days",
            image="🌾",
            introduction="Rice is one of the most important cereal crops in India, feeding more than half the world's population. It is primarily grown in the Kharif season.",
            temperature_range="20-35°C",
            humidity_range="80-95%",
            rainfall_range="150-300mm",
            sunlight_hours="6-8 hours daily",
            soil_type="Clay loam, alluvial soil",
            ph_range="5.5-7.0",
            drainage_requirement="Poor drainage acceptable (flooded fields)",
            soil_depth="15-25cm for transplanting",
            irrigation_method="Flood irrigation",
            irrigation_frequency="Continuous flooding with 2-5cm water depth",
            water_requirement="1200-2500mm total",
            critical_irrigation_stages=["Transplanting", "Tillering", "Panicle initiation", "Flowering"],
            harvest_indicators=["80% grains turn golden yellow", "Moisture content 20-25%", "Panicles bend downward"],
            harvest_method="Manual harvesting with sickle or mechanical harvester",
            post_harvest_care="Dry to 14% moisture content, store in gunny bags",
            expected_yield="2.5-4.5 tonnes/hectare",
            cost_per_hectare="₹45,000-60,000",
            expected_price="₹2,200-2,500/quintal",
            profit_per_hectare="₹25,000-40,000/hectare",
            market_demand="High - staple food crop"
        )
        db.add(rice)
        db.commit()
        db.refresh(rice)
        
        # Rice fertilizers
        rice_fertilizers = [
            FertilizerSchedule(crop_id=rice.id, fertilizer_name="Farmyard Manure", quantity="10-15 tonnes/hectare", timing="2-3 weeks before planting", stage="pre_planting"),
            FertilizerSchedule(crop_id=rice.id, fertilizer_name="Phosphorus (P2O5)", quantity="60-80 kg/hectare", timing="At the time of transplanting", stage="pre_planting"),
            FertilizerSchedule(crop_id=rice.id, fertilizer_name="Potassium (K2O)", quantity="40-60 kg/hectare", timing="At the time of transplanting", stage="pre_planting"),
            FertilizerSchedule(crop_id=rice.id, fertilizer_name="Nitrogen (Urea)", quantity="120-150 kg/hectare", timing="Split application: 50% at transplanting, 25% at tillering, 25% at panicle initiation", stage="growing"),
            FertilizerSchedule(crop_id=rice.id, fertilizer_name="Zinc Sulphate", quantity="25 kg/hectare", timing="If deficiency symptoms appear", stage="growing"),
        ]
        
        # Rice growth stages
        rice_stages = [
            GrowthStage(crop_id=rice.id, stage_name="Seed Treatment", duration="1-2 days", description="Treat seeds with fungicide and soak in water", care_instructions="Use carbendazim @ 2g/kg seeds", stage_order=1),
            GrowthStage(crop_id=rice.id, stage_name="Nursery", duration="25-30 days", description="Prepare seedlings in nursery beds", care_instructions="Maintain water level 2-3cm, apply nitrogen fertilizer", stage_order=2),
            GrowthStage(crop_id=rice.id, stage_name="Transplanting", duration="1-2 days", description="Transfer seedlings to main field", care_instructions="Maintain 2-3 seedlings per hill, spacing 20×15cm", stage_order=3),
            GrowthStage(crop_id=rice.id, stage_name="Tillering", duration="15-35 days", description="Plants develop multiple shoots", care_instructions="Maintain 2-5cm water level, apply nitrogen fertilizer", stage_order=4),
            GrowthStage(crop_id=rice.id, stage_name="Panicle Initiation", duration="35-65 days", description="Formation of rice panicles", care_instructions="Maintain 5-10cm water level, apply final nitrogen dose", stage_order=5),
            GrowthStage(crop_id=rice.id, stage_name="Flowering", duration="65-95 days", description="Rice flowers bloom", care_instructions="Maintain adequate water, avoid stress", stage_order=6),
            GrowthStage(crop_id=rice.id, stage_name="Grain Filling", duration="95-120 days", description="Grains develop and mature", care_instructions="Reduce water gradually, prepare for harvest", stage_order=7),
            GrowthStage(crop_id=rice.id, stage_name="Harvest", duration="120-150 days", description="Crop is ready for harvest", care_instructions="Harvest when 80% grains are golden yellow", stage_order=8),
        ]
        
        # Rice pests
        rice_pests = [
            PestControl(crop_id=rice.id, pest_name="Brown Plant Hopper", symptoms="Yellowing and drying of plants", control_method="Use resistant varieties, apply imidacloprid"),
            PestControl(crop_id=rice.id, pest_name="Stem Borer", symptoms="Dead hearts in vegetative stage", control_method="Use pheromone traps, apply cartap hydrochloride"),
            PestControl(crop_id=rice.id, pest_name="Leaf Folder", symptoms="Longitudinal folding of leaves", control_method="Apply chlorpyrifos or quinalphos"),
        ]
        
        # Rice diseases
        rice_diseases = [
            DiseaseControl(crop_id=rice.id, disease_name="Blast", symptoms="Diamond-shaped lesions on leaves", control_method="Use resistant varieties, apply tricyclazole"),
            DiseaseControl(crop_id=rice.id, disease_name="Bacterial Blight", symptoms="Water-soaked lesions on leaves", control_method="Use certified seeds, apply copper oxychloride"),
            DiseaseControl(crop_id=rice.id, disease_name="Sheath Blight", symptoms="Oval lesions on leaf sheaths", control_method="Proper spacing, apply propiconazole"),
        ]
        
        # Add all rice data to database
        db.add_all(rice_fertilizers + rice_stages + rice_pests + rice_diseases)
        
        # Wheat data
        wheat = CropGuide(
            name="Wheat",
            category="Cereal",
            season="Rabi",
            duration="120-140 days",
            image="🌾",
            introduction="Wheat is the second most important cereal crop in India after rice. It is primarily grown in the Rabi season and is a major source of food security.",
            temperature_range="12-25°C",
            humidity_range="55-70%",
            rainfall_range="50-100mm",
            sunlight_hours="7-8 hours daily",
            soil_type="Well-drained loamy soil",
            ph_range="6.0-7.5",
            drainage_requirement="Good drainage essential",
            soil_depth="15-20cm for sowing",
            irrigation_method="Furrow irrigation or sprinkler",
            irrigation_frequency="4-6 irrigations during crop season",
            water_requirement="400-650mm total",
            critical_irrigation_stages=["Crown root initiation", "Tillering", "Jointing", "Booting", "Grain filling"],
            harvest_indicators=["Grains are hard and golden", "Moisture content 20-25%", "Stems turn yellow"],
            harvest_method="Manual harvesting with sickle or combine harvester",
            post_harvest_care="Dry to 12% moisture content, store in gunny bags",
            expected_yield="1.8-3.2 tonnes/hectare",
            cost_per_hectare="₹35,000-45,000",
            expected_price="₹2,000-2,300/quintal",
            profit_per_hectare="₹20,000-35,000/hectare",
            market_demand="High - staple food crop"
        )
        db.add(wheat)
        db.commit()
        db.refresh(wheat)
        
        # Wheat fertilizers
        wheat_fertilizers = [
            FertilizerSchedule(crop_id=wheat.id, fertilizer_name="Farmyard Manure", quantity="8-10 tonnes/hectare", timing="2-3 weeks before sowing", stage="pre_planting"),
            FertilizerSchedule(crop_id=wheat.id, fertilizer_name="Phosphorus (P2O5)", quantity="80-100 kg/hectare", timing="At the time of sowing", stage="pre_planting"),
            FertilizerSchedule(crop_id=wheat.id, fertilizer_name="Potassium (K2O)", quantity="60-80 kg/hectare", timing="At the time of sowing", stage="pre_planting"),
            FertilizerSchedule(crop_id=wheat.id, fertilizer_name="Nitrogen (Urea)", quantity="150-180 kg/hectare", timing="Split application: 50% at sowing, 25% at crown root initiation, 25% at booting", stage="growing"),
            FertilizerSchedule(crop_id=wheat.id, fertilizer_name="Zinc Sulphate", quantity="20-25 kg/hectare", timing="If deficiency symptoms appear", stage="growing"),
        ]
        
        # Wheat growth stages
        wheat_stages = [
            GrowthStage(crop_id=wheat.id, stage_name="Land Preparation", duration="7-10 days", description="Prepare field for wheat sowing", care_instructions="Deep plowing, leveling, and forming furrows", stage_order=1),
            GrowthStage(crop_id=wheat.id, stage_name="Sowing", duration="1-2 days", description="Sow wheat seeds at proper depth", care_instructions="Maintain 2-3cm depth, proper spacing", stage_order=2),
            GrowthStage(crop_id=wheat.id, stage_name="Germination", duration="5-7 days", description="Seeds germinate and emerge", care_instructions="Maintain soil moisture, light irrigation", stage_order=3),
            GrowthStage(crop_id=wheat.id, stage_name="Tillering", duration="30-45 days", description="Plants develop multiple shoots", care_instructions="Apply nitrogen fertilizer, first irrigation", stage_order=4),
            GrowthStage(crop_id=wheat.id, stage_name="Jointing", duration="60-75 days", description="Stem elongation begins", care_instructions="Apply second dose of nitrogen", stage_order=5),
            GrowthStage(crop_id=wheat.id, stage_name="Booting", duration="90-105 days", description="Ear formation inside leaf sheath", care_instructions="Critical irrigation stage", stage_order=6),
            GrowthStage(crop_id=wheat.id, stage_name="Flowering", duration="105-115 days", description="Wheat flowers emerge", care_instructions="Maintain adequate moisture", stage_order=7),
            GrowthStage(crop_id=wheat.id, stage_name="Grain Filling", duration="115-130 days", description="Grains develop and mature", care_instructions="Reduce irrigation, monitor for diseases", stage_order=8),
            GrowthStage(crop_id=wheat.id, stage_name="Harvest", duration="130-140 days", description="Crop is ready for harvest", care_instructions="Harvest when grains are golden and hard", stage_order=9),
        ]
        
        # Wheat pests
        wheat_pests = [
            PestControl(crop_id=wheat.id, pest_name="Aphids", symptoms="Sticky honeydew on leaves", control_method="Apply imidacloprid or dimethoate"),
            PestControl(crop_id=wheat.id, pest_name="Termites", symptoms="Damage to roots and stem base", control_method="Use chlorpyrifos soil treatment"),
            PestControl(crop_id=wheat.id, pest_name="Shoot Fly", symptoms="Dead hearts in young plants", control_method="Apply carbofuran granules"),
        ]
        
        # Wheat diseases
        wheat_diseases = [
            DiseaseControl(crop_id=wheat.id, disease_name="Rust", symptoms="Orange-red pustules on leaves", control_method="Use resistant varieties, apply propiconazole"),
            DiseaseControl(crop_id=wheat.id, disease_name="Powdery Mildew", symptoms="White powdery growth on leaves", control_method="Apply sulfur or triadimefon"),
            DiseaseControl(crop_id=wheat.id, disease_name="Loose Smut", symptoms="Black powdery mass in ear", control_method="Seed treatment with vitavax"),
        ]
        
        # Add all wheat data
        db.add_all(wheat_fertilizers + wheat_stages + wheat_pests + wheat_diseases)
        
        # Cotton data
        cotton = CropGuide(
            name="Cotton",
            category="Fiber Crop",
            season="Kharif",
            duration="180-210 days",
            image="🌱",
            introduction="Cotton is known as 'White Gold' and is the most important cash crop in India. It provides raw material for the textile industry.",
            temperature_range="21-30°C",
            humidity_range="60-80%",
            rainfall_range="50-100mm",
            sunlight_hours="8-10 hours daily",
            soil_type="Black cotton soil, well-drained",
            ph_range="5.8-8.2",
            drainage_requirement="Good drainage essential",
            soil_depth="15-20cm for sowing",
            irrigation_method="Furrow irrigation or drip irrigation",
            irrigation_frequency="10-15 irrigations during crop season",
            water_requirement="700-1300mm total",
            critical_irrigation_stages=["Sowing", "Square formation", "Flowering", "Boll development"],
            harvest_indicators=["Bolls burst open", "Cotton fiber turns white", "Bolls make cracking sound"],
            harvest_method="Manual picking in multiple rounds",
            post_harvest_care="Dry cotton to 8% moisture, store in cotton bags",
            expected_yield="8-15 quintals/hectare",
            cost_per_hectare="₹60,000-80,000",
            expected_price="₹5,500-6,500/quintal",
            profit_per_hectare="₹30,000-60,000/hectare",
            market_demand="High - raw material for textile industry"
        )
        db.add(cotton)
        db.commit()
        db.refresh(cotton)
        
        # Cotton fertilizers
        cotton_fertilizers = [
            FertilizerSchedule(crop_id=cotton.id, fertilizer_name="Farmyard Manure", quantity="10-12 tonnes/hectare", timing="2-3 weeks before sowing", stage="pre_planting"),
            FertilizerSchedule(crop_id=cotton.id, fertilizer_name="Phosphorus (P2O5)", quantity="60-80 kg/hectare", timing="At the time of sowing", stage="pre_planting"),
            FertilizerSchedule(crop_id=cotton.id, fertilizer_name="Potassium (K2O)", quantity="60-80 kg/hectare", timing="At the time of sowing", stage="pre_planting"),
            FertilizerSchedule(crop_id=cotton.id, fertilizer_name="Nitrogen (Urea)", quantity="120-150 kg/hectare", timing="Split application: 25% at sowing, 50% at square formation, 25% at flowering", stage="growing"),
            FertilizerSchedule(crop_id=cotton.id, fertilizer_name="Boron", quantity="1-2 kg/hectare", timing="If deficiency symptoms appear", stage="growing"),
        ]
        
        # Add cotton stages, pests, diseases
        cotton_stages = [
            GrowthStage(crop_id=cotton.id, stage_name="Land Preparation", duration="7-10 days", description="Prepare field for cotton sowing", care_instructions="Deep plowing, incorporate organic matter", stage_order=1),
            GrowthStage(crop_id=cotton.id, stage_name="Sowing", duration="1-2 days", description="Sow cotton seeds at proper spacing", care_instructions="Maintain 2-3cm depth, 45-60cm row spacing", stage_order=2),
            GrowthStage(crop_id=cotton.id, stage_name="Germination", duration="5-10 days", description="Seeds germinate and emerge", care_instructions="Maintain soil moisture, avoid waterlogging", stage_order=3),
            GrowthStage(crop_id=cotton.id, stage_name="Squaring", duration="35-45 days", description="Formation of flower buds", care_instructions="Apply nitrogen fertilizer, monitor for pests", stage_order=4),
            GrowthStage(crop_id=cotton.id, stage_name="Flowering", duration="45-75 days", description="Cotton flowers bloom", care_instructions="Maintain adequate moisture, pest control", stage_order=5),
            GrowthStage(crop_id=cotton.id, stage_name="Boll Formation", duration="75-120 days", description="Cotton bolls develop", care_instructions="Critical irrigation stage, nutrient management", stage_order=6),
            GrowthStage(crop_id=cotton.id, stage_name="Boll Opening", duration="120-150 days", description="Bolls burst open showing cotton", care_instructions="Prepare for harvest, reduce irrigation", stage_order=7),
            GrowthStage(crop_id=cotton.id, stage_name="Harvest", duration="150-210 days", description="Cotton is ready for picking", care_instructions="Pick cotton in multiple rounds", stage_order=8),
        ]
        
        # Add all cotton data
        db.add_all(cotton_fertilizers + cotton_stages)
        
        # Maize data
        maize = CropGuide(
            name="Maize",
            category="Cereal",
            season="Kharif/Rabi",
            duration="90-120 days",
            image="🌽",
            introduction="Maize is the third most important cereal crop in India after rice and wheat. It is used for food, feed, and industrial purposes.",
            temperature_range="21-27°C",
            humidity_range="60-80%",
            rainfall_range="50-75mm",
            sunlight_hours="6-8 hours daily",
            soil_type="Well-drained loamy soil",
            ph_range="6.0-7.5",
            drainage_requirement="Good drainage essential",
            soil_depth="15-20cm for sowing",
            irrigation_method="Furrow irrigation or sprinkler",
            irrigation_frequency="4-6 irrigations during crop season",
            water_requirement="500-800mm total",
            critical_irrigation_stages=["Knee high stage", "Tasseling", "Silking", "Grain filling"],
            harvest_indicators=["Cobs are fully mature", "Kernels are hard", "Moisture content 15-20%"],
            harvest_method="Manual harvesting of cobs",
            post_harvest_care="Dry kernels to 14% moisture, store in sealed containers",
            expected_yield="3-5 tonnes/hectare",
            cost_per_hectare="₹40,000-50,000",
            expected_price="₹1,800-2,200/quintal",
            profit_per_hectare="₹15,000-30,000/hectare",
            market_demand="High - food, feed, and industrial use"
        )
        db.add(maize)
        db.commit()
        db.refresh(maize)
        
        # Sugarcane data
        sugarcane = CropGuide(
            name="Sugarcane",
            category="Cash Crop",
            season="Year-round",
            duration="10-18 months",
            image="🎋",
            introduction="Sugarcane is an important cash crop in India, primarily grown for sugar production. It also provides raw material for ethanol and other by-products.",
            temperature_range="26-32°C",
            humidity_range="80-85%",
            rainfall_range="75-150mm",
            sunlight_hours="7-8 hours daily",
            soil_type="Deep, well-drained fertile soil",
            ph_range="6.0-7.5",
            drainage_requirement="Good drainage essential",
            soil_depth="30-45cm for planting",
            irrigation_method="Furrow irrigation or drip irrigation",
            irrigation_frequency="15-20 irrigations during crop season",
            water_requirement="1800-2500mm total",
            critical_irrigation_stages=["Planting", "Tillering", "Grand growth", "Maturity"],
            harvest_indicators=["Cane is mature", "High sugar content", "Internodes are long"],
            harvest_method="Manual cutting at ground level",
            post_harvest_care="Process immediately or store in shade",
            expected_yield="80-100 tonnes/hectare",
            cost_per_hectare="₹80,000-120,000",
            expected_price="₹300-400/quintal",
            profit_per_hectare="₹50,000-100,000/hectare",
            market_demand="High - sugar industry, ethanol production"
        )
        db.add(sugarcane)
        db.commit()
        
        print("✅ Farming guide data populated successfully!")
        print(f"📊 Total crops added: {db.query(CropGuide).count()}")
        
    except Exception as e:
        print(f"❌ Error populating data: {e}")
        db.rollback()
        raise
    finally:
        db.close()

if __name__ == "__main__":
    populate_farming_guide_data()