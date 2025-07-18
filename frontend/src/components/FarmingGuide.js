import React, { useState, useEffect } from 'react';

const FarmingGuide = () => {
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [selectedGuideType, setSelectedGuideType] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);

  // Comprehensive crop data
  const cropData = {
    "Rice": {
      name: "Rice",
      category: "Cereal",
      image: "🌾",
      overview: {
        description: "Rice is the staple food for more than half of the world's population. It's a versatile crop that can be grown in various climatic conditions.",
        scientificName: "Oryza sativa",
        family: "Poaceae",
        origin: "Asia",
        nutritionalValue: "Rich in carbohydrates, moderate protein, vitamins B1, B3, and minerals"
      },
      cultivation: {
        soilType: "Clay loam to silty clay loam with pH 6.0-7.0",
        climate: "Tropical and subtropical, requires warm and humid conditions",
        temperature: "20-37°C (optimal 25-30°C)",
        rainfall: "100-200cm annually",
        season: "Kharif (June-November), Rabi (December-May), Zaid (April-July)",
        duration: "90-150 days depending on variety"
      },
      planting: {
        seedRate: "20-25 kg per hectare for direct seeding, 40-50 kg for transplanting",
        spacing: "20cm x 15cm for transplanting",
        depth: "2-3 cm for direct seeding",
        method: "Direct seeding, transplanting, or broadcasting",
        bestTime: "June-July for Kharif, November-December for Rabi"
      },
      care: {
        irrigation: "Maintain 2-5cm water level in field, drain before harvesting",
        fertilizer: "120 kg N, 60 kg P2O5, 40 kg K2O per hectare",
        weeding: "2-3 times during growing season",
        pestControl: "Monitor for stem borer, leaf folder, brown plant hopper"
      },
      harvesting: {
        signs: "Grains turn golden yellow, moisture content 20-25%",
        method: "Manual cutting with sickle or mechanical harvester",
        timing: "Early morning to avoid grain shattering",
        yield: "4-6 tons per hectare",
        storage: "Dry to 14% moisture, store in clean, dry place"
      },
      diseases: [
        { name: "Blast", symptoms: "Leaf spots, neck rot", treatment: "Fungicide spray, resistant varieties" },
        { name: "Bacterial Blight", symptoms: "Water-soaked lesions", treatment: "Copper-based fungicides" },
        { name: "Sheath Blight", symptoms: "Oval lesions on leaf sheath", treatment: "Proper spacing, fungicide application" }
      ],
      tips: [
        "Use certified seeds for better yield",
        "Maintain proper water management",
        "Follow integrated pest management",
        "Apply organic matter to improve soil fertility",
        "Harvest at right maturity for better quality"
      ]
    },
    "Wheat": {
      name: "Wheat",
      category: "Cereal",
      image: "🌾",
      overview: {
        description: "Wheat is one of the most important cereal crops globally, serving as a staple food for billions of people.",
        scientificName: "Triticum aestivum",
        family: "Poaceae",
        origin: "Middle East",
        nutritionalValue: "High in carbohydrates, protein, fiber, vitamins B and E, minerals"
      },
      cultivation: {
        soilType: "Well-drained loamy soil with pH 6.0-7.5",
        climate: "Cool and moist during growing season, warm and dry during maturity",
        temperature: "10-25°C (optimal 15-20°C)",
        rainfall: "50-75cm annually",
        season: "Rabi (November-April)",
        duration: "120-150 days"
      },
      planting: {
        seedRate: "100-125 kg per hectare",
        spacing: "20-23cm row to row",
        depth: "3-5 cm",
        method: "Broadcasting, line sowing, or drilling",
        bestTime: "Mid-November to December"
      },
      care: {
        irrigation: "4-6 irrigations during growing season",
        fertilizer: "120 kg N, 60 kg P2O5, 40 kg K2O per hectare",
        weeding: "2-3 times, first at 20-25 days after sowing",
        pestControl: "Monitor for aphids, termites, and shoot fly"
      },
      harvesting: {
        signs: "Grains hard, straw golden yellow",
        method: "Manual cutting or combine harvester",
        timing: "April-May when moisture content is 12-14%",
        yield: "3-5 tons per hectare",
        storage: "Clean, dry grains stored in moisture-proof containers"
      },
      diseases: [
        { name: "Rust", symptoms: "Orange-red pustules on leaves", treatment: "Fungicide spray, resistant varieties" },
        { name: "Powdery Mildew", symptoms: "White powdery growth", treatment: "Proper ventilation, fungicide application" },
        { name: "Loose Smut", symptoms: "Black powdery mass in ear", treatment: "Seed treatment with fungicide" }
      ],
      tips: [
        "Choose varieties suitable for your region",
        "Ensure proper seed bed preparation",
        "Apply balanced fertilization",
        "Monitor for diseases and pests regularly",
        "Harvest at right time to avoid losses"
      ]
    },
    "Cotton": {
      name: "Cotton",
      category: "Fiber Crop",
      image: "🌱",
      overview: {
        description: "Cotton is the world's most important natural fiber crop, used primarily for textile production.",
        scientificName: "Gossypium hirsutum",
        family: "Malvaceae",
        origin: "Indian subcontinent and Mexico",
        nutritionalValue: "Seeds contain oil and protein, fiber for textiles"
      },
      cultivation: {
        soilType: "Well-drained black cotton soil with pH 5.5-8.0",
        climate: "Warm and humid climate with sufficient sunshine",
        temperature: "21-30°C (optimal 25-35°C)",
        rainfall: "50-100cm annually",
        season: "Kharif (May-October)",
        duration: "180-200 days"
      },
      planting: {
        seedRate: "25-30 kg per hectare",
        spacing: "45-60cm row to row, 10-15cm plant to plant",
        depth: "2-3 cm",
        method: "Line sowing or dibbling",
        bestTime: "May-June"
      },
      care: {
        irrigation: "8-12 irrigations during growing season",
        fertilizer: "120 kg N, 60 kg P2O5, 60 kg K2O per hectare",
        weeding: "Regular weeding, especially in first 60 days",
        pestControl: "Monitor for bollworm, aphids, and thrips"
      },
      harvesting: {
        signs: "Bolls burst open, cotton fiber white and fluffy",
        method: "Manual picking in 2-3 rounds",
        timing: "October-December",
        yield: "15-20 quintals per hectare",
        storage: "Store in clean, dry place, protect from moisture"
      },
      diseases: [
        { name: "Wilt", symptoms: "Yellowing and wilting of leaves", treatment: "Resistant varieties, crop rotation" },
        { name: "Leaf Curl", symptoms: "Curling and yellowing of leaves", treatment: "Control whitefly vector" },
        { name: "Boll Rot", symptoms: "Rotting of bolls", treatment: "Proper drainage, fungicide spray" }
      ],
      tips: [
        "Use Bt cotton varieties for pest resistance",
        "Maintain proper plant population",
        "Apply growth regulators for better fruiting",
        "Harvest cotton at right maturity",
        "Store harvested cotton properly"
      ]
    },
    "Sugarcane": {
      name: "Sugarcane",
      category: "Cash Crop",
      image: "🎋",
      overview: {
        description: "Sugarcane is a major cash crop used for sugar production and ethanol fuel.",
        scientificName: "Saccharum officinarum",
        family: "Poaceae",
        origin: "New Guinea",
        nutritionalValue: "High in sucrose, source of sugar, bagasse for paper industry"
      },
      cultivation: {
        soilType: "Deep, well-drained fertile soil with pH 6.0-7.5",
        climate: "Tropical and subtropical climate",
        temperature: "20-35°C (optimal 26-32°C)",
        rainfall: "75-150cm annually",
        season: "Year-round crop, planted in spring",
        duration: "10-18 months"
      },
      planting: {
        seedRate: "40,000-50,000 setts per hectare",
        spacing: "75-90cm row to row",
        depth: "5-7 cm",
        method: "Furrow planting with setts",
        bestTime: "February-March, October-November"
      },
      care: {
        irrigation: "15-20 irrigations during growing season",
        fertilizer: "280 kg N, 90 kg P2O5, 90 kg K2O per hectare",
        weeding: "4-5 times during growing season",
        pestControl: "Monitor for shoot borer, scale insects"
      },
      harvesting: {
        signs: "Cane mature, high sugar content",
        method: "Manual cutting at ground level",
        timing: "12-18 months after planting",
        yield: "80-100 tons per hectare",
        storage: "Process immediately or store in shade"
      },
      diseases: [
        { name: "Red Rot", symptoms: "Red discoloration of stem", treatment: "Resistant varieties, proper drainage" },
        { name: "Smut", symptoms: "Black whip-like growth", treatment: "Resistant varieties, remove infected plants" },
        { name: "Wilt", symptoms: "Yellowing and drying of leaves", treatment: "Proper irrigation, resistant varieties" }
      ],
      tips: [
        "Use healthy setts for planting",
        "Maintain proper irrigation schedule",
        "Apply balanced fertilization",
        "Regular earthing up for better root development",
        "Harvest at right maturity for maximum sugar content"
      ]
    },
    "Maize": {
      name: "Maize",
      category: "Cereal",
      image: "🌽",
      overview: {
        description: "Maize is a versatile cereal crop used for food, feed, and industrial purposes.",
        scientificName: "Zea mays",
        family: "Poaceae",
        origin: "Central America",
        nutritionalValue: "Rich in carbohydrates, protein, vitamins A, B, and C, minerals"
      },
      cultivation: {
        soilType: "Well-drained loamy soil with pH 6.0-7.5",
        climate: "Warm climate with adequate rainfall",
        temperature: "18-35°C (optimal 21-27°C)",
        rainfall: "60-100cm annually",
        season: "Kharif (June-October), Rabi (November-April)",
        duration: "90-120 days"
      },
      planting: {
        seedRate: "20-25 kg per hectare",
        spacing: "60cm row to row, 20cm plant to plant",
        depth: "3-4 cm",
        method: "Line sowing or dibbling",
        bestTime: "June-July for Kharif, November-December for Rabi"
      },
      care: {
        irrigation: "4-6 irrigations during growing season",
        fertilizer: "120 kg N, 60 kg P2O5, 40 kg K2O per hectare",
        weeding: "2-3 times during growing season",
        pestControl: "Monitor for stem borer, fall armyworm"
      },
      harvesting: {
        signs: "Cobs mature, kernels hard and dented",
        method: "Manual harvesting of cobs",
        timing: "When moisture content is 15-20%",
        yield: "4-6 tons per hectare",
        storage: "Dry kernels and store in moisture-proof containers"
      },
      diseases: [
        { name: "Leaf Blight", symptoms: "Brown lesions on leaves", treatment: "Resistant varieties, fungicide spray" },
        { name: "Downy Mildew", symptoms: "Yellow streaks on leaves", treatment: "Seed treatment, balanced nutrition" },
        { name: "Stalk Rot", symptoms: "Rotting of stem", treatment: "Proper plant population, balanced fertilization" }
      ],
      tips: [
        "Choose hybrid varieties for better yield",
        "Maintain proper plant spacing",
        "Apply nitrogen in split doses",
        "Monitor for pest and disease occurrence",
        "Harvest at right maturity for better quality"
      ]
    }
  };

  const filteredCrops = Object.keys(cropData).filter(crop =>
    crop.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCropSelect = (crop) => {
    setSelectedCrop(crop);
    setSelectedGuideType('overview');
  };

  const renderGuideContent = () => {
    if (!selectedCrop) return null;

    const crop = cropData[selectedCrop];

    switch (selectedGuideType) {
      case 'overview':
        return (
          <div className="space-y-4">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-2xl font-bold text-blue-800 mb-4">📋 Overview</h3>
              <p className="text-gray-700 mb-4">{crop.overview.description}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p><strong>Scientific Name:</strong> {crop.overview.scientificName}</p>
                  <p><strong>Family:</strong> {crop.overview.family}</p>
                </div>
                <div>
                  <p><strong>Origin:</strong> {crop.overview.origin}</p>
                  <p><strong>Category:</strong> {crop.category}</p>
                </div>
              </div>
              <div className="mt-4 p-4 bg-green-50 rounded-lg">
                <h4 className="font-bold text-green-800 mb-2">Nutritional Value</h4>
                <p className="text-sm text-gray-700">{crop.overview.nutritionalValue}</p>
              </div>
            </div>
          </div>
        );

      case 'cultivation':
        return (
          <div className="space-y-4">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-2xl font-bold text-green-800 mb-4">🌱 Cultivation Requirements</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-green-700 mb-2">Soil & Climate</h4>
                  <p className="text-sm mb-2"><strong>Soil Type:</strong> {crop.cultivation.soilType}</p>
                  <p className="text-sm mb-2"><strong>Climate:</strong> {crop.cultivation.climate}</p>
                  <p className="text-sm mb-2"><strong>Temperature:</strong> {crop.cultivation.temperature}</p>
                  <p className="text-sm"><strong>Rainfall:</strong> {crop.cultivation.rainfall}</p>
                </div>
                <div>
                  <h4 className="font-bold text-green-700 mb-2">Growing Season</h4>
                  <p className="text-sm mb-2"><strong>Season:</strong> {crop.cultivation.season}</p>
                  <p className="text-sm"><strong>Duration:</strong> {crop.cultivation.duration}</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'planting':
        return (
          <div className="space-y-4">
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-2xl font-bold text-yellow-800 mb-4">🌿 Planting Guide</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-yellow-700 mb-2">Seed Requirements</h4>
                  <p className="text-sm mb-2"><strong>Seed Rate:</strong> {crop.planting.seedRate}</p>
                  <p className="text-sm mb-2"><strong>Spacing:</strong> {crop.planting.spacing}</p>
                  <p className="text-sm"><strong>Depth:</strong> {crop.planting.depth}</p>
                </div>
                <div>
                  <h4 className="font-bold text-yellow-700 mb-2">Planting Method</h4>
                  <p className="text-sm mb-2"><strong>Method:</strong> {crop.planting.method}</p>
                  <p className="text-sm"><strong>Best Time:</strong> {crop.planting.bestTime}</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'care':
        return (
          <div className="space-y-4">
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-2xl font-bold text-purple-800 mb-4">🔧 Crop Care</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-purple-700 mb-2">Water & Nutrition</h4>
                  <p className="text-sm mb-2"><strong>Irrigation:</strong> {crop.care.irrigation}</p>
                  <p className="text-sm mb-2"><strong>Fertilizer:</strong> {crop.care.fertilizer}</p>
                </div>
                <div>
                  <h4 className="font-bold text-purple-700 mb-2">Maintenance</h4>
                  <p className="text-sm mb-2"><strong>Weeding:</strong> {crop.care.weeding}</p>
                  <p className="text-sm"><strong>Pest Control:</strong> {crop.care.pestControl}</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'harvesting':
        return (
          <div className="space-y-4">
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="text-2xl font-bold text-orange-800 mb-4">🌾 Harvesting Guide</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-orange-700 mb-2">Harvest Timing</h4>
                  <p className="text-sm mb-2"><strong>Signs:</strong> {crop.harvesting.signs}</p>
                  <p className="text-sm mb-2"><strong>Method:</strong> {crop.harvesting.method}</p>
                  <p className="text-sm"><strong>Timing:</strong> {crop.harvesting.timing}</p>
                </div>
                <div>
                  <h4 className="font-bold text-orange-700 mb-2">Yield & Storage</h4>
                  <p className="text-sm mb-2"><strong>Expected Yield:</strong> {crop.harvesting.yield}</p>
                  <p className="text-sm"><strong>Storage:</strong> {crop.harvesting.storage}</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'diseases':
        return (
          <div className="space-y-4">
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-2xl font-bold text-red-800 mb-4">🩺 Disease Management</h3>
              <div className="space-y-4">
                {crop.diseases.map((disease, index) => (
                  <div key={index} className="border-l-4 border-red-500 pl-4 py-2">
                    <h4 className="font-bold text-red-700">{disease.name}</h4>
                    <p className="text-sm text-gray-700 mb-1"><strong>Symptoms:</strong> {disease.symptoms}</p>
                    <p className="text-sm text-gray-700"><strong>Treatment:</strong> {disease.treatment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'tips':
        return (
          <div className="space-y-4">
            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-2xl font-bold text-indigo-800 mb-4">💡 Expert Tips</h3>
              <div className="space-y-3">
                {crop.tips.map((tip, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <span className="text-indigo-600 font-bold">{index + 1}.</span>
                    <p className="text-gray-700">{tip}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">📚 Complete Farming Guide</h1>
        <p className="text-lg text-gray-600">Comprehensive information for successful crop cultivation</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Crop Selection Panel */}
        <div className="lg:col-span-1">
          <div className="bg-gray-50 p-6 rounded-lg shadow-inner">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">🌾 Select Crop</h2>
            
            {/* Search Bar */}
            <div className="mb-4">
              <input
                type="text"
                placeholder="Search crops..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Crop List */}
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {filteredCrops.map((crop) => (
                <button
                  key={crop}
                  onClick={() => handleCropSelect(crop)}
                  className={`w-full p-3 text-left rounded-lg transition-all duration-200 flex items-center space-x-3 ${
                    selectedCrop === crop
                      ? 'bg-blue-500 text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-blue-50 hover:shadow-md'
                  }`}
                >
                  <span className="text-2xl">{cropData[crop].image}</span>
                  <div>
                    <p className="font-semibold">{crop}</p>
                    <p className="text-sm opacity-80">{cropData[crop].category}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Guide Content Panel */}
        <div className="lg:col-span-2">
          {selectedCrop ? (
            <div className="bg-white border border-gray-200 rounded-lg shadow-lg">
              {/* Guide Navigation */}
              <div className="border-b border-gray-200 p-4">
                <div className="flex items-center space-x-4 mb-4">
                  <span className="text-3xl">{cropData[selectedCrop].image}</span>
                  <h2 className="text-3xl font-bold text-gray-800">{selectedCrop}</h2>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {[
                    { key: 'overview', label: '📋 Overview', color: 'blue' },
                    { key: 'cultivation', label: '🌱 Cultivation', color: 'green' },
                    { key: 'planting', label: '🌿 Planting', color: 'yellow' },
                    { key: 'care', label: '🔧 Care', color: 'purple' },
                    { key: 'harvesting', label: '🌾 Harvesting', color: 'orange' },
                    { key: 'diseases', label: '🩺 Diseases', color: 'red' },
                    { key: 'tips', label: '💡 Tips', color: 'indigo' }
                  ].map((tab) => (
                    <button
                      key={tab.key}
                      onClick={() => setSelectedGuideType(tab.key)}
                      className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                        selectedGuideType === tab.key
                          ? `bg-${tab.color}-500 text-white shadow-lg`
                          : `bg-gray-100 text-gray-700 hover:bg-${tab.color}-50`
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Guide Content */}
              <div className="p-6">
                {loading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin text-4xl mb-4">🌱</div>
                    <p className="text-gray-600">Loading guide information...</p>
                  </div>
                ) : (
                  renderGuideContent()
                )}
              </div>
            </div>
          ) : (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-12 text-center">
              <div className="text-6xl mb-4">🌾</div>
              <h2 className="text-2xl font-bold text-gray-700 mb-2">Select a Crop</h2>
              <p className="text-gray-600">Choose a crop from the list to view its complete farming guide</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FarmingGuide;