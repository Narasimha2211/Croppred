import React, { useState } from 'react';
import IndiaMap from '../components/IndiaMap';
import axios from 'axios';

function InteractiveMap() {
  const [selectedState, setSelectedState] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getCurrentSeason = () => {
    const month = new Date().getMonth();
    if (month >= 5 && month <= 9) return 'Kharif';
    if (month >= 9 || month <= 2) return 'Rabi';
    return 'Zaid';
  };

  const handleStateSelect = async (stateId) => {
    setSelectedState(stateId);
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post('http://localhost:8000/predict', {
        state: stateId,
        season: getCurrentSeason()
      });
      setPrediction(response.data);
    } catch (error) {
      console.error('Error getting prediction:', error);
      setError('Failed to get predictions. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Interactive Crop Prediction Map
        </h1>
        <p className="text-lg text-gray-600">
          Click on any state to get detailed crop recommendations and farming insights
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Map Section */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="h-[600px] w-full">
              <IndiaMap onSelectState={handleStateSelect} selectedState={selectedState} />
            </div>
          </div>
        </div>

        {/* Prediction Section */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-lg p-6 sticky top-6">
            {loading && (
              <div className="text-center p-8">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto"></div>
                <p className="text-green-600 mt-4">Analyzing state data...</p>
              </div>
            )}

            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-lg">
                {error}
              </div>
            )}

            {prediction && !loading && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {prediction.state_name} - {getCurrentSeason()} Season
                </h2>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-green-800 mb-4">
                      Recommended Crops
                    </h3>
                    <div className="space-y-4">
                      {prediction.crops.map((crop, index) => (
                        <div key={index} className="bg-green-50 p-4 rounded-lg">
                          <h4 className="font-semibold text-green-700 text-lg mb-2">
                            {crop.name}
                            <span className="ml-2 text-sm bg-green-200 text-green-800 px-2 py-1 rounded-full">
                              {crop.probability}% Success Rate
                            </span>
                          </h4>
                          <div className="grid grid-cols-2 gap-3 text-sm">
                            <div>
                              <span className="font-medium block text-gray-600">Water Needs:</span>
                              {crop.water_requirement}
                            </div>
                            <div>
                              <span className="font-medium block text-gray-600">Growth Period:</span>
                              {crop.growth_duration}
                            </div>
                            <div className="col-span-2">
                              <span className="font-medium block text-gray-600">Ideal Soil:</span>
                              {crop.soil_type}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-green-800 mb-3">
                      Recommended Practices
                    </h3>
                    <ul className="space-y-2">
                      {prediction.recommended_practices.map((practice, index) => (
                        <li key={index} className="flex items-start bg-white rounded-lg p-2">
                          <svg className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-gray-700">{practice}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {!prediction && !loading && !error && (
              <div className="text-center p-8 text-gray-500">
                <svg className="h-16 w-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                <p className="text-lg">Select a state on the map to see crop predictions</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default InteractiveMap;
