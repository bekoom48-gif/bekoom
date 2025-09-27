import React from 'react';
import ceo from './images/bekzod.png';
import cmo from './images/mike.jpg';
import ads from './images/alex.jpg';

const Team: React.FC = () => {
  const teamMembers = [
    {
      name: 'Bekzod',
      role: 'CEO & Pinterest Strategist',
      image: ceo,
      description: 'Leads the vision and strategy behind Bekoom, with a passion for building scalable ecommerce growth.'
    },
    {
      name: 'Mike Rodriguez',
      role: 'Creative Director',
      image: cmo,
      description: 'Drives creative direction and ensures every campaign is visually engaging and impactful.'
    },
    {
      name: 'Alex Thompson',
      role: 'Email Marketing Lead',
      image: ads,
      description: 'Specializes in crafting personalized email campaigns that strengthen brand-customer relationships.'
    }
  ];

  return (
    <section id="team" className="py-20 px-6 bg-black">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-white">
            Meet Our <span className="text-green-500">Team</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            The people driving growth and creativity at Bekoom
          </p>
        </div>

        {/* Team grid */}
        <div className="grid md:grid-cols-3 gap-12">
          {teamMembers.map((member, index) => (
            <div key={index} className="text-center">
              {/* Picture (large, clear, rounded, no border) */}
              <div className="w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="text-2xl font-bold mb-2 text-white">
                {member.name}
              </h3>
              <p className="text-green-500 mb-4">{member.role}</p>
              <p className="text-gray-400 text-base">
                {member.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
