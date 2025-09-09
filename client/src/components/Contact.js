import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Contact() {
  const [config, setConfig] = useState({});

  useEffect(() => {
    axios.get('/api/config').then(res => setConfig(res.data));
  }, []);

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold text-blue-900 mb-4">Contact Us</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h2 className="text-xl font-semibold">Main Office</h2>
          <p className="text-gray-700">{config.mainAddress || '123 Prestige Ave, City, State 12345'}</p>
          {/* Add Google Maps embed in production */}
        </div>
        <div>
          <h2 className="text-xl font-semibold">Warehouse</h2>
          <p className="text-gray-700">{config.warehouseAddress || '456 Industrial Rd, City, State 12345'}</p>
        </div>
      </div>
    </div>
  );
}

export default Contact;
