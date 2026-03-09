// src/app/home/book/[id]/page.js
import Sidebar from '@/components/home/sidebar';
import { Bookmark, ChevronLeft, Share2 } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';


async function getBook(id) {
  try {
    // Pastikan ID adalah string
    const bookId = id.toString();
    
    console.log('Fetching book with ID:', bookId);
    
    // Panggil API internal Next.js
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/books/${bookId}`, {
      cache: 'no-store' // Untuk development, jangan cache
    });
    
    console.log('Response status:', response.status);
    
    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log('Book data received:', data);
    
    return data;
    
  } catch (error) {
    console.error('Error in getBook:', error);
    return null;
  }
}

export default async function BookDetail({ params }) {
  // Di Next.js 15+, params perlu di-await
  const { id } = await params;
  
  console.log('=== BOOK DETAIL PAGE ===');
  console.log('Raw params:', params);
  console.log('Extracted ID:', id);
  console.log('ID type:', typeof id);
  
  // Validasi ID
  if (!id) {
    console.log('No ID provided');
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold text-red-600">Error</h1>
        <p className="mt-2">No book ID provided</p>
      </div>
    );
  }
  
  // Konversi ke number untuk validasi
  const bookId = parseInt(id);
  console.log('Parsed bookId:', bookId);
  console.log('Is valid number?', !isNaN(bookId) && bookId > 0);
  
  if (isNaN(bookId) || bookId <= 0) {
    console.log('Invalid ID format');
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold text-red-600">Invalid Book ID</h1>
        <p className="mt-2">The book ID &quot;{id}&quot; is not valid</p>
        <p className="text-gray-600 mt-1">ID must be a positive number</p>
      </div>
    );
  }
  
  // Ambil data buku
  const book = await getBook(bookId);
  console.log('Book from API:', book);
  
  // Jika buku tidak ditemukan
  if (!book) {
    console.log('Book not found for ID:', bookId);
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold text-red-600">Book Not Found</h1>
        <p className="mt-2">Book with ID {bookId} does not exist</p>
        <p className="text-gray-600 mt-4">Available books in database:</p>
        <ul className="list-disc ml-6 mt-2">
          <li>ID: 1 - mob psycho</li>
          {/* Tambahkan daftar buku lain jika ada */}
        </ul>
      </div>
    );
  }
  
  // Render buku
   return (
    <div className="min-h-screen bg-gray-900 text-white flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-4 md:p-8 overflow-y-auto">
        
        {/* Back Button */}
        <div className="mb-6">
          <Link href="/home" className="inline-flex items-center text-gray-400 hover:text-white transition-colors">
            <ChevronLeft size={20} className="mr-1" />
            Kembali ke Beranda
          </Link>
        </div>

        {/* Book Detail Card */}
        <div className="bg-gray-800 rounded-3xl p-6 md:p-10 shadow-xl border border-gray-700 max-w-5xl mx-auto mb-8">
          <div className="flex flex-col md:flex-row gap-8">
            
            {/* Cover Image */}
            <div className="w-full md:w-1/3 flex-shrink-0">
              <div className="relative rounded-xl overflow-hidden shadow-2xl aspect-[2/3] group">
                <Image 
                  src={book.cover} 
                  alt={book.title} 
                  width={300}
                height={450}
                  className="w-full h-full object-cover"
                />
                {/* Overlay Actions */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  <button className="bg-white text-gray-900 p-3 rounded-full hover:scale-110 transition-transform">
                    <Bookmark size={24} />
                  </button>
                  <button className="bg-white text-gray-900 p-3 rounded-full hover:scale-110 transition-transform">
                    <Share2 size={24} />
                  </button>
                </div>
              </div>
            </div>

            {/* Book Info */}
            <div className="flex-1 flex flex-col justify-center">
              {/* Genre Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {(Array.isArray(book.genre) ? book.genre : [book.genre]).map((g, i) => (
                    <span
                        key={i}
                        className="px-3 py-1 bg-gray-700 text-gray-300 text-xs rounded-full border border-gray-600"
                    >
                        {g}
                    </span>
                 ))}
              </div>

              {/* Title */}
              <h1 className="text-3xl md:text-4xl font-bold mb-2 leading-tight">
                {book.title}
              </h1>

              {/* Author */}
              <p className="text-gray-400 text-lg mb-6">
                Oleh <span className="text-red-500 font-semibold">{book.author}</span>
              </p>

              {/* Description */}
              <div className="bg-gray-900/50 p-4 rounded-xl border border-gray-700">
                <p className="text-gray-300 leading-relaxed">
                  {book.description}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Chapter List Section */}
        <div className="bg-gray-800 rounded-3xl p-6 md:p-10 shadow-xl border border-gray-700 max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-8 bg-red-600 rounded-full"></div>
            <h2 className="text-2xl font-bold">Daftar Bab</h2>
          </div>
        </div>

      </main>
    </div>
  );
}