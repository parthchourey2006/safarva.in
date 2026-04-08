import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Mountain } from 'lucide-react';
import { Button } from './ui/button';

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <img 
              src="https://customer-assets.emergentagent.com/job_sacred-journeys-in/artifacts/3dalmp3l_Screenshot%202026-04-08%20020001.png" 
              alt="TravelInd Logo" 
              className="h-10 w-auto"
            />
            <span className="text-xl font-bold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
              TravelInd.in
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-teal-600 transition-colors font-medium">
              Home
            </Link>
            <Link to="/destinations" className="text-gray-700 hover:text-teal-600 transition-colors font-medium">
              Destinations
            </Link>
            <Link to="/plan-trip" className="text-gray-700 hover:text-teal-600 transition-colors font-medium">
              Plan Trip
            </Link>
            <Button 
              onClick={() => navigate('/admin')}
              variant="outline"
              className="border-teal-600 text-teal-600 hover:bg-teal-50"
            >
              Admin Portal
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-teal-600 hover:bg-gray-100 transition-colors"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-3">
              <Link
                to="/"
                className="px-4 py-2 text-gray-700 hover:text-teal-600 hover:bg-gray-50 rounded-md transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/destinations"
                className="px-4 py-2 text-gray-700 hover:text-teal-600 hover:bg-gray-50 rounded-md transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Destinations
              </Link>
              <Link
                to="/plan-trip"
                className="px-4 py-2 text-gray-700 hover:text-teal-600 hover:bg-gray-50 rounded-md transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Plan Trip
              </Link>
              <Button
                onClick={() => {
                  navigate('/admin');
                  setIsMenuOpen(false);
                }}
                variant="outline"
                className="mx-4 border-teal-600 text-teal-600 hover:bg-teal-50"
              >
                Admin Portal
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
