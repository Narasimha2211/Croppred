import React, { useState, useEffect } from 'react';

const InteractiveIndiaMap = () => {
  const [selectedState, setSelectedState] = useState(null);
  const [hoveredState, setHoveredState] = useState(null);
  const [stateCropsData, setStateCropsData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fallback data in case backend is not available
  const fallbackData = {
    "Rajasthan": {
      capital: "Jaipur",
      area: "342,239 km²",
      population: "68.5 million",
      majorCrops: ["Wheat", "Barley", "Maize", "Bajra", "Cotton"],
      climate: "Arid",
      rainfall: "400mm",
      soilType: "Desert soil, Arid soil",
      bestSeason: "Rabi (November-April)"
    },
    "Gujarat": {
      capital: "Gandhinagar",
      area: "196,244 km²",
      population: "60.4 million",
      majorCrops: ["Cotton", "Groundnut", "Wheat", "Rice", "Sugarcane"],
      climate: "Arid to semi-arid",
      rainfall: "800mm",
      soilType: "Black cotton soil, Desert soil",
      bestSeason: "Rabi (November-April)"
    },
    "Maharashtra": {
      capital: "Mumbai",
      area: "307,713 km²",
      population: "112.4 million",
      majorCrops: ["Cotton", "Sugarcane", "Rice", "Wheat", "Jowar"],
      climate: "Tropical monsoon",
      rainfall: "1200mm",
      soilType: "Black cotton soil, Red soil",
      bestSeason: "Kharif (June-October), Rabi (November-April)"
    },
    "Karnataka": {
      capital: "Bengaluru",
      area: "191,791 km²",
      population: "61.1 million",
      majorCrops: ["Rice", "Cotton", "Sugarcane", "Maize", "Ragi"],
      climate: "Tropical monsoon",
      rainfall: "1200mm",
      soilType: "Red soil, Black soil",
      bestSeason: "Kharif (June-October), Rabi (November-April)"
    },
    "Kerala": {
      capital: "Thiruvananthapuram",
      area: "38,852 km²",
      population: "33.4 million",
      majorCrops: ["Rice", "Coconut", "Rubber", "Spices", "Tea"],
      climate: "Tropical",
      rainfall: "3000mm",
      soilType: "Laterite soil, Alluvial soil",
      bestSeason: "Kharif (June-November)"
    },
    "Tamil Nadu": {
      capital: "Chennai",
      area: "130,058 km²",
      population: "72.1 million",
      majorCrops: ["Rice", "Cotton", "Sugarcane", "Groundnut", "Maize"],
      climate: "Tropical",
      rainfall: "1000mm",
      soilType: "Red soil, Black soil",
      bestSeason: "Kharif (June-September), Rabi (November-February)"
    },
    "Andhra Pradesh": {
      capital: "Amaravati",
      area: "160,205 km²",
      population: "49.4 million",
      majorCrops: ["Rice", "Cotton", "Sugarcane", "Groundnut", "Chili"],
      climate: "Tropical",
      rainfall: "940mm",
      soilType: "Black cotton soil, Red soil",
      bestSeason: "Kharif (June-October)"
    },
    "Telangana": {
      capital: "Hyderabad",
      area: "112,077 km²",
      population: "35.0 million",
      majorCrops: ["Rice", "Cotton", "Maize", "Sugarcane", "Turmeric"],
      climate: "Tropical",
      rainfall: "900mm",
      soilType: "Red soil, Black soil",
      bestSeason: "Kharif (June-October)"
    },
    "Odisha": {
      capital: "Bhubaneswar",
      area: "155,707 km²",
      population: "42.0 million",
      majorCrops: ["Rice", "Wheat", "Sugarcane", "Cotton", "Pulses"],
      climate: "Tropical",
      rainfall: "1500mm",
      soilType: "Red soil, Laterite soil",
      bestSeason: "Kharif (June-October)"
    },
    "Chhattisgarh": {
      capital: "Raipur",
      area: "135,192 km²",
      population: "25.5 million",
      majorCrops: ["Rice", "Wheat", "Maize", "Sugarcane", "Pulses"],
      climate: "Tropical",
      rainfall: "1400mm",
      soilType: "Red soil, Laterite soil",
      bestSeason: "Kharif (June-October)"
    },
    "Madhya Pradesh": {
      capital: "Bhopal",
      area: "308,245 km²",
      population: "72.6 million",
      majorCrops: ["Wheat", "Rice", "Soybean", "Cotton", "Sugarcane"],
      climate: "Tropical",
      rainfall: "1200mm",
      soilType: "Black soil, Red soil",
      bestSeason: "Rabi (November-April), Kharif (June-October)"
    },
    "Uttar Pradesh": {
      capital: "Lucknow",
      area: "240,928 km²",
      population: "199.8 million",
      majorCrops: ["Wheat", "Rice", "Sugarcane", "Potato", "Pulses"],
      climate: "Subtropical",
      rainfall: "1000mm",
      soilType: "Alluvial soil, Gangetic plain",
      bestSeason: "Rabi (November-April), Kharif (June-October)"
    },
    "Bihar": {
      capital: "Patna",
      area: "94,163 km²",
      population: "104.1 million",
      majorCrops: ["Rice", "Wheat", "Maize", "Sugarcane", "Pulses"],
      climate: "Subtropical",
      rainfall: "1200mm",
      soilType: "Alluvial soil, Gangetic plain",
      bestSeason: "Rabi (November-April), Kharif (June-October)"
    },
    "West Bengal": {
      capital: "Kolkata",
      area: "88,752 km²",
      population: "91.3 million",
      majorCrops: ["Rice", "Wheat", "Jute", "Potato", "Sugarcane"],
      climate: "Tropical",
      rainfall: "1600mm",
      soilType: "Alluvial soil, Deltaic soil",
      bestSeason: "Kharif (June-October), Rabi (November-April)"
    },
    "Jharkhand": {
      capital: "Ranchi",
      area: "79,716 km²",
      population: "33.0 million",
      majorCrops: ["Rice", "Wheat", "Maize", "Pulses", "Oilseeds"],
      climate: "Tropical",
      rainfall: "1400mm",
      soilType: "Red soil, Laterite soil",
      bestSeason: "Kharif (June-October)"
    },
    "Punjab": {
      capital: "Chandigarh",
      area: "50,362 km²",
      population: "27.7 million",
      majorCrops: ["Wheat", "Rice", "Cotton", "Maize", "Sugarcane"],
      climate: "Continental",
      rainfall: "500mm",
      soilType: "Alluvial soil, Sandy soil",
      bestSeason: "Rabi (November-April)"
    },
    "Haryana": {
      capital: "Chandigarh",
      area: "44,212 km²",
      population: "25.4 million",
      majorCrops: ["Wheat", "Rice", "Cotton", "Sugarcane", "Mustard"],
      climate: "Continental",
      rainfall: "450mm",
      soilType: "Alluvial soil, Sandy soil",
      bestSeason: "Rabi (November-April)"
    },
    "Delhi": {
      capital: "New Delhi",
      area: "1,484 km²",
      population: "16.8 million",
      majorCrops: ["Wheat", "Rice", "Vegetables", "Fruits", "Flowers"],
      climate: "Continental",
      rainfall: "600mm",
      soilType: "Alluvial soil",
      bestSeason: "Rabi (November-April)"
    }
  };

  // Better SVG paths for India states
  const stateGeometry = {
    "Rajasthan": {
      path: "M 100 150 L 250 130 L 350 150 L 370 200 L 350 250 L 300 280 L 200 270 L 150 240 L 100 200 Z",
      center: [235, 200]
    },
    "Gujarat": {
      path: "M 80 250 L 200 240 L 280 260 L 320 300 L 300 350 L 250 370 L 180 360 L 120 330 L 80 300 Z",
      center: [200, 305]
    },
    "Maharashtra": {
      path: "M 250 320 L 370 310 L 450 330 L 480 380 L 460 430 L 400 450 L 340 440 L 280 410 L 250 370 Z",
      center: [365, 380]
    },
    "Karnataka": {
      path: "M 300 430 L 420 420 L 480 440 L 520 490 L 500 540 L 440 560 L 380 550 L 320 520 L 300 470 Z",
      center: [410, 490]
    },
    "Kerala": {
      path: "M 280 520 L 340 510 L 380 530 L 420 570 L 400 620 L 360 640 L 320 630 L 280 600 L 270 560 Z",
      center: [340, 575]
    },
    "Tamil Nadu": {
      path: "M 420 480 L 520 470 L 580 490 L 620 530 L 600 580 L 540 600 L 480 590 L 420 560 L 400 520 Z",
      center: [510, 535]
    },
    "Andhra Pradesh": {
      path: "M 450 400 L 550 390 L 600 410 L 640 450 L 620 500 L 570 520 L 500 510 L 450 480 L 430 440 Z",
      center: [535, 455]
    },
    "Telangana": {
      path: "M 370 360 L 450 350 L 500 370 L 530 400 L 510 440 L 460 450 L 410 440 L 370 410 Z",
      center: [450, 400]
    },
    "Odisha": {
      path: "M 500 320 L 580 310 L 640 330 L 670 360 L 650 400 L 600 420 L 540 410 L 500 380 Z",
      center: [585, 365]
    },
    "Chhattisgarh": {
      path: "M 420 280 L 500 270 L 550 290 L 580 320 L 560 360 L 500 370 L 450 360 L 420 330 Z",
      center: [500, 325]
    },
    "Madhya Pradesh": {
      path: "M 300 210 L 420 200 L 480 220 L 540 250 L 520 300 L 470 320 L 420 310 L 370 290 L 320 270 L 300 240 Z",
      center: [420, 260]
    },
    "Uttar Pradesh": {
      path: "M 350 130 L 480 120 L 560 140 L 600 170 L 580 220 L 540 250 L 480 240 L 420 220 L 380 200 L 350 170 Z",
      center: [475, 185]
    },
    "Bihar": {
      path: "M 560 160 L 640 150 L 700 170 L 730 200 L 710 240 L 660 260 L 600 250 L 560 220 Z",
      center: [645, 205]
    },
    "West Bengal": {
      path: "M 700 200 L 780 190 L 840 210 L 870 240 L 850 280 L 800 300 L 740 290 L 700 260 Z",
      center: [785, 245]
    },
    "Jharkhand": {
      path: "M 600 250 L 700 240 L 750 260 L 780 290 L 760 330 L 710 350 L 650 340 L 600 310 Z",
      center: [690, 295]
    },
    "Punjab": {
      path: "M 200 80 L 280 70 L 340 90 L 370 120 L 350 150 L 300 170 L 240 160 L 200 130 Z",
      center: [285, 120]
    },
    "Haryana": {
      path: "M 300 120 L 380 110 L 440 130 L 470 160 L 450 200 L 400 220 L 350 210 L 300 180 Z",
      center: [385, 165]
    },
    "Delhi": {
      path: "M 360 140 L 390 135 L 415 145 L 420 160 L 405 175 L 380 180 L 360 175 L 355 160 Z",
      center: [387, 157]
    }
  };

  // Fetch state crops data from backend with fallback
  useEffect(() => {
    const fetchStateCropsData = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:8000/state-crops');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        
        if (result.status === 'success') {
          setStateCropsData(result.data);
        } else {
          throw new Error('Backend returned error status');
        }
      } catch (err) {
        console.warn('Backend not available, using fallback data:', err.message);
        setStateCropsData(fallbackData);
      } finally {
        setLoading(false);
      }
    };

    fetchStateCropsData();
  }, []);

  const handleStateClick = (stateName) => {
    setSelectedState(selectedState === stateName ? null : stateName);
  };

  const handleStateHover = (stateName) => {
    setHoveredState(stateName);
  };

  const handleStateLeave = () => {
    setHoveredState(null);
  };

  const getStateColor = (stateName) => {
    if (selectedState === stateName) return "#1e40af"; // Blue-800
    if (hoveredState === stateName) return "#3b82f6"; // Blue-500
    return "#10b981"; // Emerald-500
  };

  if (loading) {
    return (
      <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-lg shadow-lg">
        <div className="text-center">
          <div className="animate-spin text-4xl mb-4">🌾</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Loading India Agricultural Map...</h2>
          <p className="text-gray-600">Please wait while we fetch the latest agricultural data</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">🇮🇳 Interactive India Agricultural Map</h1>
        <p className="text-lg text-gray-600">Click on any state to explore detailed agricultural information</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Map Section */}
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-blue-50 to-green-50 p-6 rounded-lg shadow-inner">
            <svg 
              width="100%" 
              height="700" 
              viewBox="0 0 900 700" 
              className="border-2 border-gray-300 rounded-lg bg-white"
            >
              {/* Background */}
              <rect width="100%" height="100%" fill="#f0f9ff" />
              
              {/* State Paths */}
              {Object.entries(stateGeometry).map(([stateName, geometry]) => (
                <path
                  key={stateName}
                  d={geometry.path}
                  fill={getStateColor(stateName)}
                  stroke="#ffffff"
                  strokeWidth="2"
                  className="cursor-pointer transition-all duration-300 hover:opacity-90"
                  onClick={() => handleStateClick(stateName)}
                  onMouseEnter={() => handleStateHover(stateName)}
                  onMouseLeave={handleStateLeave}
                />
              ))}
              
              {/* State Labels */}
              {Object.entries(stateGeometry).map(([stateName, geometry]) => (
                <text
                  key={`label-${stateName}`}
                  x={geometry.center[0]}
                  y={geometry.center[1]}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="text-xs font-bold fill-white pointer-events-none select-none"
                  style={{ fontSize: '12px', filter: 'drop-shadow(1px 1px 1px rgba(0,0,0,0.7))' }}
                >
                  {stateName.length > 12 ? stateName.slice(0, 8) + '...' : stateName}
                </text>
              ))}
            </svg>
          </div>
        </div>

        {/* Information Panel */}
        <div className="lg:col-span-1">
          {selectedState && stateCropsData[selectedState] ? (
            <div className="bg-white border-2 border-blue-200 rounded-lg p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-blue-900">{selectedState}</h2>
                <button 
                  onClick={() => setSelectedState(null)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-blue-800 mb-2">📍 Basic Information</h3>
                  <p className="text-sm"><strong>Capital:</strong> {stateCropsData[selectedState].capital}</p>
                  <p className="text-sm"><strong>Area:</strong> {stateCropsData[selectedState].area}</p>
                  <p className="text-sm"><strong>Population:</strong> {stateCropsData[selectedState].population}</p>
                </div>
                
                <div className="bg-green-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-green-800 mb-2">🌾 Agricultural Details</h3>
                  <p className="text-sm"><strong>Climate:</strong> {stateCropsData[selectedState].climate}</p>
                  <p className="text-sm"><strong>Rainfall:</strong> {stateCropsData[selectedState].rainfall}</p>
                  <p className="text-sm"><strong>Soil Type:</strong> {stateCropsData[selectedState].soilType}</p>
                  <p className="text-sm"><strong>Best Season:</strong> {stateCropsData[selectedState].bestSeason}</p>
                </div>
                
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-yellow-800 mb-2">🌱 Major Crops</h3>
                  <div className="flex flex-wrap gap-2">
                    {stateCropsData[selectedState].majorCrops.map((crop, index) => (
                      <span 
                        key={index}
                        className="bg-yellow-200 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {crop}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-6 text-center">
              <div className="text-6xl mb-4">🗺️</div>
              <h2 className="text-xl font-semibold text-gray-700 mb-2">Select a State</h2>
              <p className="text-gray-600">Click on any state in the map to view detailed agricultural information</p>
              <div className="mt-4 text-sm text-gray-500">
                Available states: {Object.keys(stateGeometry).length}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Hover Tooltip */}
      {hoveredState && stateCropsData[hoveredState] && (
        <div className="fixed top-4 right-4 bg-gray-900 text-white p-4 rounded-lg shadow-lg z-50 max-w-sm">
          <h3 className="font-bold text-lg mb-2">{hoveredState}</h3>
          <p className="text-sm mb-1">Capital: {stateCropsData[hoveredState].capital}</p>
          <p className="text-sm mb-1">Climate: {stateCropsData[hoveredState].climate}</p>
          <p className="text-sm">Main Crops: {stateCropsData[hoveredState].majorCrops.slice(0, 3).join(', ')}</p>
        </div>
      )}

      {/* Legend */}
      <div className="mt-8 bg-gray-50 p-4 rounded-lg">
        <h3 className="font-semibold text-gray-800 mb-3">🎨 Map Legend</h3>
        <div className="flex flex-wrap gap-6">
          <div className="flex items-center">
            <div className="w-4 h-4 bg-emerald-500 rounded mr-2"></div>
            <span className="text-sm">Default State</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-blue-500 rounded mr-2"></div>
            <span className="text-sm">Hovered State</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-blue-800 rounded mr-2"></div>
            <span className="text-sm">Selected State</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-blue-200 rounded mr-2"></div>
            <span className="text-sm">Water/Ocean</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveIndiaMap;