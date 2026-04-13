import { Link } from 'react-router-dom';
import { 
  Cloud, 
  Home, 
  Edit3, 
  Monitor, 
  Calculator, 
  Code, 
  FileText, 
  Settings, 
  Book, 
  PlayCircle, 
  Briefcase, 
  Grid 
} from 'lucide-react';

export default function Navbar() {
  return (
    <header className="w-full shadow-sm font-sans relative z-[100] bg-white">
      {/* Top Black Bar */}
      <div className="bg-black text-white text-[12px] py-2 px-4 flex justify-between items-center overflow-x-auto whitespace-nowrap">
        <div className="flex gap-6 items-center">
          <Link to="/" className="flex items-center gap-1 hover:text-green-400"><Home size={14}/> Home</Link>
          <Link to="/whiteboard" className="flex items-center gap-1 hover:text-green-400"><Edit3 size={14}/> Whiteboard</Link>
          <Link to="/practice" className="flex items-center gap-1 hover:text-green-400"><Monitor size={14}/> Practice Code</Link>
          <Link to="/calculator" className="flex items-center gap-1 hover:text-green-400"><Calculator size={14}/> Graphing Calculator</Link>
          <Link to="/compilers" className="flex items-center gap-1 hover:text-green-400"><Code size={14}/> Online Compilers</Link>
          <Link to="/articles" className="flex items-center gap-1 hover:text-green-400"><FileText size={14}/> Articles</Link>
          <Link to="/tools" className="flex items-center gap-1 hover:text-green-400"><Settings size={14}/> Tools</Link>
        </div>
      </div>

      {/* Main White Header */}
      <div className="bg-white py-3 px-6 flex justify-between items-center border-b">
        <div className="flex items-center gap-8">
          {/* Logo Section - CHANGED TO WEATHERCLOUD */}
          <Link to="/" className="flex items-center">
            <div className="bg-[#00c853] rounded-lg p-1 mr-2">
                <Cloud className="text-white" size={24}/>
            </div>
            <span className="text-[#1a2a3a] font-bold text-2xl tracking-tight uppercase">
                Weather<span className="text-[#00c853]">Cloud</span>
            </span>
          </Link>

          <button className="hidden md:flex items-center gap-1 text-gray-700 font-medium hover:text-green-600">
            <Grid size={20} /> Categories <span className="text-[10px]">▼</span>
          </button>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-6">
          <nav className="hidden lg:flex gap-6 text-gray-700 font-medium text-sm items-center">
            <Link to="/maps" className="hover:text-green-600">Maps</Link>
            <Link to="/news" className="hover:text-green-600">News</Link>
            <Link to="/satellite" className="hover:text-green-600">Satellite</Link>
            <Link to="/about" className="hover:text-green-600">About</Link>
            
            <Link to="/blog" className="flex items-center gap-1 hover:text-green-600 border-l pl-6">
              <Book size={18} /> Tutorials (20)
            </Link>
            
            <Link to="/courses" className="flex items-center gap-1 hover:text-green-600"><PlayCircle size={18}/> Courses</Link>
            <Link to="/jobs" className="flex items-center gap-1 hover:text-green-600"><Briefcase size={18}/> Jobs</Link>
          </nav>

          <Link to="/login" className="bg-[#00c853] text-white px-6 py-2 rounded-md font-bold hover:bg-green-600 transition shadow-sm">
            Login
          </Link>
        </div>
      </div>
    </header>
  );
}