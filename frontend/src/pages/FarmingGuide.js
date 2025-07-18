import React, { useState } from 'react';

const FarmingGuide = () => {
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [selectedState, setSelectedState] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('');
  const [recommendations, setRecommendations] = useState([]);
  const [showAnalyzer, setShowAnalyzer] = useState(false);

  // Indian states for selection
  const indianStates = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat',
    'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh',
    'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
    'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh',
    'Uttarakhand', 'West Bengal', 'Delhi', 'Jammu and Kashmir', 'Ladakh'
  ];

  // Months for selection
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Enhanced crop data with pesticides and state-specific information
  const crops = [
    {
      id: 1,
      name: 'Rice (धान)',
      season: 'Kharif',
      duration: '120-150 days',
      investment: '₹25,000/hectare',
      profit: '₹15,000/hectare',
      difficulty: 'Easy',
      description: 'Rice is the staple food crop of India. Perfect for beginners in monsoon season.',
      tips: [
        'Use certified seeds',
        'Maintain water level',
        'Apply fertilizers in splits',
        'Control weeds early'
      ],
      yield: '40-60 quintals/hectare',
      soilType: 'Clay loam',
      temperature: '20-35°C',
      waterRequirement: 'High',
      bestStates: ['West Bengal', 'Uttar Pradesh', 'Punjab', 'Andhra Pradesh', 'Tamil Nadu'],
      stateYields: {
        'West Bengal': '45-65 quintals/hectare',
        'Uttar Pradesh': '42-58 quintals/hectare',
        'Punjab': '60-75 quintals/hectare',
        'Andhra Pradesh': '50-70 quintals/hectare',
        'Tamil Nadu': '48-62 quintals/hectare'
      },
      sowingMonths: ['June', 'July', 'August'],
      harvestMonths: ['October', 'November', 'December'],
      pesticides: [
        { name: 'Chlorpyrifos', purpose: 'Stem borer control', dosage: '2ml/liter', timing: '20-25 days after transplanting' },
        { name: 'Carbofuran', purpose: 'Root pest control', dosage: '1kg/hectare', timing: 'At transplanting' },
        { name: 'Tricyclazole', purpose: 'Blast disease', dosage: '0.6g/liter', timing: 'Panicle initiation stage' },
        { name: '2,4-D', purpose: 'Weed control', dosage: '2.5kg/hectare', timing: '15-20 days after transplanting' }
      ],
      diseases: ['Blast', 'Brown spot', 'Bacterial leaf blight', 'Stem borer'],
      marketPrice: '₹1,800-2,200/quintal'
    },
    {
      id: 2,
      name: 'Wheat (गेहूं)',
      season: 'Rabi',
      duration: '120-150 days',
      investment: '₹20,000/hectare',
      profit: '₹12,000/hectare',
      difficulty: 'Easy',
      description: 'Wheat is easy to grow and perfect for new farmers in winter season.',
      tips: [
        'Sow at correct depth',
        'Use recommended seed rate',
        'Apply pre-sowing irrigation',
        'Harvest at proper time'
      ],
      yield: '35-50 quintals/hectare',
      soilType: 'Loam',
      temperature: '10-25°C',
      waterRequirement: 'Medium',
      bestStates: ['Uttar Pradesh', 'Punjab', 'Haryana', 'Madhya Pradesh', 'Bihar'],
      stateYields: {
        'Uttar Pradesh': '32-48 quintals/hectare',
        'Punjab': '45-55 quintals/hectare',
        'Haryana': '42-52 quintals/hectare',
        'Madhya Pradesh': '35-45 quintals/hectare',
        'Bihar': '28-38 quintals/hectare'
      },
      sowingMonths: ['November', 'December'],
      harvestMonths: ['March', 'April'],
      pesticides: [
        { name: 'Malathion', purpose: 'Aphid control', dosage: '2ml/liter', timing: 'When aphids appear' },
        { name: 'Propiconazole', purpose: 'Rust control', dosage: '1ml/liter', timing: 'At disease appearance' },
        { name: 'Pendimethalin', purpose: 'Weed control', dosage: '3.3ml/liter', timing: 'Pre-emergence' },
        { name: 'Chlorpyrifos', purpose: 'Termite control', dosage: '4ml/liter', timing: 'Soil treatment' }
      ],
      diseases: ['Rust', 'Smut', 'Powdery mildew', 'Aphids'],
      marketPrice: '₹1,900-2,300/quintal'
    },
    {
      id: 3,
      name: 'Potato (आलू)',
      season: 'Rabi',
      duration: '90-120 days',
      investment: '₹50,000/hectare',
      profit: '₹40,000/hectare',
      difficulty: 'Easy',
      description: 'Potato is highly profitable and easy to grow for beginners.',
      tips: [
        'Use certified seed tubers',
        'Plant at proper depth',
        'Earth up regularly',
        'Control diseases'
      ],
      yield: '200-300 quintals/hectare',
      soilType: 'Sandy loam',
      temperature: '15-20°C',
      waterRequirement: 'Medium',
      bestStates: ['Uttar Pradesh', 'Punjab', 'Bihar', 'Gujarat', 'Haryana'],
      stateYields: {
        'Uttar Pradesh': '220-320 quintals/hectare',
        'Punjab': '280-350 quintals/hectare',
        'Bihar': '180-250 quintals/hectare',
        'Gujarat': '250-330 quintals/hectare',
        'Haryana': '240-300 quintals/hectare'
      },
      sowingMonths: ['October', 'November', 'December'],
      harvestMonths: ['January', 'February', 'March'],
      pesticides: [
        { name: 'Mancozeb', purpose: 'Late blight control', dosage: '2.5g/liter', timing: 'Every 10-15 days' },
        { name: 'Imidacloprid', purpose: 'Aphid control', dosage: '0.5ml/liter', timing: 'When aphids appear' },
        { name: 'Metalaxyl', purpose: 'Early blight', dosage: '2g/liter', timing: 'Preventive spray' },
        { name: 'Chlorpyrifos', purpose: 'Cutworm control', dosage: '2ml/liter', timing: 'Soil application' }
      ],
      diseases: ['Late blight', 'Early blight', 'Black scurf', 'Aphids'],
      marketPrice: '₹600-1,200/quintal'
    },
    {
      id: 4,
      name: 'Tomato (टमाटर)',
      season: 'All seasons',
      duration: '90-120 days',
      investment: '₹80,000/hectare',
      profit: '₹100,000/hectare',
      difficulty: 'Medium',
      description: 'Tomato is very profitable but requires more care and attention.',
      tips: [
        'Use disease-resistant varieties',
        'Provide plant support',
        'Regular pruning needed',
        'Harvest at right time'
      ],
      yield: '300-500 quintals/hectare',
      soilType: 'Well-drained loam',
      temperature: '20-25°C',
      waterRequirement: 'Medium',
      bestStates: ['Maharashtra', 'Karnataka', 'Andhra Pradesh', 'Uttar Pradesh', 'Gujarat'],
      stateYields: {
        'Maharashtra': '350-550 quintals/hectare',
        'Karnataka': '400-600 quintals/hectare',
        'Andhra Pradesh': '380-520 quintals/hectare',
        'Uttar Pradesh': '320-480 quintals/hectare',
        'Gujarat': '360-500 quintals/hectare'
      },
      sowingMonths: ['June', 'July', 'October', 'November'],
      harvestMonths: ['September', 'October', 'January', 'February'],
      pesticides: [
        { name: 'Copper oxychloride', purpose: 'Bacterial wilt', dosage: '3g/liter', timing: 'Every 15 days' },
        { name: 'Carbendazim', purpose: 'Fusarium wilt', dosage: '1g/liter', timing: 'Soil drenching' },
        { name: 'Lambda-cyhalothrin', purpose: 'Fruit borer', dosage: '1ml/liter', timing: 'At flowering' },
        { name: 'Streptomycin', purpose: 'Bacterial diseases', dosage: '0.5g/liter', timing: 'Every 10 days' }
      ],
      diseases: ['Early blight', 'Late blight', 'Fusarium wilt', 'Fruit borer'],
      marketPrice: '₹500-2,000/quintal'
    },
    {
      id: 5,
      name: 'Onion (प्याज)',
      season: 'Rabi',
      duration: '150-180 days',
      investment: '₹40,000/hectare',
      profit: '₹50,000/hectare',
      difficulty: 'Medium',
      description: 'Onion has good market demand and storage life.',
      tips: [
        'Prepare raised beds',
        'Use quality seeds',
        'Apply organic manure',
        'Cure before storage'
      ],
      yield: '200-300 quintals/hectare',
      soilType: 'Sandy loam',
      temperature: '15-25°C',
      waterRequirement: 'Medium',
      bestStates: ['Maharashtra', 'Gujarat', 'Karnataka', 'Rajasthan', 'Madhya Pradesh'],
      stateYields: {
        'Maharashtra': '250-350 quintals/hectare',
        'Gujarat': '220-320 quintals/hectare',
        'Karnataka': '240-330 quintals/hectare',
        'Rajasthan': '200-280 quintals/hectare',
        'Madhya Pradesh': '210-290 quintals/hectare'
      },
      sowingMonths: ['November', 'December'],
      harvestMonths: ['April', 'May'],
      pesticides: [
        { name: 'Dimethoate', purpose: 'Thrips control', dosage: '2ml/liter', timing: 'When thrips appear' },
        { name: 'Mancozeb', purpose: 'Purple blotch', dosage: '2.5g/liter', timing: 'Every 15 days' },
        { name: 'Quinalphos', purpose: 'Cutworm control', dosage: '2ml/liter', timing: 'Soil application' },
        { name: 'Copper sulphate', purpose: 'Downy mildew', dosage: '3g/liter', timing: 'Preventive spray' }
      ],
      diseases: ['Purple blotch', 'Downy mildew', 'Black mold', 'Thrips'],
      marketPrice: '₹800-2,500/quintal'
    },
    {
      id: 6,
      name: 'Chickpea (चना)',
      season: 'Rabi',
      duration: '120-150 days',
      investment: '₹15,000/hectare',
      profit: '₹20,000/hectare',
      difficulty: 'Easy',
      description: 'Chickpea is very easy to grow and improves soil fertility.',
      tips: [
        'Inoculate seeds',
        'Sow at proper spacing',
        'Apply phosphorus',
        'Harvest when dry'
      ],
      yield: '15-25 quintals/hectare',
      soilType: 'Well-drained loam',
      temperature: '15-25°C',
      waterRequirement: 'Low',
      bestStates: ['Madhya Pradesh', 'Rajasthan', 'Maharashtra', 'Karnataka', 'Uttar Pradesh'],
      stateYields: {
        'Madhya Pradesh': '18-28 quintals/hectare',
        'Rajasthan': '16-24 quintals/hectare',
        'Maharashtra': '17-26 quintals/hectare',
        'Karnataka': '15-23 quintals/hectare',
        'Uttar Pradesh': '14-22 quintals/hectare'
      },
      sowingMonths: ['October', 'November'],
      harvestMonths: ['March', 'April'],
      pesticides: [
        { name: 'Quinalphos', purpose: 'Pod borer control', dosage: '2ml/liter', timing: 'At flowering' },
        { name: 'Carbendazim', purpose: 'Wilt control', dosage: '1g/liter', timing: 'Seed treatment' },
        { name: 'Thiram', purpose: 'Seed treatment', dosage: '2g/kg seed', timing: 'Before sowing' },
        { name: 'Dimethoate', purpose: 'Aphid control', dosage: '1.5ml/liter', timing: 'When aphids appear' }
      ],
      diseases: ['Wilt', 'Blight', 'Root rot', 'Pod borer'],
      marketPrice: '₹4,000-6,000/quintal'
    },
    {
      id: 7,
      name: 'Maize (मक्का)',
      season: 'Kharif',
      duration: '100-120 days',
      investment: '₹15,000/hectare',
      profit: '₹10,000/hectare',
      difficulty: 'Easy',
      description: 'Maize is versatile and easy to grow, good for beginners.',
      tips: [
        'Maintain proper spacing',
        'Apply nitrogen in splits',
        'Control pests early',
        'Harvest at right moisture'
      ],
      yield: '30-40 quintals/hectare',
      soilType: 'Well-drained loam',
      temperature: '20-30°C',
      waterRequirement: 'Medium',
      bestStates: ['Karnataka', 'Andhra Pradesh', 'Tamil Nadu', 'Bihar', 'Uttar Pradesh'],
      stateYields: {
        'Karnataka': '35-45 quintals/hectare',
        'Andhra Pradesh': '32-42 quintals/hectare',
        'Tamil Nadu': '30-40 quintals/hectare',
        'Bihar': '28-38 quintals/hectare',
        'Uttar Pradesh': '30-40 quintals/hectare'
      },
      sowingMonths: ['June', 'July'],
      harvestMonths: ['September', 'October'],
      pesticides: [
        { name: 'Chlorpyrifos', purpose: 'Stem borer control', dosage: '2ml/liter', timing: 'When larvae appear' },
        { name: 'Emamectin benzoate', purpose: 'Fall armyworm', dosage: '0.5g/liter', timing: 'Early infestation' },
        { name: 'Atrazine', purpose: 'Weed control', dosage: '1kg/hectare', timing: 'Pre-emergence' },
        { name: 'Mancozeb', purpose: 'Leaf blight', dosage: '2.5g/liter', timing: 'Preventive spray' }
      ],
      diseases: ['Leaf blight', 'Stalk rot', 'Downy mildew', 'Stem borer'],
      marketPrice: '₹1,400-1,800/quintal'
    },
    {
      id: 8,
      name: 'Sugarcane (गन्ना)',
      season: 'Annual',
      duration: '12-18 months',
      investment: '₹80,000/hectare',
      profit: '₹60,000/hectare',
      difficulty: 'Hard',
      description: 'Sugarcane is a long-term crop with guaranteed purchase but needs more investment.',
      tips: [
        'Use healthy seed cane',
        'Maintain proper irrigation',
        'Apply fertilizers regularly',
        'Control borers'
      ],
      yield: '600-800 quintals/hectare',
      soilType: 'Heavy loam',
      temperature: '20-26°C',
      waterRequirement: 'High',
      bestStates: ['Uttar Pradesh', 'Maharashtra', 'Karnataka', 'Tamil Nadu', 'Gujarat'],
      stateYields: {
        'Uttar Pradesh': '650-850 quintals/hectare',
        'Maharashtra': '700-900 quintals/hectare',
        'Karnataka': '680-880 quintals/hectare',
        'Tamil Nadu': '750-950 quintals/hectare',
        'Gujarat': '720-920 quintals/hectare'
      },
      sowingMonths: ['February', 'March', 'October', 'November'],
      harvestMonths: ['December', 'January', 'February', 'March'],
      pesticides: [
        { name: 'Chlorpyrifos', purpose: 'Termite control', dosage: '4ml/liter', timing: 'Soil treatment' },
        { name: 'Carbofuran', purpose: 'Root borer', dosage: '2kg/hectare', timing: 'At planting' },
        { name: 'Triazophos', purpose: 'Shoot borer', dosage: '2ml/liter', timing: 'When borers appear' },
        { name: 'Copper oxychloride', purpose: 'Red rot', dosage: '3g/liter', timing: 'Preventive spray' }
      ],
      diseases: ['Red rot', 'Smut', 'Wilt', 'Shoot borer'],
      marketPrice: '₹280-350/quintal'
    }
  ];

  // Function to analyze crop recommendations based on state and month
  const analyzeCropRecommendations = () => {
    if (!selectedState || !selectedMonth) {
      alert('Please select both state and month for analysis');
      return;
    }

    const monthIndex = months.indexOf(selectedMonth);
    const recommendations = [];

    crops.forEach(crop => {
      // Check if crop is suitable for selected state
      if (crop.bestStates.includes(selectedState)) {
        // Check if current month is suitable for sowing
        const canSow = crop.sowingMonths.some(month => months.indexOf(month) === monthIndex);
        
        // Check if current month is harvest time
        const canHarvest = crop.harvestMonths.some(month => months.indexOf(month) === monthIndex);
        
        if (canSow || canHarvest) {
          const stateYield = crop.stateYields[selectedState] || crop.yield;
          recommendations.push({
            ...crop,
            stateSpecificYield: stateYield,
            action: canSow ? 'Sow Now' : 'Harvest Now',
            timing: canSow ? 'Perfect sowing time' : 'Harvest season',
            priority: canSow ? 'high' : 'medium'
          });
        }
      }
    });

    // Sort by priority and profit
    recommendations.sort((a, b) => {
      if (a.priority === 'high' && b.priority !== 'high') return -1;
      if (b.priority === 'high' && a.priority !== 'high') return 1;
      return parseInt(b.profit.replace(/[₹,]/g, '')) - parseInt(a.profit.replace(/[₹,]/g, ''));
    });

    setRecommendations(recommendations);
  };

  const beginnerCrops = crops.filter(crop => crop.difficulty === 'Easy');
  const profitableCrops = crops.sort((a, b) => 
    parseInt(b.profit.replace(/[₹,]/g, '')) - parseInt(a.profit.replace(/[₹,]/g, ''))
  ).slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-green-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              📚 Smart Farming Guide
            </h1>
            <p className="text-xl md:text-2xl mb-6">
              AI-Powered Crop Recommendations for Maximum Profit
            </p>
            <button
              onClick={() => setShowAnalyzer(!showAnalyzer)}
              className="bg-white text-green-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors"
            >
              🎯 Get Personalized Recommendations
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Crop Analyzer */}
        {showAnalyzer && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              🎯 Smart Crop Analyzer
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  📍 Select Your State
                </label>
                <select
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="">Choose your state</option>
                  {indianStates.map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  📅 Select Month
                </label>
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="">Choose month</option>
                  {months.map(month => (
                    <option key={month} value={month}>{month}</option>
                  ))}
                </select>
              </div>
              <div className="flex items-end">
                <button
                  onClick={analyzeCropRecommendations}
                  className="w-full bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition-colors font-medium"
                >
                  🔍 Analyze Crops
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Recommendations Results */}
        {recommendations.length > 0 && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              📊 Recommended Crops for {selectedState} in {selectedMonth}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendations.map((crop) => (
                <div key={crop.id} className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6 border-2 border-green-200">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900">{crop.name}</h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      crop.priority === 'high' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {crop.action}
                    </span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">🌾 State Yield:</span>
                      <span className="font-bold text-green-600">{crop.stateSpecificYield}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">💰 Profit:</span>
                      <span className="font-bold text-green-600">{crop.profit}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">⏱️ Duration:</span>
                      <span className="font-medium">{crop.duration}</span>
                    </div>
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <p className="text-blue-800 font-medium">{crop.timing}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedCrop(crop)}
                    className="w-full mt-4 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
                  >
                    View Complete Guide
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Start for Beginners */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            🌱 Best Crops for New Farmers
          </h2>
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
            <div className="flex items-center mb-4">
              <span className="text-2xl mr-3">✅</span>
              <h3 className="text-xl font-semibold text-green-800">
                Why These Crops Are Perfect for Beginners:
              </h3>
            </div>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-green-700">
              <li>• Easy to grow and manage</li>
              <li>• Low investment required</li>
              <li>• Good market demand</li>
              <li>• Less prone to diseases</li>
              <li>• Quick returns</li>
              <li>• Suitable for small farms</li>
            </ul>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {beginnerCrops.map((crop) => (
              <div key={crop.id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">{crop.name}</h3>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                    ✅ Easy
                  </span>
                </div>
                <p className="text-gray-600 mb-4">{crop.description}</p>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">💰 Investment:</span>
                    <span className="font-medium">{crop.investment}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">📈 Profit:</span>
                    <span className="font-medium text-green-600">{crop.profit}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">⏱️ Duration:</span>
                    <span className="font-medium">{crop.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">🌾 Yield:</span>
                    <span className="font-medium">{crop.yield}</span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedCrop(crop)}
                  className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
                >
                  📋 View Complete Guide
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Most Profitable Crops */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            💰 Most Profitable Crops
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {profitableCrops.map((crop, index) => (
              <div key={crop.id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">{crop.name}</h3>
                  <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                    🏆 #{index + 1}
                  </span>
                </div>
                <div className="text-center mb-4">
                  <div className="text-3xl font-bold text-green-600">{crop.profit}</div>
                  <div className="text-gray-600">Expected Profit per hectare</div>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">🌱 Season:</span>
                    <span className="font-medium">{crop.season}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">📊 Difficulty:</span>
                    <span className={`font-medium ${
                      crop.difficulty === 'Easy' ? 'text-green-600' :
                      crop.difficulty === 'Medium' ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {crop.difficulty}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">⏱️ Duration:</span>
                    <span className="font-medium">{crop.duration}</span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedCrop(crop)}
                  className="w-full bg-yellow-600 text-white py-2 px-4 rounded-lg hover:bg-yellow-700 transition-colors"
                >
                  📋 View Details
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* All Crops */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            🌾 Complete Crop Database
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {crops.map((crop) => (
              <div key={crop.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900">{crop.name}</h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      crop.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
                      crop.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {crop.difficulty}
                    </span>
                  </div>

                  <p className="text-gray-600 mb-4">{crop.description}</p>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                      <div className="text-lg font-bold text-blue-800">{crop.yield}</div>
                      <div className="text-xs text-blue-600">Expected Yield</div>
                    </div>
                    <div className="text-center p-3 bg-purple-50 rounded-lg">
                      <div className="text-lg font-bold text-purple-800">{crop.season}</div>
                      <div className="text-xs text-purple-600">Growing Season</div>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">💰 Investment:</span>
                      <span className="font-medium">{crop.investment}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">📈 Profit:</span>
                      <span className="font-medium text-green-600">{crop.profit}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">⏱️ Duration:</span>
                      <span className="font-medium">{crop.duration}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedCrop(crop)}
                    className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    📋 Complete Guide & Pesticides
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Enhanced Crop Detail Modal */}
      {selectedCrop && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-5xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">{selectedCrop.name}</h2>
                <button
                  onClick={() => setSelectedCrop(null)}
                  className="text-gray-500 hover:text-gray-700 text-3xl font-bold"
                >
                  ×
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column */}
                <div>
                  <div className="mb-6">
                    <div className="flex items-center gap-4 mb-4">
                      <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                        selectedCrop.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
                        selectedCrop.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {selectedCrop.difficulty} Level
                      </span>
                      <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                        {selectedCrop.season} Season
                      </span>
                    </div>
                    <p className="text-gray-700 text-lg">{selectedCrop.description}</p>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">📊 Crop Details</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-gray-600">🌱 Season:</span>
                        <span className="font-medium">{selectedCrop.season}</span>
                      </div>
                      <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-gray-600">⏱️ Duration:</span>
                        <span className="font-medium">{selectedCrop.duration}</span>
                      </div>
                      <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-gray-600">🌡️ Temperature:</span>
                        <span className="font-medium">{selectedCrop.temperature}</span>
                      </div>
                      <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-gray-600">🌍 Soil Type:</span>
                        <span className="font-medium">{selectedCrop.soilType}</span>
                      </div>
                      <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-gray-600">💧 Water Need:</span>
                        <span className="font-medium">{selectedCrop.waterRequirement}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">💰 Economics</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between p-3 bg-red-50 rounded-lg">
                        <span className="text-gray-600">💸 Investment:</span>
                        <span className="font-medium text-red-800">{selectedCrop.investment}</span>
                      </div>
                      <div className="flex justify-between p-3 bg-green-50 rounded-lg">
                        <span className="text-gray-600">📈 Expected Profit:</span>
                        <span className="font-medium text-green-800">{selectedCrop.profit}</span>
                      </div>
                      <div className="flex justify-between p-3 bg-blue-50 rounded-lg">
                        <span className="text-gray-600">🌾 Yield:</span>
                        <span className="font-medium text-blue-800">{selectedCrop.yield}</span>
                      </div>
                      <div className="flex justify-between p-3 bg-purple-50 rounded-lg">
                        <span className="text-gray-600">🏪 Market Price:</span>
                        <span className="font-medium text-purple-800">{selectedCrop.marketPrice}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div>
                  {/* Pesticides Section */}
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">🧪 Pesticides & Treatment</h3>
                    <div className="space-y-3">
                      {selectedCrop.pesticides.map((pesticide, index) => (
                        <div key={index} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-gray-900">{pesticide.name}</h4>
                            <span className="text-sm text-gray-600">{pesticide.dosage}</span>
                          </div>
                          <div className="text-sm text-gray-600 mb-1">
                            <span className="font-medium">Purpose:</span> {pesticide.purpose}
                          </div>
                          <div className="text-sm text-green-600">
                            <span className="font-medium">Timing:</span> {pesticide.timing}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* State-wise Yields */}
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">📍 State-wise Yields</h3>
                    <div className="space-y-2">
                      {selectedCrop.bestStates.map((state, index) => (
                        <div key={index} className="flex justify-between p-3 bg-blue-50 rounded-lg">
                          <span className="text-gray-700">{state}</span>
                          <span className="font-medium text-blue-800">
                            {selectedCrop.stateYields[state] || selectedCrop.yield}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Timing Information */}
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">📅 Timing Schedule</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-green-50 p-4 rounded-lg">
                        <h4 className="font-medium text-green-800 mb-2">🌱 Sowing Months</h4>
                        <div className="space-y-1">
                          {selectedCrop.sowingMonths.map((month, index) => (
                            <div key={index} className="text-sm text-green-700">{month}</div>
                          ))}
                        </div>
                      </div>
                      <div className="bg-yellow-50 p-4 rounded-lg">
                        <h4 className="font-medium text-yellow-800 mb-2">🌾 Harvest Months</h4>
                        <div className="space-y-1">
                          {selectedCrop.harvestMonths.map((month, index) => (
                            <div key={index} className="text-sm text-yellow-700">{month}</div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Farming Tips */}
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">💡 Step-by-Step Farming Guide</h3>
                <div className="bg-green-50 rounded-lg p-4">
                  <ul className="space-y-3">
                    {selectedCrop.tips.map((tip, index) => (
                      <li key={index} className="flex items-start">
                        <span className="bg-green-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mr-3 mt-0.5">
                          {index + 1}
                        </span>
                        <span className="text-gray-700 flex-1">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FarmingGuide;
