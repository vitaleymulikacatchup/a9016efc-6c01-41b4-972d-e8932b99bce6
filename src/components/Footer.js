import React from 'react';
import { Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="container-custom py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">S</span>
              </div>
              <span className="text-xl font-bold text-gray-900">Sargas</span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              AI-powered web and mobile development solutions delivered in 12 weeks.
            </p>
          </div>

          {/* Menu */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Menu</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#case-studies" className="text-gray-600 hover:text-gray-900">Case Studies</a></li>
              <li><a href="#blog" className="text-gray-600 hover:text-gray-900">Blog</a></li>
              <li><a href="#contacts" className="text-gray-600 hover:text-gray-900">Contacts</a></li>
              <li><a href="#about" className="text-gray-600 hover:text-gray-900">About Us</a></li>
              <li><a href="#faq" className="text-gray-600 hover:text-gray-900">FAQ</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Services</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#web-dev" className="text-gray-600 hover:text-gray-900">Web Development</a></li>
              <li><a href="#mobile-dev" className="text-gray-600 hover:text-gray-900">Mobile Development</a></li>
              <li><a href="#support" className="text-gray-600 hover:text-gray-900">Support and Maintenance</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-4 mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 text-sm font-bold">📧</span>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Feel free to drop us a note:</div>
                  <div className="text-blue-600 font-medium text-sm">contact@sargas.io</div>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <a href="#" className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
                <Linkedin className="w-4 h-4 text-gray-600" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-xs">S</span>
            </div>
            <span className="text-gray-600 text-sm">© 2024 Sargas. All rights reserved.</span>
          </div>
          
          <div className="flex items-center space-x-6 text-sm">
            <a href="#privacy" className="text-gray-600 hover:text-gray-900">Privacy Policy</a>
            <a href="#terms" className="text-gray-600 hover:text-gray-900">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;