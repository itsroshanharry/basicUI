import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import About from './pages/About';
import ImageGallery from './components/ImageGallery';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav style={{padding: '20px', backgroundColor: '#f0f0f0'}}>
          <Link to="/" style={{marginRight: '20px'}}>Home</Link>
          <Link to="/dashboard" style={{marginRight: '20px'}}>Dashboard</Link>
          <Link to="/about">About</Link>
        </nav>
        
        <Routes>
          <Route path="/" element={
            <div>
              <h1>Home Page</h1>
              <ImageGallery />
            </div>
          } />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;