import React from 'react';
import { CheckCircle } from 'lucide-react';

interface ComparisonProps {
  setCurrentPage: (page: string) => void;
}

const Comparison: React.FC<ComparisonProps> = ({ setCurrentPage }) => {
  const traditionalAgency = [
    'Generic strategies for everyone',
    'High monthly retainers',
    'Long setup times',
    'No dedicated account manager',
  ];

  const bekoomAgency = [
    'Custom Pinterest strategies',
    'Performance-based pricing',
    '3-day rapid deployment',
    'Dedicated account manager',
  ];

  const navigateToBooking = () => {
    setCurrentPage('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    // 🔥 py-16 → pt-16 pb-0 (removed bottom padding)
    <section className="pt-16 pb-0 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12 animate-fade-in-up">
          Not Your <span className="text-green-400">Average Agency</span>
        </h2>

        <div className="bg-gray-900/50 rounded-3xl border border-gray-800 overflow-hidden hover:border-green-500/30 transition-all duration-500 animate-fade-in-up-delay">
          <div className="grid md:grid-cols-2">
            {/* Traditional Agencies */}
            <div className="p-8 border-r border-gray-800 animate-slide-in-left text-left">
              <h3 className="text-xl font-bold mb-6 text-red-400">
                Traditional Agencies
              </h3>
              <div className="space-y-4">
                {traditionalAgency.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 hover:scale-105 transition-transform duration-300"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center hover:rotate-180 transition-transform duration-300">
                      <span className="text-white text-xs">✗</span>
                    </div>
                    <span className="text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bekoom Agency */}
            <div className="p-8 animate-slide-in-right text-left">
              <h3 className="text-xl font-bold mb-6 text-green-400">
                Bekoom Agency
              </h3>
              <div className="space-y-4">
                {bekoomAgency.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 hover:scale-105 transition-transform duration-300"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CheckCircle className="w-5 h-5 text-green-400 hover:rotate-12 transition-transform duration-300" />
                    <span className="text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="mt-8 mb-8">
          <button
            onClick={navigateToBooking}
            className="bg-green-500 hover:bg-green-600 text-black font-semibold px-8 py-3 
                       rounded-lg transition-all duration-300 hover:scale-105 
                       hover:shadow-lg hover:shadow-green-500/25"
          >
            Experience the Difference
          </button>
        </div>
      </div>
    </section>
  );
};

export default Comparison;
