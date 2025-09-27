import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

interface HeroProps {
  setCurrentPage: (page: string) => void;
}

const Hero: React.FC<HeroProps> = ({ setCurrentPage }) => {
  // Smooth scroll to #case-studies
  const scrollToCaseStudies = () => {
    const section = document.getElementById('case-studies');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="pt-24 pb-16 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-in-left mt-10">
            <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight animate-fade-in-up">
              ELITE AGENCY
              <br />
              <span className="text-green-400 animate-pulse-green">PINTEREST ADS</span>
              <br />
              FOR A FRACTION OF
              <br />
              THE <span className="text-green-300">COST</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed animate-fade-in-up-delay">
              We help ecommerce brands scale to 6-7 figures with Pinterest ads and email marketing. 
              Get more qualified traffic and higher ROI than traditional agencies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up-delay-2">
              {/* Book a Call Button */}
              <button 
                onClick={() => setCurrentPage('booking')}
                className="bg-green-500 hover:bg-green-600 text-black font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-500/25 flex items-center justify-center gap-2 group"
              >
                Book a Call 
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>

              {/* See Our Results Button */}
              <button 
                onClick={scrollToCaseStudies}
                className="border-2 border-green-500 text-green-500 hover:bg-green-500 hover:text-black font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-500/25 flex items-center justify-center gap-2 group"
              >
                See Our Results 
                <Play className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
              </button>
            </div>
          </div>
          
          <div className="relative animate-slide-in-right">
            <div className="bg-gradient-to-br from-green-900/20 to-green-600/10 rounded-3xl p-8 border border-green-500/20 hover:border-green-500/40 transition-all duration-500 hover:scale-105">
              <div className="bg-gray-900 rounded-2xl p-6 mb-4 hover:bg-gray-800 transition-colors duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
                </div>
                <div className="text-green-400 text-sm mb-2">Pinterest Ads Dashboard</div>
                <div className="text-2xl font-bold mb-1 animate-count-up">$127K Revenue</div>
                <div className="text-green-300 text-sm animate-bounce-subtle">↑ 340% vs last month</div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-900/50 rounded-xl p-4 hover:bg-gray-800/50 transition-colors duration-300 hover:scale-105">
                  <div className="text-green-400 text-sm">ROAS</div>
                  <div className="text-xl font-bold animate-count-up">4.2x</div>
                </div>
                <div className="bg-gray-900/50 rounded-xl p-4 hover:bg-gray-800/50 transition-colors duration-300 hover:scale-105">
                  <div className="text-green-400 text-sm">CTR</div>
                  <div className="text-xl font-bold animate-count-up">2.8%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
