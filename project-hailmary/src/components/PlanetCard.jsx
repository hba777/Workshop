// src/components/PlanetCard.jsx
import { useState } from 'react';
import { useFavorites } from '../context/FavoritesContext.jsx';

const PlanetCard = ({ planet, onSelect }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(planet);

  const handleToggleFavorite = (e) => {
    e.stopPropagation();
    toggleFavorite(planet);
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onSelect(planet)}
      className={`bg-black/80 backdrop-blur-sm border border-gray-800 rounded-lg p-4 hover:border-white hover:bg-black/90 transition-all cursor-pointer shadow-lg relative ${isHovered ? 'shadow-[0_0_15px_5px_rgba(255,255,255,0.2)]' : ''}`}
    >
      {/* Favorite Toggle Button */}
      <button
        onClick={handleToggleFavorite}
        className="absolute top-2 right-2 p-1 rounded-full hover:bg-gray-700/50 transition"
        aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
      >
        <svg
          className={`h-5 w-5 ${favorite ? 'text-red-400 fill-current' : 'text-gray-400'}`}
          viewBox="0 0 24 24"
          fill={favorite ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth={2}
        >
          <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </button>

      <h3 className="text-lg font-semibold text-white mb-2 pr-8">
        {planet.englishName || planet.name}
      </h3>
      <p className="text-sm text-gray-300 mb-1">
        <span className="font-medium text-white">Type:</span> {planet.bodyType}
      </p>
      <p className="text-sm text-gray-300">
        <span className="font-medium text-white">Gravity:</span> {planet.gravity ? `${planet.gravity} m/s²` : 'N/A'}
      </p>
    </div>
  );
};

export default PlanetCard;