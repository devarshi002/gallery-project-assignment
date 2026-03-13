export default function PhotoCard({ photo, isFavourited, onToggle }) {
  return (
    <div className="bg-[#1a1a1a] rounded-xl overflow-hidden border border-gray-800 hover:border-gray-600 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/50">
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={`https://picsum.photos/id/${photo.id}/400/300`}
          alt={photo.author}
          className="w-full object-cover hover:scale-105 transition-transform duration-500"
        />

        {/* Heart button on top of image */}
        <button
          onClick={() => onToggle(photo.id)}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-200
            ${isFavourited
              ? 'bg-red-500 text-white scale-110'
              : 'bg-black/50 text-gray-400 hover:bg-black/70 hover:text-red-400'
            }`}
        >
          ♥
        </button>
      </div>

      {/* Card footer */}
      <div className="px-4 py-3">
        <p className="text-xs text-gray-500 uppercase tracking-widest mb-0.5">Photographer</p>
        <p className="text-sm text-white font-medium truncate">{photo.author}</p>
      </div>
    </div>
  )
}