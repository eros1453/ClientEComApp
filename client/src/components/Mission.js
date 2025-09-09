import React from 'react';

function Mission() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-6 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-800 mb-6">Our Mission</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We're dedicated to delivering exceptional quality and innovation that transforms lives and builds lasting relationships with our customers.
          </p>
        </div>

        {/* Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center hover:transform hover:scale-105 transition duration-300">
            <div className="text-5xl mb-4">🎯</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              To be the leading provider of innovative solutions that enhance everyday life through quality, reliability, and exceptional service.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 text-center hover:transform hover:scale-105 transition duration-300">
            <div className="text-5xl mb-4">💎</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Values</h3>
            <p className="text-gray-600 leading-relaxed">
              Integrity, excellence, and customer satisfaction drive everything we do. We believe in building trust through transparency and delivering on our promises.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 text-center hover:transform hover:scale-105 transition duration-300">
            <div className="text-5xl mb-4">🚀</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Goal</h3>
            <p className="text-gray-600 leading-relaxed">
              To continuously innovate and adapt, ensuring our products and services exceed expectations and create meaningful value for our customers.
            </p>
          </div>
        </div>

        {/* Story Section */}
        <div className="bg-white rounded-3xl shadow-2xl p-12 mb-16">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Our Story</h2>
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
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 text-white">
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
          <h2 className="text-3xl font-bold text-gray-800 mb-8">Our Commitment</h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              Every decision we make is guided by our commitment to excellence and our responsibility to our customers, our team, and our community.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-blue-600 text-white rounded-xl p-6">
                <h4 className="text-xl font-semibold mb-2">Quality First</h4>
                <p className="text-blue-100">Rigorous standards in everything we create</p>
              </div>
              <div className="bg-purple-600 text-white rounded-xl p-6">
                <h4 className="text-xl font-semibold mb-2">Customer Focus</h4>
                <p className="text-purple-100">Your satisfaction is our top priority</p>
              </div>
              <div className="bg-green-600 text-white rounded-xl p-6">
                <h4 className="text-xl font-semibold mb-2">Innovation</h4>
                <p className="text-green-100">Continuously improving and evolving</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Mission;