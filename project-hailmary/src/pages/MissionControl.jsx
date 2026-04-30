// src/pages/MissionControl.jsx
import { useState, useEffect, useMemo } from 'react';
import { useFavorites } from '../context/FavoritesContext.jsx';

const MissionControl = () => {
  const [planet, setPlanet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { favorites } = useFavorites();

  // Load selected planet from localStorage (shared state from PlanetExplorer)
  useEffect(() => {
    const loadPlanet = () => {
      setLoading(true);
      setError(null);
      try {
        const storedPlanet = localStorage.getItem('selectedPlanet');
        if (storedPlanet) {
          setPlanet(JSON.parse(storedPlanet));
        } else {
          setError('No planet selected. Please go back to Planet Explorer and select a planet.');
        }
      } catch (err) {
        setError('Failed to load planet data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadPlanet();
  }, []);

  // No longer needed - using To Visit page for favorites

  // Calculate survival score using useMemo for optimization
  const survivalScore = useMemo(() => {
    if (!planet) return 0;

    // Base score on gravity (ideal gravity for humans is around 9.8 m/s²)
    const gravityScore = planet.gravity
      ? Math.max(0, 100 - Math.abs(planet.gravity - 9.8) * 10)
      : 50;

    // Temperature score (if available) - ideal range 273-310 K (0°C to 37°C)
    const tempScore = planet.avgTemp
      ? Math.max(0, 100 - Math.abs(planet.avgTemp - 293) * 0.5)
      : 70; // Default if no temperature data

    // Random factor for simulation fun (between -10 and 10)
    const randomFactor = Math.random() * 20 - 10;

    // Combined score (weighted average)
    let totalScore = (gravityScore * 0.4) + (tempScore * 0.4) + (50 + randomFactor * 0.2);
    
    // Ensure score is between 0 and 100
    totalScore = Math.max(0, Math.min(100, totalScore));

    return Math.round(totalScore);
  }, [planet]);

  // Determine survival status based on score
  const getSurvivalStatus = (score) => {
    if (score >= 80) return { text: 'AMAZE AMAZE AMAZE', color: 'text-green-400' };
    if (score >= 60) return { text: 'Rocky Unsure', color: 'text-yellow-400' };
    if (score >= 40) return { text: 'ABORT ABORT ABORT', color: 'text-orange-400' };
    return { text: 'Poor Survival Prospects', color: 'text-red-400' };
  };

  const survivalStatus = getSurvivalStatus(survivalScore);

  return (
    <div className="min-h-screen bg-black/80 pb-12">
      {/* Header */}
      <header className="bg-black/80 backdrop-blur-sm px-4 py-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-3xl font-bold text-white mb-2">
            Mission Control
          </h1>
          <p className="text-gray-300">
            Analyze planetary conditions for survival potential
          </p>
          <div className="mt-4">
            <a href="/" className="text-white hover:text-gray-300 transition">
              ← Back to Planet Explorer
            </a>
          </div>
        </div>
      </header>

      {/* Error Message */}
      {error && (
        <div className="max-w-7xl mx-auto px-4 py-4 text-center text-red-300 bg-black/80 rounded-lg">
          {error}
        </div>
      )}

      {/* Loading State */}
      {loading && !planet && !error && (
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-gray-300">Initializing mission systems...</p>
        </div>
      )}

      {/* Main Content */}
      {!loading && planet && (
        <main className="max-w-7xl mx-auto px-4 py-8">
          {/* Planet Info */}
          <div className="bg-black/80 backdrop-blur-sm border border-gray-800 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-bold text-white mb-4">
              {planet.englishName || planet.name} Analysis
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm text-gray-300">
                  <span className="font-medium text-white">Body Type:</span> {planet.bodyType}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-300">
                  <span className="font-medium text-white">Gravity:</span> {planet.gravity ? `${planet.gravity} m/s²` : 'N/A'}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-300">
                  <span className="font-medium text-white">Density:</span> {planet.density ? `${planet.density} g/cm³` : 'N/A'}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-300">
                  <span className="font-medium text-white">Mass:</span> {planet.mass ? `${planet.mass.massValue} × 10${planet.mass.massExponent} kg` : 'N/A'}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-300">
                  <span className="font-medium text-white">Temperature:</span> {planet.avgTemp ? `${planet.avgTemp} K` : 'N/A'}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-300">
                  <span className="font-medium text-white">Orbital Period:</span> {planet.sideralOrbit ? `${planet.sideralOrbit} days` : 'N/A'}
                </p>
              </div>
            </div>
          </div>

          {/* Survival Score */}
          <div className="bg-black/80 backdrop-blur-sm border border-gray-800 rounded-lg p-6 text-center">
            <h2 className="text-xl font-bold text-white mb-4">
              Survival Score
            </h2>
            <div className="flex flex-col items-center">
              <div className="w-full max-w-xs">
                <div className="bg-gray-800 rounded-full h-4 mb-2">
                  <div
                    className={`h-4 rounded-full transition-all duration-1000 ease-out`}
                    style={{
                      width: `${survivalScore}%`,
                      background: 'linear-gradient(90deg, #310A31 0%, #D4418E 50%, #FCE4EC 100%)'
                    }}
                  ></div>
                </div>
                <p className="text-3xl font-bold text-white mb-2">
                  {survivalScore}%
                </p>
                <p className={`text-lg font-medium ${survivalStatus.color}`}>
                  {survivalStatus.text}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-gray-300">
              Score based on gravity compatibility, temperature suitability, and simulation factors
            </p>
          </div>
        </main>
      )}

      {!loading && !planet && !error && (
        <div className="text-center py-12">
          <p className="text-gray-300 mb-4">No planet selected. Please go to Planet Explorer and select a planet.</p>
          <a href="/" className="text-white hover:text-gray-300 underline">
            ← Go to Planet Explorer
          </a>
        </div>
      )}
    </div>
  );
};

export default MissionControl;