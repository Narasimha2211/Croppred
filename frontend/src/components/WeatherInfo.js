import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';

const WeatherInfo = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCity, setSelectedCity] = useState('Delhi');
  const [searchCity, setSearchCity] = useState('');

  // Comprehensive list of Indian cities (memoized to avoid re-creation)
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
    'Jalpaiguri', 'Bodhgaya', 'Bhusawal', 'Khanna', 'Madanapalle', 'Malda', 'Nadiad', 'Secunderabad',
    'Raigarh', 'Tenali', 'Kharagpur', 'Hindupur', 'Mandsaur', 'Srikakulam', 'Katihar', 'Bhind',
    'Yavatmal', 'Sangli', 'Balasore', 'Hisar', 'Firozpur', 'Markapur', 'Jaunpur', 'Uluberia',
    'Cuddapah', 'Proddatur', 'Narasaraopet', 'Tadpatri', 'Suryapet', 'Miryalaguda', 'Tadipatri',
    'Kavali', 'Palacole', 'Chittoor', 'Vizianagaram', 'Bhimavaram', 'Rajam', 'Mandapeta',
    'Bapatla', 'Narasapur', 'Tuni', 'Amalapuram', 'Repalle', 'Gudivada', 'Jaggaiahpet'
  ], []);

  const [filteredCities, setFilteredCities] = useState([]);

  // Fetch weather data
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(`http://localhost:8000/weather/${selectedCity}`);
        console.log('Weather API Response:', response.data);
        setWeatherData(response.data);
      } catch (err) {
        console.error('Weather fetch error:', err);
        setError('Failed to fetch weather data. Please check if the backend server is running.');
        setWeatherData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [selectedCity]);

  // Filter cities based on search
  useEffect(() => {
    if (searchCity.trim() === '') {
      setFilteredCities(indianCities.slice(0, 50));
    } else {
      const filtered = indianCities.filter(city =>
        city.toLowerCase().includes(searchCity.toLowerCase())
      );
      setFilteredCities(filtered.slice(0, 50));
    }
  }, [searchCity, indianCities]);

  // Initialize filtered cities on mount
  useEffect(() => {
    setFilteredCities(indianCities.slice(0, 50));
  }, [indianCities]);

  // Get weather icon URL
  const getWeatherIconUrl = (icon) => {
    if (!icon) return null;
    return `https://openweathermap.org/img/wn/${icon}@2x.png`;
  };

  // Get farming status color
  const getFarmingStatusColor = (status) => {
    switch (status) {
      case 'favorable':
        return 'bg-green-100 text-green-800';
      case 'caution':
        return 'bg-yellow-100 text-yellow-800';
      case 'unfavorable':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded mb-4"></div>
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 rounded"></div>
            </div>
            <div className="text-center mt-4">
              <p className="text-gray-600">Loading weather data for {selectedCity}...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-red-600 mb-4">⚠️ Error</h2>
              <p className="text-gray-600 mb-4">{error}</p>
              <div className="space-y-2">
                <p className="text-sm text-gray-500">Make sure:</p>
                <ul className="text-sm text-gray-500 list-disc list-inside">
                  <li>Backend server is running on http://localhost:8000</li>
                  <li>Weather API key is configured correctly</li>
                  <li>Internet connection is stable</li>
                </ul>
              </div>
              <button
                onClick={() => window.location.reload()}
                className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const farmingConditions = weatherData?.farming_conditions || {};

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🌤️ Weather & Farming Guide
          </h1>
          <p className="text-lg text-gray-600">
            Real-time weather conditions with agricultural insights for Indian farmers
          </p>
        </div>

        {/* City Search and Selection */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            📍 Select or Search City
          </h2>
          
          <div className="mb-6">
            <input
              type="text"
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
              placeholder="Search for a city..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="mb-4">
            <span className="text-sm font-medium text-gray-700">Selected City: </span>
            <span className="text-lg font-semibold text-blue-600">{selectedCity}</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2 max-h-96 overflow-y-auto">
            {filteredCities.map((city) => (
              <button
                key={city}
                onClick={() => setSelectedCity(city)}
                className={`p-2 rounded-lg border text-xs font-medium transition-colors ${
                  selectedCity === city
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-gray-50 text-gray-700 border-gray-300 hover:bg-gray-100'
                }`}
              >
                {city}
              </button>
            ))}
          </div>
        </div>

        {weatherData && (
          <div className="space-y-6">
            {/* Current Weather */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                🌡️ Current Weather in {weatherData.city || selectedCity}
              </h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="text-center">
                  <div className="flex justify-center mb-4">
                    {weatherData.icon ? (
                      <img
                        src={getWeatherIconUrl(weatherData.icon)}
                        alt={weatherData.description || 'Weather'}
                        className="w-24 h-24"
                      />
                    ) : (
                      <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center">
                        <span className="text-4xl">🌤️</span>
                      </div>
                    )}
                  </div>
                  <div className="text-6xl font-bold text-blue-600 mb-2">
                    {weatherData.temperature || 'N/A'}°C
                  </div>
                  <div className="text-lg text-gray-600 mb-2">
                    {weatherData.description || 'Weather information unavailable'}
                  </div>
                  <div className="text-sm text-gray-500">
                    Feels like {weatherData.feels_like || 'N/A'}°C
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-blue-600 text-2xl mb-2">💧</div>
                    <div className="text-sm text-gray-600">Humidity</div>
                    <div className="text-lg font-semibold text-gray-900">
                      {weatherData.humidity || 'N/A'}%
                    </div>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="text-green-600 text-2xl mb-2">💨</div>
                    <div className="text-sm text-gray-600">Wind Speed</div>
                    <div className="text-lg font-semibold text-gray-900">
                      {weatherData.wind_speed || 'N/A'} km/h
                    </div>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <div className="text-purple-600 text-2xl mb-2">🌡️</div>
                    <div className="text-sm text-gray-600">Pressure</div>
                    <div className="text-lg font-semibold text-gray-900">
                      {weatherData.pressure || 'N/A'} hPa
                    </div>
                  </div>
                  <div className="bg-orange-50 p-4 rounded-lg">
                    <div className="text-orange-600 text-2xl mb-2">☁️</div>
                    <div className="text-sm text-gray-600">Cloudiness</div>
                    <div className="text-lg font-semibold text-gray-900">
                      {weatherData.clouds || 'N/A'}%
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Farming Conditions */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                🌱 Farming Conditions & Recommendations
              </h2>
              
              <div className="mb-6">
                <div className="flex items-center gap-3">
                  <span className="text-lg font-medium text-gray-700">Overall Farming Status:</span>
                  <span className={`px-4 py-2 rounded-full text-sm font-medium ${getFarmingStatusColor(farmingConditions.overall)}`}>
                    {farmingConditions.overall || 'Unknown'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Sowing Conditions */}
                {farmingConditions.sowing_conditions && (
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-green-800 mb-2 flex items-center">
                      🌱 Sowing Conditions
                    </h3>
                    <p className="text-sm text-green-700">
                      {farmingConditions.sowing_conditions}
                    </p>
                  </div>
                )}

                {/* Harvesting Conditions */}
                {farmingConditions.harvesting_conditions && (
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-yellow-800 mb-2 flex items-center">
                      🌾 Harvesting Conditions
                    </h3>
                    <p className="text-sm text-yellow-700">
                      {farmingConditions.harvesting_conditions}
                    </p>
                  </div>
                )}

                {/* Irrigation Advice */}
                {farmingConditions.irrigation_advice && (
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-blue-800 mb-2 flex items-center">
                      💧 Irrigation Advice
                    </h3>
                    <p className="text-sm text-blue-700">
                      {farmingConditions.irrigation_advice}
                    </p>
                  </div>
                )}

                {/* Pest Disease Risk */}
                {farmingConditions.pest_disease_risk && (
                  <div className="bg-red-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-red-800 mb-2 flex items-center">
                      🐛 Pest & Disease Risk
                    </h3>
                    <p className="text-sm text-red-700">
                      {farmingConditions.pest_disease_risk}
                    </p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Recommendations */}
                {farmingConditions.recommendations && farmingConditions.recommendations.length > 0 && (
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-green-800 mb-3 flex items-center">
                      💡 Recommendations
                    </h3>
                    <ul className="text-sm text-green-700 space-y-2">
                      {farmingConditions.recommendations.map((rec, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-green-600 mr-2 mt-1">✓</span>
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Risk Factors */}
                {farmingConditions.risk_factors && farmingConditions.risk_factors.length > 0 && (
                  <div className="bg-red-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-red-800 mb-3 flex items-center">
                      ⚠️ Risk Factors
                    </h3>
                    <ul className="text-sm text-red-700 space-y-2">
                      {farmingConditions.risk_factors.map((risk, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-red-600 mr-2 mt-1">⚠</span>
                          <span>{risk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherInfo;