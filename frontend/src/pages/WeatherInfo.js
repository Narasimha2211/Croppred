import React, { useState, useEffect, useCallback, useMemo } from 'react';
import axios from 'axios';
import { useTranslation } from 'react-i18next';

const WeatherInfo = () => {
  const { t } = useTranslation();
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedCity, setSelectedCity] = useState('Delhi');
  const [searchCity, setSearchCity] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [filteredCities, setFilteredCities] = useState([]);

  // OpenWeatherMap API key, set REACT_APP_OPENWEATHER_API_KEY in frontend/.env
  const API_KEY = process.env.REACT_APP_OPENWEATHER_API_KEY;
  const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

  // Comprehensive list of Indian cities - using useMemo to prevent re-creation
  const indianCities = useMemo(() => [
    'Mumbai', 'Delhi', 'Bengaluru', 'Hyderabad', 'Ahmedabad', 'Chennai', 'Kolkata', 'Surat', 'Pune', 'Jaipur',
    'Lucknow', 'Kanpur', 'Nagpur', 'Indore', 'Thane', 'Bhopal', 'Visakhapatnam', 'Patna', 'Vadodara',
    'Ghaziabad', 'Ludhiana', 'Agra', 'Nashik', 'Faridabad', 'Meerut', 'Rajkot', 'Varanasi',
    'Srinagar', 'Aurangabad', 'Dhanbad', 'Amritsar', 'Allahabad', 'Ranchi', 'Gwalior', 'Jabalpur',
    'Coimbatore', 'Vijayawada', 'Jodhpur', 'Madurai', 'Raipur', 'Kota', 'Chandigarh', 'Guwahati',
    'Tiruchirappalli', 'Bareilly', 'Mysore', 'Tiruppur', 'Gurgaon', 'Aligarh', 'Jalandhar', 'Bhubaneswar',
    'Salem', 'Warangal', 'Guntur', 'Bhiwandi', 'Saharanpur', 'Gorakhpur', 'Bikaner', 'Amravati',
    'Noida', 'Jamshedpur', 'Bhilai', 'Cuttack', 'Firozabad', 'Kochi', 'Nellore', 'Bhavnagar',
    'Dehradun', 'Durgapur', 'Asansol', 'Rourkela', 'Nanded', 'Kolhapur', 'Ajmer', 'Akola',
    'Gulbarga', 'Jamnagar', 'Ujjain', 'Loni', 'Siliguri', 'Jhansi', 'Ulhasnagar', 'Jammu',
    'Mangalore', 'Erode', 'Belgaum', 'Ambattur', 'Tirunelveli', 'Malegaon', 'Gaya', 'Jalgaon',
    'Udaipur', 'Maheshtala', 'Davanagere', 'Kozhikode', 'Kurnool', 'Rajahmundry', 'Bokaro',
    'Bellary', 'Patiala', 'Gopalpur', 'Agartala', 'Bhagalpur', 'Muzaffarnagar', 'Bhatpara',
    'Panihati', 'Latur', 'Dhule', 'Rohtak', 'Korba', 'Bhilwara', 'Berhampur', 'Muzaffarpur',
    'Ahmednagar', 'Mathura', 'Kollam', 'Avadi', 'Kadapa', 'Kamarhati', 'Sambalpur', 'Bilaspur',
    'Shahjahanpur', 'Satara', 'Bijapur', 'Rampur', 'Shivamogga', 'Chandrapur', 'Junagadh',
    'Thrissur', 'Alwar', 'Bardhaman', 'Kulti', 'Kakinada', 'Nizamabad', 'Parbhani', 'Tumkur',
    'Khammam', 'Ozhukarai', 'Bihar Sharif', 'Panipat', 'Darbhanga', 'Bally', 'Aizawl', 'Dewas',
    'Ichalkaranji', 'Karnal', 'Bathinda', 'Jalna', 'Eluru', 'Barabanki', 'Purnia', 'Satna',
    'Mau', 'Sonipat', 'Farrukhabad', 'Sagar', 'Durg', 'Imphal', 'Ratlam', 'Hapur', 'Arrah',
    'Karimnagar', 'Anantapur', 'Etawah', 'Ambernath', 'Bharatpur', 'Begusarai', 'New Delhi',
    'Gandhidham', 'Baranagar', 'Tiruvottiyur', 'Puducherry', 'Sikar', 'Thoothukudi', 'Rewa',
    'Mirzapur', 'Raichur', 'Pali', 'Ramagundam', 'Silchar', 'Jagadhri', 'Dibrugarh', 'Shimla',
    'Tirupati', 'Hospet', 'Shimoga', 'Ongole', 'Nandyal', 'Morena', 'Bhiwani', 'Porbandar',
    'Bharuch', 'Anand', 'Bidar', 'Kumbakonam', 'Mahbubnagar', 'Malappuram', 'Dimapur', 'Tezpur',
    'Gangtok', 'Haldia', 'Fatehpur', 'Navadwip', 'Bagaha', 'Ambala', 'Adilabad', 'Jind',
    'Santipur', 'Karaikudi', 'Veraval', 'Namakkal', 'Sasaram', 'Naihati', 'Singrauli', 'Kishanganj',
    'Raiganj', 'Unnao', 'Guntakal', 'Titagarh', 'Halisahar', 'Machilipatnam', 'Rae Bareli',
    'Jalpaiguri', 'Bodhgaya', 'Bhusawal', 'Khanna', 'Madanapalle', 'Malda', 'Nadiad', 'Secunderabad'
  ], []);

  // Fetch weather data from OpenWeatherMap API
  const fetchWeatherData = useCallback(async (cityName) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await axios.get(
        `${BASE_URL}?q=${cityName},IN&appid=${API_KEY}&units=metric`
      );
      
      const data = response.data;
      
      // Transform the data to match your existing structure
      const transformedData = {
        temperature: Math.round(data.main.temp),
        description: data.weather[0].description,
        humidity: data.main.humidity,
        wind_speed: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
        rainfall_chance: data.clouds.all, // Using cloud coverage as rainfall chance
        pressure: data.main.pressure,
        feels_like: Math.round(data.main.feels_like),
        visibility: data.visibility ? Math.round(data.visibility / 1000) : 'N/A',
        weather_main: data.weather[0].main,
        icon: data.weather[0].icon,
        sunrise: new Date(data.sys.sunrise * 1000).toLocaleTimeString(),
        sunset: new Date(data.sys.sunset * 1000).toLocaleTimeString(),
        farming_conditions: generateFarmingConditions(data)
      };
      
      setWeatherData(transformedData);
    } catch (err) {
      console.error('Weather fetch error:', err);
      if (err.response?.status === 401) {
        setError('API key is invalid. Please check your OpenWeatherMap API key.');
      } else if (err.response?.status === 404) {
        setError(`City "${cityName}" not found. Please try another city.`);
      } else {
        setError('Failed to fetch weather data. Please try again later.');
      }
    } finally {
      setLoading(false);
    }
  }, [API_KEY, BASE_URL]);

  // Generate farming conditions based on weather data
  const generateFarmingConditions = (data) => {
    const temp = data.main.temp;
    const humidity = data.main.humidity;
    const windSpeed = data.wind.speed;
    const weatherMain = data.weather[0].main;
    const pressure = data.main.pressure;
    
    let overall = 'favorable';
    let riskFactors = [];
    let recommendations = [];
    let irrigationAdvice = '';
    
    // Temperature analysis
    if (temp > 35) {
      overall = 'caution';
      riskFactors.push('High temperature may stress crops');
      recommendations.push('Provide shade for sensitive crops');
      recommendations.push('Work during cooler hours (early morning/evening)');
      irrigationAdvice = 'Increase watering frequency due to high temperature';
    } else if (temp < 10) {
      overall = 'caution';
      riskFactors.push('Low temperature may slow crop growth');
      recommendations.push('Protect crops from frost');
      recommendations.push('Consider row covers for sensitive plants');
      irrigationAdvice = 'Reduce watering frequency in cool weather';
    } else if (temp >= 20 && temp <= 30) {
      recommendations.push('Optimal temperature for most crops');
      irrigationAdvice = 'Normal watering schedule recommended';
    } else {
      irrigationAdvice = 'Adjust watering based on soil moisture';
    }
    
    // Humidity analysis
    if (humidity > 80) {
      if (overall === 'favorable') overall = 'caution';
      riskFactors.push('High humidity increases disease risk');
      recommendations.push('Ensure good air circulation');
      recommendations.push('Monitor for fungal diseases');
      recommendations.push('Avoid overhead watering');
    } else if (humidity < 40) {
      riskFactors.push('Low humidity may cause water stress');
      recommendations.push('Increase irrigation frequency');
      recommendations.push('Consider mulching to retain moisture');
    } else {
      recommendations.push('Humidity levels are suitable for farming');
    }
    
    // Wind analysis
    if (windSpeed > 10) {
      riskFactors.push('Strong winds may damage crops');
      recommendations.push('Provide windbreaks for vulnerable crops');
      recommendations.push('Secure loose materials and structures');
    } else if (windSpeed < 2) {
      recommendations.push('Low wind - ensure good ventilation for crops');
    }
    
    // Pressure analysis
    if (pressure < 1000) {
      riskFactors.push('Low pressure may indicate approaching storms');
      recommendations.push('Monitor weather forecasts closely');
    }
    
    // Weather condition analysis
    if (weatherMain === 'Rain') {
      recommendations.push('Good natural irrigation');
      recommendations.push('Postpone spraying activities');
      recommendations.push('Avoid heavy field work on wet soil');
      irrigationAdvice = 'Reduce artificial irrigation due to rainfall';
    } else if (weatherMain === 'Clear') {
      recommendations.push('Ideal conditions for field operations');
      recommendations.push('Good time for harvesting');
      recommendations.push('Perfect for planting activities');
    } else if (weatherMain === 'Thunderstorm') {
      overall = 'unfavorable';
      riskFactors.push('Severe weather may damage crops');
      recommendations.push('Secure loose materials');
      recommendations.push('Avoid field operations during storms');
    } else if (weatherMain === 'Drizzle') {
      recommendations.push('Light rain provides gentle irrigation');
      recommendations.push('Good for seed germination');
    } else if (weatherMain === 'Snow') {
      overall = 'unfavorable';
      riskFactors.push('Snow may damage crops');
      recommendations.push('Protect crops from snow damage');
    } else if (weatherMain === 'Mist' || weatherMain === 'Fog') {
      riskFactors.push('Reduced visibility may affect operations');
      recommendations.push('Wait for better visibility before field work');
    }
    
    // Seasonal recommendations based on temperature
    if (temp > 25) {
      recommendations.push('Consider heat-tolerant crop varieties');
    } else if (temp < 15) {
      recommendations.push('Focus on cool-season crops');
    }
    
    return {
      overall,
      risk_factors: riskFactors.length > 0 ? riskFactors : ['No significant risks identified'],
      recommendations: recommendations.length > 0 ? recommendations : ['General farming conditions are suitable'],
      irrigation_advice: irrigationAdvice || 'Monitor soil moisture and water as needed'
    };
  };

  // Handle city selection
  const handleCitySelect = (city) => {
    setSelectedCity(city);
    setSearchCity('');
    setShowDropdown(false);
  };

  // Handle search input
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchCity(value);
    setShowDropdown(value.length > 0);
  };

  // Handle search input focus
  const handleSearchFocus = () => {
    if (searchCity.length > 0) {
      setShowDropdown(true);
    }
  };

  // Handle search input blur
  const handleSearchBlur = () => {
    // Delay hiding dropdown to allow clicking on options
    setTimeout(() => {
      setShowDropdown(false);
    }, 200);
  };

  // Filter cities based on search
  useEffect(() => {
    if (searchCity.trim() === '') {
      setFilteredCities([]);
    } else {
      const filtered = indianCities.filter(city =>
        city.toLowerCase().includes(searchCity.toLowerCase())
      );
      setFilteredCities(filtered.slice(0, 10)); // Show max 10 results
    }
  }, [searchCity, indianCities]);

  // Fetch weather on mount
  useEffect(() => {
    fetchWeatherData(selectedCity);
  }, [fetchWeatherData, selectedCity]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded mb-4"></div>
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 rounded"></div>
            </div>
            <div className="text-center mt-4">
              <div className="text-blue-600 font-semibold">🌤️ Loading weather data...</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Safe access to weather data
  const farmingConditions = weatherData?.farming_conditions || {};
  const riskFactors = Array.isArray(farmingConditions.risk_factors) ? farmingConditions.risk_factors : [];
  const recommendations = Array.isArray(farmingConditions.recommendations) ? farmingConditions.recommendations : [];

  return (
    <div className="min-h-screen bg-gray-100 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🌤️ {t('Weather Information')}
          </h1>
          <p className="text-lg text-gray-600">
            {t('Real-time weather conditions and farming advice for Indian cities')}
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="flex items-center">
              <div className="text-red-600 mr-3">⚠️</div>
              <div>
                <p className="text-red-800 font-medium">{error}</p>
                <p className="text-red-600 text-sm mt-1">Please try selecting a different city</p>
              </div>
            </div>
          </div>
        )}

        {/* City Search with Dropdown */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            📍 {t('Search City')}
          </h2>
          
          {/* Current Selection */}
          <div className="mb-4">
            <span className="text-sm font-medium text-gray-700">Selected City: </span>
            <span className="text-lg font-semibold text-blue-600">{selectedCity}</span>
          </div>

          {/* Search Input with Dropdown */}
          <div className="relative">
            <input
              type="text"
              value={searchCity}
              onChange={handleSearchChange}
              onFocus={handleSearchFocus}
              onBlur={handleSearchBlur}
              placeholder="🔍 Type to search for a city..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            
            {/* Dropdown */}
            {showDropdown && filteredCities.length > 0 && (
              <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-lg mt-1 shadow-lg z-10 max-h-60 overflow-y-auto">
                {filteredCities.map((city) => (
                  <button
                    key={city}
                    onClick={() => handleCitySelect(city)}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors border-b border-gray-100 last:border-b-0"
                  >
                    <div className="font-medium text-gray-900">{city}</div>
                  </button>
                ))}
              </div>
            )}
            
            {/* No results message */}
            {showDropdown && searchCity && filteredCities.length === 0 && (
              <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-lg mt-1 shadow-lg z-10 p-4 text-center text-gray-500">
                No cities found matching "{searchCity}"
              </div>
            )}
          </div>
        </div>

        {weatherData && (
          <div className="space-y-6">
            {/* Current Weather */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                🌡️ {t('Current Weather in')} {selectedCity}
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="text-center">
                  <div className="text-6xl font-bold text-blue-600 mb-2">
                    {weatherData.temperature}°C
                  </div>
                  <div className="text-lg text-gray-600 mb-4 capitalize">
                    {weatherData.description}
                  </div>
                  <div className="text-sm text-gray-500">
                    Feels like {weatherData.feels_like}°C
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-700 font-medium">💧 Humidity</span>
                    <span className="text-gray-900 font-semibold">{weatherData.humidity}%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-700 font-medium">💨 Wind Speed</span>
                    <span className="text-gray-900 font-semibold">{weatherData.wind_speed} km/h</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-700 font-medium">☁️ Cloud Cover</span>
                    <span className="text-gray-900 font-semibold">{weatherData.rainfall_chance}%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-700 font-medium">📊 Pressure</span>
                    <span className="text-gray-900 font-semibold">{weatherData.pressure} hPa</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-700 font-medium">🌅 Sunrise</span>
                    <span className="text-gray-900 font-semibold">{weatherData.sunrise}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-700 font-medium">🌇 Sunset</span>
                    <span className="text-gray-900 font-semibold">{weatherData.sunset}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Farming Conditions */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                🌾 {t('Farming Conditions')}
              </h2>
              
              <div className="mb-6">
                <div className="flex items-center gap-3">
                  <span className="text-lg font-medium text-gray-700">Overall Status:</span>
                  <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                    farmingConditions.overall === 'favorable' 
                      ? 'bg-green-100 text-green-800'
                      : farmingConditions.overall === 'caution'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {farmingConditions.overall === 'favorable' ? '✅ Favorable' : 
                     farmingConditions.overall === 'caution' ? '⚠️ Caution' : '❌ Unfavorable'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Irrigation Advice */}
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-blue-800 mb-2">💧 Irrigation Advice</h3>
                  <p className="text-sm text-blue-700">
                    {farmingConditions.irrigation_advice}
                  </p>
                </div>

                {/* Risk Factors */}
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-yellow-800 mb-2">⚠️ Risk Factors</h3>
                  <ul className="text-sm text-yellow-700 space-y-1">
                    {riskFactors.map((risk, index) => (
                      <li key={index} className="flex items-start">
                        <span className="mr-2 mt-1">•</span>
                        <span>{String(risk)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Recommendations */}
                <div className="bg-green-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-green-800 mb-2">💡 Recommendations</h3>
                  <ul className="text-sm text-green-700 space-y-1">
                    {recommendations.map((rec, index) => (
                      <li key={index} className="flex items-start">
                        <span className="mr-2 mt-1">•</span>
                        <span>{String(rec)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherInfo;
