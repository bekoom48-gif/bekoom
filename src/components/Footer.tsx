import React from 'react';

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

const Footer: React.FC<FooterProps> = ({ setCurrentPage }) => {
  return (
    <footer className="py-12 px-6 border-t border-gray-800">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 animate-fade-in-up">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center hover:scale-110 transition-transform duration-300">
                <span className="text-black font-bold text-lg">B</span>
              </div>
              <span className="text-2xl font-bold">Bekoom</span>
            </div>
            <p className="text-gray-300 mb-4">
              Scale your ecommerce business with Pinterest ads and email marketing that actually converts.
            </p>
            <button 
              onClick={() => setCurrentPage('booking')}
              className="bg-green-500 hover:bg-green-600 text-black font-semibold px-6 py-3 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-500/25"
            >
              Partner With Us
            </button>
          </div>
          
          <div className="animate-fade-in-up-delay">
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#services" className="hover:text-green-400 transition-colors duration-300 hover:translate-x-1 inline-block">Pinterest Ads</a></li>
              <li><a href="#services" className="hover:text-green-400 transition-colors duration-300 hover:translate-x-1 inline-block">Email Marketing</a></li>
              <li><a href="#services" className="hover:text-green-400 transition-colors duration-300 hover:translate-x-1 inline-block">Conversion Optimization</a></li>
            </ul>
          </div>
          
          <div className="animate-fade-in-up-delay-2">
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#about" className="hover:text-green-400 transition-colors duration-300 hover:translate-x-1 inline-block">About Us</a></li>
              <li><a href="#case-studies" className="hover:text-green-400 transition-colors duration-300 hover:translate-x-1 inline-block">Case Studies</a></li>
              <li><a href="#team" className="hover:text-green-400 transition-colors duration-300 hover:translate-x-1 inline-block">Team</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 animate-fade-in-up-delay-3">
          <p>&copy; 2025 Bekoom Agency. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;