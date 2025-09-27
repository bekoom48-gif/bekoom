import React from 'react';

const FAQ: React.FC = () => {
  const faqs = [
    {
      question: 'What happens on the demo call?',
      answer: "We'll analyze your current Pinterest presence, discuss your goals, and create a custom growth strategy. The call typically lasts 30-45 minutes and you'll leave with actionable insights."
    },
    {
      question: 'Is there any cost for the consultation?',
      answer: 'No, the strategy call is completely free. We believe in providing value upfront and only work with brands that are a perfect fit for our services.'
    },
    {
      question: 'What information should I prepare?',
      answer: 'Come prepared with your monthly revenue goals, current marketing channels, and any Pinterest analytics you have access to. This helps us create a more targeted strategy.'
    }
  ];

  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-gray-900">
            FAQ About Our <span className="text-green-600">Demo Call</span>
          </h2>
        </div>

        {/* FAQ list */}
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-green-400 transition-all duration-300 hover:shadow-lg"
            >
              <h3 className="text-xl font-bold mb-3 text-gray-900 hover:text-green-600 transition-colors duration-200">
                {faq.question}
              </h3>
              <p className="text-gray-600">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
