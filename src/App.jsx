import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { AudioProvider } from './context/AudioContext';
import Navbar from './components/Navbar';
import MiniPlayer from './components/MiniPlayer';
import Home from './pages/Home';
import SurahPage from './pages/SurahPage';
import Bookmarks from './pages/Bookmarks';
import Progress from './pages/Progress';
import Tafsir from './pages/Tafsir';
import { AnimatePresence } from 'framer-motion';

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/surah/:id" element={<SurahPage />} />
        <Route path="/bookmarks" element={<Bookmarks />} />
        <Route path="/tafsir" element={<Tafsir />} />
        <Route path="/progress" element={<Progress />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <AppProvider>
      <Router>
        <AudioProvider>
          <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors duration-500 font-sans islamic-pattern">
            <Navbar />
            <main className="pt-32 pb-20">
              <AnimatedRoutes />
            </main>
            <MiniPlayer />
          </div>
        </AudioProvider>
      </Router>
    </AppProvider>
  );
}

export default App;
