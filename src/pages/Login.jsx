import React, { useState } from 'react';
import { Cloud, Lock, Mail, ArrowRight } from 'lucide-react';

export default function Login() {
  const handleLogin = (e) => {
    e.preventDefault();
    alert("Welcome to WeatherCloud!");
    window.location.href = "/";
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center bg-gray-50">
      <div className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-md border border-gray-100">
        <div className="text-center mb-10">
          <div className="inline-flex p-4 bg-[#00c853] rounded-2xl mb-4 text-white shadow-lg shadow-green-100">
            <Cloud size={40} />
          </div>
          <h2 className="text-4xl font-black text-[#1a2a3a]">Sign In</h2>
          <p className="text-gray-400 font-medium mt-2">Manage your API subscriptions</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="relative">
            <Mail className="absolute left-4 top-4 text-gray-300" size={20} />
            <input type="email" placeholder="Email Address" className="w-full pl-12 pr-4 py-4 border rounded-2xl outline-none focus:border-[#00c853] transition" required />
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-4 text-gray-300" size={20} />
            <input type="password" placeholder="Password" className="w-full pl-12 pr-4 py-4 border rounded-2xl outline-none focus:border-[#00c853] transition" required />
          </div>
          <button type="submit" className="w-full bg-[#1a2a3a] text-white py-5 rounded-2xl font-black hover:bg-black transition-all shadow-xl">
            CONTINUE <ArrowRight className="inline ml-2" size={20}/>
          </button>
        </form>
      </div>
    </div>
  );
}