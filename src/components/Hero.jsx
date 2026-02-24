import { ArrowRight, Star } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50 pt-16">
      {/* Background Decorative */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full blur-3xl opacity-30" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-200 rounded-full blur-3xl opacity-30" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Star className="w-4 h-4 fill-current" />
              #1 Platform Baca Buku Digital
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Ribuan Buku,
              <span className="text-indigo-600"> Satu Sentuhan</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
              Akses perpustakaan digital terlengkap dengan koleksi lebih dari 100.000 buku 
              dari penulis terbaik dunia. Mulai petualangan membacamu hari ini.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link href="/register" className="inline-flex items-center justify-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-indigo-700 transition-all hover:scale-105">
                Mulai Membaca
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="#trending" className="inline-flex items-center justify-center gap-2 bg-white text-gray-700 px-8 py-4 rounded-full font-semibold border border-gray-200 hover:border-indigo-600 hover:text-indigo-600 transition-all">
                Lihat Koleksi
              </Link>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-12 justify-center lg:justify-start">
              <div>
                <div className="text-3xl font-bold text-gray-900">100K+</div>
                <div className="text-gray-500">Judul Buku</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">50K+</div>
                <div className="text-gray-500">Pengguna Aktif</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">4.9</div>
                <div className="text-gray-500">Rating</div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="relative hidden lg:block">
            <div className="relative w-full max-w-md mx-auto">
              <div className="relative z-10 transform hover:scale-105 transition-transform duration-500">
                <div className="bg-white rounded-2xl shadow-2xl p-4 rotate-3">
                  <div className="aspect-[2/3] bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                    <div className="text-white text-center p-6">
                      <div className="text-4xl mb-2">📖</div>
                      <div className="text-sm opacity-80">Buku Pilihan</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="absolute -top-4 -right-4 z-20 transform -rotate-3 hover:scale-105 transition-transform duration-500">
                <div className="bg-white rounded-2xl shadow-2xl p-4">
                  <div className="aspect-[2/3] bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center">
                    <div className="text-white text-center p-6">
                      <div className="text-4xl mb-2">✨</div>
                      <div className="text-sm opacity-80">Best Seller</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}