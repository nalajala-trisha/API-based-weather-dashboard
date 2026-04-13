import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import BlogIndex from './pages/BlogIndex';
import BlogPost from './pages/BlogPost';
import Login from './pages/Login';
import LandingPage from './pages/LandingPage';

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen font-sans bg-gray-50">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/blog" element={<BlogIndex />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            
            {/* These routes map all your Navbar options to the landing template */}
            <Route path="/maps" element={<LandingPage />} />
            <Route path="/news" element={<LandingPage />} />
            <Route path="/satellite" element={<LandingPage />} />
            <Route path="/whiteboard" element={<LandingPage />} />
            <Route path="/practice" element={<LandingPage />} />
            <Route path="/calculator" element={<LandingPage />} />
            <Route path="/articles" element={<LandingPage />} />
            <Route path="/courses" element={<LandingPage />} />
            <Route path="/jobs" element={<LandingPage />} />
            <Route path="/tools" element={<LandingPage />} />

            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}