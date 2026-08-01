import React from 'react';
import { MapPin, Facebook, Instagram, Star } from 'lucide-react';
import { businessInfo } from '../config/businessInfo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white py-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Logo Circle */}
        <div className="flex justify-center mb-12">
          <div className="w-32 h-32 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden">
            <img
              src="/logo_no_background.png"
              alt="Venice2Trieste Transfer Logo"
              className="w-full h-full object-contain p-2"
            />
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-wrap justify-center items-center gap-8 mb-12 text-lg">
          <a href="/" className="text-gray-800 hover:text-teal-600 transition-colors">
            Home
          </a>
          <a href="#services" className="text-gray-800 hover:text-teal-600 transition-colors">
            Services
          </a>
          <a href="#pricing" className="text-gray-800 hover:text-teal-600 transition-colors">
            Pricing
          </a>
          <a href="#blog" className="text-gray-800 hover:text-teal-600 transition-colors">
            Blog
          </a>
          <a href="#contact" className="text-gray-800 hover:text-teal-600 transition-colors">
            Contact
          </a>
        </nav>

        {/* Contact Info */}
        <div className="text-center mb-12 space-y-2">
          <p className="text-gray-600">
            <a href={`mailto:${businessInfo.contact.email}`} className="hover:text-teal-600 transition-colors">
              {businessInfo.contact.email}
            </a>
          </p>
          <p className="text-gray-600">
            <a href={`tel:${businessInfo.contact.phone.replace(/\s/g, '')}`} className="hover:text-teal-600 transition-colors">
              {businessInfo.contact.phone}
            </a>
          </p>
          <p className="text-gray-600">
            <a
              href={`https://wa.me/${businessInfo.contact.whatsapp.replace(/\s/g, '').replace('+', '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-teal-600 transition-colors"
            >
              WhatsApp: {businessInfo.contact.whatsapp}
            </a>
          </p>
        </div>

        {/* Google Rating */}
        <div className="text-center mb-12">
          <div className="inline-block">
            <a
              href="https://g.page/r/CWWgH5h5iXfhEBM/review"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <div className="flex items-center justify-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={24}
                    className="fill-yellow-400 text-yellow-400 group-hover:scale-110 transition-transform"
                  />
                ))}
              </div>
              <p className="text-gray-600 text-sm mb-2">Rated 5.0 on Google</p>
              <button className="px-6 py-2 bg-teal-600 text-white rounded-full hover:bg-teal-700 transition-colors text-sm font-medium">
                Leave a Review
              </button>
            </a>
          </div>
        </div>

        {/* Viator Badge of Excellence */}
        <div className="text-center mb-12">
          <div className="inline-block">
            <a
              href="https://www.viator.com/tours/Trieste/Trieste-Port-to-Venice-Marco-Polo-Airport/d4239-361400P5"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <div className="flex items-center justify-center mb-3">
                <img
                  src="/chatgpt_image_jan_31,_2026,_08_47_28_am.png"
                  alt="Viator Badge of Excellence"
                  className="w-20 h-20 group-hover:scale-110 transition-transform"
                />
              </div>
              <p className="text-gray-600 text-sm max-w-md mx-auto">
                Badge of Excellence on Viator. This experience is highly rated by travelers and has met our top quality standards.
              </p>
            </a>
          </div>
        </div>

        {/* Social Media Icons */}
        <p className="text-center text-gray-700 text-sm font-medium tracking-wide uppercase mb-4">Follow us</p>
        <div className="flex justify-center items-center gap-6 mb-8">
          <a
            href={businessInfo.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="w-14 h-14 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-teal-600 hover:text-teal-600 transition-all"
            aria-label="Facebook"
          >
            <Facebook size={24} />
          </a>
          <a
            href={businessInfo.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="w-14 h-14 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-teal-600 hover:text-teal-600 transition-all"
            aria-label="Instagram"
          >
            <Instagram size={24} />
          </a>
          <a
            href={businessInfo.social.googleBusinessProfile}
            target="_blank"
            rel="noopener noreferrer"
            className="w-14 h-14 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-teal-600 hover:text-teal-600 transition-all"
            aria-label="Google Business Profile"
          >
            <MapPin size={24} />
          </a>
        </div>

        {/* Copyright */}
        <div className="text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} {businessInfo.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
