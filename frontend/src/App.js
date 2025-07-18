narasimhareddykasarla/Desktop/Croppred/frontend/src/App.js
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import CropPredictor from './pages/CropPredictor';
import WeatherInfo from './pages/WeatherInfo';
import MarketPrices from './pages/MarketPrices';
import FarmingGuide from './pages/FarmingGuide';
import ModelAnalytics from './pages/ModelAnalytics'; // Make sure this import is here
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import LanguageSelector from './components/LanguageSelector';
import Chatbot from './components/Chatbot';
import ExpertDashboard from './components/ExpertDashboard';

function App() {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('en');

  const handleLanguageChange = (lang) => {
    setCurrentLanguage(lang);
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {/* Fixed Navigation */}
        <Navigation />
        
        {/* Language Selector */}
        <div className="fixed top-4 right-4 z-40">
          <LanguageSelector 
            currentLanguage={currentLanguage}
            onLanguageChange={handleLanguageChange}
          />
        </div>
        
        {/* Main content with proper container */}
        <main className="main-content">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/predict" element={<CropPredictor />} />
              <Route path="/weather" element={<WeatherInfo />} />
              <Route path="/market-prices" element={<MarketPrices />} />
              <Route path="/farming-guide" element={<FarmingGuide />} />
              <Route path="/model-analytics" element={<ModelAnalytics />} />
              <Route path="/expert-dashboard" element={<ExpertDashboard />} />
            </Routes>
          </div>
        </main>
        
        <Footer />
        
        {/* Chatbot */}
        <div className="fixed bottom-6 right-6 z-40">
          <button
            onClick={() => setIsChatbotOpen(!isChatbotOpen)}
            className="bg-green-600 text-white p-4 rounded-full shadow-lg hover:bg-green-700 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-3.582 8-8 8a8.955 8.955 0 01-4.126-.964L3 20l1.036-5.874A8.955 8.955 0 013 12a8 8 0 018-8 8 8 0 018 8z" />
            </svg>
          </button>
          
          <Chatbot 
            isOpen={isChatbotOpen} 
            onClose={() => setIsChatbotOpen(false)} 
          />
        </div>
      </div>
    </Router>
  );
}

export default App;