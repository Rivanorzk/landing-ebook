"use client";

import { useState } from "react";
import { BookOpen, Menu, X } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">BukuNest</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="#features" className="text-gray-600 hover:text-indigo-600 transition-colors">
              Fitur
            </Link>
            <Link href="#trending" className="text-gray-600 hover:text-indigo-600 transition-colors">
              Trending
            </Link>
            <Link href="#testimonials" className="text-gray-600 hover:text-indigo-600 transition-colors">
              Ulasan
            </Link>
            <Link href="#pricing" className="text-gray-600 hover:text-indigo-600 transition-colors">
              Harga
            </Link>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/login" className="text-gray-600 hover:text-indigo-600 font-medium">
              Masuk
            </Link>
            <Link href="/register" className="bg-indigo-600 text-white px-5 py-2 rounded-full font-medium hover:bg-indigo-700 transition-colors">
              Daftar Gratis
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-4 py-4 space-y-3">
            <Link href="#features" className="block text-gray-600 hover:text-indigo-600">Fitur</Link>
            <Link href="#trending" className="block text-gray-600 hover:text-indigo-600">Trending</Link>
            <Link href="#testimonials" className="block text-gray-600 hover:text-indigo-600">Ulasan</Link>
            <Link href="#pricing" className="block text-gray-600 hover:text-indigo-600">Harga</Link>
            <hr className="border-gray-200" />
            <Link href="/login" className="block text-gray-600 font-medium">Masuk</Link>
            <Link href="/register" className="block bg-indigo-600 text-white px-5 py-2 rounded-full text-center font-medium">
              Daftar Gratis
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}