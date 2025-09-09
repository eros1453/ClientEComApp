import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Home from './components/Home';
import History from './components/History';
import Contact from './components/Contact';
import './App.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <nav className="bg-blue-900 text-white p-4">
          <div className="container mx-auto flex justify-between">
            <Link to="/" className="text-2xl font-bold">Client's Company</Link>
            <div>
              <Link to="/" className="mx-2 hover:underline">Home</Link>
              <Link to="/history" className="mx-2 hover:underline">History</Link>
              <Link to="/contact" className="mx-2 hover:underline">Contact</Link>
            </div>
          </div>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/history" element={<History />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
