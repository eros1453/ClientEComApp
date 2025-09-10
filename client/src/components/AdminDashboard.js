import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

function AdminDashboard({ setIsAdmin }) {
  const { refreshTheme } = useTheme();
  const [settings, setSettings] = useState({ 
    aiProvider: 'openai', 
    hasApiKey: false,
    customAiInstructions: '',
    customApiConfig: {
      url: '',
      key: '',
      description: ''
    },
    theme: {
      primaryColor: '#3B82F6',
      secondaryColor: '#8B5CF6',
      backgroundColor: '#F9FAFB',
      textColor: '#1F2937',
      layout: 'modern'
    },
    mailSettings: {
      smtpHost: '',
      smtpPort: 587,
      smtpUser: '',
      fromEmail: '',
      hasPassword: false
    },
    companyInfo: {
      name: '',
      logo: '',
      address: '',
      warehouseAddress: '',
      phone: '',
      email: '',
      website: '',
      description: ''
    },
    pageContent: {
      home: {
        heroTitle: 'Welcome to {companyName}',
        heroDescription: 'Discover our premium products and services that enhance your lifestyle.',
        whyChooseTitle: 'Why Choose Us?',
        whyChooseDescription: 'We\'re committed to delivering exceptional value.',
        features: [
          { icon: '🌟', title: 'Premium Quality', description: 'Every product meets our standards.' },
          { icon: '🚚', title: 'Fast Delivery', description: 'Quick and reliable shipping.' },
          { icon: '💬', title: 'Expert Support', description: 'Our team is here to help.' }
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
      },
      mission: {
        title: 'Our Mission',
        subtitle: 'We\'re dedicated to delivering exceptional quality.',
        vision: { title: 'Our Vision', description: 'To be the leading provider of innovative solutions.' },
        values: { title: 'Our Values', description: 'Integrity, excellence, and customer satisfaction.' },
        goal: { title: 'Our Goal', description: 'To continuously innovate and adapt.' },
        story: 'Founded with a vision to make a difference...'
      },
      history: {
        title: 'Our Journey',
        subtitle: 'From humble beginnings to industry leadership.',
        timeline: [
          { year: '2018', title: 'Company Founded', description: 'Started with a small team.', icon: '🚀' }
        ]
      }
    }
  });
  const [newApiKey, setNewApiKey] = useState('');
  const [newMailPassword, setNewMailPassword] = useState('');
  const [analytics, setAnalytics] = useState({ totalRequests: 0, last24h: 0 });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [activeTab, setActiveTab] = useState('ai');
  const [logoFile, setLogoFile] = useState(null);
  const [logoUploading, setLogoUploading] = useState(false);
  const navigate = useNavigate();

  const aiProviders = [
    { value: 'openai', label: 'OpenAI (GPT-3.5/GPT-4)', description: 'Most popular AI provider', docs: 'https://platform.openai.com/api-keys' },
    { value: 'anthropic', label: 'Anthropic (Claude)', description: 'Advanced reasoning capabilities', docs: 'https://console.anthropic.com/' },
    { value: 'grok', label: 'Grok (xAI)', description: 'Elon Musk\'s AI with real-time data access', docs: 'https://x.ai/' },
    { value: 'deepseek', label: 'DeepSeek', description: 'Cost-effective AI with strong coding abilities', docs: 'https://www.deepseek.com/' },
    { value: 'custom', label: 'Custom API', description: 'Use your own AI service or custom endpoint', docs: '#' }
  ];

  const themePresets = [
    { name: 'Blue Ocean', primary: '#3B82F6', secondary: '#8B5CF6', bg: '#F9FAFB', text: '#1F2937' },
    { name: 'Forest Green', primary: '#10B981', secondary: '#059669', bg: '#F0FDF4', text: '#1F2937' },
    { name: 'Sunset Orange', primary: '#F59E0B', secondary: '#EF4444', bg: '#FFFBEB', text: '#1F2937' },
    { name: 'Purple Dreams', primary: '#8B5CF6', secondary: '#A855F7', bg: '#FAF5FF', text: '#1F2937' },
    { name: 'Dark Mode', primary: '#6366F1', secondary: '#8B5CF6', bg: '#1F2937', text: '#F9FAFB' }
  ];

  const layoutOptions = [
    { value: 'modern', label: 'Modern', description: 'Clean gradients and shadows' },
    { value: 'classic', label: 'Classic', description: 'Traditional business look' },
    { value: 'minimal', label: 'Minimal', description: 'Simple and clean design' },
    { value: 'creative', label: 'Creative', description: 'Bold and artistic' }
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
      const updateData = {
        aiProvider: settings.aiProvider,
        theme: settings.theme,
        customAiInstructions: settings.customAiInstructions,
        customApiConfig: settings.customApiConfig,
        companyInfo: settings.companyInfo,
        pageContent: settings.pageContent
      };
      
      if (newApiKey) updateData.apiKey = newApiKey;
      
      if (newMailPassword || Object.values(settings.mailSettings).some(v => v !== '' && v !== 587 && v !== false)) {
        updateData.mailSettings = {
          ...settings.mailSettings,
          smtpPassword: newMailPassword || undefined
        };
      }
      
      const response = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(updateData)
      });

      if (response.ok) {
        setMessage('Settings saved successfully!');
        setNewApiKey('');
        setNewMailPassword('');
        fetchSettings();
        // Refresh theme on main website
        refreshTheme();
      } else {
        setMessage('Failed to save settings');
      }
    } catch (error) {
      setMessage('Error saving settings');
    } finally {
      setLoading(false);
    }
  };

  const applyThemePreset = (preset) => {
    setSettings({
      ...settings,
      theme: {
        ...settings.theme,
        primaryColor: preset.primary,
        secondaryColor: preset.secondary,
        backgroundColor: preset.bg,
        textColor: preset.text
      }
    });
  };

  const handleLogoUpload = async () => {
    if (!logoFile) return;

    setLogoUploading(true);
    try {
      const formData = new FormData();
      formData.append('logo', logoFile);

      const token = localStorage.getItem('adminToken');
      const response = await fetch('/api/admin/upload-logo', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      if (response.ok) {
        const data = await response.json();
        setSettings({
          ...settings,
          companyInfo: {
            ...settings.companyInfo,
            logo: data.logoUrl
          }
        });
        setMessage('Logo uploaded successfully! Click "Save Settings" to apply changes.');
        setLogoFile(null);
        // Reset file input
        const fileInput = document.getElementById('logoInput');
        if (fileInput) fileInput.value = '';
        // Automatically refresh settings to show updated logo
        fetchSettings();
      } else {
        const errorData = await response.text();
        console.log('Upload error:', errorData);
        setMessage('Failed to upload logo');
      }
    } catch (error) {
      setMessage('Error uploading logo');
    } finally {
      setLogoUploading(false);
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
            <p className="text-gray-600 mt-2">Manage your website settings, AI configuration, and monitor usage</p>
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-300"
          >
            Logout
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-2xl shadow-xl mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-8 pt-4">
              {[
                { id: 'ai', label: 'AI Configuration', icon: '🤖' },
                { id: 'company', label: 'Company Info', icon: '🏢' },
                { id: 'pages', label: 'Page Content', icon: '📄' },
                { id: 'theme', label: 'Theme & Layout', icon: '🎨' },
                { id: 'backend', label: 'Backend Settings', icon: '⚙️' },
                { id: 'analytics', label: 'Analytics', icon: '📊' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-3 px-1 border-b-2 font-medium text-sm transition duration-200 ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-8">
          {/* AI Configuration Tab */}
          {activeTab === 'ai' && (
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">AI Configuration</h2>
              
              {/* AI Provider Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Select AI Provider
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {aiProviders.map((provider) => (
                    <label key={provider.value} className="relative flex items-start p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input
                        type="radio"
                        name="aiProvider"
                        value={provider.value}
                        checked={settings.aiProvider === provider.value}
                        onChange={(e) => setSettings({ ...settings, aiProvider: e.target.value })}
                        className="mt-1 mr-3"
                      />
                      <div className="flex-1">
                        <div className="font-medium text-gray-800">{provider.label}</div>
                        <div className="text-sm text-gray-500 mb-2">{provider.description}</div>
                        <a href={provider.docs} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline">
                          Get API Key →
                        </a>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Standard API Key Input */}
              {settings.aiProvider !== 'custom' && (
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
                    {settings.aiProvider === 'openai' && 'Get your API key from platform.openai.com/api-keys'}
                    {settings.aiProvider === 'anthropic' && 'Get your API key from console.anthropic.com'}
                    {settings.aiProvider === 'grok' && 'Get your API key from x.ai'}
                    {settings.aiProvider === 'deepseek' && 'Get your API key from platform.deepseek.com'}
                  </p>
                </div>
              )}

              {/* Custom API Configuration */}
              {settings.aiProvider === 'custom' && (
                <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Custom API Configuration</h3>
                  
                  {/* API URL */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      API URL
                    </label>
                    <input
                      type="url"
                      value={settings.customApiConfig.url}
                      onChange={(e) => setSettings({
                        ...settings,
                        customApiConfig: { ...settings.customApiConfig, url: e.target.value }
                      })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="https://api.yourservice.com/v1/chat/completions"
                    />
                    <p className="text-sm text-gray-500 mt-1">
                      Enter the complete API endpoint URL for your custom AI service
                    </p>
                  </div>

                  {/* API Key */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      API Key
                    </label>
                    <input
                      type="password"
                      value={settings.customApiConfig.key}
                      onChange={(e) => setSettings({
                        ...settings,
                        customApiConfig: { ...settings.customApiConfig, key: e.target.value }
                      })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your custom API key"
                    />
                  </div>

                  {/* Description */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      value={settings.customApiConfig.description}
                      onChange={(e) => setSettings({
                        ...settings,
                        customApiConfig: { ...settings.customApiConfig, description: e.target.value }
                      })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      rows="3"
                      placeholder="Describe your custom AI service (e.g., what model it uses, any special features, etc.)"
                    />
                  </div>

                  {/* Status indicator */}
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      settings.customApiConfig.url && settings.customApiConfig.key 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {settings.customApiConfig.url && settings.customApiConfig.key 
                        ? 'Custom API Configured' 
                        : 'Configuration Incomplete'}
                    </span>
                  </div>
                </div>
              )}

              {/* Custom AI Instructions */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Custom AI Instructions
                </label>
                <textarea
                  value={settings.customAiInstructions}
                  onChange={(e) => setSettings({ ...settings, customAiInstructions: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows="4"
                  placeholder="Enter custom instructions for your AI assistant (e.g., tone, personality, specific knowledge areas, response style, etc.)"
                />
                <p className="text-sm text-gray-500 mt-2">
                  These instructions will be sent to the AI with every chat message to customize its behavior and responses.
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
                {loading ? 'Saving...' : 'Save AI Settings'}
              </button>
            </div>
          )}

          {/* Page Content Tab */}
          {activeTab === 'pages' && (
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Page Content Management</h2>
              
              {/* Home Page Content */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-700 mb-4">🏠 Home Page</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Hero Title</label>
                    <input
                      type="text"
                      value={settings.pageContent.home.heroTitle}
                      onChange={(e) => setSettings({
                        ...settings,
                        pageContent: {
                          ...settings.pageContent,
                          home: { ...settings.pageContent.home, heroTitle: e.target.value }
                        }
                      })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Welcome to {companyName}"
                    />
                    <p className="text-sm text-gray-500 mt-1">Use {'{companyName}'} to insert your company name</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Hero Description</label>
                    <textarea
                      value={settings.pageContent.home.heroDescription}
                      onChange={(e) => setSettings({
                        ...settings,
                        pageContent: {
                          ...settings.pageContent,
                          home: { ...settings.pageContent.home, heroDescription: e.target.value }
                        }
                      })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      rows="3"
                      placeholder="Discover our premium products and services..."
                    />
                  </div>
                </div>
              </div>

              {/* Mission Page Content */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-700 mb-4">🎯 Mission Page</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Mission Title</label>
                    <input
                      type="text"
                      value={settings.pageContent.mission.title}
                      onChange={(e) => setSettings({
                        ...settings,
                        pageContent: {
                          ...settings.pageContent,
                          mission: { ...settings.pageContent.mission, title: e.target.value }
                        }
                      })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Our Mission"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Mission Subtitle</label>
                    <textarea
                      value={settings.pageContent.mission.subtitle}
                      onChange={(e) => setSettings({
                        ...settings,
                        pageContent: {
                          ...settings.pageContent,
                          mission: { ...settings.pageContent.mission, subtitle: e.target.value }
                        }
                      })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      rows="2"
                      placeholder="We're dedicated to delivering exceptional quality..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Company Story</label>
                    <textarea
                      value={settings.pageContent.mission.story}
                      onChange={(e) => setSettings({
                        ...settings,
                        pageContent: {
                          ...settings.pageContent,
                          mission: { ...settings.pageContent.mission, story: e.target.value }
                        }
                      })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      rows="6"
                      placeholder="Founded with a vision to make a difference..."
                    />
                  </div>
                </div>
              </div>

              {/* History Page Content */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-700 mb-4">📚 History Page</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">History Title</label>
                    <input
                      type="text"
                      value={settings.pageContent.history.title}
                      onChange={(e) => setSettings({
                        ...settings,
                        pageContent: {
                          ...settings.pageContent,
                          history: { ...settings.pageContent.history, title: e.target.value }
                        }
                      })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Our Journey"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">History Subtitle</label>
                    <textarea
                      value={settings.pageContent.history.subtitle}
                      onChange={(e) => setSettings({
                        ...settings,
                        pageContent: {
                          ...settings.pageContent,
                          history: { ...settings.pageContent.history, subtitle: e.target.value }
                        }
                      })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      rows="2"
                      placeholder="From humble beginnings to industry leadership..."
                    />
                  </div>
                </div>
              </div>

              {/* Featured Products Section */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-700 mb-4">🛍️ Featured Products</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Section Title</label>
                    <input
                      type="text"
                      value={settings.pageContent.home.featuredProducts.title}
                      onChange={(e) => setSettings({
                        ...settings,
                        pageContent: {
                          ...settings.pageContent,
                          home: { 
                            ...settings.pageContent.home, 
                            featuredProducts: { 
                              ...settings.pageContent.home.featuredProducts, 
                              title: e.target.value 
                            }
                          }
                        }
                      })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Featured Products"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Section Subtitle</label>
                    <input
                      type="text"
                      value={settings.pageContent.home.featuredProducts.subtitle}
                      onChange={(e) => setSettings({
                        ...settings,
                        pageContent: {
                          ...settings.pageContent,
                          home: { 
                            ...settings.pageContent.home, 
                            featuredProducts: { 
                              ...settings.pageContent.home.featuredProducts, 
                              subtitle: e.target.value 
                            }
                          }
                        }
                      })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Discover our most popular items..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-4">Products</label>
                    {settings.pageContent.home.featuredProducts.products.map((product, index) => (
                      <div key={index} className="bg-gray-50 p-4 rounded-lg mb-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">Icon</label>
                            <input
                              type="text"
                              value={product.icon}
                              onChange={(e) => {
                                const updatedProducts = [...settings.pageContent.home.featuredProducts.products];
                                updatedProducts[index] = { ...product, icon: e.target.value };
                                setSettings({
                                  ...settings,
                                  pageContent: {
                                    ...settings.pageContent,
                                    home: { 
                                      ...settings.pageContent.home, 
                                      featuredProducts: { 
                                        ...settings.pageContent.home.featuredProducts, 
                                        products: updatedProducts 
                                      }
                                    }
                                  }
                                });
                              }}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              placeholder="📱"
                            />
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">Title</label>
                            <input
                              type="text"
                              value={product.title}
                              onChange={(e) => {
                                const updatedProducts = [...settings.pageContent.home.featuredProducts.products];
                                updatedProducts[index] = { ...product, title: e.target.value };
                                setSettings({
                                  ...settings,
                                  pageContent: {
                                    ...settings.pageContent,
                                    home: { 
                                      ...settings.pageContent.home, 
                                      featuredProducts: { 
                                        ...settings.pageContent.home.featuredProducts, 
                                        products: updatedProducts 
                                      }
                                    }
                                  }
                                });
                              }}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              placeholder="Product Title"
                            />
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">Description</label>
                            <input
                              type="text"
                              value={product.description}
                              onChange={(e) => {
                                const updatedProducts = [...settings.pageContent.home.featuredProducts.products];
                                updatedProducts[index] = { ...product, description: e.target.value };
                                setSettings({
                                  ...settings,
                                  pageContent: {
                                    ...settings.pageContent,
                                    home: { 
                                      ...settings.pageContent.home, 
                                      featuredProducts: { 
                                        ...settings.pageContent.home.featuredProducts, 
                                        products: updatedProducts 
                                      }
                                    }
                                  }
                                });
                              }}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              placeholder="Product description"
                            />
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">Price</label>
                            <input
                              type="text"
                              value={product.price}
                              onChange={(e) => {
                                const updatedProducts = [...settings.pageContent.home.featuredProducts.products];
                                updatedProducts[index] = { ...product, price: e.target.value };
                                setSettings({
                                  ...settings,
                                  pageContent: {
                                    ...settings.pageContent,
                                    home: { 
                                      ...settings.pageContent.home, 
                                      featuredProducts: { 
                                        ...settings.pageContent.home.featuredProducts, 
                                        products: updatedProducts 
                                      }
                                    }
                                  }
                                });
                              }}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              placeholder="$99.99+"
                            />
                          </div>
                        </div>
                        
                        <div className="mt-3 flex justify-between items-center">
                          <span className="text-sm text-gray-500">Product {index + 1}</span>
                          <button
                            onClick={() => {
                              const updatedProducts = settings.pageContent.home.featuredProducts.products.filter((_, i) => i !== index);
                              setSettings({
                                ...settings,
                                pageContent: {
                                  ...settings.pageContent,
                                  home: { 
                                    ...settings.pageContent.home, 
                                    featuredProducts: { 
                                      ...settings.pageContent.home.featuredProducts, 
                                      products: updatedProducts 
                                    }
                                  }
                                }
                              });
                            }}
                            className="px-3 py-1 bg-red-500 text-white rounded-lg text-sm hover:bg-red-600 transition duration-300"
                            disabled={settings.pageContent.home.featuredProducts.products.length <= 1}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                    
                    <button
                      onClick={() => {
                        const newProduct = { icon: '🛍️', title: 'New Product', description: 'Product description', price: '$0.00+' };
                        const updatedProducts = [...settings.pageContent.home.featuredProducts.products, newProduct];
                        setSettings({
                          ...settings,
                          pageContent: {
                            ...settings.pageContent,
                            home: { 
                              ...settings.pageContent.home, 
                              featuredProducts: { 
                                ...settings.pageContent.home.featuredProducts, 
                                products: updatedProducts 
                              }
                            }
                          }
                        });
                      }}
                      className="w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-400 hover:text-blue-600 transition duration-300 flex items-center justify-center"
                    >
                      <span className="mr-2">+</span> Add New Product
                    </button>
                  </div>
                </div>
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
                className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-bold py-4 px-6 rounded-lg transition duration-300 transform hover:scale-105 shadow-lg text-lg"
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Saving Changes...
                  </span>
                ) : (
                  <span className="flex items-center justify-center">
                    <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3-3m0 0l-3 3m3-3v12"></path>
                    </svg>
                    SAVE PAGE CONTENT
                  </span>
                )}
              </button>
            </div>
          )}

          {/* Company Info Tab */}
          {activeTab === 'company' && (
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Company Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Company Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    value={settings.companyInfo.name}
                    onChange={(e) => setSettings({ 
                      ...settings, 
                      companyInfo: { ...settings.companyInfo, name: e.target.value }
                    })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Your Company Name"
                  />
                </div>

                {/* Company Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Company Email
                  </label>
                  <input
                    type="email"
                    value={settings.companyInfo.email}
                    onChange={(e) => setSettings({ 
                      ...settings, 
                      companyInfo: { ...settings.companyInfo, email: e.target.value }
                    })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="contact@company.com"
                  />
                </div>

                {/* Phone Number */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={settings.companyInfo.phone}
                    onChange={(e) => setSettings({ 
                      ...settings, 
                      companyInfo: { ...settings.companyInfo, phone: e.target.value }
                    })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                {/* Website */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Website URL
                  </label>
                  <input
                    type="url"
                    value={settings.companyInfo.website}
                    onChange={(e) => setSettings({ 
                      ...settings, 
                      companyInfo: { ...settings.companyInfo, website: e.target.value }
                    })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="https://yourcompany.com"
                  />
                </div>
              </div>

              {/* Logo URL */}
              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company Logo
                </label>
                <div className="flex items-center space-x-4">
                  <input
                    id="logoInput"
                    type="file"
                    accept="image/*"
                    onChange={(e) => setLogoFile(e.target.files[0])}
                    className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  />
                  <button
                    onClick={handleLogoUpload}
                    disabled={!logoFile || logoUploading}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-sm"
                  >
                    {logoUploading ? 'Uploading...' : 'Upload'}
                  </button>
                </div>
                {settings.companyInfo.logo && (
                  <div className="mt-4">
                    <p className="text-sm text-gray-600 mb-2">Current Logo:</p>
                    <img 
                      src={settings.companyInfo.logo} 
                      alt="Company Logo" 
                      className="h-16 object-contain border border-gray-200 rounded"
                    />
                  </div>
                )}
                <p className="text-sm text-gray-500 mt-2">
                  Upload an image file for your company logo. Recommended size: 200x60px. Max size: 5MB.
                </p>
              </div>

              {/* Address */}
              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company Address
                </label>
                <textarea
                  value={settings.companyInfo.address}
                  onChange={(e) => setSettings({ 
                    ...settings, 
                    companyInfo: { ...settings.companyInfo, address: e.target.value }
                  })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows="3"
                  placeholder="123 Main Street&#10;City, State 12345&#10;Country"
                />
              </div>

              {/* Warehouse Address */}
              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Warehouse Address
                </label>
                <textarea
                  value={settings.companyInfo.warehouseAddress}
                  onChange={(e) => setSettings({ 
                    ...settings, 
                    companyInfo: { ...settings.companyInfo, warehouseAddress: e.target.value }
                  })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows="3"
                  placeholder="456 Warehouse Ave&#10;Industrial District&#10;City, State 12345"
                />
                <p className="text-sm text-gray-500 mt-2">
                  Enter your warehouse or fulfillment center address for shipping and logistics.
                </p>
              </div>

              {/* Company Description */}
              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company Description
                </label>
                <textarea
                  value={settings.companyInfo.description}
                  onChange={(e) => setSettings({ 
                    ...settings, 
                    companyInfo: { ...settings.companyInfo, description: e.target.value }
                  })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows="4"
                  placeholder="Brief description of your company, what you do, your mission, etc."
                />
              </div>

              {/* Company Info Preview */}
              {(settings.companyInfo.name || settings.companyInfo.logo) && (
                <div className="mt-8 bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Preview</h3>
                  <div className="flex items-center space-x-4">
                    {settings.companyInfo.logo && (
                      <img 
                        src={settings.companyInfo.logo} 
                        alt="Company Logo" 
                        className="h-12 w-auto"
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    )}
                    <div>
                      {settings.companyInfo.name && (
                        <h4 className="text-xl font-bold text-gray-800">{settings.companyInfo.name}</h4>
                      )}
                      {settings.companyInfo.description && (
                        <p className="text-gray-600 text-sm mt-1">{settings.companyInfo.description.substring(0, 100)}...</p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {message && (
                <div className={`mt-6 px-4 py-3 rounded-lg ${
                  message.includes('success') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                }`}>
                  {message}
                </div>
              )}

              <button
                onClick={handleSaveSettings}
                disabled={loading}
                className="w-full mt-6 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 px-4 rounded-lg transition duration-300"
              >
                {loading ? 'Saving...' : 'Save Company Information'}
              </button>
            </div>
          )}

          {/* Theme & Layout Tab */}
          {activeTab === 'theme' && (
            <div className="space-y-8">
              {/* Live Preview */}
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">🔥 Live Preview</h2>
                <div className="border rounded-xl overflow-hidden">
                  <div 
                    className="p-6 transition-all duration-300"
                    style={{
                      background: `linear-gradient(135deg, ${settings.theme.primaryColor}, ${settings.theme.secondaryColor})`,
                      color: settings.theme.textColor
                    }}
                  >
                    <div className="bg-white bg-opacity-95 rounded-lg p-6 shadow-lg" style={{ color: settings.theme.textColor, backgroundColor: settings.theme.backgroundColor }}>
                      <h3 className="text-2xl font-bold mb-4" style={{ color: settings.theme.primaryColor }}>Your Website Preview</h3>
                      <p className="mb-4" style={{ color: settings.theme.textColor }}>This is how your website will look with the selected theme. You can see the colors and layout style in real-time.</p>
                      <div className="flex space-x-4">
                        <button 
                          className="px-4 py-2 rounded-lg font-semibold transition duration-300"
                          style={{ 
                            backgroundColor: settings.theme.primaryColor, 
                            color: settings.theme.backgroundColor 
                          }}
                        >
                          Primary Button
                        </button>
                        <button 
                          className="px-4 py-2 rounded-lg font-semibold transition duration-300"
                          style={{ 
                            backgroundColor: settings.theme.secondaryColor, 
                            color: settings.theme.backgroundColor 
                          }}
                        >
                          Secondary Button
                        </button>
                      </div>
                      <div className="mt-4 text-sm" style={{ color: settings.theme.textColor }}>
                        <strong>Layout Style:</strong> {settings.theme.layout.charAt(0).toUpperCase() + settings.theme.layout.slice(1)}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-4 text-center">
                  <span className="text-sm text-gray-500">👆 Preview updates instantly as you change colors and layout below</span>
                </div>
              </div>

              {/* Theme Customization */}
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Theme Customization</h2>
                
                {/* Theme Presets */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-3">Quick Theme Presets</label>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                    {themePresets.map((preset, index) => (
                      <button
                        key={index}
                        onClick={() => applyThemePreset(preset)}
                        className={`p-3 border rounded-lg hover:shadow-md transition duration-200 relative ${
                          settings.theme.primaryColor === preset.primary && settings.theme.secondaryColor === preset.secondary
                            ? 'ring-2 ring-blue-500 ring-offset-2' : ''
                        }`}
                        style={{ background: `linear-gradient(135deg, ${preset.primary}, ${preset.secondary})` }}
                      >
                        <div className="text-white text-xs font-medium">{preset.name}</div>
                        {settings.theme.primaryColor === preset.primary && settings.theme.secondaryColor === preset.secondary && (
                          <div className="absolute -top-1 -right-1 bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                            ✓
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Colors */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Primary Color</label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="color"
                        value={settings.theme.primaryColor}
                        onChange={(e) => setSettings({...settings, theme: {...settings.theme, primaryColor: e.target.value}})}
                        className="w-12 h-10 border rounded-lg cursor-pointer"
                      />
                      <input
                        type="text"
                        value={settings.theme.primaryColor}
                        onChange={(e) => setSettings({...settings, theme: {...settings.theme, primaryColor: e.target.value}})}
                        className="flex-1 px-3 py-2 border rounded-lg text-sm font-mono"
                        placeholder="#3B82F6"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Secondary Color</label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="color"
                        value={settings.theme.secondaryColor}
                        onChange={(e) => setSettings({...settings, theme: {...settings.theme, secondaryColor: e.target.value}})}
                        className="w-12 h-10 border rounded-lg cursor-pointer"
                      />
                      <input
                        type="text"
                        value={settings.theme.secondaryColor}
                        onChange={(e) => setSettings({...settings, theme: {...settings.theme, secondaryColor: e.target.value}})}
                        className="flex-1 px-3 py-2 border rounded-lg text-sm font-mono"
                        placeholder="#8B5CF6"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Background</label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="color"
                        value={settings.theme.backgroundColor}
                        onChange={(e) => setSettings({...settings, theme: {...settings.theme, backgroundColor: e.target.value}})}
                        className="w-12 h-10 border rounded-lg cursor-pointer"
                      />
                      <input
                        type="text"
                        value={settings.theme.backgroundColor}
                        onChange={(e) => setSettings({...settings, theme: {...settings.theme, backgroundColor: e.target.value}})}
                        className="flex-1 px-3 py-2 border rounded-lg text-sm font-mono"
                        placeholder="#F9FAFB"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Text Color</label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="color"
                        value={settings.theme.textColor}
                        onChange={(e) => setSettings({...settings, theme: {...settings.theme, textColor: e.target.value}})}
                        className="w-12 h-10 border rounded-lg cursor-pointer"
                      />
                      <input
                        type="text"
                        value={settings.theme.textColor}
                        onChange={(e) => setSettings({...settings, theme: {...settings.theme, textColor: e.target.value}})}
                        className="flex-1 px-3 py-2 border rounded-lg text-sm font-mono"
                        placeholder="#1F2937"
                      />
                    </div>
                  </div>
                </div>

                {/* Layout Selection */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-3">Page Layout Style</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {layoutOptions.map((layout) => (
                      <label key={layout.value} className={`relative flex flex-col p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition duration-200 ${
                        settings.theme.layout === layout.value ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                      }`}>
                        <input
                          type="radio"
                          name="layout"
                          value={layout.value}
                          checked={settings.theme.layout === layout.value}
                          onChange={(e) => setSettings({...settings, theme: {...settings.theme, layout: e.target.value}})}
                          className="mb-2"
                        />
                        <div className="font-medium text-gray-800">{layout.label}</div>
                        <div className="text-sm text-gray-500">{layout.description}</div>
                        {settings.theme.layout === layout.value && (
                          <div className="absolute top-2 right-2 bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                            ✓
                          </div>
                        )}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4 mb-6">
                  <h3 className="font-semibold text-gray-800 mb-2">💡 Pro Tips</h3>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Click preset buttons for quick theme changes</li>
                    <li>• Use color pickers or type hex codes directly</li>
                    <li>• Preview updates instantly above</li>
                    <li>• Changes are saved automatically when you click Save</li>
                  </ul>
                </div>

                <button
                  onClick={handleSaveSettings}
                  disabled={loading}
                  className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white font-semibold py-3 px-4 rounded-lg transition duration-300 transform hover:scale-105"
                >
                  {loading ? 'Saving...' : '💾 Save Theme Settings'}
                </button>
              </div>
            </div>
          )}

          {/* Backend Settings Tab */}
          {activeTab === 'backend' && (
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Backend Settings</h2>
              
              {/* Mail Server Configuration */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">📧 Mail Server Configuration</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">SMTP Host</label>
                    <input
                      type="text"
                      value={settings.mailSettings.smtpHost}
                      onChange={(e) => setSettings({...settings, mailSettings: {...settings.mailSettings, smtpHost: e.target.value}})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="smtp.gmail.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">SMTP Port</label>
                    <input
                      type="number"
                      value={settings.mailSettings.smtpPort}
                      onChange={(e) => setSettings({...settings, mailSettings: {...settings.mailSettings, smtpPort: parseInt(e.target.value)}})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="587"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">SMTP Username</label>
                    <input
                      type="text"
                      value={settings.mailSettings.smtpUser}
                      onChange={(e) => setSettings({...settings, mailSettings: {...settings.mailSettings, smtpUser: e.target.value}})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="your-email@gmail.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">SMTP Password</label>
                    <input
                      type="password"
                      value={newMailPassword}
                      onChange={(e) => setNewMailPassword(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder={settings.mailSettings.hasPassword ? 'Enter new password to update' : 'Enter SMTP password'}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">From Email Address</label>
                    <input
                      type="email"
                      value={settings.mailSettings.fromEmail}
                      onChange={(e) => setSettings({...settings, mailSettings: {...settings.mailSettings, fromEmail: e.target.value}})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="noreply@yourwebsite.com"
                    />
                  </div>
                </div>
                <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-700">
                    💡 <strong>Tip:</strong> For Gmail, use your email as username and an app password instead of your regular password. 
                    For other providers, check their SMTP documentation.
                  </p>
                </div>
              </div>

              <button
                onClick={handleSaveSettings}
                disabled={loading}
                className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-semibold py-3 px-4 rounded-lg transition duration-300"
              >
                {loading ? 'Saving...' : 'Save Backend Settings'}
              </button>
            </div>
          )}

          {/* Analytics Tab */}
          {activeTab === 'analytics' && (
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
                  <li>• Using cost-effective models for {settings.aiProvider}</li>
                </ul>
              </div>

              <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg p-4">
                <h3 className="font-semibold mb-2">Cost Control Features</h3>
                <ul className="text-sm space-y-1">
                  <li>✓ Rate limiting per user</li>
                  <li>✓ Token limits per response</li>
                  <li>✓ Usage analytics tracking</li>
                  <li>✓ Secure API key storage</li>
                  <li>✓ Multiple AI provider support</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <button
              onClick={() => navigate('/chat')}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300"
            >
              🤖 Test AI Chat
            </button>
            <button
              onClick={() => navigate('/blog')}
              className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300"
            >
              📝 Manage Blog
            </button>
            <button
              onClick={fetchAnalytics}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300"
            >
              📊 Refresh Analytics
            </button>
            <button
              onClick={() => navigate('/')}
              className="bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300"
            >
              🌐 View Public Site
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;