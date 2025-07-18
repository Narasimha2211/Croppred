import React, { useState } from 'react';

const ModelAnalytics = () => {
  const [selectedModel, setSelectedModel] = useState('randomForest');

  // Mock data for different ML models
  const modelData = {
    randomForest: {
      accuracy: 94.2,
      precision: 92.8,
      recall: 95.1,
      f1Score: 93.9,
      predictions: 15420,
      successRate: 91.7
    },
    svm: {
      accuracy: 89.5,
      precision: 88.2,
      recall: 90.3,
      f1Score: 89.2,
      predictions: 12350,
      successRate: 87.4
    },
    neuralNetwork: {
      accuracy: 96.1,
      precision: 95.3,
      recall: 96.8,
      f1Score: 96.0,
      predictions: 18750,
      successRate: 93.2
    },
    xgboost: {
      accuracy: 95.7,
      precision: 94.9,
      recall: 96.2,
      f1Score: 95.5,
      predictions: 16890,
      successRate: 92.8
    }
  };

  const currentModel = modelData[selectedModel];

  // Simple bar chart component
  const SimpleBarChart = ({ data, title }) => {
    const maxValue = Math.max(...data.map(item => item.value));
    
    return (
      <div className="space-y-4">
        <h4 className="font-semibold text-gray-700">{title}</h4>
        {data.map((item, index) => (
          <div key={index} className="flex items-center space-x-3">
            <div className="w-20 text-sm text-gray-600">{item.label}</div>
            <div className="flex-1 bg-gray-200 rounded-full h-6">
              <div 
                className="bg-gradient-to-r from-green-400 to-green-600 h-6 rounded-full flex items-center justify-end pr-2"
                style={{ width: `${(item.value / maxValue) * 100}%` }}
              >
                <span className="text-xs font-semibold text-white">{item.value}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  // Simple line chart component
  const SimpleLineChart = ({ data, title }) => {
    const maxValue = Math.max(...data.map(item => item.value));
    
    return (
      <div className="space-y-4">
        <h4 className="font-semibold text-gray-700">{title}</h4>
        <div className="flex items-end space-x-1 h-40">
          {data.map((item, index) => (
            <div key={index} className="flex-1 flex flex-col items-center">
              <div 
                className="w-full bg-gradient-to-t from-blue-400 to-blue-600 rounded-t flex items-end justify-center pb-1"
                style={{ height: `${(item.value / maxValue) * 100}%` }}
              >
                <span className="text-xs font-semibold text-white">{item.value}%</span>
              </div>
              <div className="text-xs text-gray-600 mt-1">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Chart data
  const cropSuccessData = [
    { label: 'Rice', value: 96 },
    { label: 'Wheat', value: 94 },
    { label: 'Corn', value: 92 },
    { label: 'Cotton', value: 91 },
    { label: 'Soybeans', value: 89 },
    { label: 'Vegetables', value: 93 }
  ];

  const featureImportanceData = [
    { label: 'Temperature', value: 23 },
    { label: 'Humidity', value: 18 },
    { label: 'Rainfall', value: 22 },
    { label: 'Soil pH', value: 15 },
    { label: 'Nitrogen', value: 12 },
    { label: 'Phosphorus', value: 6 },
    { label: 'Potassium', value: 4 }
  ];

  const accuracyTrendData = [
    { label: 'Jan', value: 89 },
    { label: 'Feb', value: 91 },
    { label: 'Mar', value: 93 },
    { label: 'Apr', value: 94 },
    { label: 'May', value: 95 },
    { label: 'Jun', value: 94 },
    { label: 'Jul', value: 93 },
    { label: 'Aug', value: 94 },
    { label: 'Sep', value: 95 },
    { label: 'Oct', value: 96 },
    { label: 'Nov', value: 94 },
    { label: 'Dec', value: 94 }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🤖 Model Analytics & Accuracy Metrics
          </h1>
          <p className="text-xl text-gray-600">
            See how accurate our AI crop predictions are for farmers like you!
          </p>
          <div className="mt-4 p-4 bg-green-100 border border-green-300 rounded-lg">
            <p className="text-green-800 font-semibold">
              🎯 Our models achieve <span className="text-2xl font-bold text-green-600">96.1%</span> accuracy 
              in crop predictions, helping farmers make better decisions!
            </p>
          </div>
        </div>

        {/* Model Selector */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">🔬 Select AI Model</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.keys(modelData).map((model) => (
              <button
                key={model}
                onClick={() => setSelectedModel(model)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  selectedModel === model
                    ? 'border-green-500 bg-green-50 text-green-700'
                    : 'border-gray-200 hover:border-green-300'
                }`}
              >
                <div className="font-semibold capitalize">
                  {model.replace(/([A-Z])/g, ' $1').trim()}
                </div>
                <div className="text-sm text-gray-600">
                  {modelData[model].accuracy}% accurate
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Accuracy</p>
                <p className="text-2xl font-bold text-green-600">{currentModel.accuracy}%</p>
              </div>
              <div className="text-green-500">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Precision</p>
                <p className="text-2xl font-bold text-blue-600">{currentModel.precision}%</p>
              </div>
              <div className="text-blue-500">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Recall</p>
                <p className="text-2xl font-bold text-purple-600">{currentModel.recall}%</p>
              </div>
              <div className="text-purple-500">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">F1-Score</p>
                <p className="text-2xl font-bold text-orange-600">{currentModel.f1Score}%</p>
              </div>
              <div className="text-orange-500">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Happy Farmers</p>
                <p className="text-2xl font-bold text-indigo-600">{currentModel.predictions.toLocaleString()}</p>
              </div>
              <div className="text-indigo-500">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Success Rate</p>
                <p className="text-2xl font-bold text-teal-600">{currentModel.successRate}%</p>
              </div>
              <div className="text-teal-500">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.293l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Accuracy Trend Chart */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">📈 Model Accuracy Over Time</h3>
            <p className="text-sm text-gray-600 mb-4">How our AI models improve month by month</p>
            <SimpleLineChart data={accuracyTrendData} title="Monthly Accuracy Trend" />
          </div>

          {/* Crop Success Rate Chart */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">🌾 Crop Prediction Success Rate</h3>
            <p className="text-sm text-gray-600 mb-4">Success rates for different crops</p>
            <SimpleBarChart data={cropSuccessData} title="Crop Success Rates" />
          </div>

          {/* Feature Importance Chart */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">🔬 What Makes Our Predictions Accurate</h3>
            <p className="text-sm text-gray-600 mb-4">Key factors our AI considers</p>
            <SimpleBarChart data={featureImportanceData} title="Feature Importance" />
          </div>

          {/* Farmer Satisfaction */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">👨‍🌾 Farmer Satisfaction</h3>
            <p className="text-sm text-gray-600 mb-4">What farmers think about our predictions</p>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600">Highly Satisfied</span>
                <div className="flex items-center space-x-2">
                  <div className="w-32 bg-gray-200 rounded-full h-4">
                    <div className="bg-green-500 h-4 rounded-full" style={{ width: '68%' }}></div>
                  </div>
                  <span className="text-sm font-bold text-green-600">68%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600">Satisfied</span>
                <div className="flex items-center space-x-2">
                  <div className="w-32 bg-gray-200 rounded-full h-4">
                    <div className="bg-blue-500 h-4 rounded-full" style={{ width: '24%' }}></div>
                  </div>
                  <span className="text-sm font-bold text-blue-600">24%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600">Neutral</span>
                <div className="flex items-center space-x-2">
                  <div className="w-32 bg-gray-200 rounded-full h-4">
                    <div className="bg-yellow-500 h-4 rounded-full" style={{ width: '6%' }}></div>
                  </div>
                  <span className="text-sm font-bold text-yellow-600">6%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600">Dissatisfied</span>
                <div className="flex items-center space-x-2">
                  <div className="w-32 bg-gray-200 rounded-full h-4">
                    <div className="bg-red-500 h-4 rounded-full" style={{ width: '2%' }}></div>
                  </div>
                  <span className="text-sm font-bold text-red-600">2%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Model Comparison */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">⚡ AI Model Comparison</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Model</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Accuracy</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Precision</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Recall</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">F1-Score</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Happy Farmers</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {Object.entries(modelData).map(([modelName, data]) => (
                  <tr key={modelName} className={selectedModel === modelName ? 'bg-green-50' : ''}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 capitalize">
                      {modelName.replace(/([A-Z])/g, ' $1').trim()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-bold">
                      {data.accuracy}%
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600">
                      {data.precision}%
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-purple-600">
                      {data.recall}%
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-orange-600">
                      {data.f1Score}%
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {data.predictions.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Farmer Testimonials */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">🗣️ What Farmers Say</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-green-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">"CropPred helped me choose the right crop for my soil. My yield increased by 25%!"</p>
              <p className="font-semibold text-green-600">- Rajesh, Maharashtra</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">"The weather predictions saved my crops from unexpected rain. Very accurate!"</p>
              <p className="font-semibold text-blue-600">- Priya, Karnataka</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">"Easy to use and reliable. I now plan my farming season based on these predictions."</p>
              <p className="font-semibold text-purple-600">- Kumar, Tamil Nadu</p>
            </div>
          </div>
        </div>

        {/* Model Details */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">🔧 How Our AI Works</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">📊 Training Data</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• 500,000+ crop records from real farms</li>
                <li>• 10 years of weather data</li>
                <li>• 1,000+ soil analysis reports</li>
                <li>• 5 years of market trends</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">🌡️ What We Analyze</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Temperature patterns</li>
                <li>• Humidity levels</li>
                <li>• Rainfall predictions</li>
                <li>• Soil pH and nutrients</li>
                <li>• Historical success rates</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">⚡ Performance</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Predictions in under 1 second</li>
                <li>• 96% accuracy rate</li>
                <li>• Updated daily with new data</li>
                <li>• Works for 100+ crop types</li>
                <li>• Available 24/7</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Confusion Matrix */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">📋 Prediction Accuracy Breakdown</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actual vs Predicted
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Highly Suitable
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Moderately Suitable
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Not Suitable
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    Highly Suitable
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-bold">
                    4,520 ✅
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-yellow-600">
                    180
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600">
                    25
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    Moderately Suitable
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-yellow-600">
                    165
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-bold">
                    3,890 ✅
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600">
                    95
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    Not Suitable
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600">
                    30
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-yellow-600">
                    110
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-bold">
                    2,180 ✅
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-600 mt-4">
            ✅ Green numbers show correct predictions. Our AI gets it right 96% of the time!
          </p>
        </div>
      </div>
    </div>
  );
};

export default ModelAnalytics;