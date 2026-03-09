import Link from 'next/link';
import { 
  Bookmark, 
  Calendar, 
  Crown, 
  Clock, 
  User, 
  Home, 
  Search,
  Menu,
  BookOpen
} from 'lucide-react';

const Sidebar = () => {
  return (
    <aside className="w-64 bg-gray-900 text-white h-screen fixed left-0 top-0 flex flex-col border-r border-gray-800 hidden md:flex">
      {/* Logo Area */}
      <div className="p-6 flex items-center gap-2 border-b border-gray-800">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
          <BookOpen className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-xl font-bold tracking-wider">Buku<span className="text-indigo-500">Nest</span></h1>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 py-6 px-3 space-y-2">
        <Link href="/" className="flex items-center gap-3 px-4 py-3 bg-gray-800 rounded-xl text-indigo-500 font-medium transition-all">
          <Home size={20} />
          <span>Beranda</span>
        </Link>

        <div className="pt-4 pb-2 px-4 text-xs font-semibold text-gray-500 uppercase">
          Menu Utama
        </div>

        <Link href="/history" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded-xl text-gray-300 transition-all">
          <Clock size={20} />
          <span>History</span>
        </Link>

        <Link href="/bookmark" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded-xl text-gray-300 transition-all">
          <Bookmark size={20} />
          <span>Bookmark</span>
        </Link>

        <Link href="/schedule" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded-xl text-gray-300 transition-all">
          <Calendar size={20} />
          <span>Jadwal Rilis</span>
        </Link>

        {/* VIP Section - Highlighted */}
        <Link href="/vip" className="flex items-center gap-3 px-4 py-3 mt-4 bg-gradient-to-r from-yellow-600 to-yellow-500 rounded-xl text-gray-900 font-bold shadow-lg hover:shadow-yellow-500/20 transition-all transform hover:scale-105">
          <Crown size={20} />
          <span>Upgrade VIP</span>
        </Link>
      </nav>

      {/* Profile Section */}
      <div className="p-4 border-t border-gray-800">
        <Link href="/profile" className="flex items-center gap-3 p-2 hover:bg-gray-800 rounded-lg transition-all">
          <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center overflow-hidden">
            <User size={20} className="text-gray-400" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-white">User Baru</p>
            <p className="text-xs text-gray-500">Lihat Profil</p>
          </div>
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;