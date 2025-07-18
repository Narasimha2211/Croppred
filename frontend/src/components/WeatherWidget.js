import React, { useState, useEffect } from 'react';
import axios from 'axios';

const WeatherWidget = ({ city = "Delhi" }) => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const response = await axios.get(`http://localhost:8001/weather/${city}`);
        console.log('Weather data:', response.data); // Debug log
        setWeather(response.data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch weather data');
        console.error('Weather fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [city]);

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded mb-4"></div>
          <div className="h-4 bg-gray-200 rounded mb-2"></div>
          <div className="h-4 bg-gray-200 rounded mb-2"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold text-red-600 mb-2">Weather Error</h3>
        <p className="text-gray-600">{error}</p>
      </div>
    );
  }

  if (!weather) {
    return null;
  }

  // Safe access to nested properties
  const farmingConditions = weather.farming_conditions || {};
  const riskFactors = Array.isArray(farmingConditions.risk_factors) ? farmingConditions.risk_factors : [];
  const recommendations = Array.isArray(farmingConditions.recommendations) ? farmingConditions.recommendations : [];

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Weather in {city}
      </h3>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600">
            {weather.temperature || 'N/A'}°C
          </div>
          <div className="text-sm text-gray-600">
            {weather.description || 'No description'}
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Humidity:</span>
            <span className="font-medium">{weather.humidity || 'N/A'}%</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Wind:</span>
            <span className="font-medium">{weather.wind_speed || 'N/A'} km/h</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Rain chance:</span>
            <span className="font-medium">{weather.rainfall_chance || 'N/A'}%</span>
          </div>
        </div>
      </div>

      {/* Farming Conditions */}
      {farmingConditions && Object.keys(farmingConditions).length > 0 && (
        <div className="border-t pt-4">
          <h4 className="font-semibold text-gray-900 mb-3">
            Farming Conditions: 
            <span className={`ml-2 px-2 py-1 rounded text-xs font-medium ${
              farmingConditions.overall === 'favorable' 
                ? 'bg-green-100 text-green-800'
                : farmingConditions.overall === 'caution'
                ? 'bg-yellow-100 text-yellow-800'
                : 'bg-red-100 text-red-800'
            }`}>
              {farmingConditions.overall || 'Unknown'}
            </span>
          </h4>
          
          <div className="space-y-3">
            {/* Irrigation Advice */}
            {farmingConditions.irrigation_advice && (
              <div className="bg-blue-50 p-3 rounded">
                <h5 className="font-medium text-blue-800 mb-1">💧 Irrigation</h5>
                <p className="text-sm text-blue-700">
                  {farmingConditions.irrigation_advice}
                </p>
              </div>
            )}

            {/* Risk Factors */}
            {riskFactors.length > 0 && (
              <div className="bg-yellow-50 p-3 rounded">
                <h5 className="font-medium text-yellow-800 mb-1">⚠️ Risk Factors</h5>
                <ul className="text-sm text-yellow-700 space-y-1">
                  {riskFactors.map((risk, index) => (
                    <li key={index} className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>{String(risk)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Recommendations */}
            {recommendations.length > 0 && (
              <div className="bg-green-50 p-3 rounded">
                <h5 className="font-medium text-green-800 mb-1">💡 Recommendations</h5>
                <ul className="text-sm text-green-700 space-y-1">
                  {recommendations.map((rec, index) => (
                    <li key={index} className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>{String(rec)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherWidget;