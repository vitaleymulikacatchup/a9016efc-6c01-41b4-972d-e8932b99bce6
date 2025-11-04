import React from 'react';
import { Linkedin, Github } from 'lucide-react';

const Team = () => {
  const teamMembers = [
    {
      name: 'Alex Thompson',
      role: 'Lead Developer',
      image: '/images/team-member-1.jpg',
      linkedin: '#',
      github: '#'
    },
    {
      name: 'Maria Garcia',
      role: 'UI/UX Designer',
      image: '/images/team-member-2.jpg',
      linkedin: '#',
      github: '#'
    },
    {
      name: 'David Kim',
      role: 'Full Stack Developer',
      image: '/images/team-member-3.jpg',
      linkedin: '#',
      github: '#'
    },
    {
      name: 'Sophie Wilson',
      role: 'Project Manager',
      image: '/images/team-member-4.jpg',
      linkedin: '#',
      github: '#'
    }
  ];

  return (
    <section className="bg-white section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Sargas Team
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Meet the talented professionals behind our success
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="text-center group">
              <div className="relative mb-6">
                <div className="w-48 h-48 mx-auto bg-gray-200 rounded-full overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                  <a 
                    href={member.linkedin} 
                    className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                  >
                    <Linkedin className="w-5 h-5 text-blue-600" />
                  </a>
                  <a 
                    href={member.github} 
                    className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                  >
                    <Github className="w-5 h-5 text-gray-900" />
                  </a>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{member.name}</h3>
              <p className="text-gray-600">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;