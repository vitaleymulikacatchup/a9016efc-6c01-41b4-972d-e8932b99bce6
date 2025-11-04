import React from 'react';
import { ExternalLink } from 'lucide-react';

const Hero = () => {
  const technologies = [
    { name: 'React', color: 'bg-blue-100 text-blue-800' },
    { name: 'Node.js', color: 'bg-green-100 text-green-800' },
    { name: 'Python', color: 'bg-yellow-100 text-yellow-800' },
    { name: 'PostgreSQL', color: 'bg-blue-100 text-blue-800' },
    { name: 'MongoDB', color: 'bg-green-100 text-green-800' },
    { name: 'MySQL', color: 'bg-blue-100 text-blue-800' },
    { name: 'Nginx', color: 'bg-green-100 text-green-800' },
    { name: 'Redis', color: 'bg-red-100 text-red-800' },
    { name: 'TypeScript', color: 'bg-blue-100 text-blue-800' },
    { name: 'JavaScript', color: 'bg-yellow-100 text-yellow-800' }
  ];

  return (
    <section className="bg-gradient-to-br from-gray-50 to-gray-100 section-padding">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                <span className="text-gradient">AI-powered</span>
                <br />
                <span className="text-gray-900">web and mobile</span>
                <br />
                <span className="text-gradient">in 12 weeks</span>
              </h1>
              
              <div className="flex items-center space-x-2 text-gray-600">
                <span className="font-medium">Powered by</span>
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                    <div className="w-2 h-2 bg-red-300 rounded-full"></div>
                  </div>
                  <span className="font-semibold text-gray-900">n8n</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-primary">
                Start Discovery
              </button>
              <button className="btn-secondary flex items-center space-x-2">
                <ExternalLink className="w-4 h-4" />
                <span>Portfolio Showcase</span>
              </button>
            </div>

            {/* Technology Tags */}
            <div className="space-y-4">
              <p className="text-gray-600 font-medium">We use only modern technologies:</p>
              <div className="flex flex-wrap gap-2">
                {technologies.map((tech, index) => (
                  <span 
                    key={index}
                    className={`px-3 py-1 rounded-full text-sm font-medium ${tech.color}`}
                  >
                    #{tech.name.toLowerCase()}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Content - 3D Illustration */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-80 h-80 lg:w-96 lg:h-96">
              <img 
                src="/images/hero-3d-illustration.png" 
                alt="3D Abstract Illustration" 
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;