import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { navLinks } from '../constants/content';
import { Menu, X } from './icons';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const activeLinkStyle = {
    color: '#864FFB',
    fontWeight: 600,
  };

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center gap-2">
              <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNNDAgMEgxMEM0LjQ3NzE1IDAgMCA0LjQ3NzE1IDAgMTBWNDBDMCA0NS41MjI4IDQuNDc3MTUgNTAgMTAgNTBIMjVWNDJIMTBDOC44OTU0MyA0MiA4IDQxLjEwNDYgOCA0MFYxMEM4IDguODk1NDMgOC44OTU0MyA4IDEwIDhINDJDNDEuMTA0NiA4IDQyIDguODk1NDMgNDIgMTBWMjVINTBWMTBDNTAgNC40NzcxNSA0NS41MjI4IDAgNDAgMFoiIGZpbGw9IiM4NjRGRkIiLz48cGF0aCBkPSJNMjUgMjVDMjUgMzQuOTQxMSAzMi4wNTg5IDQzIDQyIDQzQzQ2LjQxODMgNDMgNTAgMzkuNDE4MyA1MCAzNVYyNUgyNVoiIGZpbGw9IiM4NjRGRkIiLz48L3N2Zz4=" alt="Qurion Technology Logo" className="h-10 w-10" />
              <span className="text-2xl font-bold text-primary">
                Qurion
              </span>
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className="text-gray-600 hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors"
                  style={({ isActive }) => isActive ? activeLinkStyle : undefined}
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
          </div>
          <div className="hidden md:block">
            <Link to="/contact" className="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary-dark transition-colors">
              Contact Us
            </Link>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="bg-primary inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-primary-dark focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="text-gray-600 hover:text-primary block px-3 py-2 rounded-md text-base font-medium transition-colors"
                style={({ isActive }) => isActive ? activeLinkStyle : undefined}
              >
                {link.name}
              </NavLink>
            ))}
            <Link to="/contact" onClick={() => setIsOpen(false)} className="bg-primary text-white block w-full text-center mt-2 px-4 py-2 rounded-md text-base font-medium hover:bg-primary-dark transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;