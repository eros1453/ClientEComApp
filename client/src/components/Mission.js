import React, { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';

function Mission() {
  const { theme } = useTheme();
  const [pageContent, setPageContent] = useState({
    mission: {
      title: 'Our Mission',
      subtitle: 'We\'re dedicated to delivering exceptional quality.',
      vision: { title: 'Our Vision', description: 'To be the leading provider of innovative solutions.' },
      values: { title: 'Our Values', description: 'Integrity, excellence, and customer satisfaction.' },
      goal: { title: 'Our Goal', description: 'To continuously innovate and adapt.' },
      story: 'Founded with a vision to make a difference...'
    }
  });

  useEffect(() => {
    // Fetch page content
    fetch('/api/page-content')
      .then(response => response.json())
      .then(data => {
        if (data && data.mission) {
          setPageContent({
            mission: data.mission
          });
        }
      })
      .catch(error => {
        console.log('Could not fetch page content:', error);
      });
  }, []);
  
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
          <h1 className="text-5xl font-bold mb-6" style={{ color: theme.textColor }}>{pageContent.mission.title}</h1>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed" style={{ color: theme.textColor, opacity: 0.8 }}>
            {pageContent.mission.subtitle}
          </p>
        </div>

        {/* Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center hover:transform hover:scale-105 transition duration-300">
            <div className="text-5xl mb-4">🎯</div>
            <h3 className="text-2xl font-bold mb-4" style={{ color: theme.primaryColor }}>{pageContent.mission.vision.title}</h3>
            <p className="leading-relaxed" style={{ color: theme.textColor, opacity: 0.7 }}>
              {pageContent.mission.vision.description}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 text-center hover:transform hover:scale-105 transition duration-300">
            <div className="text-5xl mb-4">💎</div>
            <h3 className="text-2xl font-bold mb-4" style={{ color: theme.primaryColor }}>{pageContent.mission.values.title}</h3>
            <p className="leading-relaxed" style={{ color: theme.textColor, opacity: 0.7 }}>
              {pageContent.mission.values.description}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 text-center hover:transform hover:scale-105 transition duration-300">
            <div className="text-5xl mb-4">🚀</div>
            <h3 className="text-2xl font-bold mb-4" style={{ color: theme.primaryColor }}>{pageContent.mission.goal.title}</h3>
            <p className="leading-relaxed" style={{ color: theme.textColor, opacity: 0.7 }}>
              {pageContent.mission.goal.description}
            </p>
          </div>
        </div>

        {/* Story Section */}
        <div className="bg-white rounded-3xl shadow-2xl p-12 mb-16">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center" style={{ color: theme.textColor }}>Our Story</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                {pageContent.mission.story.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="text-gray-600 leading-relaxed mb-6">
                    {paragraph}
                  </p>
                ))}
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