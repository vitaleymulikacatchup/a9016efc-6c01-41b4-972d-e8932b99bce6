import React from 'react';
import { ExternalLink } from 'lucide-react';

const CaseStudies = () => {
  return (
    <section className="bg-white section-padding">
      <div className="container-custom">
        <div className="mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Case Studies
          </h2>
        </div>

        {/* Featured Case Study */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl overflow-hidden shadow-custom">
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Left Content */}
            <div className="p-8 lg:p-12 text-white space-y-6">
              <div className="space-y-4">
                <h3 className="text-2xl lg:text-3xl font-bold">Dias</h3>
                <p className="text-blue-100 leading-relaxed">
                  A comprehensive healthcare platform that connects patients with medical professionals, 
                  featuring AI-powered symptom analysis and appointment scheduling.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
                    React
                  </div>
                  <div className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
                    Node.js
                  </div>
                  <div className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
                    AI/ML
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div>
                    <div className="text-2xl font-bold">$2,500</div>
                    <div className="text-blue-100 text-sm">Project Value</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">12w</div>
                    <div className="text-blue-100 text-sm">Delivery Time</div>
                  </div>
                </div>
              </div>
              
              <button className="flex items-center space-x-2 bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                <span>View Case Study</span>
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>

            {/* Right Content - Screenshot */}
            <div className="relative bg-gradient-to-br from-blue-400 to-blue-500 p-8 lg:p-12 flex items-center justify-center">
              <div className="bg-white rounded-lg shadow-2xl p-4 max-w-sm w-full">
                <img 
                  src="/images/dias-case-study.png" 
                  alt="Dias Healthcare Platform" 
                  className="w-full h-auto rounded"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;