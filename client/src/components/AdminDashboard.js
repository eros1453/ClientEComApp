import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function AdminDashboard({ setIsAdmin }) {
  const [settings, setSettings] = useState({ aiProvider: 'openai', hasApiKey: false });
  const [newApiKey, setNewApiKey] = useState('');
  const [analytics, setAnalytics] = useState({ totalRequests: 0, last24h: 0 });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const aiProviders = [
    { value: 'openai', label: 'OpenAI (GPT-3.5/GPT-4)', description: 'Most popular AI provider' },
    { value: 'anthropic', label: 'Anthropic (Claude)', description: 'Advanced reasoning capabilities' }
  ];

  useEffect(() => {
    fetchSettings();
    fetchAnalytics();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchSettings = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('/api/admin/settings', {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.ok) {
        const data = await response.json();
        setSettings(data);
      } else {
        navigate('/admin/login');
      }
    } catch (error) {
      console.error('Failed to fetch settings:', error);
    }
  };

  const fetchAnalytics = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('/api/admin/analytics', {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.ok) {
        const data = await response.json();
        setAnalytics(data);
      }
    } catch (error) {
      console.error('Failed to fetch analytics:', error);
    }
  };

  const handleSaveSettings = async () => {
    setLoading(true);
    setMessage('');

    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          apiKey: newApiKey || undefined,
          aiProvider: settings.aiProvider
        })
      });

      if (response.ok) {
        setMessage('Settings saved successfully!');
        setNewApiKey('');
        fetchSettings();
      } else {
        setMessage('Failed to save settings');
      }
    } catch (error) {
      setMessage('Error saving settings');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setIsAdmin(false);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800">Admin Dashboard</h1>
            <p className="text-gray-600 mt-2">Manage your AI chat settings and monitor usage</p>
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-300"
          >
            Logout
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* AI Settings */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">AI Configuration</h2>
            
            {/* AI Provider Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Select AI Provider
              </label>
              <div className="space-y-3">
                {aiProviders.map((provider) => (
                  <label key={provider.value} className="flex items-center p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="radio"
                      name="aiProvider"
                      value={provider.value}
                      checked={settings.aiProvider === provider.value}
                      onChange={(e) => setSettings({ ...settings, aiProvider: e.target.value })}
                      className="mr-3"
                    />
                    <div>
                      <div className="font-medium text-gray-800">{provider.label}</div>
                      <div className="text-sm text-gray-500">{provider.description}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* API Key Input */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                API Key
              </label>
              <div className="flex items-center space-x-2 mb-2">
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  settings.hasApiKey ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {settings.hasApiKey ? 'API Key Configured' : 'No API Key'}
                </span>
              </div>
              <input
                type="password"
                value={newApiKey}
                onChange={(e) => setNewApiKey(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder={settings.hasApiKey ? 'Enter new API key to update' : 'Enter your API key'}
              />
              <p className="text-sm text-gray-500 mt-2">
                {settings.aiProvider === 'openai' ? 
                  'Get your API key from https://platform.openai.com/api-keys' :
                  'Get your API key from https://console.anthropic.com/'}
              </p>
            </div>

            {message && (
              <div className={`mb-4 px-4 py-3 rounded-lg ${
                message.includes('success') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
              }`}>
                {message}
              </div>
            )}

            <button
              onClick={handleSaveSettings}
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 px-4 rounded-lg transition duration-300"
            >
              {loading ? 'Saving...' : 'Save Settings'}
            </button>
          </div>

          {/* Analytics */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Usage Analytics</h2>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-blue-600">{analytics.totalRequests}</div>
                <div className="text-sm text-gray-600">Total Requests</div>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-green-600">{analytics.last24h}</div>
                <div className="text-sm text-gray-600">Last 24 Hours</div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-gray-800 mb-2">Rate Limiting</h3>
              <p className="text-sm text-gray-600 mb-2">Current limits to control costs:</p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• 10 requests per 15 minutes per IP</li>
                <li>• 150 tokens max per response</li>
                <li>• Using {settings.aiProvider === 'openai' ? 'GPT-3.5-turbo' : 'Claude 3 Haiku'} (cost-effective models)</li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg p-4">
              <h3 className="font-semibold mb-2">Cost Control Features</h3>
              <ul className="text-sm space-y-1">
                <li>✓ Rate limiting per user</li>
                <li>✓ Token limits per response</li>
                <li>✓ Usage analytics tracking</li>
                <li>✓ Secure API key storage</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => navigate('/chat')}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300"
            >
              Test AI Chat
            </button>
            <button
              onClick={fetchAnalytics}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300"
            >
              Refresh Analytics
            </button>
            <button
              onClick={() => navigate('/')}
              className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300"
            >
              View Public Site
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;