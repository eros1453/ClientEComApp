import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Home from './components/Home';
import History from './components/History';
import Contact from './components/Contact';
import Blog from './components/Blog';
import Mission from './components/Mission';
import './App.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <nav className="bg-gradient-to-r from-blue-900 to-purple-900 text-white shadow-lg">
          <div className="container mx-auto px-6 py-4">
            <div className="flex justify-between items-center">
              <Link to="/" className="text-3xl font-bold hover:text-blue-200 transition duration-300">
                Professional Co.
              </Link>
              <div className="hidden md:flex space-x-8">
                <Link to="/" className="hover:text-blue-200 transition duration-300 font-medium">Home</Link>
                <Link to="/mission" className="hover:text-blue-200 transition duration-300 font-medium">Mission</Link>
                <Link to="/blog" className="hover:text-blue-200 transition duration-300 font-medium">Blog</Link>
                <Link to="/history" className="hover:text-blue-200 transition duration-300 font-medium">History</Link>
                <Link to="/contact" className="hover:text-blue-200 transition duration-300 font-medium">Contact</Link>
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
          <Route path="/history" element={<History />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
