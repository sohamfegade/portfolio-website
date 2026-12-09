import React from 'react';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa';
import SFLogo from './SFLogo';

const Footer = () => {
  return (
    <footer className="bg-[#111] border-t border-[#27272a] pt-16 pb-8 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Top Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] gap-12 mb-16">

          {/* Left Column: Brand & Bio */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <SFLogo className="h-8 w-auto shrink-0" />
              <h3 className="text-2xl font-bold text-white">Soham Fegade</h3>
            </div>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-sm">
              Artificial Intelligence & Data Science Engineer
            </p>
          </div>

          {/* Middle Column: Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <div className="flex flex-col gap-4">
              <a href="#about" className="text-gray-400 hover:text-white transition-colors text-sm">About</a>
              <a href="#skills" className="text-gray-400 hover:text-white transition-colors text-sm">Skills</a>
              <a href="#projects" className="text-gray-400 hover:text-white transition-colors text-sm">Projects</a>
              <a href="#experience" className="text-gray-400 hover:text-white transition-colors text-sm">Experience</a>
              <a href="#contact" className="text-gray-400 hover:text-white transition-colors text-sm">Contact</a>
            </div>
          </div>

          {/* Right Column: Get in Touch */}
          <div>
            <h4 className="text-white font-semibold mb-6">Get in Touch</h4>
            <div className="flex flex-col gap-4 text-sm text-gray-400">
              <p className="flex items-center gap-3"><FaEnvelope size={16} className="text-gray-500 shrink-0" /> sohamfegade3@gmail.com</p>
              <p className="flex items-center gap-3"><FaPhoneAlt size={16} className="text-gray-500 shrink-0" /> +91 9284922350</p>
              <p className="flex items-center gap-3"><FaMapMarkerAlt size={16} className="text-gray-500 shrink-0" /> Airoli, Navi Mumbai, Maharashtra</p>
            </div>
          </div>

        </div>

        {/* Bottom Row */}
        <div className="border-t border-[#27272a] pt-8 flex items-center justify-center text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Soham Fegade. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
