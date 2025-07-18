import asyncio
from datetime import datetime
from motor.motor_asyncio import AsyncIOMotorClient

async def populate_mongodb():
    """Put all your farming data into MongoDB"""
    
    # Connect to MongoDB
    client = AsyncIOMotorClient("mongodb://localhost:27017")
    db = client["croppred"]
    
    print("🚀 Starting to add farming data to MongoDB...")
    
    try:
        # Check if data already exists
        existing_crops = await db.crops.count_documents({})
        if existing_crops > 0:
            print("📋 Data already exists in MongoDB")
            return
        
        # Rice data (converting from your existing code)
        rice_data = {
            "name": "Rice",
            "category": "Cereal",
            "season": "Kharif",
            "duration": "120-150 days",
            "image": "🌾",
            "introduction": "Rice is one of the most important cereal crops in India, feeding more than half the world's population. It is primarily grown in the Kharif season.",
            "temperature_range": "20-35°C",
            "humidity_range": "80-95%",
            "rainfall_range": "150-300mm",
            "sunlight_hours": "6-8 hours daily",
            "soil_type": "Clay loam, alluvial soil",
            "ph_range": "5.5-7.0",
            "drainage_requirement": "Poor drainage acceptable (flooded fields)",
            "soil_depth": "15-25cm for transplanting",
            "irrigation_method": "Flood irrigation",
            "irrigation_frequency": "Continuous flooding with 2-5cm water depth",
            "water_requirement": "1200-2500mm total",
            "critical_irrigation_stages": ["Transplanting", "Tillering", "Panicle initiation", "Flowering"],
            "harvest_indicators": ["80% grains turn golden yellow", "Moisture content 20-25%", "Panicles bend downward"],
            "harvest_method": "Manual harvesting with sickle or mechanical harvester",
            "post_harvest_care": "Dry to 14% moisture content, store in gunny bags",
            "expected_yield": "2.5-4.5 tonnes/hectare",
            "cost_per_hectare": "₹45,000-60,000",
            "expected_price": "₹2,200-2,500/quintal",
            "profit_per_hectare": "₹25,000-40,000/hectare",
            "market_demand": "High - staple food crop",
            "created_at": datetime.now()
        }
        
        # Add rice to database
        rice_result = await db.crops.insert_one(rice_data)
        rice_id = rice_result.inserted_id
        print(f"✅ Added Rice with ID: {rice_id}")
        
        # Rice fertilizers
        rice_fertilizers = [
            {
                "crop_id": rice_id,
                "crop_name": "Rice",
                "fertilizer_name": "Farmyard Manure",
                "quantity": "10-15 tonnes/hectare",
                "timing": "2-3 weeks before planting",
                "stage": "pre_planting"
            },
            {
                "crop_id": rice_id,
                "crop_name": "Rice",
                "fertilizer_name": "Phosphorus (P2O5)",
                "quantity": "60-80 kg/hectare",
                "timing": "At the time of transplanting",
                "stage": "pre_planting"
            },
            {
                "crop_id": rice_id,
                "crop_name": "Rice",
                "fertilizer_name": "Nitrogen (Urea)",
                "quantity": "120-150 kg/hectare",
                "timing": "Split application: 50% at transplanting, 25% at tillering, 25% at panicle initiation",
                "stage": "growing"
            }
        ]
        
        await db.fertilizers.insert_many(rice_fertilizers)
        print("✅ Added Rice fertilizers")
        
        # Rice growth stages
        rice_stages = [
            {
                "crop_id": rice_id,
                "crop_name": "Rice",
                "stage_name": "Seed Treatment",
                "duration": "1-2 days",
                "description": "Treat seeds with fungicide and soak in water",
                "care_instructions": "Use carbendazim @ 2g/kg seeds",
                "stage_order": 1
            },
            {
                "crop_id": rice_id,
                "crop_name": "Rice",
                "stage_name": "Nursery",
                "duration": "25-30 days",
                "description": "Prepare seedlings in nursery beds",
                "care_instructions": "Maintain water level 2-3cm, apply nitrogen fertilizer",
                "stage_order": 2
            },
            {
                "crop_id": rice_id,
                "crop_name": "Rice",
                "stage_name": "Transplanting",
                "duration": "1-2 days",
                "description": "Transfer seedlings to main field",
                "care_instructions": "Maintain 2-3 seedlings per hill, spacing 20×15cm",
                "stage_order": 3
            },
            {
                "crop_id": rice_id,
                "crop_name": "Rice",
                "stage_name": "Harvest",
                "duration": "120-150 days",
                "description": "Crop is ready for harvest",
                "care_instructions": "Harvest when 80% grains are golden yellow",
                "stage_order": 8
            }
        ]
        
        await db.growth_stages.insert_many(rice_stages)
        print("✅ Added Rice growth stages")
        
        # Wheat data
        wheat_data = {
            "name": "Wheat",
            "category": "Cereal",
            "season": "Rabi",
            "duration": "120-140 days",
            "image": "🌾",
            "introduction": "Wheat is the second most important cereal crop in India after rice. It is primarily grown in the Rabi season and is a major source of food security.",
            "temperature_range": "12-25°C",
            "humidity_range": "55-70%",
            "rainfall_range": "50-100mm",
            "sunlight_hours": "7-8 hours daily",
            "soil_type": "Well-drained loamy soil",
            "ph_range": "6.0-7.5",
            "drainage_requirement": "Good drainage essential",
            "soil_depth": "15-20cm for sowing",
            "irrigation_method": "Furrow irrigation or sprinkler",
            "irrigation_frequency": "4-6 irrigations during crop season",
            "water_requirement": "400-650mm total",
            "critical_irrigation_stages": ["Crown root initiation", "Tillering", "Jointing", "Booting", "Grain filling"],
            "harvest_indicators": ["Grains are hard and golden", "Moisture content 20-25%", "Stems turn yellow"],
            "harvest_method": "Manual harvesting with sickle or combine harvester",
            "post_harvest_care": "Dry to 12% moisture content, store in gunny bags",
            "expected_yield": "1.8-3.2 tonnes/hectare",
            "cost_per_hectare": "₹35,000-45,000",
            "expected_price": "₹2,000-2,300/quintal",
            "profit_per_hectare": "₹20,000-35,000/hectare",
            "market_demand": "High - staple food crop",
            "created_at": datetime.now()
        }
        
        wheat_result = await db.crops.insert_one(wheat_data)
        print(f"✅ Added Wheat with ID: {wheat_result.inserted_id}")
        
        # Cotton data
        cotton_data = {
            "name": "Cotton",
            "category": "Fiber Crop",
            "season": "Kharif",
            "duration": "180-210 days",
            "image": "🌱",
            "introduction": "Cotton is known as 'White Gold' and is the most important cash crop in India. It provides raw material for the textile industry.",
            "temperature_range": "21-30°C",
            "humidity_range": "60-80%",
            "rainfall_range": "50-100mm",
            "sunlight_hours": "8-10 hours daily",
            "soil_type": "Black cotton soil, well-drained",
            "ph_range": "5.8-8.2",
            "drainage_requirement": "Good drainage essential",
            "soil_depth": "15-20cm for sowing",
            "irrigation_method": "Furrow irrigation or drip irrigation",
            "irrigation_frequency": "10-15 irrigations during crop season",
            "water_requirement": "700-1300mm total",
            "critical_irrigation_stages": ["Sowing", "Square formation", "Flowering", "Boll development"],
            "harvest_indicators": ["Bolls burst open", "Cotton fiber turns white", "Bolls make cracking sound"],
            "harvest_method": "Manual picking in multiple rounds",
            "post_harvest_care": "Dry cotton to 8% moisture, store in cotton bags",
            "expected_yield": "8-15 quintals/hectare",
            "cost_per_hectare": "₹60,000-80,000",
            "expected_price": "₹5,500-6,500/quintal",
            "profit_per_hectare": "₹30,000-60,000/hectare",
            "market_demand": "High - raw material for textile industry",
            "created_at": datetime.now()
        }
        
        cotton_result = await db.crops.insert_one(cotton_data)
        print(f"✅ Added Cotton with ID: {cotton_result.inserted_id}")
        
        # Maize data
        maize_data = {
            "name": "Maize",
            "category": "Cereal",
            "season": "Kharif/Rabi",
            "duration": "90-120 days",
            "image": "🌽",
            "introduction": "Maize is the third most important cereal crop in India after rice and wheat. It is used for food, feed, and industrial purposes.",
            "temperature_range": "21-27°C",
            "humidity_range": "60-80%",
            "rainfall_range": "50-75mm",
            "sunlight_hours": "6-8 hours daily",
            "soil_type": "Well-drained loamy soil",
            "ph_range": "6.0-7.5",
            "drainage_requirement": "Good drainage essential",
            "soil_depth": "15-20cm for sowing",
            "irrigation_method": "Furrow irrigation or sprinkler",
            "irrigation_frequency": "4-6 irrigations during crop season",
            "water_requirement": "500-800mm total",
            "critical_irrigation_stages": ["Knee high stage", "Tasseling", "Silking", "Grain filling"],
            "harvest_indicators": ["Cobs are fully mature", "Kernels are hard", "Moisture content 15-20%"],
            "harvest_method": "Manual harvesting of cobs",
            "post_harvest_care": "Dry kernels to 14% moisture, store in sealed containers",
            "expected_yield": "3-5 tonnes/hectare",
            "cost_per_hectare": "₹40,000-50,000",
            "expected_price": "₹1,800-2,200/quintal",
            "profit_per_hectare": "₹15,000-30,000/hectare",
            "market_demand": "High - food, feed, and industrial use",
            "created_at": datetime.now()
        }
        
        maize_result = await db.crops.insert_one(maize_data)
        print(f"✅ Added Maize with ID: {maize_result.inserted_id}")
        
        # Sugarcane data
        sugarcane_data = {
            "name": "Sugarcane",
            "category": "Cash Crop",
            "season": "Year-round",
            "duration": "10-18 months",
            "image": "🎋",
            "introduction": "Sugarcane is an important cash crop in India, primarily grown for sugar production. It also provides raw material for ethanol and other by-products.",
            "temperature_range": "26-32°C",
            "humidity_range": "80-85%",
            "rainfall_range": "75-150mm",
            "sunlight_hours": "7-8 hours daily",
            "soil_type": "Deep, well-drained fertile soil",
            "ph_range": "6.0-7.5",
            "drainage_requirement": "Good drainage essential",
            "soil_depth": "30-45cm for planting",
            "irrigation_method": "Furrow irrigation or drip irrigation",
            "irrigation_frequency": "15-20 irrigations during crop season",
            "water_requirement": "1800-2500mm total",
            "critical_irrigation_stages": ["Planting", "Tillering", "Grand growth", "Maturity"],
            "harvest_indicators": ["Cane is mature", "High sugar content", "Internodes are long"],
            "harvest_method": "Manual cutting at ground level",
            "post_harvest_care": "Process immediately or store in shade",
            "expected_yield": "80-100 tonnes/hectare",
            "cost_per_hectare": "₹80,000-120,000",
            "expected_price": "₹300-400/quintal",
            "profit_per_hectare": "₹50,000-100,000/hectare",
            "market_demand": "High - sugar industry, ethanol production",
            "created_at": datetime.now()
        }
        
        sugarcane_result = await db.crops.insert_one(sugarcane_data)
        print(f"✅ Added Sugarcane with ID: {sugarcane_result.inserted_id}")
        
        # Count total data added
        total_crops = await db.crops.count_documents({})
        total_fertilizers = await db.fertilizers.count_documents({})
        total_stages = await db.growth_stages.count_documents({})
        
        print(f"\n🎉 SUCCESS! MongoDB populated with:")
        print(f"📊 Total crops: {total_crops}")
        print(f"📊 Total fertilizers: {total_fertilizers}")
        print(f"📊 Total growth stages: {total_stages}")
        
    except Exception as e:
        print(f"❌ Error: {e}")
    finally:
        client.close()

if __name__ == "__main__":
    asyncio.run(populate_mongodb())