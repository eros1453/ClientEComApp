import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import Home from './components/Home';
import History from './components/History';
import Contact from './components/Contact';
import Blog from './components/Blog';
import Mission from './components/Mission';
import AIChat from './components/AIChat';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import './App.css';

function App() {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      // Verify token is still valid
      fetch('/api/admin/settings', {
        headers: { 'Authorization': `Bearer ${token}` }
      }).then(response => {
        if (response.ok) {
          setIsAdmin(true);
        } else {
          localStorage.removeItem('adminToken');
        }
      }).catch(() => {
        localStorage.removeItem('adminToken');
      });
    }
  }, []);

  return (
    <ThemeProvider>
      <Router>
        <ThemedApp isAdmin={isAdmin} setIsAdmin={setIsAdmin} />
      </Router>
    </ThemeProvider>
  );
}

function ThemedApp({ isAdmin, setIsAdmin }) {
  const { theme, loading } = useTheme();
  const [companyInfo, setCompanyInfo] = useState({
    name: 'Professional Co.',
    logo: ''
  });

  useEffect(() => {
    // Fetch company information with cache busting
    const timestamp = new Date().getTime();
    fetch(`/api/company?t=${timestamp}`, {
      cache: 'no-cache',
      headers: {
        'Cache-Control': 'no-cache'
      }
    })
      .then(response => response.json())
      .then(data => {
        console.log('Fetched company data:', data);
        if (data.companyInfo && data.companyInfo.name) {
          setCompanyInfo({
            name: data.companyInfo.name,
            logo: data.companyInfo.logo || ''
          });
        }
      })
      .catch(error => {
        console.log('Could not fetch company info:', error);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div 
      className="min-h-screen transition-all duration-300"
      style={{ backgroundColor: theme.backgroundColor, color: theme.textColor }}
    >
        <nav 
          className="text-white shadow-lg transition-all duration-300"
          style={{ background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})` }}
        >
          <div className="container mx-auto px-6 py-4">
            <div className="flex justify-between items-center">
              <Link to="/" className="flex items-center space-x-3 hover:opacity-80 transition duration-300">
                {companyInfo.logo && (
                  <img 
                    src={companyInfo.logo} 
                    alt={`${companyInfo.name} Logo`}
                    className="h-10 object-contain"
                  />
                )}
                <span className="text-3xl font-bold">
                  {companyInfo.name}
                </span>
              </Link>
              <div className="hidden md:flex space-x-8">
                <Link to="/" className="hover:text-blue-200 transition duration-300 font-medium">Home</Link>
                <Link to="/mission" className="hover:text-blue-200 transition duration-300 font-medium">Mission</Link>
                <Link to="/blog" className="hover:text-blue-200 transition duration-300 font-medium">Blog</Link>
                <Link to="/chat" className="hover:text-blue-200 transition duration-300 font-medium">AI Chat</Link>
                <Link to="/history" className="hover:text-blue-200 transition duration-300 font-medium">History</Link>
                <Link to="/contact" className="hover:text-blue-200 transition duration-300 font-medium">Contact</Link>
                {isAdmin && (
                  <Link to="/admin/dashboard" className="bg-yellow-600 hover:bg-yellow-700 px-3 py-1 rounded transition duration-300 font-medium">Admin</Link>
                )}
              </div>
              {/* Mobile menu button */}
              <div className="md:hidden">
                <button className="text-white focus:outline-none">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/mission" element={<Mission />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/chat" element={<AIChat />} />
          <Route path="/history" element={<History />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin/login" element={<AdminLogin setIsAdmin={setIsAdmin} />} />
          <Route path="/admin/dashboard" element={<AdminDashboard setIsAdmin={setIsAdmin} />} />
        </Routes>
        
        {/* Admin Link Footer */}
        <footer 
          className="py-4 mt-auto transition-all duration-300"
          style={{ 
            background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})`,
            color: theme.backgroundColor
          }}
        >
          <div className="container mx-auto px-6 text-center">
            <div className="flex justify-between items-center">
              <p className="text-sm opacity-90">© 2025 {companyInfo.name}. All rights reserved.</p>
              <Link 
                to="/admin/login" 
                className="text-xs opacity-75 hover:opacity-100 transition duration-300 hover:underline"
                style={{ color: theme.backgroundColor }}
              >
                Admin Access
              </Link>
            </div>
          </div>
        </footer>
      </div>
  );
}

export default App;
