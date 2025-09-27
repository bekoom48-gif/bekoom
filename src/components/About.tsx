import React from 'react';
import iphone from "../components/images/about.jpeg";

const About: React.FC = () => {
  return (
    <section id="about" className="py-16 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        
        {/* Heading (always centered) */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-1 text-gray-900">
            About Us
          </h2>
          <h3 className="text-green-600 font-medium">
            How Bekoom Agency was founded
          </h3>
        </div>

        {/* Layout Grid */}
        <div className="grid lg:grid-cols-2 lg:gap-10 gap-6 items-center">
          
          {/* Image */}
          <div className="animate-slide-in-left">
            <img 
              src={iphone} 
              alt="Bekoom" 
              className="rounded-2xl shadow-md w-full h-auto object-cover mb-4 lg:mb-0"
            />
          </div>

          {/* Text */}
          <div className="animate-slide-in-right text-gray-700 leading-relaxed text-base space-y-4 
                          text-center lg:text-left lg:pl-4 lg:relative lg:top-4">
            <p>
              Bekoom was founded by <span className="font-semibold">Bekzod</span>, 
              who first started out as an investor and soon decided to fully commit 
              to eCommerce and digital marketing. His curiosity and passion for 
              exploring new opportunities led him to launch the agency.
            </p>
            <p>
              He brought together a team of like-minded people who care about results, 
              creativity, and meaningful communication.
            </p>
            <p className="mb-0">
              Today, Bekoom helps eCommerce brands grow through Pinterest advertising 
              and email marketing. We focus on transparent, creative, and results-driven 
              campaigns that help businesses scale effectively.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
