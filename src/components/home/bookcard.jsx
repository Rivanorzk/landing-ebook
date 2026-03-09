import Image from 'next/image';

const BookCard = ({ title, author, cover, isNew }) => {
  return (
    <div className="group cursor-pointer">
      <div className="relative aspect-[2/3] rounded-xl overflow-hidden mb-3 shadow-md">
        {/* Placeholder Image - Ganti src dengan gambar asli nanti */}
        <Image 
          src={cover} 
          alt={title} 
          width={300}
          height={400}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        {isNew && (
          <span className="absolute top-2 left-2 bg-indigo-600 text-white text-xs font-bold px-2 py-1 rounded">
            Baru
          </span>
        )}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button className="bg-white text-black px-4 py-2 rounded-full font-bold text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform">
            Baca
          </button>
        </div>
      </div>
      <h3 className="font-bold text-gray-900 truncate">{title}</h3>
      <p className="text-sm text-gray-500">{author}</p>
    </div>
  );
};

export default BookCard;