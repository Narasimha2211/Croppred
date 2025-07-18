// filepath: /Users/narasimhareddykasarla/Desktop/Croppred/frontend/src/components/ExpertDashboard.js
import React, { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';

function ExpertDashboard() {
  const [socket, setSocket] = useState(null);
  const [expertInfo, setExpertInfo] = useState({
    name: '',
    expertise: '',
    qualification: ''
  });
  const [currentChat, setCurrentChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showLogin, setShowLogin] = useState(true);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleLogin = () => {
    if (!expertInfo.name || !expertInfo.expertise) return;

    const newSocket = io('http://localhost:5001');
    setSocket(newSocket);

    newSocket.emit('expert_join', expertInfo);

    newSocket.on('farmer_joined', (farmerData) => {
      setCurrentChat(farmerData);
      setMessages([{
        id: Date.now(),
        type: 'system',
        text: `${farmerData.name} joined the chat. Please help with their farming questions.`,
        timestamp: new Date().toLocaleTimeString()
      }]);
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

    newSocket.on('farmer_typing', () => {
      setIsTyping(true);
    });

    newSocket.on('chat_ended', () => {
      setCurrentChat(null);
      setMessages([]);
    });

    setShowLogin(false);
  };

  const handleSend = () => {
    if (!input.trim() || !currentChat) return;

    const userMessage = {
      id: Date.now(),
      type: 'expert',
      text: input,
      timestamp: new Date().toLocaleTimeString(),
      senderName: expertInfo.name
    };

    setMessages(prev => [...prev, userMessage]);
    
    socket.emit('expert_message', {
      message: input,
      expertName: expertInfo.name,
      timestamp: new Date().toLocaleTimeString()
    });

    setInput('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const goOffline = () => {
    if (socket) {
      socket.disconnect();
    }
    setShowLogin(true);
    setCurrentChat(null);
    setMessages([]);
  };

  if (showLogin) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
          <h2 className="text-2xl font-bold text-center mb-6">Expert Login</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Name
              </label>
              <input
                type="text"
                value={expertInfo.name}
                onChange={(e) => setExpertInfo(prev => ({ ...prev, name: e.target.value }))}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Your name"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Expertise
              </label>
              <select
                value={expertInfo.expertise}
                onChange={(e) => setExpertInfo(prev => ({ ...prev, expertise: e.target.value }))}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="">Select expertise</option>
                <option value="Crop Production">Crop Production</option>
                <option value="Soil Management">Soil Management</option>
                <option value="Pest Control">Pest Control</option>
                <option value="Irrigation">Irrigation</option>
                <option value="Market Analysis">Market Analysis</option>
                <option value="Organic Farming">Organic Farming</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Qualification
              </label>
              <input
                type="text"
                value={expertInfo.qualification}
                onChange={(e) => setExpertInfo(prev => ({ ...prev, qualification: e.target.value }))}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Your qualification"
              />
            </div>
            
            <button
              onClick={handleLogin}
              disabled={!expertInfo.name || !expertInfo.expertise}
              className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Go Online
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Expert Dashboard</h1>
              <p className="text-gray-600">Welcome, {expertInfo.name}</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Online</span>
              </div>
              <button
                onClick={goOffline}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
              >
                Go Offline
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-4">
        {!currentChat ? (
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <div className="text-6xl mb-4">⏳</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Waiting for Farmers</h2>
            <p className="text-gray-600">You'll be connected with farmers who need help with {expertInfo.expertise.toLowerCase()}.</p>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-lg h-[600px] flex flex-col">
            {/* Chat Header */}
            <div className="bg-green-600 text-white p-4 rounded-t-lg">
              <h3 className="font-semibold">Chat with {currentChat.name}</h3>
              <p className="text-sm opacity-80">Farmer needs help with farming questions</p>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'expert' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      message.type === 'expert'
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
                    <div className="text-xs opacity-70 mb-1">{currentChat.name} is typing...</div>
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

            {/* Input */}
            <div className="border-t p-4">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your response to help the farmer..."
                  className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim()}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ExpertDashboard;