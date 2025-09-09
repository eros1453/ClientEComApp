import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="container mx-auto px-6 py-20">
          <div className="text-center">
            <h1 className="text-6xl font-bold text-gray-800 mb-6 leading-tight">
              Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Professional Co.</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Discover our premium products and services that enhance your lifestyle. We deliver excellence across multiple platforms including Amazon, eBay, Etsy, and more.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/mission" 
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-lg transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Learn About Us
              </Link>
              <Link 
                to="/contact" 
                className="bg-white hover:bg-gray-50 text-blue-600 font-semibold py-4 px-8 rounded-lg border-2 border-blue-600 transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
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
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Why Choose Us?</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're committed to delivering exceptional value through innovation, quality, and outstanding customer service.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 text-center">
            <div className="text-5xl mb-4">🌟</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Premium Quality</h3>
            <p className="text-gray-600 leading-relaxed">
              Every product meets our rigorous quality standards, ensuring you receive only the best.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 text-center">
            <div className="text-5xl mb-4">🚚</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Fast Delivery</h3>
            <p className="text-gray-600 leading-relaxed">
              Quick and reliable shipping across multiple platforms to get your orders to you fast.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 text-center">
            <div className="text-5xl mb-4">💬</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Expert Support</h3>
            <p className="text-gray-600 leading-relaxed">
              Our dedicated team is here to help with any questions or concerns you may have.
            </p>
          </div>
        </div>
      </div>

      {/* Product Showcase */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Featured Products</h2>
            <p className="text-xl text-gray-600">
              Explore our most popular items loved by customers worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-8 rounded-2xl shadow-xl text-white hover:transform hover:scale-105 transition duration-300">
              <h3 className="text-2xl font-bold mb-4">Premium Collection</h3>
              <p className="text-blue-100 mb-6">
                Our flagship products designed with excellence in mind.
              </p>
              <button className="bg-white text-blue-600 font-semibold py-2 px-6 rounded-lg hover:bg-gray-50 transition duration-300">
                Coming Soon
              </button>
            </div>

            <div className="bg-gradient-to-br from-green-500 to-teal-600 p-8 rounded-2xl shadow-xl text-white hover:transform hover:scale-105 transition duration-300">
              <h3 className="text-2xl font-bold mb-4">Everyday Essentials</h3>
              <p className="text-green-100 mb-6">
                Quality products for your daily needs and routines.
              </p>
              <button className="bg-white text-green-600 font-semibold py-2 px-6 rounded-lg hover:bg-gray-50 transition duration-300">
                Coming Soon
              </button>
            </div>

            <div className="bg-gradient-to-br from-orange-500 to-red-600 p-8 rounded-2xl shadow-xl text-white hover:transform hover:scale-105 transition duration-300">
              <h3 className="text-2xl font-bold mb-4">Special Edition</h3>
              <p className="text-orange-100 mb-6">
                Limited edition items with unique designs and features.
              </p>
              <button className="bg-white text-orange-600 font-semibold py-2 px-6 rounded-lg hover:bg-gray-50 transition duration-300">
                Coming Soon
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust us for quality products and exceptional service.
          </p>
          <Link 
            to="/blog" 
            className="bg-white hover:bg-gray-50 text-blue-600 font-semibold py-4 px-8 rounded-lg transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 inline-block"
          >
            Read Our Latest Updates
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
