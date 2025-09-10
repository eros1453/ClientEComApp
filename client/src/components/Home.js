import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

function Home() {
  const { theme } = useTheme();
  const [companyInfo, setCompanyInfo] = useState({
    name: 'Professional Co.',
    description: ''
  });
  const [pageContent, setPageContent] = useState({
    home: {
      heroTitle: 'Welcome to {companyName}',
      heroDescription: 'Discover our premium products and services that enhance your lifestyle.',
      whyChooseTitle: 'Why Choose Us?',
      whyChooseDescription: "We're committed to delivering exceptional value through innovation, quality, and outstanding customer service.",
      features: [
        { icon: '🌟', title: 'Premium Quality', description: 'Every product meets our rigorous quality standards, ensuring you receive only the best.' },
        { icon: '🚚', title: 'Fast Delivery', description: 'Quick and reliable shipping across multiple platforms to get your orders to you fast.' },
        { icon: '💬', title: 'Expert Support', description: 'Our dedicated team is here to help with any questions or concerns you may have.' }
      ],
      featuredProducts: {
        title: 'Featured Products',
        subtitle: 'Discover our most popular items across all platforms',
        products: [
          { icon: '📱', title: 'Tech Accessories', description: 'High-quality tech accessories for modern living', price: '$29.99+' },
          { icon: '🏠', title: 'Home & Garden', description: 'Beautiful items to enhance your living space', price: '$19.99+' },
          { icon: '👕', title: 'Fashion & Style', description: 'Trendy clothing and accessories for every occasion', price: '$39.99+' }
        ]
      }
    }
  });

  useEffect(() => {
    // Fetch company information
    fetch('/api/company')
      .then(response => response.json())
      .then(data => {
        if (data.companyInfo) {
          setCompanyInfo({
            name: data.companyInfo.name || 'Professional Co.',
            description: data.companyInfo.description || ''
          });
        }
      })
      .catch(error => {
        console.log('Could not fetch company info:', error);
      });
    
    // Fetch page content
    fetch('/api/page-content')
      .then(response => response.json())
      .then(data => {
        if (data && data.home) {
          setPageContent({
            home: data.home
          });
        }
      })
      .catch(error => {
        console.log('Could not fetch page content:', error);
      });
  }, []);
  
  const renderHeroTitle = () => {
    if (pageContent.home.heroTitle.includes('{companyName}')) {
      const parts = pageContent.home.heroTitle.split('{companyName}');
      return (
        <>
          {parts[0]}
          <span 
            className="text-transparent bg-clip-text" 
            style={{ background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})`, WebkitBackgroundClip: 'text' }}
          >
            {companyInfo.name}
          </span>
          {parts[1]}
        </>
      );
    }
    return pageContent.home.heroTitle;
  };
  
  return (
    <div 
      className="min-h-screen bg-gradient-to-br transition-all duration-300"
      style={{ 
        background: `linear-gradient(135deg, ${theme.backgroundColor}, ${theme.primaryColor}15)`,
        color: theme.textColor 
      }}
    >
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="container mx-auto px-6 py-20">
          <div className="text-center">
            <h1 className="text-6xl font-bold mb-6 leading-tight" style={{ color: theme.textColor }}>
              {renderHeroTitle()}
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto leading-relaxed" style={{ color: theme.textColor, opacity: 0.8 }}>
              {companyInfo.description || pageContent.home.heroDescription}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/mission" 
                className="text-white font-semibold py-4 px-8 rounded-lg transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                style={{ backgroundColor: theme.primaryColor }}
                onMouseEnter={(e) => e.target.style.backgroundColor = theme.secondaryColor}
                onMouseLeave={(e) => e.target.style.backgroundColor = theme.primaryColor}
              >
                Learn About Us
              </Link>
              <Link 
                to="/contact" 
                className="font-semibold py-4 px-8 rounded-lg border-2 transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                style={{ 
                  backgroundColor: theme.backgroundColor, 
                  color: theme.primaryColor, 
                  borderColor: theme.primaryColor 
                }}
              >
                Get In Touch
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4" style={{ color: theme.textColor }}>{pageContent.home.whyChooseTitle}</h2>
          <p className="text-xl max-w-2xl mx-auto" style={{ color: theme.textColor, opacity: 0.8 }}>
            {pageContent.home.whyChooseDescription}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pageContent.home.features.map((feature, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 text-center">
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Product Showcase */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Featured Products</h2>
            <p className="text-xl text-gray-600">
              Discover our most popular items across all platforms
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-2xl hover:shadow-lg transition duration-300">
              <div className="w-full h-48 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-4xl">📱</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Tech Accessories</h3>
              <p className="text-gray-600 mb-4">High-quality tech accessories for modern living</p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold" style={{ color: theme.primaryColor }}>$29.99+</span>
                <button 
                  className="px-4 py-2 rounded-lg text-white transition duration-300"
                  style={{ backgroundColor: theme.primaryColor }}
                >
                  View Products
                </button>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl hover:shadow-lg transition duration-300">
              <div className="w-full h-48 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-4xl">🏠</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Home & Garden</h3>
              <p className="text-gray-600 mb-4">Beautiful items to enhance your living space</p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold" style={{ color: theme.primaryColor }}>$19.99+</span>
                <button 
                  className="px-4 py-2 rounded-lg text-white transition duration-300"
                  style={{ backgroundColor: theme.primaryColor }}
                >
                  View Products
                </button>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl hover:shadow-lg transition duration-300">
              <div className="w-full h-48 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-4xl">👕</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Fashion & Style</h3>
              <p className="text-gray-600 mb-4">Trendy clothing and accessories for every occasion</p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold" style={{ color: theme.primaryColor }}>$39.99+</span>
                <button 
                  className="px-4 py-2 rounded-lg text-white transition duration-300"
                  style={{ backgroundColor: theme.primaryColor }}
                >
                  View Products
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div 
        className="py-20 text-white text-center"
        style={{ background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})` }}
      >
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold mb-6">Ready to Experience Excellence?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto leading-relaxed opacity-90">
            Join thousands of satisfied customers who trust us for quality products and exceptional service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/contact" 
              className="bg-white font-semibold py-4 px-8 rounded-lg transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              style={{ color: theme.primaryColor }}
            >
              Start Shopping
            </Link>
            <Link 
              to="/chat" 
              className="border-2 border-white text-white font-semibold py-4 px-8 rounded-lg transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover:bg-white"
              style={{ 
                borderColor: 'white',
                color: 'white'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = 'white';
                e.target.style.color = theme.primaryColor;
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = 'white';
              }}
            >
              Ask AI Assistant
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;