import React, { useState, useRef, useEffect } from 'react';
import io from 'socket.io-client';

const initialMessages = [
  {
    id: 1,
    type: 'system',
    text: 'Welcome! Choose how you want to get help:',
    timestamp: new Date().toLocaleTimeString()
  }
];

const farmingResponses = {
  'crop': 'I can help you choose the best crops for your soil! Visit our Crop Predictor to get personalized recommendations based on your soil parameters.',
  'prediction': 'Our crop prediction system analyzes soil nitrogen, phosphorus, potassium, pH, temperature, humidity, and rainfall to recommend the best crops for your farm.',
  'soil': 'Soil health is crucial! Test your soil for NPK levels and pH. Our crop predictor can analyze your soil parameters and suggest improvements.',
  'weather': 'Weather plays a vital role in farming! Check our Weather section for current conditions and forecasts to plan your farming activities.',
  'rain': 'Rainfall is essential for crop growth. Monitor weather patterns and plan irrigation accordingly. Different crops need different amounts of water.',
  'season': 'Each season is best for different crops. Kharif (June-October) is good for rice, cotton. Rabi (November-April) is ideal for wheat, mustard.',
  'fertilizer': 'Use fertilizers wisely! NPK ratios vary by crop. Organic fertilizers improve soil health. Apply in split doses for better absorption.',
  'irrigation': 'Proper irrigation is key! Use drip irrigation to save water. Water early morning or evening to reduce evaporation.',
  'pest': 'Integrated Pest Management (IPM) is best. Use neem oil, beneficial insects, and crop rotation. Avoid excessive pesticide use.',
  'price': 'Check our Market Prices section for current rates. Prices vary by location and season. Consider storage if prices are low.',
  'market': 'Research local markets, transport costs, and demand. Government procurement centers often offer minimum support prices.',
  'beginner': 'New to farming? Start with easy crops like rice, wheat, or vegetables. Focus on soil preparation and choose certified seeds.',
  'start': 'Starting tips: 1) Test your soil 2) Choose suitable crops 3) Plan irrigation 4) Use quality seeds 5) Monitor regularly',
  'disease': 'Common crop diseases include blast, blight, and wilt. Use disease-resistant varieties, proper spacing, and timely treatment.',
  'problem': 'Describe your specific problem! I can help with yellowing leaves, poor growth, pest attacks, or other farming issues.',
  'technology': 'Modern farming uses GPS, drones, sensors, and apps. Our CropPred system uses AI to give you smart recommendations!',
  'tools': 'Essential tools: soil tester, sprayer, good quality seeds, fertilizers, and weather monitoring. Digital tools help with planning.',
  'organic': 'Organic farming uses natural methods. Compost, crop rotation, companion planting, and biological pest control are key practices.',
  'sustainable': 'Sustainable farming preserves soil health, saves water, and reduces chemical use. It ensures long-term productivity.',
  'kharif': 'Kharif season (June-October): Good for rice, cotton, sugarcane, maize. Ensure good drainage and disease management.',
  'rabi': 'Rabi season (November-April): Ideal for wheat, barley, mustard, chickpea. Requires less water and cooler temperatures.',
  'emergency': 'For urgent issues: Contact local agricultural extension officer, call farmer helpline, or visit nearest Krishi Vigyan Kendra.',
  'help': 'I can help with: crop selection, soil testing, weather advice, pest control, irrigation, fertilizers, and market information.'
};

function Chatbot({ isOpen, onClose }) {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [chatMode, setChatMode] = useState('select'); // 'select', 'ai', 'live'
  const [expertInfo, setExpertInfo] = useState(null);
  const [socket, setSocket] = useState(null);
  const [farmerName, setFarmerName] = useState('');
  const [showNameInput, setShowNameInput] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Initialize socket connection for live chat
  useEffect(() => {
    if (chatMode === 'live' && farmerName) {
      const newSocket = io('http://localhost:5001');
      setSocket(newSocket);

      newSocket.emit('farmer_join', { name: farmerName });

      newSocket.on('connect', () => {
        console.log('Connected to chat server');
      });

      newSocket.on('expert_joined', (expertData) => {
        setExpertInfo(expertData);
        const welcomeMessage = {
          id: Date.now(),
          type: 'system',
          text: `${expertData.name} (Agricultural Expert) has joined the chat. You can now ask your questions!`,
          timestamp: new Date().toLocaleTimeString()
        };
        setMessages(prev => [...prev, welcomeMessage]);
      });

      newSocket.on('no_expert_available', () => {
        const noExpertMessage = {
          id: Date.now(),
          type: 'system',
          text: 'No experts are currently available. Please try again later or use AI assistant.',
          timestamp: new Date().toLocaleTimeString()
        };
        setMessages(prev => [...prev, noExpertMessage]);
      });

      newSocket.on('message', (data) => {
        const newMessage = {
          id: Date.now(),
          type: data.type,
          text: data.message,
          timestamp: data.timestamp,
          senderName: data.senderName
        };
        setMessages(prev => [...prev, newMessage]);
        setIsTyping(false);
      });

      newSocket.on('expert_typing', () => {
        setIsTyping(true);
      });

      newSocket.on('chat_ended', () => {
        const endMessage = {
          id: Date.now(),
          type: 'system',
          text: 'Expert has left the chat. Thank you for using our service!',
          timestamp: new Date().toLocaleTimeString()
        };
        setMessages(prev => [...prev, endMessage]);
        setExpertInfo(null);
      });

      newSocket.on('disconnect', () => {
        console.log('Disconnected from chat server');
      });

      return () => {
        newSocket.disconnect();
      };
    }
  }, [chatMode, farmerName]);

  const getAIResponse = (userInput) => {
    const input = userInput.toLowerCase();
    
    for (const [keyword, response] of Object.entries(farmingResponses)) {
      if (input.includes(keyword)) {
        return response;
      }
    }
    
    if (input.includes('hello') || input.includes('hi') || input.includes('hey')) {
      return 'Hello! I\'m here to help you with all your farming needs. What would you like to know about?';
    }
    
    if (input.includes('thank')) {
      return 'You\'re welcome! I\'m always here to help with your farming questions. Good luck with your crops!';
    }
    
    if (input.includes('bye')) {
      return 'Goodbye! Feel free to come back anytime you need farming advice. Happy farming!';
    }
    
    return 'I can help you with crop prediction, soil testing, weather info, pest control, irrigation, fertilizers, and market prices. Could you please be more specific about what you need help with?';
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: input,
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput('');

    if (chatMode === 'ai') {
      setIsTyping(true);
      setTimeout(() => {
        const aiResponse = getAIResponse(currentInput);
        const botMessage = {
          id: Date.now() + 1,
          type: 'bot',
          text: aiResponse,
          timestamp: new Date().toLocaleTimeString()
        };
        setMessages(prev => [...prev, botMessage]);
        setIsTyping(false);
      }, 1000);
    } else if (chatMode === 'live' && socket) {
      socket.emit('farmer_message', {
        message: currentInput,
        farmerName: farmerName,
        timestamp: new Date().toLocaleTimeString()
      });
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const startLiveChat = () => {
    if (!farmerName.trim()) {
      setShowNameInput(true);
      return;
    }
    
    setChatMode('live');
    setMessages([{
      id: Date.now(),
      type: 'system',
      text: 'Connecting you with an agricultural expert... Please wait.',
      timestamp: new Date().toLocaleTimeString()
    }]);
  };

  const handleNameSubmit = () => {
    if (farmerName.trim()) {
      setShowNameInput(false);
      startLiveChat();
    }
  };

  const startAIChat = () => {
    setChatMode('ai');
    setMessages([{
      id: Date.now(),
      type: 'bot',
      text: 'Hello! I am your AI farming assistant. I can help you with crop recommendations, farming tips, weather info, and market prices. How can I assist you today?',
      timestamp: new Date().toLocaleTimeString()
    }]);
  };

  const goBack = () => {
    setChatMode('select');
    setMessages(initialMessages);
    setExpertInfo(null);
    if (socket) {
      socket.disconnect();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-20 right-6 w-96 h-[600px] bg-white rounded-lg shadow-xl flex flex-col border border-gray-200">
      {/* Header */}
      <div className="bg-green-600 text-white p-4 rounded-t-lg flex justify-between items-center">
        <div>
          <h3 className="font-semibold">
            🌾 {chatMode === 'live' ? 'Live Expert Chat' : chatMode === 'ai' ? 'AI Assistant' : 'Farming Help'}
          </h3>
          <p className="text-xs opacity-80">
            {chatMode === 'live' 
              ? expertInfo 
                ? `Connected to ${expertInfo.name}` 
                : 'Connecting...'
              : chatMode === 'ai' 
                ? 'AI-powered farming help' 
                : 'Choose your help type'
            }
          </p>
        </div>
        <div className="flex space-x-2">
          {chatMode !== 'select' && (
            <button onClick={goBack} className="text-white hover:text-gray-200">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </button>
          )}
          <button onClick={onClose} className="text-white hover:text-gray-200">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* Chat Mode Selection */}
      {chatMode === 'select' && (
        <div className="flex-1 p-6 flex flex-col justify-center space-y-4">
          <div className="text-center mb-6">
            <h4 className="text-lg font-semibold text-gray-800 mb-2">How can we help you today?</h4>
            <p className="text-sm text-gray-600">Choose the type of assistance you need</p>
          </div>
          
          <button
            onClick={startAIChat}
            className="bg-blue-500 text-white p-4 rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-3"
          >
            <span className="text-2xl">🤖</span>
            <div className="text-left">
              <div className="font-semibold">AI Assistant</div>
              <div className="text-sm opacity-80">Quick answers to common farming questions</div>
            </div>
          </button>
          
          <button
            onClick={() => setShowNameInput(true)}
            className="bg-green-500 text-white p-4 rounded-lg hover:bg-green-600 transition-colors flex items-center space-x-3"
          >
            <span className="text-2xl">👨‍🌾</span>
            <div className="text-left">
              <div className="font-semibold">Live Expert Chat</div>
              <div className="text-sm opacity-80">Connect with agricultural experts</div>
            </div>
          </button>
        </div>
      )}

      {/* Name Input Modal */}
      {showNameInput && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 rounded-lg">
          <div className="bg-white rounded-lg p-6 w-full max-w-sm">
            <h4 className="text-lg font-semibold mb-4">Enter your name</h4>
            <input
              type="text"
              value={farmerName}
              onChange={(e) => setFarmerName(e.target.value)}
              placeholder="Your name..."
              className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-green-500"
              onKeyPress={(e) => e.key === 'Enter' && handleNameSubmit()}
            />
            <div className="flex space-x-2">
              <button
                onClick={handleNameSubmit}
                className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
              >
                Connect
              </button>
              <button
                onClick={() => setShowNameInput(false)}
                className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Messages */}
      {(chatMode === 'ai' || chatMode === 'live') && (
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.slice(1).map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-lg p-3 ${
                  message.type === 'user'
                    ? 'bg-green-600 text-white'
                    : message.type === 'system'
                    ? 'bg-yellow-100 text-yellow-800 border border-yellow-200'
                    : 'bg-gray-100 text-gray-800'
                }`}
              >
                {message.senderName && (
                  <div className="text-xs opacity-70 mb-1">{message.senderName}</div>
                )}
                <div>{message.text}</div>
                <div className="text-xs opacity-70 mt-1">{message.timestamp}</div>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-gray-100 text-gray-800 rounded-lg p-3">
                <div className="text-xs opacity-70 mb-1">
                  {chatMode === 'live' ? (expertInfo?.name || 'Expert') : 'AI Assistant'} is typing...
                </div>
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      )}

      {/* Input */}
      {(chatMode === 'ai' || chatMode === 'live') && (
        <div className="border-t p-4">
          <div className="flex space-x-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={chatMode === 'live' ? "Type your question to the expert..." : "Ask me anything about farming..."}
              className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Chatbot;
