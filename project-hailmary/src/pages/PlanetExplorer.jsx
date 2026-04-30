// src/pages/PlanetExplorer.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchPlanetsWithFetch, fetchPlanetsWithAxios } from '../services/api';
import SearchBar from '../components/SearchBar';
import PlanetCard from '../components/PlanetCard';
import PlanetModal from '../components/PlanetModal';

const PlanetExplorer = () => {
  const [planets, setPlanets] = useState([]);
  const [filteredPlanets, setFilteredPlanets] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlanet, setSelectedPlanet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();

  const ITEMS_PER_PAGE = 20;

  // Fetch planets on component load using fetch API (as required)
  useEffect(() => {
    const loadPlanets = async () => {
      setLoading(true);
      setError(null);
      try {
        // Using fetch API
        const data = await fetchPlanetsWithFetch();
        setPlanets(data);
        setFilteredPlanets(data);
      } catch (err) {
        setError('Signal Lost: Failed to fetch planet data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadPlanets();
  }, []);

  // Filter planets based on search query
  useEffect(() => {
    if (!searchQuery) {
      setFilteredPlanets(planets);
    } else {
      const filtered = planets.filter(planet =>
        (planet.englishName || planet.name)
          .toLowerCase()
          .includes(searchQuery.toLowerCase())
      );
      setFilteredPlanets(filtered);
    }
    // Reset to page 1 when search query changes
    setCurrentPage(1);
  }, [searchQuery, planets]);

  // Calculate pagination
  const totalPages = Math.ceil(filteredPlanets.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedPlanets = filteredPlanets.slice(startIndex, endIndex);

  // Navigation handlers
  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const goToPrevious = () => {
    goToPage(currentPage - 1);
  };

  const goToNext = () => {
    goToPage(currentPage + 1);
  };

  return (
    <div className="min-h-screen bg-black/80 pb-12">
      {/* Header */}
      <header className="bg-black/60 px-4 py-6 border-b border-gray-800">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-3xl font-bold text-white mb-2">
            Planet Explorer
          </h1>
          <p className="text-gray-300">
            Discover celestial bodies in our solar system and beyond
          </p>
        </div>
      </header>

      {/* Error Message */}
      {error && (
        <div className="max-w-7xl mx-auto px-4 py-4 text-center text-red-300 bg-black/80 rounded-lg">
          {error}
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Search Bar */}
        <SearchBar onSearch={setSearchQuery} />

        {/* Planets Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {loading ? (
            // Loading Spinner
            <div className="col-span-4 flex flex-col items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
              <p className="mt-3 text-gray-300">Scanning the cosmos...</p>
            </div>
          ) : filteredPlanets.length === 0 ? (
            // No Results
            <div className="col-span-4 text-center py-12">
              <p className="text-gray-300">No planets match your search</p>
            </div>
          ) : (
            // Planet Cards
            paginatedPlanets.map((planet) => (
              <PlanetCard
                key={planet.id || planet.name}
                planet={planet}
                onSelect={setSelectedPlanet}
              />
            ))
          )}
        </div>

        {/* Pagination Controls */}
        {!loading && filteredPlanets.length > 0 && totalPages > 1 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 px-4">
            {/* Page Info */}
            <div className="text-gray-300 text-sm">
              Showing {startIndex + 1}–{Math.min(endIndex, filteredPlanets.length)} of {filteredPlanets.length} planets
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={goToPrevious}
                disabled={currentPage === 1}
                className="px-4 py-2 bg-gray-800 text-white rounded-lg border border-gray-700 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-gray-800 transition-colors"
              >
                Previous
              </button>

              {/* Page Numbers */}
              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                  // Show first page, last page, current page, and pages around current
                  const showPage =
                    page === 1 ||
                    page === totalPages ||
                    Math.abs(page - currentPage) <= 1;

                  // Show ellipsis for gaps
                  const showEllipsisBefore =
                    page > 1 && Math.abs(page - currentPage) > 1 && page < currentPage;
                  const showEllipsisAfter =
                    page < totalPages && Math.abs(page - currentPage) > 1 && page > currentPage;

                  if (!showPage && !showEllipsisBefore && !showEllipsisAfter) {
                    return null;
                  }

                  return (
                    //Shorthand Fragment (<> </>)
                    <React.Fragment key={page}>
                      {showEllipsisBefore && (
                        <span className="px-2 text-gray-500">...</span>
                      )}
                      {showPage && (
                        <button
                          onClick={() => goToPage(page)}
                          className={`w-10 h-10 rounded-lg border transition-colors ${
                            page === currentPage
                              ? 'bg-white text-black border-white font-semibold'
                              : 'bg-gray-800 text-white border-gray-700 hover:bg-gray-700'
                          }`}
                        >
                          {page}
                        </button>
                      )}
                      {showEllipsisAfter && (
                        <span className="px-2 text-gray-500">...</span>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

              <button
                onClick={goToNext}
                disabled={currentPage === totalPages}
                className="px-4 py-2 bg-gray-800 text-white rounded-lg border border-gray-700 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-gray-800 transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Planet Modal */}
      <PlanetModal
        planet={selectedPlanet}
        onClose={() => setSelectedPlanet(null)}
        onAnalyze={() => {
          // Navigate to mission control with selected planet
          // Store in localStorage for persistence across page refresh
          localStorage.setItem('selectedPlanet', JSON.stringify(selectedPlanet));
          // Navigate to mission control page
          navigate('/mission');
        }}
      />
    </div>
  );
};

export default PlanetExplorer;