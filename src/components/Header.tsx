import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../AavishkarVerse_logo_bgless_final.png';
import { HashLink } from 'react-router-hash-link';


const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
         <div className="flex items-center space-x-2">
  <a href="/" className="flex items-center gap-2">
    <img src={logo} alt="AavishkarVerse logo" className="h-10 w-auto" />
  
  </a>
</div>



          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
           <HashLink smooth to="/#home" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
             Home
           </HashLink>
           <HashLink smooth to="/#services" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Services
           </HashLink>
           <HashLink smooth to="/#about" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              About
           </HashLink>
           <HashLink smooth to="/#contact" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Contact
           </HashLink>
          </nav>


          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              <HashLink smooth to="/#home" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Home</HashLink>
              <HashLink smooth to="/#services" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Services</HashLink>
              <HashLink smooth to="/#about" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">About</HashLink>
              <HashLink smooth to="/#contact" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Contact</HashLink>

            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;