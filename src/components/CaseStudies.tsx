import React, { useState } from 'react';
import firstin from './images/firstin.jpg';
import firstout from './images/firstout.jpg';
import secondin from './images/secondin.jpg';
import secondout from './images/secondout.jpg';
import thirdin from './images/thirdin.jpg';
import thirdout from './images/thirdout.jpg';

const CaseStudies: React.FC = () => {
  const [selectedStudy, setSelectedStudy] = useState<any | null>(null);

  const caseStudies = [
    {
      company: 'Home Decor Brand',
      industry: 'Pinterest Ads + Email Marketing',
      image: firstout, // outside card
      modalImage: firstin, // inside modal
      metrics: [
        { value: '340%', label: 'Revenue Growth' },
        { value: '4.8x', label: 'ROAS' },
        { value: '$2.1M', label: 'Annual Revenue' }
      ],
      description: 'Scaled from $50K to $2.1M annual revenue in 18 months using Pinterest ads and strategic email marketing.',
      details: `We designed a tailored funnel, improved creatives, and automated emails that turned one-time buyers into repeat customers. 
      By focusing on seasonal offers and personalizing campaigns, we achieved a significant boost in engagement and customer lifetime value.`
    },
    {
      company: 'Gym & Fitness Brand',
      industry: 'Pinterest Ads Campaign',
      image: secondout,
      modalImage: secondin,
      metrics: [
        { value: '220%', label: 'Leads Growth' },
        { value: '3.5x', label: 'ROAS' },
        { value: '$1.3M', label: 'Revenue Generated' }
      ],
      description: 'Scaled gym supplement sales and fitness memberships with high-converting Pinterest creatives.',
      details: `We focused on visual storytelling that showcased body transformation journeys. 
      Our ad creatives were paired with optimized landing pages, leading to high engagement and sustainable conversions for both memberships and product sales.`
    },
    {
      company: 'Jewelry Brand',
      industry: 'Pinterest Ads + Email',
      image: thirdout,
      modalImage: thirdin,
      metrics: [
        { value: '280%', label: 'Traffic Increase' },
        { value: '4.1x', label: 'ROAS' },
        { value: '$950K', label: 'Revenue Generated' }
      ],
      description: 'Generated $950K in revenue with Pinterest ads paired with luxury-focused email campaigns.',
      details: `Our campaigns positioned the jewelry brand as premium. 
      We used storytelling emails, high-quality visuals, and carefully timed promotions that resonated with aspirational buyers, creating strong brand loyalty and repeat sales.`
    }
  ];

  return (
    <section id="case-studies" className="py-16 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Case <span className="text-green-600">Studies</span>
          </h2>
          <p className="text-lg text-green-600 max-w-2xl mx-auto">
           See how we've helped ecommerce brands scale their revenue
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <div 
              key={index}
              onClick={() => setSelectedStudy(study)}
              className="bg-white rounded-3xl shadow-md hover:shadow-xl transition-all duration-500 cursor-pointer group overflow-hidden"
            >
              {/* Image (outside) */}
              <img src={study.image} alt={study.company} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"/>
              
              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{study.company}</h3>
                <p className="text-sm text-gray-500 mb-4">{study.industry}</p>
                
                <div className="grid grid-cols-3 gap-4 mb-4">
                  {study.metrics.map((metric, i) => (
                    <div key={i} className="text-center">
                      <div className="text-green-600 font-bold text-lg">{metric.value}</div>
                      <div className="text-xs text-gray-500">{metric.label}</div>
                    </div>
                  ))}
                </div>

                <p className="text-gray-600 text-sm mb-4">{study.description}</p>

                <button 
                  onClick={(e) => { e.stopPropagation(); setSelectedStudy(study); }}
                  className="text-green-600 font-semibold hover:underline"
                >
                  Learn More →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedStudy && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-6">
          <div className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-lg relative animate-fade-in-up">
            
            {/* Close button */}
            <button 
              className="absolute top-3 right-3 text-gray-600 hover:text-black text-2xl font-bold"
              onClick={() => setSelectedStudy(null)}
            >
              ×
            </button>

            {/* Image (inside) */}
            <img src={selectedStudy.modalImage} alt={selectedStudy.company} className="w-full h-64 object-cover"/>
            
            {/* Content */}
            <div className="p-6">
              <h3 className="text-2xl font-bold mb-2">{selectedStudy.company}</h3>
              <p className="text-green-600 mb-4">{selectedStudy.industry}</p>
              <p className="text-gray-700 mb-4 whitespace-pre-line">{selectedStudy.details}</p>
              
              <div className="grid grid-cols-3 gap-4 mb-6">
                {selectedStudy.metrics.map((metric: any, i: number) => (
                  <div key={i} className="text-center">
                    <div className="text-green-600 font-bold text-lg">{metric.value}</div>
                    <div className="text-xs text-gray-500">{metric.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default CaseStudies;
