import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Common
      'Submit': 'Submit',
      'Cancel': 'Cancel',
      'Loading': 'Loading...',
      'Error': 'Error',
      'Success': 'Success',

      // Navigation
      'Home': 'Home',
      'Weather': 'Weather',
      'Crop Predictor': 'Crop Predictor',
      'Market Prices': 'Market Prices',
      'Farming Guide': 'Farming Guide',

      // Weather
      'Temperature': 'Temperature',
      'Humidity': 'Humidity',
      'Rainfall': 'Rainfall',
      'Wind Speed': 'Wind Speed',
      'Weather Forecast': 'Weather Forecast',
      'Current Weather': 'Current Weather',

      // Crop Parameters
      'Nitrogen': 'Nitrogen',
      'Phosphorus': 'Phosphorus',
      'Potassium': 'Potassium',
      'pH Level': 'pH Level',
      'Soil Type': 'Soil Type'
    }
  },
  hi: {
    translation: {
      // Common
      'Submit': 'जमा करें',
      'Cancel': 'रद्द करें',
      'Loading': 'लोड हो रहा है...',
      'Error': 'त्रुटि',
      'Success': 'सफलता',

      // Navigation
      'Home': 'होम',
      'Weather': 'मौसम',
      'Crop Predictor': 'फसल भविष्यवक्ता',
      'Market Prices': 'बाजार भाव',
      'Farming Guide': 'कृषि मार्गदर्शिका',

      // Weather
      'Temperature': 'तापमान',
      'Humidity': 'नमी',
      'Rainfall': 'वर्षा',
      'Wind Speed': 'हवा की गति',
      'Weather Forecast': 'मौसम का पूर्वानुमान',
      'Current Weather': 'वर्तमान मौसम',

      // Crop Parameters
      'Nitrogen': 'नाइट्रोजन',
      'Phosphorus': 'फास्फोरस',
      'Potassium': 'पोटैशियम',
      'pH Level': 'पीएच स्तर',
      'Soil Type': 'मिट्टी का प्रकार'
    }
  },
  te: {
    translation: {
      // Common
      'Submit': 'సమర్పించు',
      'Cancel': 'రద్దు చేయి',
      'Loading': 'లోడ్ అవుతోంది...',
      'Error': 'లోపం',
      'Success': 'విజయం',

      // Navigation
      'Home': 'హోమ్',
      'Weather': 'వాతావరణం',
      'Crop Predictor': 'పంట సూచన',
      'Market Prices': 'మార్కెట్ ధరలు',
      'Farming Guide': 'వ్యవసాయ మార్గదర్శి',

      // Weather
      'Temperature': 'ఉష్ణోగ్రత',
      'Humidity': 'తేమ',
      'Rainfall': 'వర్షపాతం',
      'Wind Speed': 'గాలి వేగం',
      'Weather Forecast': 'వాతావరణ సూచన',
      'Current Weather': 'ప్రస్తుత వాతావరణం',

      // Crop Parameters
      'Nitrogen': 'నైట్రోజన్',
      'Phosphorus': 'ఫాస్పరస్',
      'Potassium': 'పొటాషియం',
      'pH Level': 'పీహెచ్ స్థాయి',
      'Soil Type': 'నేల రకం'
    }
  },
  ta: {
    translation: {
      // Common
      'Submit': 'சமர்ப்பி',
      'Cancel': 'ரத்து செய்',
      'Loading': 'ஏற்றுகிறது...',
      'Error': 'பிழை',
      'Success': 'வெற்றி',

      // Navigation
      'Home': 'முகப்பு',
      'Weather': 'வானிலை',
      'Crop Predictor': 'பயிர் கணிப்பான்',
      'Market Prices': 'சந்தை விலைகள்',
      'Farming Guide': 'விவசாய வழிகாட்டி',

      // Weather
      'Temperature': 'வெப்பநிலை',
      'Humidity': 'ஈரப்பதம்',
      'Rainfall': 'மழைப்பொழிவு',
      'Wind Speed': 'காற்றின் வேகம்',
      'Weather Forecast': 'வானிலை முன்னறிவிப்பு',
      'Current Weather': 'தற்போதைய வானிலை',

      // Crop Parameters
      'Nitrogen': 'நைட்ரஜன்',
      'Phosphorus': 'பாஸ்பரஸ்',
      'Potassium': 'பொட்டாசியம்',
      'pH Level': 'பிஹெச் அளவு',
      'Soil Type': 'மண் வகை'
    }
  },
  kn: {
    translation: {
      // Common
      'Submit': 'ಸಲ್ಲಿಸು',
      'Cancel': 'ರದ್ದುಮಾಡು',
      'Loading': 'ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
      'Error': 'ದೋಷ',
      'Success': 'ಯಶಸ್ಸು',

      // Navigation
      'Home': 'ಮುಖಪುಟ',
      'Weather': 'ಹವಾಮಾನ',
      'Crop Predictor': 'ಬೆಳೆ ಭವಿಷ್ಯ',
      'Market Prices': 'ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು',
      'Farming Guide': 'ಕೃಷಿ ಮಾರ್ಗದರ್ಶಿ',

      // Weather
      'Temperature': 'ತಾಪಮಾನ',
      'Humidity': 'ತೇವಾಂಶ',
      'Rainfall': 'ಮಳೆ',
      'Wind Speed': 'ಗಾಳಿಯ ವೇಗ',
      'Weather Forecast': 'ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ',
      'Current Weather': 'ಪ್ರಸ್ತುತ ಹವಾಮಾನ',

      // Crop Parameters
      'Nitrogen': 'ನೈಟ್ರೋಜನ್',
      'Phosphorus': 'ಫಾಸ್ಫರಸ್',
      'Potassium': 'ಪೊಟ್ಯಾಸಿಯಮ್',
      'pH Level': 'ಪಿಹೆಚ್ ಮಟ್ಟ',
      'Soil Type': 'ಮಣ್ಣಿನ ಪ್ರಕಾರ'
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    },
    react: {
      useSuspense: false
    }
  });

export default i18n;
