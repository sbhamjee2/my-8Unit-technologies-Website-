import React from 'react';
import { Mail, MapPin } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img 
                src="https://customer-assets.emergentagent.com/job_c31d4049-7b42-4a9b-a456-a29692f69ac1/artifacts/mk3jkg6p_Untitled%20design%20%282%29.png" 
                alt="8unit Technologies Logo" 
                className="h-16 w-16 object-contain"
              />
              <h3 className="text-2xl font-bold text-white">8unit Technologies</h3>
            </div>
            <p className="text-gray-400 leading-relaxed mb-4">
              Delivering innovative digital solutions that help businesses grow and operate efficiently.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection('home')}
                  className="text-gray-400 hover:text-[#2563EB] transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('about')}
                  className="text-gray-400 hover:text-[#2563EB] transition-colors"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-gray-400 hover:text-[#2563EB] transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-gray-400 hover:text-[#2563EB] transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-[#2563EB] flex-shrink-0 mt-0.5" />
                <span className="text-gray-400">Pietermaritzburg, South Africa</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-5 h-5 text-[#2563EB] flex-shrink-0 mt-0.5" />
                <a
                  href="mailto:8unitechnology@gmail.com"
                  className="text-gray-400 hover:text-[#2563EB] transition-colors"
                >
                  8unitechnology@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {currentYear} 8unit Technologies. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm">
              Built with innovation and excellence
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
