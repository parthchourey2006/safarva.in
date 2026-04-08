import React from 'react';
import { Mail, Phone, MapPin, Mountain, Facebook, Instagram, Twitter } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <img 
                src="https://customer-assets.emergentagent.com/job_sacred-journeys-in/artifacts/3dalmp3l_Screenshot%202026-04-08%20020001.png" 
                alt="TravelInd Logo" 
                className="h-10 w-auto"
              />
              <span className="text-xl font-bold">TravelInd.in</span>
            </div>
            <p className="text-gray-400 text-sm">
              Your trusted partner for budget-friendly spiritual and adventure tours across India.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="/" className="hover:text-teal-400 transition-colors">Home</a></li>
              <li><a href="/destinations" className="hover:text-teal-400 transition-colors">Destinations</a></li>
              <li><a href="/plan-trip" className="hover:text-teal-400 transition-colors">Plan Your Trip</a></li>
              <li><a href="/feedback" className="hover:text-teal-400 transition-colors">Share Feedback</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">About Us</a></li>
            </ul>
          </div>

          {/* Popular Destinations */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Popular Destinations</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-teal-400 transition-colors">Kedarnath</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Varanasi</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Tirupati</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Ayodhya</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex items-start space-x-2">
                <Phone className="h-5 w-5 text-teal-400 flex-shrink-0 mt-0.5" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-start space-x-2">
                <Mail className="h-5 w-5 text-teal-400 flex-shrink-0 mt-0.5" />
                <span>info@spiritjourney.com</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 text-teal-400 flex-shrink-0 mt-0.5" />
                <span>New Delhi, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2025 TravelInd.in. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
