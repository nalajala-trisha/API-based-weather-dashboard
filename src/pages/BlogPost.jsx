import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogPosts } from '../data/blogData';
import { ChevronLeft, Layout, Target, Info } from 'lucide-react';

export default function BlogPost() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  // Error handling if slug doesn't match
  if (!post) {
    return (
      <div className="p-20 text-center">
        <h2 className="text-2xl font-bold text-red-600">404: Tutorial Not Found</h2>
        <Link to="/blog" className="text-blue-600 underline mt-4 block">Return to Library</Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-white">
      {/* Tutorialspoint Left Sidebar */}
      <aside className="w-full md:w-72 bg-[#f8f9fa] border-r border-gray-200 p-6 sticky top-16 h-auto md:h-screen overflow-y-auto">
        <h3 className="text-[#2a3f54] font-bold text-sm uppercase mb-6 tracking-wider flex items-center gap-2">
          <Layout size={16} /> Related Lessons
        </h3>
        <ul className="space-y-4">
          {blogPosts.map((p) => (
            <li key={p.id}>
              <Link 
                to={`/blog/${p.slug}`} 
                className={`text-sm block hover:text-[#4caf50] transition ${p.slug === slug ? 'text-[#4caf50] font-bold' : 'text-gray-600'}`}
              >
                {p.id}. {p.title}
              </Link>
            </li>
          ))}
        </ul>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 px-6 py-10 md:px-16 md:py-16">
        <Link to="/blog" className="flex items-center gap-1 text-gray-500 hover:text-[#2a3f54] mb-8 text-sm transition font-medium">
          <ChevronLeft size={16} /> BACK TO LIBRARY
        </Link>

        <article>
          <h1 className="text-4xl md:text-5xl font-black text-[#2a3f54] mb-6 leading-tight">
            {post.title}
          </h1>

          {/* SEO Technique Highlight Box */}
          <div className="flex items-start gap-4 bg-blue-50 border-l-4 border-blue-500 p-6 mb-10 rounded-r-lg">
            <Target className="text-blue-500 shrink-0" size={24} />
            <div>
              <h4 className="font-bold text-blue-900 text-sm uppercase">SEO Technique Applied</h4>
              <p className="text-blue-700 font-medium">{post.technique}</p>
            </div>
          </div>

          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6">
            <p className="text-xl">
              {post.content}
            </p>
            
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-100 flex gap-4">
              <Info className="text-gray-400 shrink-0" size={24} />
              <p className="text-sm text-gray-600">
                <strong>Why this matters:</strong> In our Weather API Dashboard, implementing 
                <span className="font-semibold"> {post.technique} </span> ensures that developers and 
                search engines can easily navigate the high-frequency weather data we serve. 
                Efficiency and discoverability are key performance indicators in modern web architecture.
              </p>
            </div>
            
            <p>
              By following the principles of RESTful design and the specific optimizations taught 
              in this Tutorial {post.id}, you'll be able to build a weather dashboard that isn't 
              just functional, but also ranks on the first page of search results in 2026.
            </p>
          </div>
        </article>
      </main>
    </div>
  );
}