import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

function History() {
  const { theme } = useTheme();
  
  const timelineEvents = [
    {
      year: "2018",
      title: "Company Founded",
      description: "Started with a small team and big dreams to revolutionize the industry.",
      icon: "🚀"
    },
    {
      year: "2019",
      title: "First Product Launch",
      description: "Successfully launched our flagship product line with overwhelming positive response.",
      icon: "📦"
    },
    {
      year: "2020",
      title: "Digital Expansion",
      description: "Expanded to multiple online platforms including Amazon, eBay, and Etsy.",
      icon: "🌐"
    },
    {
      year: "2021",
      title: "Customer Milestone",
      description: "Reached 10,000+ satisfied customers across all platforms.",
      icon: "🎯"
    },
    {
      year: "2022",
      title: "Quality Recognition",
      description: "Received industry awards for product quality and customer service excellence.",
      icon: "🏆"
    },
    {
      year: "2023",
      title: "Innovation Focus",
      description: "Invested heavily in R&D to bring cutting-edge solutions to market.",
      icon: "💡"
    },
    {
      year: "2024",
      title: "Global Reach",
      description: "Expanded internationally, serving customers in over 25 countries.",
      icon: "🌍"
    },
    {
      year: "2025",
      title: "Future Vision",
      description: "Continuing to innovate and lead the industry with sustainable practices.",
      icon: "🔮"
    }
  ];

  return (
    <div 
      className="min-h-screen bg-gradient-to-br transition-all duration-300"
      style={{ 
        background: `linear-gradient(135deg, ${theme.backgroundColor}, ${theme.primaryColor}15)`,
        color: theme.textColor 
      }}
    >
      <div className="container mx-auto px-6 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6" style={{ color: theme.textColor }}>Our Journey</h1>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed" style={{ color: theme.textColor, opacity: 0.8 }}>
            From humble beginnings to industry leadership, our story is one of passion, innovation, and unwavering commitment to excellence.
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div 
              className="absolute left-8 top-0 bottom-0 w-0.5 hidden md:block"
              style={{ background: `linear-gradient(to bottom, ${theme.primaryColor}, ${theme.secondaryColor})` }}
            ></div>
            
            {timelineEvents.map((event, index) => (
              <div key={index} className="relative flex items-center mb-12">
                {/* Timeline dot */}
                <div 
                  className="hidden md:flex absolute left-6 w-4 h-4 rounded-full z-10"
                  style={{ backgroundColor: theme.backgroundColor, border: `4px solid ${index % 2 === 0 ? theme.primaryColor : theme.secondaryColor}` }}
                ></div>
                
                {/* Content */}
                <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:ml-20' : 'md:ml-auto md:mr-20'}`}>
                  <div 
                    className="rounded-2xl shadow-xl p-8 hover:shadow-2xl transition duration-300"
                    style={{ backgroundColor: theme.backgroundColor }}
                  >
                    <div className="flex items-center mb-4">
                      <span className="text-3xl mr-4">{event.icon}</span>
                      <div>
                        <span className="text-3xl font-bold" style={{ color: index % 2 === 0 ? theme.primaryColor : theme.secondaryColor }}>{event.year}</span>
                        <h3 className="text-xl font-bold" style={{ color: theme.textColor }}>{event.title}</h3>
                      </div>
                    </div>
                    <p className="leading-relaxed" style={{ color: theme.textColor, opacity: 0.8 }}>{event.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Statistics Section */}
        <div className="mt-20 rounded-3xl shadow-2xl p-12" style={{ backgroundColor: theme.backgroundColor }}>
          <h2 className="text-3xl font-bold mb-8 text-center" style={{ color: theme.textColor }}>Our Impact in Numbers</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2" style={{ color: theme.primaryColor }}>50,000+</div>
              <div className="text-gray-600">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">25+</div>
              <div className="text-gray-600">Countries Served</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">100+</div>
              <div className="text-gray-600">Products Launched</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-600 mb-2">99%</div>
              <div className="text-gray-600">Customer Satisfaction</div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mt-16 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">What Drives Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white rounded-2xl p-8">
              <div className="text-4xl mb-4">🔬</div>
              <h3 className="text-xl font-bold mb-3">Innovation</h3>
              <p className="text-blue-100">Constantly pushing boundaries to create solutions that matter.</p>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-emerald-500 text-white rounded-2xl p-8">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-xl font-bold mb-3">Integrity</h3>
              <p className="text-green-100">Building trust through transparency and honest business practices.</p>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-2xl p-8">
              <div className="text-4xl mb-4">❤️</div>
              <h3 className="text-xl font-bold mb-3">Customer First</h3>
              <p className="text-purple-100">Every decision we make prioritizes our customers' success and satisfaction.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default History;
