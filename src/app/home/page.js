import Sidebar from '@/components/home/sidebar';
import Image from "next/image";
import Link from "next/link";
import BookCard from '@/components/home/bookcard';
import { Search, Bell, Menu, Crown } from 'lucide-react';

// Data Dummy
async function getHomeData() {
  const res = await fetch("http://localhost:3000/api/home");
  return res.json();
}


export default async function Home() {
  const data = await getHomeData();

  const featuredBook = data.featured;
  const trendingBooks = data.trending;
  const latestBooks = data.latest;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-4 md:p-8 overflow-y-auto">
        
        {/* Header Mobile & Desktop */}
        <header className="flex justify-between items-center mb-8 bg-white p-4 rounded-2xl shadow-sm sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button className="md:hidden p-2 hover:bg-gray-100 rounded-lg">
              <Menu size={24} />
            </button>
            <h2 className="text-xl font-bold text-gray-800 hidden md:block">Selamat Datang, User!</h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Cari buku..." 
                className="pl-10 pr-4 py-2 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-64"
              />
            </div>
            <button className="p-2 hover:bg-gray-100 rounded-full relative">
              <Bell size={20} className="text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-indigo-500 rounded-full"></span>
            </button>
          </div>
        </header>

        {/* Hero Section (Featured Book) */}
        <section className="mb-10">
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-6 md:p-10 text-white flex flex-col md:flex-row items-center gap-8 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600 rounded-full blur-[100px] opacity-20 -mr-16 -mt-16"></div>
            
            <div className="w-full md:w-1/3 relative z-10">
              <Image 
                src={featuredBook.cover} 
                alt="Featured" 
                width={300}
                height={400}
                className="w-48 md:w-64 rounded-lg shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500"
              />
            </div>
            
            <div className="flex-1 text-center md:text-left z-10">
              <span className="bg-indigo-600 text-white text-xs font-bold px-2 py-1 rounded uppercase tracking-wide">
                Pilihan Editor
              </span>
              <h1 className="text-3xl md:text-4xl font-bold mt-3 mb-2">{featuredBook.title}</h1>
              <p className="text-gray-300 mb-6 text-sm md:text-base line-clamp-3">
                {featuredBook.desc}
              </p>
              <div className="flex gap-3 justify-center md:justify-start">
                <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-bold transition-colors">
                  Baca Sekarang
                </button>
                <button className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-xl font-bold transition-colors backdrop-blur-sm">
                  + Bookmark
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* VIP Banner */}
        <section className="mb-10">
          <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="bg-yellow-100 p-3 rounded-full text-yellow-600">
                <Crown size={32} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg">Dapatkan Akses VIP</h3>
                <p className="text-gray-600 text-sm">Baca bab terbaru lebih awal dan tanpa iklan.</p>
              </div>
            </div>
            <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-lg font-bold text-sm transition-colors">
              Upgrade Sekarang
            </button>
          </div>
        </section>

        {/* Book Grid */}
        <section>
          <div className="flex justify-between items-end mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Rekomendasi Hari Ini</h2>
            <a href="#" className="text-indigo-600 text-sm font-semibold hover:underline">Lihat Semua</a>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {trendingBooks.map((book)=>(
              <Link key={book.id} href={`/home/book/${book.id}`}>
                <BookCard
                  title={book.title}
                  author={book.author}
                  cover={book.cover}
                />
              </Link>
            ))}
          </div>
        </section>
        {/* Latest Books */}
        <section className="mt-12">
          <div className="flex justify-between items-end mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Baru Ditambahkan</h2>
            <a href="/book" className="text-indigo-600 text-sm font-semibold hover:underline">
              Lihat Semua
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {latestBooks.map((book)=>(
              <Link key={book.id} href={`/home/book/${book.id}`}>
                <BookCard
                  title={book.title}
                  author={book.author}
                  cover={book.cover}
                />
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}