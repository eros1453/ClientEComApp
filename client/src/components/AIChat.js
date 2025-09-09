import React, { useState, useRef, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';

function AIChat() {
  const { theme } = useTheme();
  
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      content: "Hello! I'm here to help answer your questions. What would you like to know?",
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = {
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: inputMessage })
      });

      const data = await response.json();

      if (response.ok) {
        const botMessage = {
          type: 'bot',
          content: data.response,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botMessage]);
      } else {
        setError(data.error || 'Failed to get response');
      }
    } catch (error) {
      setError('Connection error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const formatTime = (timestamp) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div 
      className="min-h-screen bg-gradient-to-br transition-all duration-300"
      style={{ 
        background: `linear-gradient(135deg, ${theme.backgroundColor}, ${theme.primaryColor}15)`,
        color: theme.textColor 
      }}
    >
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4" style={{ color: theme.textColor }}>AI Assistant</h1>
          <p className="text-xl max-w-2xl mx-auto" style={{ color: theme.textColor, opacity: 0.8 }}>
            Ask me anything! I'm here to help with questions about our products, services, or general inquiries.
          </p>
        </div>

        {/* Chat Container */}
        <div className="max-w-4xl mx-auto rounded-2xl shadow-2xl overflow-hidden" style={{ backgroundColor: theme.backgroundColor }}>
          {/* Chat Messages */}
          <div className="h-96 overflow-y-auto p-6 space-y-4" style={{ backgroundColor: theme.backgroundColor + 'f0' }}>
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                    message.type === 'user'
                      ? ''
                      : 'shadow-md border'
                  }`}
                  style={{
                    backgroundColor: message.type === 'user' ? theme.primaryColor : theme.backgroundColor,
                    color: message.type === 'user' ? theme.backgroundColor : theme.textColor,
                    borderColor: message.type === 'bot' ? theme.textColor + '20' : 'transparent'
                  }}
                >
                  <p className="text-sm leading-relaxed">{message.content}</p>
                  <p
                    className="text-xs mt-2"
                    style={{ 
                      color: message.type === 'user' 
                        ? theme.backgroundColor + 'c0' 
                        : theme.textColor + '80' 
                    }}
                  >
                    {formatTime(message.timestamp)}
                  </p>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div 
                  className="shadow-md border max-w-xs lg:max-w-md px-4 py-3 rounded-2xl"
                  style={{ backgroundColor: theme.backgroundColor, borderColor: theme.textColor + '20' }}
                >
                  <div className="flex items-center space-x-2">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: theme.primaryColor }}></div>
                      <div className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: theme.primaryColor, animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: theme.primaryColor, animationDelay: '0.2s' }}></div>
                    </div>
                    <span className="text-sm" style={{ color: theme.textColor, opacity: 0.7 }}>AI is thinking...</span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Error Message */}
          {error && (
            <div className="px-6 py-2">
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                <p className="text-sm">{error}</p>
              </div>
            </div>
          )}

          {/* Input Form */}
          <div className="p-6" style={{ backgroundColor: theme.backgroundColor }}>
            <form onSubmit={handleSendMessage} className="flex space-x-4">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                className="flex-1 px-4 py-3 rounded-lg transition duration-200"
                style={{ 
                  backgroundColor: theme.backgroundColor,
                  color: theme.textColor,
                  border: `2px solid ${theme.textColor}30`,
                  outline: 'none'
                }}
                placeholder="Type your message here..."
                disabled={isLoading}
                onFocus={(e) => e.target.style.borderColor = theme.primaryColor}
                onBlur={(e) => e.target.style.borderColor = theme.textColor + '30'}
              />
              <button
                type="submit"
                disabled={isLoading || !inputMessage.trim()}
                className="px-6 py-3 text-white font-semibold rounded-lg transition duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                style={{ backgroundColor: theme.primaryColor }}
                onMouseEnter={(e) => !e.target.disabled && (e.target.style.backgroundColor = theme.secondaryColor)}
                onMouseLeave={(e) => !e.target.disabled && (e.target.style.backgroundColor = theme.primaryColor)}
              >
                {isLoading ? 'Sending...' : 'Send'}
              </button>
            </form>
          </div>
        </div>

        {/* Info Section */}
        <div className="max-w-4xl mx-auto mt-8 text-center">
          <div className="rounded-lg p-6" style={{ backgroundColor: theme.backgroundColor + 'a0', color: theme.textColor }}>
            <h3 className="text-lg font-semibold mb-2" style={{ color: theme.primaryColor }}>How to use AI Chat</h3>
            <p className="text-sm" style={{ color: theme.textColor, opacity: 0.8 }}>
              Ask questions about our products, services, or get general assistance. The AI is here to help!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AIChat;