import React from 'react';
import { Target, Mail, TrendingUp, CheckCircle } from 'lucide-react';

interface ServicesProps {
  setCurrentPage: (page: string) => void;
}

const Services: React.FC<ServicesProps> = ({ setCurrentPage }) => {
  const services = [
    {
      icon: Target,
      title: 'Pinterest Ads',
      description:
        'Drive high-intent traffic with Pinterest advertising. Perfect for ecommerce brands targeting female demographics aged 25-54.',
      features: ['Campaign Strategy & Setup', 'Creative Development', 'Audience Targeting'],
      color: 'from-red-500 to-red-600',
    },
    {
      icon: Mail,
      title: 'Email Marketing',
      description:
        'Build lasting relationships with your customers through strategic email campaigns that convert and retain.',
      features: ['Email Automation Setup', 'List Building Strategy', 'Campaign Management'],
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: TrendingUp,
      title: 'Conversion Optimization',
      description:
        'Maximize your ad spend effectiveness with landing page optimization and conversion rate improvement strategies.',
      features: ['Landing Page Optimization', 'A/B Testing Setup', 'Analytics & Reporting'],
      color: 'from-green-500 to-green-600',
    },
  ];

  // Navigate to booking page (scrolls to top)
  const navigateToBooking = () => {
    setCurrentPage('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="services" className="pt-16 px-6 mb-10">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-4xl font-bold mb-4">
            Our <span className="text-green-400">Services</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            We specialize in high-impact marketing strategies that drive real results for ecommerce brands
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              onClick={navigateToBooking}
              className="cursor-pointer bg-gray-900/50 rounded-3xl p-8 border border-gray-800 
                         hover:border-green-500/50 transition-all duration-500 hover:scale-105 
                         hover:shadow-xl hover:shadow-green-500/10 group animate-fade-in-up 
                         flex flex-col justify-between"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div>
                {/* Icon */}
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex 
                              items-center justify-center mb-6 group-hover:rotate-12 
                              transition-transform duration-300`}
                >
                  <service.icon className="w-8 h-8 text-white" />
                </div>

                {/* Title & Desc */}
                <h3 className="text-2xl font-bold mb-4 group-hover:text-green-400 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-300 mb-6 group-hover:text-gray-200 transition-colors duration-300">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-center gap-2 text-sm hover:text-green-300 transition-colors duration-300"
                    >
                      <CheckCircle className="w-4 h-4 text-green-400 group-hover:scale-110 transition-transform duration-300" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Learn More Link */}
              <div>
                <span
                  onClick={(e) => {
                    e.stopPropagation(); // prevent double trigger
                    navigateToBooking();
                  }}
                  className="text-green-400 hover:text-green-300 font-medium cursor-pointer"
                >
                  Learn More →
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Book a Call Button */}
        <div className="flex justify-center mt-10">
          <button
            onClick={navigateToBooking}
            className="bg-green-500 hover:bg-green-600 text-black font-semibold px-8 py-3 
                       rounded-lg transition-all duration-300 hover:scale-105 
                       hover:shadow-lg hover:shadow-green-500/25"
          >
            Book a Call
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
