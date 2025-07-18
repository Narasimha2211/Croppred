import React, { createContext, useContext, useState } from 'react';

const translations = {
  en: {
    navbar: {
      home: 'Home',
      cropPredictor: 'Crop Predictor',
      weather: 'Weather',
      farmingGuide: 'Farming Guide',
      marketPrices: 'Market Prices'
    },
    hero: {
      title: 'Smart Farming Solutions',
      subtitle: 'Predict the best crops for your soil with AI-powered recommendations',
      getStarted: 'Get Started',
      learnMore: 'Learn More'
    },
    footer: {
      aboutTitle: 'About CropPred',
      aboutDesc: 'Helping farmers make data-driven decisions for better crop yields and sustainable farming.',
      quickLinks: 'Quick Links',
      resources: 'Resources',
      contact: 'Contact Us',
      copyright: '© 2025 CropPred. All rights reserved.'
    }
  },
  hi: {
    navbar: {
      home: 'होम',
      cropPredictor: 'फसल भविष्यवाणी',
      weather: 'मौसम',
      farmingGuide: 'कृषि गाइड',
      marketPrices: 'बाजार मूल्य'
    },
    hero: {
      title: 'स्मार्ट कृषि समाधान',
      subtitle: 'AI-संचालित सिफारिशों के साथ अपनी मिट्टी के लिए सबसे अच्छी फसलों की भविष्यवाणी करें',
      getStarted: 'शुरू करें',
      learnMore: 'और जानें'
    },
    footer: {
      aboutTitle: 'CropPred के बारे में',
      aboutDesc: 'बेहतर फसल उत्पादन और टिकाऊ कृषि के लिए किसानों को डेटा-आधारित निर्णय लेने में मदद करना।',
      quickLinks: 'त्वरित लिंक',
      resources: 'संसाधन',
      contact: 'संपर्क करें',
      copyright: '© 2025 CropPred। सभी अधिकार सुरक्षित।'
    }
  },
  te: {
    navbar: {
      home: 'హోమ్',
      cropPredictor: 'పంట అంచనా',
      weather: 'వాతావరణం',
      farmingGuide: 'వ్యవసాయ గైడ్',
      marketPrices: 'మార్కెట్ ధరలు'
    },
    hero: {
      title: 'స్మార్ట్ వ్యవసాయ పరిష్కారాలు',
      subtitle: 'AI-ఆధారిత సిఫార్సులతో మీ మట్టికి ఉత్తమమైన పంటలను అంచనా వేయండి',
      getStarted: 'ప్రారంభించండి',
      learnMore: 'మరింత తెలుసుకోండి'
    },
    footer: {
      aboutTitle: 'CropPred గురించి',
      aboutDesc: 'మెరుగైన పంట దిగుబడి మరియు స్థిరమైన వ్యవసాయం కోసం రైతులు డేటా-ఆధారిత నిర్ణయాలు తీసుకోవడంలో సహాయపడటం।',
      quickLinks: 'త్వరిత లింక్‌లు',
      resources: 'వనరులు',
      contact: 'మమ్మల్ని సంప్రదించండి',
      copyright: '© 2025 CropPred. అన్ని హక్కులు సురక్షితం.'
    }
  }
};

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  const t = (key) => {
    const keys = key.split('.');
    let result = translations[currentLanguage];
    
    for (const k of keys) {
      result = result?.[k];
    }
    
    return result || key;
  };

  const changeLanguage = (language) => {
    setCurrentLanguage(language);
  };

  return (
    <LanguageContext.Provider value={{ 
      currentLanguage, 
      changeLanguage, 
      t 
    }}>
      {children}
    </LanguageContext.Provider>
  );
};