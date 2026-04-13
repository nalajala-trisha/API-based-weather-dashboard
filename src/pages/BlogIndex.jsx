import React from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../data/blogData';
import { BookOpen, ArrowRight } from 'lucide-react';

export default function BlogIndex() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-8 border-b-4 border-[#4caf50] pb-4">
          <BookOpen className="text-[#2a3f54]" size={32} />
          <h1 className="text-4xl font-bold text-[#2a3f54]">API & SEO Tutorials Library</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <Link 
              key={post.id} 
              to={`/blog/${post.slug}`} 
              className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:border-[#4caf50] hover:shadow-md transition-all group"
            >
              <span className="text-xs font-bold text-[#4caf50] uppercase tracking-widest">
                Tutorial {post.id}
              </span>
              <h2 className="text-xl font-bold text-[#2a3f54] mt-2 group-hover:text-[#4caf50] transition-colors">
                {post.title}
              </h2>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-sm text-gray-500 italic">SEO: {post.technique}</span>
                <ArrowRight size={18} className="text-gray-300 group-hover:text-[#4caf50] transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}