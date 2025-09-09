import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';

function Contact() {
  const { theme } = useTheme();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you would send this data to your backend
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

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
          <h1 className="text-5xl font-bold mb-6" style={{ color: theme.textColor }}>Get In Touch</h1>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed" style={{ color: theme.textColor, opacity: 0.8 }}>
            We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
          {/* Contact Form */}
          <div className="rounded-3xl shadow-2xl p-8" style={{ backgroundColor: theme.backgroundColor }}>
            <h2 className="text-3xl font-bold mb-8" style={{ color: theme.textColor }}>Send Us a Message</h2>
            
            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">✅</div>
                <h3 className="text-2xl font-bold mb-2" style={{ color: theme.primaryColor }}>Message Sent!</h3>
                <p style={{ color: theme.textColor, opacity: 0.8 }}>Thank you for contacting us. We'll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                      placeholder="John Doe"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                    placeholder="How can we help you?"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="6"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                    placeholder="Tell us more about your inquiry..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-lg transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Office Locations */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Our Locations</h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="text-2xl mr-4">🏢</div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-1">Main Office</h4>
                    <p className="text-gray-600">123 Professional Ave</p>
                    <p className="text-gray-600">Business District, NY 10001</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="text-2xl mr-4">📦</div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-1">Warehouse & Distribution</h4>
                    <p className="text-gray-600">456 Industrial Rd</p>
                    <p className="text-gray-600">Logistics Center, NJ 07001</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Methods */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Get In Touch</h3>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="text-xl mr-4">📞</div>
                  <div>
                    <span className="font-medium text-gray-800">Phone:</span>
                    <span className="text-gray-600 ml-2">+1 (555) 123-4567</span>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="text-xl mr-4">✉️</div>
                  <div>
                    <span className="font-medium text-gray-800">Email:</span>
                    <span className="text-gray-600 ml-2">hello@professionalco.com</span>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="text-xl mr-4">🕒</div>
                  <div>
                    <span className="font-medium text-gray-800">Business Hours:</span>
                    <span className="text-gray-600 ml-2">Mon-Fri 9AM-6PM EST</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-bold mb-6">Follow Us</h3>
              <p className="text-blue-100 mb-6">
                Stay connected with us on social media for the latest updates and news.
              </p>
              <div className="flex space-x-4">
                <button className="bg-white bg-opacity-20 hover:bg-opacity-30 p-3 rounded-lg transition duration-300">
                  <span className="text-xl">📘</span>
                </button>
                <button className="bg-white bg-opacity-20 hover:bg-opacity-30 p-3 rounded-lg transition duration-300">
                  <span className="text-xl">📷</span>
                </button>
                <button className="bg-white bg-opacity-20 hover:bg-opacity-30 p-3 rounded-lg transition duration-300">
                  <span className="text-xl">🐦</span>
                </button>
                <button className="bg-white bg-opacity-20 hover:bg-opacity-30 p-3 rounded-lg transition duration-300">
                  <span className="text-xl">💼</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
