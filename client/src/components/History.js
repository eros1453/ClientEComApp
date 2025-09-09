import React, { useEffect, useState } from 'react';
import axios from 'axios';

function History() {
  const [config, setConfig] = useState({});

  useEffect(() => {
    axios.get('/api/config').then(res => setConfig(res.data));
  }, []);

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold text-blue-900 mb-4">Our History</h1>
      <p className="text-lg text-gray-700">
        {config.history || 'Our story began with a passion for quality and innovation...'}
      </p>
    </div>
  );
}

export default History;
