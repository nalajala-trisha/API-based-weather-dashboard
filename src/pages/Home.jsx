import React, { useState } from 'react';
import axios from 'axios';
import { Cloud, Search, MapPin, CreditCard, CheckCircle, X, Code, ArrowRight, Smartphone, Building2, Lock } from 'lucide-react';

export default function Home() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentDone, setPaymentDone] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('UPI');

  const handleSearch = async (e) => {
    if (e) e.preventDefault();
    const targetCity = city.trim();
    if (!targetCity) return;

    setLoading(true);
    try {
      // Switching to wttr.in (No API Key Required) for instant activation
      const res = await axios.get(`https://wttr.in/${targetCity}?format=j1`);
      const data = res.data.current_condition[0];
      const area = res.data.nearest_area[0];

      setWeather({
        name: area.areaName[0].value,
        main: { temp: data.temp_C },
        weather: [{ description: data.weatherDesc[0].value }],
        sys: { country: area.country[0].value }
      });
    } catch (err) {
      console.error("Search Error:", err);
      alert("Could not fetch weather. Please try another city.");
    } finally {
      setLoading(false);
    }
  };

  const handlePayment = (e) => {
    e.preventDefault();
    setPaymentDone(true);
    setTimeout(() => {
      setShowPayment(false);
      setPaymentDone(false);
      alert("Payment Secured! Course access granted.");
    }, 2500);
  };

  return (
    <div className="min-h-screen pb-20 bg-gray-50 font-sans">
      {/* Search Header */}
      <div className="bg-[#1a2a3a] text-white py-24 px-4 text-center">
        <h1 className="text-5xl font-black mb-4 tracking-tighter italic uppercase">WeatherCloud Dash</h1>
        <p className="mb-10 text-blue-300 font-bold tracking-[0.3em] text-[10px] uppercase">Direct Satellite Weather Feed</p>
        <form onSubmit={handleSearch} className="flex max-w-xl mx-auto rounded-2xl overflow-hidden shadow-2xl bg-white p-1">
          <input 
            type="text" 
            className="flex-1 p-4 text-black outline-none text-lg" 
            placeholder="Search City (e.g. Hyderabad)..." 
            value={city} 
            onChange={(e) => setCity(e.target.value)} 
          />
          <button type="submit" className="bg-[#00c853] px-10 hover:bg-green-600 transition font-black text-white rounded-xl">
            {loading ? "..." : <><Search size={22} className="inline mr-2"/>SEARCH</>}
          </button>
        </form>
      </div>

      {/* Result Card */}
      <div className="max-w-4xl mx-auto -mt-12 p-4">
        {weather ? (
          <div className="bg-white p-10 rounded-[2rem] shadow-2xl border-b-[10px] border-[#00c853] flex justify-between items-center animate-in zoom-in duration-300">
            <div className="flex items-center gap-6">
              <div className="p-5 bg-green-50 rounded-2xl text-[#00c853]"><MapPin size={44} /></div>
              <div>
                <h2 className="text-4xl font-black text-[#1a2a3a]">{weather.name}, {weather.sys.country}</h2>
                <p className="text-gray-400 uppercase font-black tracking-widest text-xs">{weather.weather[0].description}</p>
              </div>
            </div>
            <div className="text-7xl font-black text-[#1a2a3a]">{weather.main.temp}°C</div>
          </div>
        ) : (
          <div className="bg-white p-16 rounded-[2rem] shadow-lg text-center text-gray-300 border-4 border-dashed flex flex-col items-center">
            <Cloud size={64} className="mb-4 opacity-10" />
            <p className="font-bold text-lg">Enter a city to pull live feed...</p>
          </div>
        )}
      </div>

      {/* Courses Section */}
      <div className="max-w-6xl mx-auto mt-24 px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 hover:shadow-xl transition-all">
              <div className="h-40 bg-gray-50 rounded-2xl flex items-center justify-center text-[#00c853] mb-6"><Code size={50} /></div>
              <h3 className="font-bold text-xl mb-4">API Mastery {i}.0</h3>
              <div className="flex justify-between items-center pt-5 border-t">
                <span className="text-2xl font-black text-[#1a2a3a]">₹1,499</span>
                <button onClick={() => setShowPayment(true)} className="bg-[#00c853] text-white px-6 py-2 rounded-xl font-bold hover:bg-green-600 transition-all shadow-lg shadow-green-100">BUY NOW</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Modal */}
      {showPayment && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-[200] p-4">
          <div className="bg-white w-full max-w-md rounded-[2.5rem] overflow-hidden shadow-2xl relative">
            <div className="bg-[#1a2a3a] p-8 text-white flex justify-between items-center">
              <h2 className="text-2xl font-black italic">SECURE PAY</h2>
              <button onClick={() => setShowPayment(false)} className="bg-white/10 p-2 rounded-full hover:bg-red-500 transition"><X size={24} /></button>
            </div>

            <div className="p-8">
              {paymentDone ? (
                <div className="text-center py-12 flex flex-col items-center">
                  <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-4"><CheckCircle className="text-[#00c853]" size={50} /></div>
                  <h2 className="text-2xl font-bold">Verifying PIN...</h2>
                </div>
              ) : (
                <form onSubmit={handlePayment} className="space-y-6">
                  <div className="grid grid-cols-3 gap-2">
                    <button type="button" onClick={() => setPaymentMethod('UPI')} className={`p-4 rounded-2xl border-2 transition ${paymentMethod === 'UPI' ? 'border-[#00c853] bg-green-50' : 'border-gray-100'}`}><Smartphone className="mx-auto mb-1" size={20}/><span className="text-[9px] font-black uppercase">UPI</span></button>
                    <button type="button" onClick={() => setPaymentMethod('CARD')} className={`p-4 rounded-2xl border-2 transition ${paymentMethod === 'CARD' ? 'border-[#00c853] bg-green-50' : 'border-gray-100'}`}><CreditCard className="mx-auto mb-1" size={20}/><span className="text-[9px] font-black uppercase">Card</span></button>
                    <button type="button" onClick={() => setPaymentMethod('NET')} className={`p-4 rounded-2xl border-2 transition ${paymentMethod === 'NET' ? 'border-[#00c853] bg-green-50' : 'border-gray-100'}`}><Building2 className="mx-auto mb-1" size={20}/><span className="text-[9px] font-black uppercase">Net</span></button>
                  </div>

                  <div className="space-y-4 pt-2">
                    {paymentMethod === 'UPI' && (
                      <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
                        <input type="text" placeholder="UPI ID (e.g. user@okaxis)" className="w-full p-4 bg-gray-50 border rounded-2xl outline-none" required />
                        <div className="relative">
                          <Lock className="absolute left-4 top-4 text-gray-300" size={18} />
                          <input type="password" placeholder="6-Digit UPI PIN" className="w-full pl-12 pr-4 py-4 bg-gray-50 border rounded-2xl outline-none focus:border-[#00c853]" required maxLength="6" />
                        </div>
                      </div>
                    )}

                    {paymentMethod === 'CARD' && (
                      <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
                        <input type="text" placeholder="Card Number" className="w-full p-4 bg-gray-50 border rounded-2xl outline-none" required />
                        <div className="flex gap-4">
                          <input type="text" placeholder="MM/YY" className="w-1/2 p-4 bg-gray-50 border rounded-2xl" required />
                          <input type="password" placeholder="CVV" className="w-1/2 p-4 bg-gray-50 border rounded-2xl" required maxLength="3" />
                        </div>
                        <div className="relative">
                          <Lock className="absolute left-4 top-4 text-gray-300" size={18} />
                          <input type="password" placeholder="4-Digit ATM PIN" className="w-full pl-12 pr-4 py-4 bg-gray-50 border rounded-2xl outline-none focus:border-[#00c853]" required maxLength="4" />
                        </div>
                      </div>
                    )}

                    {paymentMethod === 'NET' && (
                      <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
                        <select className="w-full p-4 bg-gray-50 border rounded-2xl outline-none"><option>State Bank of India</option><option>HDFC Bank</option><option>ICICI Bank</option></select>
                        <input type="text" placeholder="Net ID" className="w-full p-4 bg-gray-50 border rounded-2xl outline-none" required />
                        <div className="relative">
                          <Lock className="absolute left-4 top-4 text-gray-300" size={18} />
                          <input type="password" placeholder="Password" className="w-full pl-12 pr-4 py-4 bg-gray-50 border rounded-2xl outline-none" required />
                        </div>
                      </div>
                    )}
                  </div>

                  <button type="submit" className="w-full bg-[#00c853] text-white py-5 rounded-2xl font-black text-xl hover:bg-green-600 transition-all shadow-xl shadow-green-100">
                    COMPLETE TRANSACTION
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}