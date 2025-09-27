import React from 'react';
import bekoom from './images/bekoom.jpeg';

interface NavigationProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentPage, setCurrentPage }) => {
  // Reusable navigation function
  const navigateTo = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="fixed top-0 w-full bg-black/90 backdrop-blur-md z-50 border-b border-gray-800 animate-fade-in">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <div
          onClick={() => navigateTo('home')}
          className="cursor-pointer animate-slide-in-left"
        >
          <img
            src={bekoom}
            alt="Bekoom Logo"
            className="w-16 h-16 rounded-full object-cover hover:scale-110 transition-transform duration-300"
          />
        </div>

        {/* Nav Links / Buttons */}
        {currentPage === 'home' ? (
          <>
            <div className="hidden md:flex space-x-8 animate-fade-in-delay">
              <a href="#about" className="text-gray-300 hover:text-green-400 transition-colors duration-300 hover:scale-105">About</a>
              <a href="#services" className="text-gray-300 hover:text-green-400 transition-colors duration-300 hover:scale-105">Services</a>
              <a href="#case-studies" className="text-gray-300 hover:text-green-400 transition-colors duration-300 hover:scale-105">Case Studies</a>
              <a href="#team" className="text-gray-300 hover:text-green-400 transition-colors duration-300 hover:scale-105">Team</a>
            </div>
            <button
              onClick={() => navigateTo('booking')}
              className="bg-green-500 hover:bg-green-600 text-black font-semibold px-6 py-2.5 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-500/25 animate-slide-in-right"
            >
              Book a Call
            </button>
          </>
        ) : (
          <button
            onClick={() => navigateTo('home')}
            className="text-gray-300 hover:text-green-400 transition-colors duration-300 flex items-center gap-2 hover:scale-105 animate-slide-in-right"
          >
            ← Back to Home
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
