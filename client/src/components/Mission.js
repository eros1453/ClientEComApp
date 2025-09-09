import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

function Mission() {
  const { theme } = useTheme();
  
  return (
    <div 
      className="min-h-screen bg-gradient-to-br transition-all duration-300"
      style={{ 
        background: `linear-gradient(135deg, ${theme.backgroundColor}, ${theme.primaryColor}15)`,
        color: theme.textColor 
      }}
    >
      <div className="container mx-auto px-6 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6" style={{ color: theme.textColor }}>Our Mission</h1>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed" style={{ color: theme.textColor, opacity: 0.8 }}>
            We're dedicated to delivering exceptional quality and innovation that transforms lives and builds lasting relationships with our customers.
          </p>
        </div>

        {/* Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center hover:transform hover:scale-105 transition duration-300">
            <div className="text-5xl mb-4">🎯</div>
            <h3 className="text-2xl font-bold mb-4" style={{ color: theme.primaryColor }}>Our Vision</h3>
            <p className="leading-relaxed" style={{ color: theme.textColor, opacity: 0.7 }}>
              To be the leading provider of innovative solutions that enhance everyday life through quality, reliability, and exceptional service.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 text-center hover:transform hover:scale-105 transition duration-300">
            <div className="text-5xl mb-4">💎</div>
            <h3 className="text-2xl font-bold mb-4" style={{ color: theme.primaryColor }}>Our Values</h3>
            <p className="leading-relaxed" style={{ color: theme.textColor, opacity: 0.7 }}>
              Integrity, excellence, and customer satisfaction drive everything we do. We believe in building trust through transparency and delivering on our promises.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 text-center hover:transform hover:scale-105 transition duration-300">
            <div className="text-5xl mb-4">🚀</div>
            <h3 className="text-2xl font-bold mb-4" style={{ color: theme.primaryColor }}>Our Goal</h3>
            <p className="leading-relaxed" style={{ color: theme.textColor, opacity: 0.7 }}>
              To continuously innovate and adapt, ensuring our products and services exceed expectations and create meaningful value for our customers.
            </p>
          </div>
        </div>

        {/* Story Section */}
        <div className="bg-white rounded-3xl shadow-2xl p-12 mb-16">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center" style={{ color: theme.textColor }}>Our Story</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Founded with a vision to make a difference, our company started as a small team with big dreams. We recognized a gap in the market for high-quality, reliable products that truly serve our customers' needs.
                </p>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Over the years, we've grown from a startup to a trusted brand, but our core values remain the same: putting customers first, maintaining the highest quality standards, and never stopping innovation.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Today, we're proud to serve customers across multiple platforms, delivering products that enhance lives and create lasting satisfaction.
                </p>
              </div>
              <div 
                className="rounded-2xl p-8 text-white transition-all duration-300"
                style={{ background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})` }}
              >
                <h3 className="text-2xl font-bold mb-6">Key Milestones</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-white rounded-full mr-4"></div>
                    <span>Company Founded</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-white rounded-full mr-4"></div>
                    <span>First Product Launch</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-white rounded-full mr-4"></div>
                    <span>Multi-Platform Expansion</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-white rounded-full mr-4"></div>
                    <span>Trusted Brand Recognition</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-8" style={{ color: theme.textColor }}>Our Commitment</h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-xl leading-relaxed mb-8" style={{ color: theme.textColor, opacity: 0.8 }}>
              Every decision we make is guided by our commitment to excellence and our responsibility to our customers, our team, and our community.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-white rounded-xl p-6" style={{ backgroundColor: theme.primaryColor }}>
                <h4 className="text-xl font-semibold mb-2">Quality First</h4>
                <p className="opacity-80">Rigorous standards in everything we create</p>
              </div>
              <div className="text-white rounded-xl p-6" style={{ backgroundColor: theme.secondaryColor }}>
                <h4 className="text-xl font-semibold mb-2">Customer Focus</h4>
                <p className="opacity-80">Your satisfaction is our top priority</p>
              </div>
              <div className="text-white rounded-xl p-6" style={{ backgroundColor: theme.primaryColor, filter: 'hue-rotate(45deg)' }}>
                <h4 className="text-xl font-semibold mb-2">Innovation</h4>
                <p className="opacity-80">Continuously improving and evolving</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Mission;