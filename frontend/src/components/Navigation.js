import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-green-600 shadow-lg fixed top-0 left-0 right-0 z-50 h-16" style={{ position: 'fixed !important' }}>
      <div className="max-w-7xl mx-auto px-4 h-full">
        <div className="flex justify-between items-center h-full">
          <div className="flex items-center space-x-8">
            <Link to="/" className="text-white font-bold text-xl flex items-center space-x-2">
              <span>🌾</span>
              <span>CropPred</span>
            </Link>
            <div className="hidden md:flex space-x-6">
              <Link 
                to="/predict" 
                className={`text-white hover:text-green-200 transition-colors px-3 py-2 rounded-md ${
                  isActive('/predict') ? 'bg-green-700' : ''
                }`}
              >
                Crop Predictor
              </Link>
              <Link 
                to="/weather" 
                className={`text-white hover:text-green-200 transition-colors px-3 py-2 rounded-md ${
                  isActive('/weather') ? 'bg-green-700' : ''
                }`}
              >
                Weather Info
              </Link>
              <Link 
                to="/market-prices" 
                className={`text-white hover:text-green-200 transition-colors px-3 py-2 rounded-md ${
                  isActive('/market-prices') ? 'bg-green-700' : ''
                }`}
              >
                Market Prices
              </Link>
              <Link 
                to="/farming-guide" 
                className={`text-white hover:text-green-200 transition-colors px-3 py-2 rounded-md ${
                  isActive('/farming-guide') ? 'bg-green-700' : ''
                }`}
              >
                Farming Guide
              </Link>
              <Link 
                to="/model-analytics" 
                className={`text-white hover:text-green-200 transition-colors px-3 py-2 rounded-md ${
                  isActive('/model-analytics') ? 'bg-green-700' : ''
                }`}
              >
                Model Analytics
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button className="text-white hover:text-green-200 focus:outline-none">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;