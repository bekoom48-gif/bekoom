import React from 'react';
import { CheckCircle, Calendar, Star } from 'lucide-react';
import Navigation from './Navigation';

interface BookingPageProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

const BookingPage: React.FC<BookingPageProps> = ({ currentPage, setCurrentPage }) => {
  const benefits = [
    {
      title: 'Pinterest Ads Audit',
      description: 'Complete analysis of your current Pinterest presence and advertising opportunities'
    },
    {
      title: 'Custom Growth Strategy',
      description: 'Tailored roadmap to scale your business with Pinterest ads and email marketing'
    },
    {
      title: 'Revenue Projections',
      description: 'Realistic forecasts based on your industry and current performance'
    },
    {
      title: 'Actionable Next Steps',
      description: 'Immediate tactics you can implement to start seeing results'
    }
  ];

  const testimonials = [
    {
      text: 'Bekoom helped us scale from $80K to $2.1M in annual revenue. Their Pinterest strategy is unmatched!',
      author: 'Sarah Johnson',
      company: 'Founder, Blush Home Decor'
    },
    {
      text: 'Finally found an agency that understands Pinterest. Our ROAS went from 2.1x to 4.8x in 3 months.',
      author: 'Michael Torres',
      company: 'CEO, Fashion Forward'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />

      <div className="pt-24 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16 animate-fade-in-up">
            <h1 className="text-5xl font-bold mb-6 mt-8">
              Ready to <span className="text-green-400">Scale Your Business?</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Book a free strategy call and discover how we can help you achieve 3–5x ROAS with Pinterest ads and email marketing
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Benefits + Testimonials */}
            <div className="animate-slide-in-left">
              <h2 className="text-3xl font-bold mb-8">What You'll Get On This Call:</h2>
              <div className="space-y-6">
                {benefits.map((benefit, index) => (
                  <div 
                    key={index}
                    className="flex items-start gap-4 group animate-fade-in-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300">
                      <CheckCircle className="w-5 h-5 text-black" />
                    </div>
                    <div>
                      <h3 className="font-bold mb-2 group-hover:text-green-400 transition-colors duration-300">{benefit.title}</h3>
                      <p className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12">
                <h3 className="text-2xl font-bold mb-6 animate-fade-in-up">What Our Clients Say:</h3>
                <div className="space-y-6">
                  {testimonials.map((testimonial, index) => (
                    <div 
                      key={index}
                      className="bg-gray-900/50 rounded-2xl p-6 border border-gray-800 hover:border-green-500/50 transition-all duration-500 hover:scale-105 hover:shadow-lg hover:shadow-green-500/10 group animate-fade-in-up"
                      style={{ animationDelay: `${index * 0.2}s` }}
                    >
                      <div className="flex items-center gap-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 text-yellow-400 fill-current group-hover:scale-110 transition-transform duration-300" />
                        ))}
                      </div>
                      <p className="text-gray-300 mb-4 group-hover:text-gray-200 transition-colors duration-300">
                        "{testimonial.text}"
                      </p>
                      <div className="text-sm">
                        <div className="font-bold group-hover:text-green-400 transition-colors duration-300">{testimonial.author}</div>
                        <div className="text-gray-400">{testimonial.company}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Calendly Embed */}
            <div className="bg-gray-900/50 rounded-3xl p-8 border border-gray-800 h-fit hover:border-green-500/30 transition-all duration-500 animate-slide-in-right">
              <div className="text-center mb-8">
                <Calendar className="w-16 h-16 text-green-400 mx-auto mb-4 hover:rotate-12 transition-transform duration-300" />
                <h3 className="text-2xl font-bold mb-2">Schedule Your Free Call</h3>
                <p className="text-gray-300">Choose a time that works for you</p>
              </div>

              {/* Calendly Inline Embed */}
              <div className="bg-gray-800 rounded-2xl p-4 text-center">
                <iframe
                  src="https://calendly.com/bekoom48/30min?embed_domain=yourdomain.com&embed_type=Inline"
                  width="100%"
                  height="600"
                  frameBorder="0"
                  className="rounded-lg"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
