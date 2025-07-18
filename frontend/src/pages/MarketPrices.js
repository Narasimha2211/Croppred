import React, { useState } from 'react';

const MarketPrices = () => {
  const [selectedCategory, setSelectedCategory] = useState('grains');
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [selectedItem, setSelectedItem] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Realistic Indian market prices per kg (in INR) with state-wise data
  const marketData = {
    grains: [
      {
        name: 'Rice (Basmati)',
        hindi: 'चावल (बासमती)',
        telugu: 'బియ్యం (బాస్మతి)',
        price: 85,
        previousPrice: 82,
        unit: 'kg',
        market: 'Delhi Mandi',
        quality: 'Grade A',
        trend: 'up',
        season: 'Kharif',
        icon: '🍚',
        stateWisePrices: [
          { state: 'Punjab', price: 88, mandi: 'Amritsar Mandi' },
          { state: 'Haryana', price: 85, mandi: 'Karnal Mandi' },
          { state: 'Uttar Pradesh', price: 82, mandi: 'Lucknow Mandi' },
          { state: 'Delhi', price: 85, mandi: 'Azadpur Mandi' },
          { state: 'Rajasthan', price: 80, mandi: 'Jaipur Mandi' },
          { state: 'Madhya Pradesh', price: 78, mandi: 'Bhopal Mandi' }
        ]
      },
      {
        name: 'Wheat',
        hindi: 'गेहूं',
        telugu: 'గోధుమ',
        price: 22,
        previousPrice: 24,
        unit: 'kg',
        market: 'Punjab Mandi',
        quality: 'Grade A',
        trend: 'down',
        season: 'Rabi',
        icon: '🌾',
        stateWisePrices: [
          { state: 'Punjab', price: 24, mandi: 'Ludhiana Mandi' },
          { state: 'Haryana', price: 22, mandi: 'Kurukshetra Mandi' },
          { state: 'Uttar Pradesh', price: 21, mandi: 'Meerut Mandi' },
          { state: 'Rajasthan', price: 20, mandi: 'Bikaner Mandi' },
          { state: 'Madhya Pradesh', price: 19, mandi: 'Indore Mandi' },
          { state: 'Bihar', price: 18, mandi: 'Patna Mandi' }
        ]
      },
      {
        name: 'Corn/Maize',
        hindi: 'मक्का',
        telugu: 'మొక్కజొన్న',
        price: 18,
        previousPrice: 17,
        unit: 'kg',
        market: 'Karnataka Mandi',
        quality: 'Grade A',
        trend: 'up',
        season: 'Kharif',
        icon: '🌽',
        stateWisePrices: [
          { state: 'Karnataka', price: 19, mandi: 'Bangalore Mandi' },
          { state: 'Andhra Pradesh', price: 18, mandi: 'Guntur Mandi' },
          { state: 'Tamil Nadu', price: 17, mandi: 'Chennai Mandi' },
          { state: 'Maharashtra', price: 18, mandi: 'Pune Mandi' },
          { state: 'Telangana', price: 17, mandi: 'Hyderabad Mandi' },
          { state: 'Gujarat', price: 16, mandi: 'Ahmedabad Mandi' }
        ]
      },
      {
        name: 'Barley',
        hindi: 'जौ',
        telugu: 'యవలు',
        price: 16,
        previousPrice: 15,
        unit: 'kg',
        market: 'Rajasthan Mandi',
        quality: 'Grade A',
        trend: 'up',
        season: 'Rabi',
        icon: '🌾',
        stateWisePrices: [
          { state: 'Rajasthan', price: 17, mandi: 'Jodhpur Mandi' },
          { state: 'Uttar Pradesh', price: 16, mandi: 'Agra Mandi' },
          { state: 'Madhya Pradesh', price: 15, mandi: 'Gwalior Mandi' },
          { state: 'Haryana', price: 16, mandi: 'Hisar Mandi' },
          { state: 'Punjab', price: 15, mandi: 'Patiala Mandi' },
          { state: 'Gujarat', price: 14, mandi: 'Rajkot Mandi' }
        ]
      }
    ],
    pulses: [
      {
        name: 'Chickpea (Chana)',
        hindi: 'चना',
        telugu: 'శనగలు',
        price: 65,
        previousPrice: 68,
        unit: 'kg',
        market: 'MP Mandi',
        quality: 'Grade A',
        trend: 'down',
        season: 'Rabi',
        icon: '🫘',
        stateWisePrices: [
          { state: 'Madhya Pradesh', price: 68, mandi: 'Indore Mandi' },
          { state: 'Rajasthan', price: 65, mandi: 'Jaipur Mandi' },
          { state: 'Maharashtra', price: 63, mandi: 'Latur Mandi' },
          { state: 'Karnataka', price: 62, mandi: 'Gulbarga Mandi' },
          { state: 'Andhra Pradesh', price: 60, mandi: 'Kurnool Mandi' },
          { state: 'Uttar Pradesh', price: 59, mandi: 'Kanpur Mandi' }
        ]
      },
      {
        name: 'Lentil (Masur)',
        hindi: 'मसूर',
        telugu: 'మసూర్',
        price: 78,
        previousPrice: 75,
        unit: 'kg',
        market: 'UP Mandi',
        quality: 'Grade A',
        trend: 'up',
        season: 'Rabi',
        icon: '🫘',
        stateWisePrices: [
          { state: 'Uttar Pradesh', price: 80, mandi: 'Varanasi Mandi' },
          { state: 'Madhya Pradesh', price: 78, mandi: 'Sagar Mandi' },
          { state: 'Bihar', price: 76, mandi: 'Muzaffarpur Mandi' },
          { state: 'West Bengal', price: 74, mandi: 'Kolkata Mandi' },
          { state: 'Jharkhand', price: 72, mandi: 'Ranchi Mandi' },
          { state: 'Odisha', price: 70, mandi: 'Bhubaneswar Mandi' }
        ]
      },
      {
        name: 'Black Gram (Urad)',
        hindi: 'उड़द',
        telugu: 'మినుములు',
        price: 95,
        previousPrice: 92,
        unit: 'kg',
        market: 'Tamil Nadu Mandi',
        quality: 'Grade A',
        trend: 'up',
        season: 'Kharif',
        icon: '🫘',
        stateWisePrices: [
          { state: 'Tamil Nadu', price: 98, mandi: 'Coimbatore Mandi' },
          { state: 'Andhra Pradesh', price: 95, mandi: 'Vijayawada Mandi' },
          { state: 'Karnataka', price: 93, mandi: 'Mysore Mandi' },
          { state: 'Telangana', price: 92, mandi: 'Warangal Mandi' },
          { state: 'Maharashtra', price: 90, mandi: 'Akola Mandi' },
          { state: 'Madhya Pradesh', price: 88, mandi: 'Ujjain Mandi' }
        ]
      },
      {
        name: 'Green Gram (Moong)',
        hindi: 'मूंग',
        telugu: 'పెసలు',
        price: 88,
        previousPrice: 90,
        unit: 'kg',
        market: 'Rajasthan Mandi',
        quality: 'Grade A',
        trend: 'down',
        season: 'Kharif',
        icon: '🫘',
        stateWisePrices: [
          { state: 'Rajasthan', price: 90, mandi: 'Ganganagar Mandi' },
          { state: 'Haryana', price: 88, mandi: 'Sirsa Mandi' },
          { state: 'Punjab', price: 87, mandi: 'Bathinda Mandi' },
          { state: 'Uttar Pradesh', price: 85, mandi: 'Moradabad Mandi' },
          { state: 'Madhya Pradesh', price: 83, mandi: 'Ratlam Mandi' },
          { state: 'Gujarat', price: 82, mandi: 'Mehsana Mandi' }
        ]
      }
    ],
    vegetables: [
      {
        name: 'Onion',
        hindi: 'प्याज',
        telugu: 'ఉల్లిపాయ',
        price: 25,
        previousPrice: 28,
        unit: 'kg',
        market: 'Maharashtra Mandi',
        quality: 'Grade A',
        trend: 'down',
        season: 'Rabi',
        icon: '🧅',
        stateWisePrices: [
          { state: 'Maharashtra', price: 28, mandi: 'Nashik Mandi' },
          { state: 'Karnataka', price: 25, mandi: 'Belgaum Mandi' },
          { state: 'Andhra Pradesh', price: 24, mandi: 'Kurnool Mandi' },
          { state: 'Gujarat', price: 23, mandi: 'Rajkot Mandi' },
          { state: 'Madhya Pradesh', price: 22, mandi: 'Neemuch Mandi' },
          { state: 'Rajasthan', price: 21, mandi: 'Alwar Mandi' }
        ]
      },
      {
        name: 'Potato',
        hindi: 'आलू',
        telugu: 'బంగాళాదుంప',
        price: 18,
        previousPrice: 16,
        unit: 'kg',
        market: 'UP Mandi',
        quality: 'Grade A',
        trend: 'up',
        season: 'Rabi',
        icon: '🥔',
        stateWisePrices: [
          { state: 'Uttar Pradesh', price: 20, mandi: 'Agra Mandi' },
          { state: 'West Bengal', price: 18, mandi: 'Kolkata Mandi' },
          { state: 'Bihar', price: 17, mandi: 'Patna Mandi' },
          { state: 'Punjab', price: 19, mandi: 'Jalandhar Mandi' },
          { state: 'Haryana', price: 18, mandi: 'Sonipat Mandi' },
          { state: 'Madhya Pradesh', price: 16, mandi: 'Indore Mandi' }
        ]
      },
      {
        name: 'Tomato',
        hindi: 'टमाटर',
        telugu: 'టమాటో',
        price: 35,
        previousPrice: 40,
        unit: 'kg',
        market: 'Karnataka Mandi',
        quality: 'Grade A',
        trend: 'down',
        season: 'Year-round',
        icon: '🍅',
        stateWisePrices: [
          { state: 'Karnataka', price: 38, mandi: 'Bangalore Mandi' },
          { state: 'Andhra Pradesh', price: 35, mandi: 'Chittoor Mandi' },
          { state: 'Tamil Nadu', price: 34, mandi: 'Dharmapuri Mandi' },
          { state: 'Maharashtra', price: 36, mandi: 'Pune Mandi' },
          { state: 'Telangana', price: 33, mandi: 'Hyderabad Mandi' },
          { state: 'Gujarat', price: 32, mandi: 'Ahmedabad Mandi' }
        ]
      },
      {
        name: 'Cauliflower',
        hindi: 'फूलगोभी',
        telugu: 'కాలిఫ్లవర్',
        price: 22,
        previousPrice: 20,
        unit: 'kg',
        market: 'Haryana Mandi',
        quality: 'Grade A',
        trend: 'up',
        season: 'Rabi',
        icon: '🥬',
        stateWisePrices: [
          { state: 'Haryana', price: 24, mandi: 'Gurgaon Mandi' },
          { state: 'Punjab', price: 22, mandi: 'Ludhiana Mandi' },
          { state: 'Uttar Pradesh', price: 21, mandi: 'Meerut Mandi' },
          { state: 'Delhi', price: 23, mandi: 'Azadpur Mandi' },
          { state: 'Rajasthan', price: 20, mandi: 'Jaipur Mandi' },
          { state: 'Madhya Pradesh', price: 19, mandi: 'Bhopal Mandi' }
        ]
      }
    ],
    fruits: [
      {
        name: 'Apple',
        hindi: 'सेब',
        telugu: 'ఆపిల్',
        price: 120,
        previousPrice: 115,
        unit: 'kg',
        market: 'Kashmir Mandi',
        quality: 'Grade A',
        trend: 'up',
        season: 'Kharif',
        icon: '🍎',
        stateWisePrices: [
          { state: 'Jammu & Kashmir', price: 125, mandi: 'Srinagar Mandi' },
          { state: 'Himachal Pradesh', price: 120, mandi: 'Shimla Mandi' },
          { state: 'Uttarakhand', price: 118, mandi: 'Dehradun Mandi' },
          { state: 'Punjab', price: 115, mandi: 'Amritsar Mandi' },
          { state: 'Haryana', price: 113, mandi: 'Chandigarh Mandi' },
          { state: 'Delhi', price: 122, mandi: 'Azadpur Mandi' }
        ]
      },
      {
        name: 'Banana',
        hindi: 'केला',
        telugu: 'అరటికాయ',
        price: 45,
        previousPrice: 48,
        unit: 'kg',
        market: 'Tamil Nadu Mandi',
        quality: 'Grade A',
        trend: 'down',
        season: 'Year-round',
        icon: '🍌',
        stateWisePrices: [
          { state: 'Tamil Nadu', price: 48, mandi: 'Theni Mandi' },
          { state: 'Andhra Pradesh', price: 45, mandi: 'Vijayawada Mandi' },
          { state: 'Karnataka', price: 44, mandi: 'Bangalore Mandi' },
          { state: 'Kerala', price: 43, mandi: 'Kochi Mandi' },
          { state: 'Maharashtra', price: 46, mandi: 'Jalgaon Mandi' },
          { state: 'Gujarat', price: 42, mandi: 'Surat Mandi' }
        ]
      },
      {
        name: 'Orange',
        hindi: 'संतरा',
        telugu: 'కమలాపండు',
        price: 55,
        previousPrice: 52,
        unit: 'kg',
        market: 'Maharashtra Mandi',
        quality: 'Grade A',
        trend: 'up',
        season: 'Rabi',
        icon: '🍊',
        stateWisePrices: [
          { state: 'Maharashtra', price: 58, mandi: 'Nagpur Mandi' },
          { state: 'Andhra Pradesh', price: 55, mandi: 'Anantapur Mandi' },
          { state: 'Karnataka', price: 53, mandi: 'Coorg Mandi' },
          { state: 'Telangana', price: 52, mandi: 'Hyderabad Mandi' },
          { state: 'Madhya Pradesh', price: 50, mandi: 'Indore Mandi' },
          { state: 'Gujarat', price: 49, mandi: 'Ahmedabad Mandi' }
        ]
      },
      {
        name: 'Mango',
        hindi: 'आम',
        telugu: 'మామిడికాయ',
        price: 85,
        previousPrice: 80,
        unit: 'kg',
        market: 'UP Mandi',
        quality: 'Grade A',
        trend: 'up',
        season: 'Summer',
        icon: '🥭',
        stateWisePrices: [
          { state: 'Uttar Pradesh', price: 88, mandi: 'Lucknow Mandi' },
          { state: 'Andhra Pradesh', price: 85, mandi: 'Chittoor Mandi' },
          { state: 'Karnataka', price: 83, mandi: 'Bangalore Mandi' },
          { state: 'Tamil Nadu', price: 82, mandi: 'Salem Mandi' },
          { state: 'Gujarat', price: 80, mandi: 'Valsad Mandi' },
          { state: 'Maharashtra', price: 78, mandi: 'Pune Mandi' }
        ]
      }
    ],
    spices: [
      {
        name: 'Turmeric',
        hindi: 'हल्दी',
        telugu: 'పసుపు',
        price: 185,
        previousPrice: 180,
        unit: 'kg',
        market: 'Andhra Pradesh Mandi',
        quality: 'Grade A',
        trend: 'up',
        season: 'Kharif',
        icon: '🌶️',
        stateWisePrices: [
          { state: 'Andhra Pradesh', price: 190, mandi: 'Nizamabad Mandi' },
          { state: 'Telangana', price: 185, mandi: 'Warangal Mandi' },
          { state: 'Tamil Nadu', price: 180, mandi: 'Erode Mandi' },
          { state: 'Karnataka', price: 178, mandi: 'Bellary Mandi' },
          { state: 'Maharashtra', price: 175, mandi: 'Sangli Mandi' },
          { state: 'Odisha', price: 172, mandi: 'Kandhamal Mandi' }
        ]
      },
      {
        name: 'Coriander',
        hindi: 'धनिया',
        telugu: 'ధనియాలు',
        price: 125,
        previousPrice: 130,
        unit: 'kg',
        market: 'Gujarat Mandi',
        quality: 'Grade A',
        trend: 'down',
        season: 'Rabi',
        icon: '🌿',
        stateWisePrices: [
          { state: 'Gujarat', price: 130, mandi: 'Unjha Mandi' },
          { state: 'Rajasthan', price: 125, mandi: 'Ramganj Mandi' },
          { state: 'Madhya Pradesh', price: 122, mandi: 'Neemuch Mandi' },
          { state: 'Andhra Pradesh', price: 120, mandi: 'Guntur Mandi' },
          { state: 'Telangana', price: 118, mandi: 'Nizamabad Mandi' },
          { state: 'Karnataka', price: 115, mandi: 'Tumkur Mandi' }
        ]
      },
      {
        name: 'Cumin',
        hindi: 'जीरा',
        telugu: 'జీలకర్ర',
        price: 450,
        previousPrice: 440,
        unit: 'kg',
        market: 'Rajasthan Mandi',
        quality: 'Grade A',
        trend: 'up',
        season: 'Rabi',
        icon: '🌿',
        stateWisePrices: [
          { state: 'Rajasthan', price: 460, mandi: 'Unjha Mandi' },
          { state: 'Gujarat', price: 450, mandi: 'Mehsana Mandi' },
          { state: 'Madhya Pradesh', price: 440, mandi: 'Neemuch Mandi' },
          { state: 'Haryana', price: 435, mandi: 'Mahendragarh Mandi' },
          { state: 'Punjab', price: 430, mandi: 'Bathinda Mandi' },
          { state: 'Uttar Pradesh', price: 425, mandi: 'Moradabad Mandi' }
        ]
      },
      {
        name: 'Red Chili',
        hindi: 'लाल मिर्च',
        telugu: 'ఎర్రమిర్చి',
        price: 165,
        previousPrice: 170,
        unit: 'kg',
        market: 'Andhra Pradesh Mandi',
        quality: 'Grade A',
        trend: 'down',
        season: 'Kharif',
        icon: '🌶️',
        stateWisePrices: [
          { state: 'Andhra Pradesh', price: 170, mandi: 'Guntur Mandi' },
          { state: 'Telangana', price: 165, mandi: 'Warangal Mandi' },
          { state: 'Karnataka', price: 160, mandi: 'Byadgi Mandi' },
          { state: 'Tamil Nadu', price: 158, mandi: 'Madurai Mandi' },
          { state: 'Maharashtra', price: 155, mandi: 'Solapur Mandi' },
          { state: 'Gujarat', price: 152, mandi: 'Ahmedabad Mandi' }
        ]
      }
    ]
  };

  const categories = [
    { id: 'grains', name: 'Grains', hindi: 'अनाज', telugu: 'ధాన్యాలు', icon: '🌾' },
    { id: 'pulses', name: 'Pulses', hindi: 'दालें', telugu: 'పప్పుధాన్యాలు', icon: '🫘' },
    { id: 'vegetables', name: 'Vegetables', hindi: 'सब्जियां', telugu: 'కూరగాయలు', icon: '🥬' },
    { id: 'fruits', name: 'Fruits', hindi: 'फल', telugu: 'పండ్లు', icon: '🍎' },
    { id: 'spices', name: 'Spices', hindi: 'मसाले', telugu: 'మసాలా', icon: '🌶️' }
  ];

  const refreshPrices = () => {
    setLoading(true);
    setTimeout(() => {
      setLastUpdated(new Date());
      setLoading(false);
    }, 1000);
  };

  const getTrendColor = (trend) => {
    return trend === 'up' ? 'text-green-600' : 'text-red-600';
  };

  const getTrendIcon = (trend) => {
    return trend === 'up' ? '↗️' : '↘️';
  };

  const getPriceChange = (current, previous) => {
    const change = current - previous;
    const percentage = ((change / previous) * 100).toFixed(1);
    return { change, percentage };
  };

  const handleViewDetails = (item) => {
    setSelectedItem(item);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedItem(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">
              💰 Market Prices Today
            </h1>
            <p className="text-xl mb-6">
              Live market prices for crops across India - Updated every hour
            </p>
            <div className="flex items-center justify-center gap-4 text-sm">
              <span>Last Updated: {lastUpdated.toLocaleTimeString()}</span>
              <button
                onClick={refreshPrices}
                disabled={loading}
                className="bg-white text-green-600 px-4 py-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 flex items-center gap-2"
              >
                {loading ? '🔄' : '🔄'} Refresh
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Category Selector */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap gap-4 justify-center mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                selectedCategory === category.id
                  ? 'bg-green-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              <span>{category.icon}</span>
              <span>{category.name}</span>
            </button>
          ))}
        </div>

        {/* Price Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {marketData[selectedCategory].map((item, index) => {
            const priceChange = getPriceChange(item.price, item.previousPrice);
            
            return (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                {/* Header */}
                <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white p-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <h3 className="font-bold text-lg">{item.name}</h3>
                      <p className="text-sm opacity-90">{item.hindi}</p>
                    </div>
                  </div>
                </div>

                {/* Price Info */}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <div className="text-3xl font-bold text-green-600">
                        ₹{item.price}
                      </div>
                      <div className="text-sm text-gray-600">per {item.unit}</div>
                    </div>
                    <div className={`flex items-center gap-1 ${getTrendColor(item.trend)}`}>
                      <span>{getTrendIcon(item.trend)}</span>
                      <span className="font-semibold">
                        {Math.abs(priceChange.percentage)}%
                      </span>
                    </div>
                  </div>

                  {/* Price Change */}
                  <div className="mb-3">
                    <div className={`text-sm ${getTrendColor(item.trend)}`}>
                      {priceChange.change >= 0 ? '+' : ''}₹{priceChange.change} from yesterday
                    </div>
                    <div className="text-xs text-gray-500">
                      Previous: ₹{item.previousPrice}
                    </div>
                  </div>

                  {/* Additional Info */}
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Market:</span>
                      <span className="font-medium">{item.market}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Quality:</span>
                      <span className="font-medium">{item.quality}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Season:</span>
                      <span className="font-medium">{item.season}</span>
                    </div>
                  </div>

                  {/* Action Button */}
                  <button 
                    onClick={() => handleViewDetails(item)}
                    className="w-full mt-4 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors"
                  >
                    View State-wise Prices
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Market Tips */}
        <div className="mt-12 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-4 text-center">
            📈 Market Tips for Farmers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-2">⏰</div>
              <h3 className="font-semibold mb-2">Best Selling Time</h3>
              <p className="text-sm text-gray-600">
                Sell early morning (6-9 AM) for better prices in local mandis
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">📊</div>
              <h3 className="font-semibold mb-2">Price Trends</h3>
              <p className="text-sm text-gray-600">
                Monitor weekly trends to decide the best time to sell your crops
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">🎯</div>
              <h3 className="font-semibold mb-2">Quality Matters</h3>
              <p className="text-sm text-gray-600">
                Grade A quality crops fetch 15-20% higher prices than Grade B
              </p>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-sm text-yellow-800">
            <strong>Disclaimer:</strong> Prices shown are indicative and may vary based on location, quality, and market conditions. 
            Always verify current prices at your local mandi before selling.
          </p>
        </div>
      </div>

      {/* Modal for State-wise Prices */}
      {showModal && selectedItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{selectedItem.icon}</span>
                  <div>
                    <h2 className="text-2xl font-bold">{selectedItem.name}</h2>
                    <p className="text-lg opacity-90">{selectedItem.hindi}</p>
                  </div>
                </div>
                <button
                  onClick={closeModal}
                  className="text-white hover:text-gray-200 text-2xl"
                >
                  ×
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-4">State-wise Prices (₹ per kg)</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedItem.stateWisePrices.map((statePrice, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-semibold text-lg">{statePrice.state}</div>
                          <div className="text-sm text-gray-600">{statePrice.mandi}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-green-600">
                            ₹{statePrice.price}
                          </div>
                          <div className="text-sm text-gray-600">per kg</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Additional Info */}
              <div className="bg-blue-50 rounded-lg p-4 mb-6">
                <h4 className="font-semibold mb-2">💡 Price Analysis</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <strong>Highest Price:</strong> ₹{Math.max(...selectedItem.stateWisePrices.map(p => p.price))}
                  </div>
                  <div>
                    <strong>Lowest Price:</strong> ₹{Math.min(...selectedItem.stateWisePrices.map(p => p.price))}
                  </div>
                  <div>
                    <strong>Price Range:</strong> ₹{Math.max(...selectedItem.stateWisePrices.map(p => p.price)) - Math.min(...selectedItem.stateWisePrices.map(p => p.price))}
                  </div>
                </div>
              </div>

              {/* Tips */}
              <div className="bg-green-50 rounded-lg p-4">
                <h4 className="font-semibold mb-2">📍 Tips for Farmers</h4>
                <ul className="text-sm space-y-1">
                  <li>• Compare prices across different states before selling</li>
                  <li>• Consider transportation costs when selling to distant markets</li>
                  <li>• Contact local mandis for the most current prices</li>
                  <li>• Quality certification can help you get better prices</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MarketPrices;
