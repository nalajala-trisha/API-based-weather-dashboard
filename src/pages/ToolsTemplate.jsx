import React from 'react';
import { Settings, Info, ArrowRight, ShieldCheck } from 'lucide-react';

export default function ToolsTemplate({ name, type }) {
  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb Area */}
      <div className="bg-gray-100 py-3 px-6 text-xs text-gray-500 border-b">
        Home / {type} / <span className="text-gray-800 font-semibold">{name}</span>
      </div>

      <div className="max-w-6xl mx-auto py-12 px-6">
        <div className="flex flex-col md:flex-row gap-12">
          {/* Content Side */}
          <div className="flex-1">
            <h1 className="text-4xl font-bold text-[#2a3f54] mb-4">{name}</h1>
            <div className="w-20 h-1 bg-[#4caf50] mb-8"></div>
            
            <p className="text-xl text-gray-600 mb-8 italic">
              Welcome to the WeatherPoint {name} portal. This module is part of our integrated developer suite.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 border rounded-lg hover:shadow-md transition">
                <Settings className="text-[#4caf50] mb-4" />
                <h3 className="font-bold text-lg mb-2">Configure {name}</h3>
                <p className="text-sm text-gray-500">Customize your workspace settings for better performance.</p>
              </div>
              <div className="p-6 border rounded-lg hover:shadow-md transition">
                <ShieldCheck className="text-[#4caf50] mb-4" />
                <h3 className="font-bold text-lg mb-2">Verified Output</h3>
                <p className="text-sm text-gray-500">All data processed through this {type} is industry-standard verified.</p>
              </div>
            </div>

            <button className="mt-10 bg-[#4caf50] text-white px-8 py-3 rounded font-bold hover:bg-green-600 flex items-center gap-2">
              Start Using {name} <ArrowRight size={18} />
            </button>
          </div>

          {/* Tutorialspoint Sidebar Ad/Info Style */}
          <aside className="w-full md:w-80 space-y-6">
            <div className="bg-[#2a3f54] text-white p-6 rounded-md">
              <Info className="mb-2" />
              <h4 className="font-bold mb-2">Quick Tip</h4>
              <p className="text-sm text-gray-300 italic">
                Did you know? Our {name} module uses the same API structure as our weather dashboard for maximum sync.
              </p>
            </div>
            <div className="border p-6 rounded-md bg-gray-50">
              <h4 className="font-bold mb-4 text-[#2a3f54]">Related Tutorials</h4>
              <ul className="space-y-3 text-sm text-blue-600">
                <li className="hover:underline cursor-pointer">How to use {type}s</li>
                <li className="hover:underline cursor-pointer">Advanced {name} guide</li>
                <li className="hover:underline cursor-pointer">SEO for {type} content</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}