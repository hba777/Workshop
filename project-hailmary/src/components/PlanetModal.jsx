// src/components/PlanetModal.jsx
import { useState } from 'react';
import { useFavorites } from '../context/FavoritesContext.jsx';

const PlanetModal = ({ planet, onClose, onAnalyze }) => {
  if (!planet) return null;

  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(planet);

  const handleToggleFavorite = () => {
    toggleFavorite(planet);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-black/90 backdrop-blur-sm border border-gray-800 rounded-lg p-6 w-full max-w-md text-white">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-white hover:text-gray-300 transition"
        >
          ×
        </button>
        <div className="flex items-start justify-between mb-4">
          <h2 className="text-xl font-bold text-white">
            {planet.englishName || planet.name}
          </h2>
          <button
            onClick={handleToggleFavorite}
            className="p-1 rounded-full hover:bg-gray-700/50 transition"
            aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <svg
              className={`h-6 w-6 ${favorite ? 'text-red-400 fill-current' : 'text-gray-400'}`}
              viewBox="0 0 24 24"
              fill={favorite ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth={2}
            >
              <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>
        <div className="space-y-3">
          <p className="text-sm text-gray-300">
            <span className="font-medium text-white">Body Type:</span> {planet.bodyType}
          </p>
          <p className="text-sm text-gray-300">
            <span className="font-medium text-white">Gravity:</span> {planet.gravity ? `${planet.gravity} m/s²` : 'N/A'}
          </p>
          <p className="text-sm text-gray-300">
            <span className="font-medium text-white">Density:</span> {planet.density ? `${planet.density} g/cm³` : 'N/A'}
          </p>
          <p className="text-sm text-gray-300">
            <span className="font-medium text-white">Mass:</span> {planet.mass ? `${planet.mass.massValue} × 10<sup>${planet.mass.massExponent}</sup> kg` : 'N/A'}
          </p>
          <p className="text-sm text-gray-300">
            <span className="font-medium text-white">Temperature:</span> {planet.avgTemp ? `${planet.avgTemp} K` : 'N/A'}
          </p>
          <p className="text-sm text-gray-300">
            <span className="font-medium text-white">Orbital Period:</span> {planet.sideralOrbit ? `${planet.sideralOrbit} days` : 'N/A'}
          </p>
        </div>
        {onAnalyze && (
          <button
            onClick={onAnalyze}
            className="w-full bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded transition"
          >
            Analyze for Mission
          </button>
        )}
      </div>
    </div>
  );
};

export default PlanetModal;