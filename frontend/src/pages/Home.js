import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Home = () => {
  const { t } = useTranslation();
  const [currentSlide, setCurrentSlide] = useState(0);

  const features = [
    {
      icon: '🌾',
      title: t('Smart Crop Prediction'),
      description: t('Get AI-powered crop recommendations based on your soil conditions and local climate'),
      link: '/predict',
      color: 'bg-green-500'
    },
    {
      icon: '🌤️',
      title: t('Weather Monitoring'),
      description: t('Real-time weather updates and farming advice for better crop management'),
      link: '/weather',
      color: 'bg-blue-500'
    },
    {
      icon: '🗺️',
      title: t('Interactive Map'),
      description: t('Explore crop patterns and agricultural data across different regions'),
      link: '/map',
      color: 'bg-purple-500'
    },
    {
      icon: '💰',
      title: t('Market Prices'),
      description: t('Stay updated with current market prices and trends for better selling decisions'),
      link: '/market',
      color: 'bg-orange-500'
    },
    {
      icon: '📚',
      title: t('Farming Guide'),
      description: t('Access expert farming tips and best practices for different crops'),
      link: '/guide',
      color: 'bg-indigo-500'
    }
  ];

  const testimonials = [
    {
      name: "राज कुमार",
      location: "पंजाब",
      text: "इस ऐप ने मेरी फसल की पैदावार 30% बढ़ाई है। मिट्टी की जांच और सुझाव बहुत सटीक हैं।",
      crop: "गेहूं"
    },
    {
      name: "सुरेश पटेल",
      location: "गुजरात",
      text: "मौसम की जानकारी से मैं सही समय पर बुआई कर पाता हूं। बहुत उपयोगी ऐप है।",
      crop: "कपास"
    },
    {
      name: "अनिल शर्मा",
      location: "मध्य प्रदेश",
      text: "बाजार की कीमतों की जानकारी से मुझे सही समय पर फसल बेचने में मदद मिली।",
      crop: "सोयाबीन"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              🌾 {t('Smart Farming for Modern India')}
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              {t('Empowering farmers with AI-powered crop recommendations, weather insights, and market intelligence')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/predict"
                className="bg-white text-green-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
              >
                🚀 {t('Start Crop Prediction')}
              </Link>
              <Link
                to="/weather"
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-green-600 transition-colors"
              >
                🌤️ {t('Check Weather')}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('Complete Farming Solution')}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t('Everything you need to make informed farming decisions in one place')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Link
              key={index}
              to={feature.link}
              className="group bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden"
            >
              <div className={`${feature.color} p-6 text-center`}>
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
              </div>
              <div className="p-6">
                <p className="text-gray-600 group-hover:text-gray-800 transition-colors">
                  {feature.description}
                </p>
                <div className="mt-4 flex items-center text-green-600 font-semibold">
                  {t('Learn More')} →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Statistics Section */}
      <div className="bg-green-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t('A Crop Prediction System')}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2"></div>
              <div className="text-lg">{t('')}</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">15+</div>
              <div className="text-lg">{t('States Covered')}</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">95%</div>
              <div className="text-lg">{t('Prediction Accuracy')}</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2"></div>
              <div className="text-lg">{t('')}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('What Farmers Say')}
          </h2>
          <p className="text-lg text-gray-600">
            {t('Real stories from farmers who have transformed their farming with our platform')}
          </p>
        </div>

        <div className="relative">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center max-w-4xl mx-auto">
            <div className="text-6xl mb-4">💬</div>
            <p className="text-lg text-gray-700 mb-6 italic">
              "{testimonials[currentSlide].text}"
            </p>
            <div className="flex items-center justify-center gap-4">
              <div className="text-center">
                <div className="font-semibold text-gray-900">{testimonials[currentSlide].name}</div>
                <div className="text-gray-600">{testimonials[currentSlide].location}</div>
                <div className="text-green-600 font-medium">{testimonials[currentSlide].crop} {t('Farmer')}</div>
              </div>
            </div>
          </div>

          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-shadow"
          >
            ←
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-shadow"
          >
            →
          </button>
        </div>

        <div className="flex justify-center mt-8 gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentSlide ? 'bg-green-600' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('Ready to Transform Your Farming?')}
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            {t('Join thousands of farmers who are already using our platform to increase their yields and profits')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/predict"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
            >
              {t('Get Started Free')}
            </Link>
            <Link
              to="/guide"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-600 transition-colors"
            >
              {t('Learn More')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
