import { useReducer, useState, useCallback, useMemo } from "react"
import { useFecthPhotos } from "../hooks/useFetchPhotos"
import { favouritesReducer, TOGGLE_FAVOURITE } from "../hooks/favouritesReducer"
import PhotoCard from "./PhotoCard"

export default function Gallery() {

    const [activeTab, setActiveTab] = useState('all')

    const {photos, loading, error} = useFecthPhotos()
    const saved = JSON.parse(localStorage.getItem('favourites') || '[]')
    const [favourites, dispatch] = useReducer(favouritesReducer, saved)
    const [searchQuery, setSearchQuery] = useState('')

    const filteredPhotos = useMemo(() => {
  let result = photos

  if (activeTab === 'favourites') {
    result = result.filter((photo) => favourites.includes(photo.id))
  }

  if (searchQuery) {
    result = result.filter((photo) =>
      photo.author.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }

  return result
}, [photos, searchQuery, activeTab, favourites])

    const handleSearchChange = useCallback((e)=>{
        setSearchQuery(e.target.value)
    },[])


    const handleToggle = useCallback((id)=> {
        dispatch({type:TOGGLE_FAVOURITE, payload:id})
    },[])

    if (loading) return <p className="p-8">Loading...</p>
    if (error) return <p className="p-8 text-red-500">{error}</p>
    return (
  <div className="min-h-screen bg-[#0f0f0f] p-8 py-6 max-w-screen-xl mx-auto">
    {/* Navbar */}
<nav className="flex items-center justify-between mb-10 border-b border-gray-800 pb-4">
  <span className="text-white text-xl font-bold tracking-tight">📷 Deva's Gallery</span>

  <div className="flex items-center gap-1 bg-[#1a1a1a] border border-gray-800 rounded-xl p-1">
    <button
      onClick={() => setActiveTab('all')}
      className={`px-4 py-1.5 rounded-lg text-sm transition-all duration-200
        ${activeTab === 'all'
          ? 'bg-white text-black font-medium'
          : 'text-gray-400 hover:text-white'
        }`}
    >
      All
    </button>
    <button
      onClick={() => setActiveTab('favourites')}
      className={`px-4 py-1.5 rounded-lg text-sm transition-all duration-200
        ${activeTab === 'favourites'
          ? 'bg-red-500 text-white font-medium'
          : 'text-gray-400 hover:text-white'
        }`}
    >
      ♥ Favourites {favourites.length > 0 && `(${favourites.length})`}
    </button>
  </div>
</nav>
    {/* Header */}
    {/* Header */}
<div className="mb-8 flex items-center justify-between">
  <div>
    <h1 className="text-4xl font-bold text-white mb-1">Photo Gallery</h1>
    <p className="text-gray-500 text-sm">Browse and save your favourites</p>
  </div>
</div>

    {/* Search bar */}
    <div className="relative mb-8">
  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm">🔍</span>
  <input
    type="text"
    value={searchQuery}
    onChange={handleSearchChange}
    placeholder="Search by photographer..."
    className="w-full bg-[#1a1a1a] text-white placeholder-gray-600 border border-gray-800 rounded-xl px-4 py-3 pl-10 focus:outline-none focus:border-gray-600 transition-colors"
  />
</div>

    {/* Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {filteredPhotos.map((photo) => (
        <PhotoCard
          key={photo.id}
          photo={photo}
          isFavourited={favourites.includes(photo.id)}
          onToggle={handleToggle}
        />
      ))}
    </div>
  </div>
)
}