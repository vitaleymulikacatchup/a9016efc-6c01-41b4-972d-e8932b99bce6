import React from 'react';
import { Globe, Package } from 'lucide-react';

const Services = () => {
  return (
    <section className="bg-gray-50 section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Explore our services
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Web Development */}
          <div className="text-center space-y-8">
            <div className="flex justify-center">
              <div className="relative">
                <img 
                  src="/images/web-development-illustration.png" 
                  alt="Web Development" 
                  className="w-64 h-64 object-contain"
                />
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-gray-900">Web Development</h3>
              <p className="text-gray-600 max-w-md mx-auto">
                Custom web applications built with modern technologies and AI-powered features.
              </p>
            </div>
          </div>

          {/* Mobile Development */}
          <div className="text-center space-y-8">
            <div className="flex justify-center">
              <div className="relative">
                <img 
                  src="/images/mobile-development-illustration.png" 
                  alt="Mobile Development" 
                  className="w-64 h-64 object-contain"
                />
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-gray-900">MOBILE DEVELOPMENT</h3>
              <p className="text-gray-600 max-w-md mx-auto">
                Native and cross-platform mobile apps with seamless user experiences.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20">
          <div className="bg-white rounded-2xl p-8 lg:p-12 text-center shadow-custom">
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">
              Get the same high-quality service for a smaller task
            </h3>
            <button className="btn-primary">
              Start Your Project
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;