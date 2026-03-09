import { Heart, Star } from "lucide-react";

const books = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self Improvement",
    rating: 4.9,
    reviews: 12500,
    color: "from-blue-500 to-blue-700",
    price: "Free"
  },
  {
    id: 2,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    category: "Finance",
    rating: 4.8,
    reviews: 9800,
    color: "from-amber-500 to-amber-700",
    price: "Premium"
  },
  {
    id: 3,
    title: "Project Hail Mary",
    author: "Andy Weir",
    category: "Sci-Fi",
    rating: 4.9,
    reviews: 15200,
    color: "from-purple-500 to-purple-700",
    price: "Free"
  },
  {
    id: 4,
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    category: "Finance",
    rating: 4.7,
    reviews: 20000,
    color: "from-green-500 to-green-700",
    price: "Free"
  }
];

export default function TrendingBooks() {
  return (
    <section id="trending" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
              Buku Trending
            </h2>
            <p className="text-lg text-gray-600">
              Buku-buku yang sedang populer minggu ini
            </p>
          </div>
          <a href="#" className="text-indigo-600 font-semibold hover:text-indigo-700 mt-4 sm:mt-0">
            Lihat Semua →
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {books.map((book) => (
            <div 
              key={book.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer"
            >
              <div className={`h-48 bg-gradient-to-br ${book.color} flex items-center justify-center relative overflow-hidden`}>
                <div className="text-white text-center">
                  <div className="text-5xl mb-2">📚</div>
                </div>
                <button className="absolute top-3 right-3 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Heart className="w-4 h-4 text-white" />
                </button>
                <div className="absolute bottom-3 left-3">
                  <span className="bg-white/20 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
                    {book.category}
                  </span>
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-indigo-600 transition-colors">
                  {book.title}
                </h3>
                <p className="text-gray-500 text-sm mb-3">{book.author}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span className="text-sm font-medium text-gray-700">{book.rating}</span>
                    <span className="text-xs text-gray-400">({book.reviews.toLocaleString()})</span>
                  </div>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                    book.price === 'Free' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-purple-100 text-purple-700'
                  }`}>
                    {book.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}