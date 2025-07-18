import React, { useState } from 'react';
import axios from 'axios';
import './CropPredictor.css';

const CropPredictor = () => {
  const [formData, setFormData] = useState({
    n: 50,
    p: 30,
    k: 40,
    temperature: 25,
    humidity: 60,
    ph: 7,
    rainfall: 200,
    location: '',
    acres: 1,
    phone_number: '',
    notification_preference: 'no',
    selected_crop: '' // For crop selection
  });
  
  const [predictionMode, setPredictionMode] = useState('single');
  const [selectedCrops, setSelectedCrops] = useState([]);
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [soilAnalysis, setSoilAnalysis] = useState(null);
  const [stateInfo, setStateInfo] = useState(null);

  // Crops with their respective emojis and colors
  const availableCrops = [
    { name: 'Rice', emoji: '🍚', color: '#4CAF50' },
    { name: 'Wheat', emoji: '🌾', color: '#FFC107' },
    { name: 'Maize', emoji: '🌽', color: '#FF9800' },
    { name: 'Cotton', emoji: '🌿', color: '#E0E0E0' },
    { name: 'Sugarcane', emoji: '🎋', color: '#8BC34A' },
    { name: 'Jute', emoji: '🌱', color: '#795548' },
    { name: 'Groundnut', emoji: '🥜', color: '#D2691E' },
    { name: 'Barley', emoji: '🌾', color: '#DAA520' },
    { name: 'Chickpea', emoji: '🫘', color: '#F4A460' },
    { name: 'Lentil', emoji: '🫘', color: '#DC143C' }
  ];

  // Function to get crop info by name
  const getCropInfo = (cropName) => {
    return availableCrops.find(crop => crop.name === cropName) || 
           { name: cropName, emoji: '🌾', color: '#4CAF50' };
  };

  // Parameter configurations with min, max, and step values
  const parameterConfig = {
    n: { min: 0, max: 200, step: 1, label: 'Nitrogen (N)', unit: 'mg/kg' },
    p: { min: 0, max: 150, step: 1, label: 'Phosphorus (P)', unit: 'mg/kg' },
    k: { min: 0, max: 200, step: 1, label: 'Potassium (K)', unit: 'mg/kg' },
    ph: { min: 0, max: 14, step: 0.1, label: 'pH Level', unit: 'pH' },
    temperature: { min: -10, max: 60, step: 0.5, label: 'Temperature', unit: '°C' },
    humidity: { min: 0, max: 100, step: 1, label: 'Humidity', unit: '%' },
    rainfall: { min: 0, max: 500, step: 5, label: 'Rainfall', unit: 'mm' },
    acres: { min: 0.1, max: 1000, step: 0.1, label: 'Farm Size', unit: 'acres' }
  };

  const handleSliderChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: parseFloat(value)
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCropSelection = (cropName) => {
    if (predictionMode === 'single') {
      setFormData(prev => ({
        ...prev,
        selected_crop: cropName
      }));
    } else {
      setSelectedCrops(prev => 
        prev.includes(cropName) 
          ? prev.filter(c => c !== cropName)
          : [...prev, cropName]
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Validate phone number if notifications are enabled
      if (formData.notification_preference === 'yes' && !formData.phone_number) {
        setError('Please provide phone number for notifications');
        setLoading(false);
        return;
      }

      // Validate crop selection
      if (predictionMode === 'single' && !formData.selected_crop) {
        setError('Please select a crop for prediction');
        setLoading(false);
        return;
      }

      if (predictionMode === 'multiple' && selectedCrops.length === 0) {
        setError('Please select at least one crop for multiple prediction mode');
        setLoading(false);
        return;
      }

      // Prepare request data
      const requestData = {
        n: formData.n,
        p: formData.p,
        k: formData.k,
        temperature: formData.temperature,
        humidity: formData.humidity,
        ph: formData.ph,
        rainfall: formData.rainfall,
        location: formData.location || null,
        acres: formData.acres,
        phone_number: formData.notification_preference === 'yes' ? formData.phone_number : null,
        selected_crops: predictionMode === 'multiple' ? selectedCrops : [formData.selected_crop]
      };

      console.log('Sending prediction request:', requestData);

      const response = await axios.post('http://localhost:8000/predict', requestData);
      
      console.log('Prediction response:', response.data);

      // Calculate yield for specified acres
      const predictionsWithAcres = (response.data.predictions || []).map(prediction => {
        if (prediction.yield_data) {
          const totalYield = prediction.yield_data.yield_per_acre * formData.acres;
          const totalRevenue = prediction.yield_data.revenue_per_acre * formData.acres;
          const totalCost = prediction.yield_data.estimated_cost * formData.acres;
          const totalProfit = prediction.yield_data.profit_per_acre * formData.acres;

          return {
            ...prediction,
            yield_data: {
              ...prediction.yield_data,
              total_yield: totalYield,
              total_revenue: totalRevenue,
              total_cost: totalCost,
              total_profit: totalProfit,
              acres: formData.acres
            }
          };
        }
        return prediction;
      });

      setPredictions(predictionsWithAcres);
      setSoilAnalysis(response.data.soil_analysis || null);
      setStateInfo(response.data.state_info || null);

    } catch (err) {
      console.error('Prediction error:', err);
      
      if (err.response) {
        setError(err.response.data.detail || 'Server error occurred');
      } else if (err.request) {
        setError('Cannot connect to server. Please check if the backend is running on port 8000.');
      } else {
        setError('An unexpected error occurred: ' + err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 80) return '#4CAF50';
    if (confidence >= 60) return '#FF9800';
    return '#F44336';
  };

  const getSoilLevelColor = (level) => {
    if (level === 'Optimal') return '#4CAF50';
    if (level === 'Low') return '#FF9800';
    return '#F44336';
  };

  return (
    <div className="crop-predictor-white">
      <div className="container">
        <div className="header">
          <h1>🌾 Crop Prediction System</h1>
          <p>Adjust parameters using sliders and get personalized crop recommendations</p>
        </div>

        <div className="prediction-modes">
          <div className="mode-selector">
            <button 
              className={`mode-btn ${predictionMode === 'single' ? 'active' : ''}`}
              onClick={() => setPredictionMode('single')}
            >
              Single Crop Prediction
            </button>
            <button 
              className={`mode-btn ${predictionMode === 'multiple' ? 'active' : ''}`}
              onClick={() => setPredictionMode('multiple')}
            >
              Multiple Crop Analysis
            </button>
          </div>
        </div>

        <div className="main-content">
          <div className="input-panel">
            <form onSubmit={handleSubmit} className="prediction-form">
              
              {/* Soil Parameters */}
              <div className="form-section">
                <h3>🧪 Soil Parameters</h3>
                <div className="slider-container">
                  {['n', 'p', 'k', 'ph'].map(param => (
                    <div key={param} className="slider-item">
                      <label>{parameterConfig[param].label}</label>
                      <div className="slider-wrapper">
                        <input
                          type="range"
                          min={parameterConfig[param].min}
                          max={parameterConfig[param].max}
                          step={parameterConfig[param].step}
                          value={formData[param]}
                          onChange={(e) => handleSliderChange(param, e.target.value)}
                          className="slider"
                        />
                        <div className="slider-value">
                          {formData[param]} {parameterConfig[param].unit}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Climate Parameters */}
              <div className="form-section">
                <h3>🌤️ Climate Parameters</h3>
                <div className="slider-container">
                  {['temperature', 'humidity', 'rainfall'].map(param => (
                    <div key={param} className="slider-item">
                      <label>{parameterConfig[param].label}</label>
                      <div className="slider-wrapper">
                        <input
                          type="range"
                          min={parameterConfig[param].min}
                          max={parameterConfig[param].max}
                          step={parameterConfig[param].step}
                          value={formData[param]}
                          onChange={(e) => handleSliderChange(param, e.target.value)}
                          className="slider"
                        />
                        <div className="slider-value">
                          {formData[param]} {parameterConfig[param].unit}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Farm Size */}
              <div className="form-section">
                <h3>🏡 Farm Details</h3>
                <div className="slider-container">
                  <div className="slider-item">
                    <label>{parameterConfig.acres.label}</label>
                    <div className="slider-wrapper">
                      <input
                        type="range"
                        min={parameterConfig.acres.min}
                        max={parameterConfig.acres.max}
                        step={parameterConfig.acres.step}
                        value={formData.acres}
                        onChange={(e) => handleSliderChange('acres', e.target.value)}
                        className="slider"
                      />
                      <div className="slider-value">
                        {formData.acres} {parameterConfig.acres.unit}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Crop Selection */}
              <div className="form-section">
                <h3>🌱 Select Crop{predictionMode === 'multiple' ? 's' : ''}</h3>
                <div className="crop-grid">
                  {availableCrops.map(crop => (
                    <div 
                      key={crop.name} 
                      className={`crop-card ${
                        predictionMode === 'single' 
                          ? (formData.selected_crop === crop.name ? 'selected' : '')
                          : (selectedCrops.includes(crop.name) ? 'selected' : '')
                      }`}
                      onClick={() => handleCropSelection(crop.name)}
                      style={{ 
                        borderColor: (predictionMode === 'single' 
                          ? (formData.selected_crop === crop.name ? crop.color : '#ddd')
                          : (selectedCrops.includes(crop.name) ? crop.color : '#ddd')
                        )
                      }}
                    >
                      <div className="crop-icon" style={{ fontSize: '2rem' }}>
                        {crop.emoji}
                      </div>
                      <div className="crop-name">{crop.name}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Location & Notifications */}
              <div className="form-section">
                <h3>📍 Additional Settings</h3>
                <div className="settings-grid">
                  <div className="setting-item">
                    <label>Location</label>
                    <select
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                    >
                      <option value="">Select State</option>
                      <option value="Andhra Pradesh">Andhra Pradesh</option>
                      <option value="Karnataka">Karnataka</option>
                      <option value="Tamil Nadu">Tamil Nadu</option>
                      <option value="Maharashtra">Maharashtra</option>
                      <option value="Punjab">Punjab</option>
                      <option value="Uttar Pradesh">Uttar Pradesh</option>
                      <option value="West Bengal">West Bengal</option>
                      <option value="Rajasthan">Rajasthan</option>
                    </select>
                  </div>
                  <div className="setting-item">
                    <label>SMS Notifications</label>
                    <select
                      name="notification_preference"
                      value={formData.notification_preference}
                      onChange={handleChange}
                    >
                      <option value="no">No Notifications</option>
                      <option value="yes">Enable Notifications</option>
                    </select>
                  </div>
                  {formData.notification_preference === 'yes' && (
                    <div className="setting-item">
                      <label>Phone Number</label>
                      <input
                        type="tel"
                        name="phone_number"
                        value={formData.phone_number}
                        onChange={handleChange}
                        placeholder="+91 9876543210"
                        required
                      />
                    </div>
                  )}
                </div>
              </div>

              <button type="submit" disabled={loading} className="predict-btn">
                {loading ? '🔄 Analyzing...' : `🎯 ${predictionMode === 'single' ? 'Get Crop Prediction' : 'Analyze Selected Crops'}`}
              </button>
            </form>
          </div>

          <div className="results-panel">
            {error && (
              <div className="error-box">
                <h3>❌ Error</h3>
                <p>{error}</p>
              </div>
            )}

            {soilAnalysis && (
              <div className="analysis-box">
                <h3>🧪 Soil Health Analysis</h3>
                <div className="analysis-items">
                  <div className="analysis-row">
                    <span>Nitrogen Level:</span>
                    <span style={{ color: getSoilLevelColor(soilAnalysis.nitrogen_level) }}>
                      {soilAnalysis.nitrogen_level}
                    </span>
                  </div>
                  <div className="analysis-row">
                    <span>Phosphorus Level:</span>
                    <span style={{ color: getSoilLevelColor(soilAnalysis.phosphorus_level) }}>
                      {soilAnalysis.phosphorus_level}
                    </span>
                  </div>
                  <div className="analysis-row">
                    <span>Potassium Level:</span>
                    <span style={{ color: getSoilLevelColor(soilAnalysis.potassium_level) }}>
                      {soilAnalysis.potassium_level}
                    </span>
                  </div>
                  <div className="analysis-row">
                    <span>pH Level:</span>
                    <span style={{ color: getSoilLevelColor(soilAnalysis.ph_level) }}>
                      {soilAnalysis.ph_level}
                    </span>
                  </div>
                  <div className="analysis-row overall">
                    <span>Overall Rating:</span>
                    <span style={{ color: getSoilLevelColor(soilAnalysis.overall_rating) }}>
                      {soilAnalysis.overall_rating}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {stateInfo && (
              <div className="state-box">
                <h3>📍 {formData.location || 'Regional'} Information</h3>
                <div className="state-items">
                  <div className="state-row">
                    <span>Climate:</span>
                    <span>{stateInfo.climate}</span>
                  </div>
                  <div className="state-row">
                    <span>Annual Rainfall:</span>
                    <span>{stateInfo.annual_rainfall}mm</span>
                  </div>
                  <div className="state-row">
                    <span>Major Crops:</span>
                    <span>{stateInfo.major_crops?.join(', ')}</span>
                  </div>
                </div>
              </div>
            )}

            {predictions.length > 0 && (
              <div className="predictions-box">
                <h3>🎯 Crop Predictions</h3>
                
                <div className="predictions-list">
                  {predictions.map((prediction, index) => {
                    const cropInfo = getCropInfo(prediction.crop);
                    return (
                      <div key={index} className="prediction-card">
                        <div className="prediction-header">
                          <div className="crop-info">
                            <span className="crop-emoji" style={{ fontSize: '1.5rem' }}>
                              {cropInfo.emoji}
                            </span>
                            <h4>{prediction.crop}</h4>
                          </div>
                          <div 
                            className="confidence-badge"
                            style={{ backgroundColor: getConfidenceColor(prediction.confidence) }}
                          >
                            {prediction.confidence}%
                          </div>
                        </div>
                        
                        <div className="prediction-details">
                          <div className="detail-grid">
                            <div className="detail-item">
                              <span className="detail-label">Season:</span>
                              <span className="detail-value">{prediction.season}</span>
                            </div>
                            <div className="detail-item">
                              <span className="detail-label">Growth Period:</span>
                              <span className="detail-value">{prediction.growth_period}</span>
                            </div>
                            <div className="detail-item">
                              <span className="detail-label">Water Need:</span>
                              <span className="detail-value">{prediction.water_need}</span>
                            </div>
                            <div className="detail-item">
                              <span className="detail-label">Soil Type:</span>
                              <span className="detail-value">{prediction.soil_type}</span>
                            </div>
                          </div>

                          {prediction.yield_data && (
                            <div className="yield-info">
                              <h5>💰 Economic Analysis ({prediction.yield_data.acres} acres)</h5>
                              <div className="yield-cards">
                                <div className="yield-card">
                                  <div className="yield-value">{prediction.yield_data.total_yield?.toFixed(1)}</div>
                                  <div className="yield-label">Total Yield (tonnes)</div>
                                </div>
                                <div className="yield-card">
                                  <div className="yield-value">₹{prediction.yield_data.total_revenue?.toLocaleString()}</div>
                                  <div className="yield-label">Total Revenue</div>
                                </div>
                                <div className="yield-card">
                                  <div className="yield-value">₹{prediction.yield_data.total_cost?.toLocaleString()}</div>
                                  <div className="yield-label">Total Cost</div>
                                </div>
                                <div className="yield-card profit">
                                  <div className="yield-value">₹{prediction.yield_data.total_profit?.toLocaleString()}</div>
                                  <div className="yield-label">Net Profit</div>
                                </div>
                              </div>
                            </div>
                          )}

                          {prediction.tips && prediction.tips.length > 0 && (
                            <div className="tips-section">
                              <h5>💡 Growing Tips</h5>
                              <ul>
                                {prediction.tips.slice(0, 3).map((tip, tipIndex) => (
                                  <li key={tipIndex}>{tip}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {formData.notification_preference === 'yes' && formData.phone_number && (
                  <div className="notification-status">
                    <p>📱 Notifications will be sent to: {formData.phone_number}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CropPredictor;
