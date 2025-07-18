import axios from 'axios';

const CHATBOT_API_URL = 'http://localhost:8001/chat';

export const sendMessage = async (message) => {
  try {
    const response = await axios.post(CHATBOT_API_URL, {
      message,
      language: localStorage.getItem('language') || 'en'
    });
    return response.data;
  } catch (error) {
    console.error('Chatbot error:', error);
    throw error;
  }
};

// Predefined responses for common questions
export const getQuickResponse = (message) => {
  const lowerMessage = message.toLowerCase();
  
  const responses = {
    'weather': 'You can check the current weather and forecast in the Weather section.',
    'crop': 'Use our Crop Prediction tool to get personalized recommendations for your farm.',
    'price': 'Check current market prices in the Market Prices section.',
    'pest': 'Visit the Farming Guide section for pest control tips and organic solutions.',
    'water': 'Learn about water management and irrigation in our Farming Guide.',
    'soil': 'You can test your soil parameters using the sliders in our Crop Prediction tool.'
  };

  for (const [key, response] of Object.entries(responses)) {
    if (lowerMessage.includes(key)) {
      return response;
    }
  }

  return null;
};

// Process message and get response
export const processMessage = async (message) => {
  // First check for quick responses
  const quickResponse = getQuickResponse(message);
  if (quickResponse) {
    return {
      text: quickResponse,
      type: 'quick'
    };
  }

  // If no quick response, send to backend
  try {
    const response = await sendMessage(message);
    return {
      text: response.reply,
      type: 'api'
    };
  } catch (error) {
    return {
      text: "I'm having trouble connecting to the server. Please try again later.",
      type: 'error'
    };
  }
};
