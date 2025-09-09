import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Home() {
  const [config, setConfig] = useState({});

  useEffect(() => {
    axios.get('/api/config').then(res => setConfig(res.data));
  }, []);

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-4xl font-bold text-center text-blue-900 mb-6">
        Welcome to {config.companyName || 'Your Company'}
      </h1>
      <p className="text-lg text-gray-700 text-center">
        Discover our premium products sold on Amazon, eBay, Etsy, and more.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
        {/* Placeholder for product showcase */}
        <div className="bg-white p-4 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold">Product 1</h3>
          <p className="text-gray-600">Coming soon...</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold">Product 2</h3>
          <p className="text-gray-600">Coming soon...</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold">Product 3</h3>
          <p className="text-gray-600">Coming soon...</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
