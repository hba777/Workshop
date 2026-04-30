// src/pages/ToVisit.jsx
import { useNavigate } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext.jsx';
import PlanetCard from '../components/PlanetCard.jsx';

const ToVisit = () => {
  const { favorites } = useFavorites();
  const navigate = useNavigate();

  const handleSelectPlanet = (planet) => {
    localStorage.setItem('selectedPlanet', JSON.stringify(planet));
    navigate('/mission');
  };

  return (
    <div className="min-h-screen bg-black pb-12">
      {/* Header */}
      <header className="bg-black/80 backdrop-blur-sm px-4 py-6 border-b border-gray-800">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-3xl font-bold text-white mb-2">
            To Visit
          </h1>
          <p className="text-gray-300">
            Your favorite planets for future exploration
          </p>
          <div className="mt-4">
            <a href="/" className="text-white hover:text-gray-300 transition">
              ← Back to Planet Explorer
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {favorites.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {favorites.map((planet) => (
              <PlanetCard
                key={planet.id || planet.name}
                planet={planet}
                onSelect={handleSelectPlanet}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-300 mb-4">No favorite planets yet.</p>
            <a href="/" className="text-white hover:text-gray-300 underline">
              ← Go to Planet Explorer to add favorites
            </a>
          </div>
        )}
      </main>
    </div>
  );
};

export default ToVisit;
