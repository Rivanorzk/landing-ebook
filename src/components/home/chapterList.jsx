const ChapterList = ({ chapters }) => {
  return (
    <div className="bg-gray-800 rounded-2xl p-6">
      <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span className="w-1 h-6 bg-red-600 rounded-full"></span>
        Daftar Bab
      </h3>
      <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
        {chapters.map((chapter, index) => (
          <a 
            key={index} 
            href="#" 
            className="flex justify-between items-center p-3 hover:bg-gray-700 rounded-lg transition-colors group"
          >
            <span className="text-gray-300 group-hover:text-white text-sm">
              {chapter.number}. {chapter.title}
            </span>
            <span className="text-xs text-gray-500 group-hover:text-red-500">
              {chapter.date}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
};

export default ChapterList;