import React, { useState } from 'react';

const Process: React.FC = () => {
  const [selectedProcess, setSelectedProcess] = useState('3');

  const processSteps = {
    '3': [
      { day: 'Day 1', title: 'Strategy Deep Dive', description: 'Analyze your brand, competitors, and audience to create a custom Pinterest strategy' },
      { day: 'Day 2', title: 'Campaign Setup', description: 'Create Pinterest Business account, set up conversion tracking, and build first campaigns' },
      { day: 'Day 3', title: 'Launch & Optimize', description: 'Go live with campaigns and implement initial optimization based on early data' }
    ],
    '7': [
      { day: 'Day 1-2', title: 'Strategy & Research', description: 'Deep dive into your brand, market research, and comprehensive Pinterest audit' },
      { day: 'Day 3-4', title: 'Account & Campaign Setup', description: 'Pinterest Business setup, tracking implementation, and campaign creation' },
      { day: 'Day 5-6', title: 'Creative Development', description: 'Design high-converting Pinterest pins and ad creatives' },
      { day: 'Day 7', title: 'Launch & Initial Optimization', description: 'Campaign launch with real-time monitoring and optimization' }
    ],
    '30': [
      { day: 'Week 1', title: 'Foundation & Strategy', description: 'Complete brand analysis, competitor research, and strategic planning' },
      { day: 'Week 2', title: 'Setup & Development', description: 'Account setup, tracking implementation, and creative development' },
      { day: 'Week 3', title: 'Testing & Optimization', description: 'A/B testing different creatives, audiences, and bidding strategies' },
      { day: 'Week 4', title: 'Scale & Refine', description: 'Scale winning campaigns and refine strategy for maximum ROI' }
    ]
  };

  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-4xl font-bold mb-4 text-gray-800">
            Our <span className="text-green-600">Process</span>
          </h2>
          <p className="text-lg text-gray-600">
            Choose your timeline and see exactly how we'll get you results
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-8 animate-fade-in-up-delay">
          <div className="bg-gray-100 rounded-2xl p-2 flex space-x-2 shadow-sm">
            {['3', '7', '30'].map((days) => (
              <button
                key={days}
                onClick={() => setSelectedProcess(days)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 ${
                  selectedProcess === days
                    ? 'bg-green-500 text-white shadow-md shadow-green-500/25'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-200'
                }`}
              >
                {days} Day{days !== '1' ? 's' : ''}
              </button>
            ))}
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-6">
          {processSteps[selectedProcess].map((step, index) => (
            <div 
              key={index}
              className="bg-gray-50 rounded-2xl p-6 border border-gray-200 hover:border-green-400 transition-all duration-500 hover:scale-105 hover:shadow-md hover:shadow-green-200 group animate-slide-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4">
                {/* Step number */}
                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:rotate-12 transition-transform duration-300">
                  <span className="text-white font-bold">{index + 1}</span>
                </div>

                {/* Content */}
                <div>
                  <div className="text-green-600 text-sm font-semibold mb-1 group-hover:text-green-500 transition-colors duration-300">
                    {step.day}
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-gray-800 group-hover:text-green-600 transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 group-hover:text-gray-800 transition-colors duration-300">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
