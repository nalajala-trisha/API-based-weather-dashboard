import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Layout, ArrowLeft } from 'lucide-react';

export default function LandingPage() {
  const path = useLocation().pathname.replace('/', '').toUpperCase();
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center bg-white p-10 text-center animate-in fade-in duration-500">
      <div className="p-8 bg-green-50 rounded-full text-[#00c853] mb-8 animate-pulse"><Layout size={60}/></div>
      <h1 className="text-5xl font-black text-[#1a2a3a] mb-6 tracking-tighter">{path} PORTAL</h1>
      <p className="text-gray-400 max-w-lg text-lg leading-relaxed">You have reached the professional WeatherCloud {path} environment. This enterprise module is currently synchronizing with the global weather satellite network.</p>
      <Link to="/" className="mt-12 flex items-center gap-3 text-[#00c853] font-black uppercase tracking-widest hover:underline"><ArrowLeft size={24}/> Return to Dashboard</Link>
    </div>
  );
}