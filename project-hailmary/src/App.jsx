import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import PlanetExplorer from './pages/PlanetExplorer';
import MissionControl from './pages/MissionControl';
import ToVisit from './pages/ToVisit';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black/80 text-white">
        <nav className="bg-black/80 backdrop-blur-sm px-4 py-3 border-b border-gray-800">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <Link to="/" className="text-xl font-bold text-white hover:text-gray-300 transition">
              Project Hail Mary
            </Link>
            <div className="flex space-x-4">
              <Link to="/" className="px-3 py-1 rounded text-sm hover:bg-gray-800/50 transition">
                Planet Explorer
              </Link>
              <Link to="/to-visit" className="px-3 py-1 rounded text-sm hover:bg-gray-800/50 transition">
                To Visit
              </Link>
              <Link to="/mission" className="px-3 py-1 rounded text-sm hover:bg-gray-800/50 transition">
                Mission Control
              </Link>
            </div>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<PlanetExplorer />} />
          <Route path="/to-visit" element={<ToVisit />} />
          <Route path="/mission" element={<MissionControl />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
