import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Shield, ChevronDown } from 'lucide-react';
import MobileMenu from './MobileMenu';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsServicesDropdownOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services', hasDropdown: true },
    { name: 'About', path: '/about' },
    { name: 'Resources', path: '/resources' },
    { name: 'Contact', path: '/contact' },
  ];

  const serviceLinks = [
    { name: 'Managed IT Services', path: '/services/managed-it' },
    { name: 'Cybersecurity Solutions', path: '/services/cybersecurity' },
    { name: 'Cloud Services', path: '/services/cloud-services' },
    { name: '24/7 Monitoring', path: '/services/monitoring' },
    { name: 'Incident Response', path: '/services/incident-response' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container-custom">
        <nav className="flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <Shield className={`h-8 w-8 ${isScrolled ? 'text-primary-600' : 'text-white'}`} />
            <span className={`ml-2 text-xl font-bold ${isScrolled ? 'text-neutral-800' : 'text-white'}`}>
              SecureGuard
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                {link.hasDropdown ? (
                  <button
                    className={`flex items-center font-medium transition-colors ${
                      isScrolled ? 'text-neutral-700 hover:text-primary-600' : 'text-white hover:text-primary-100'
                    } ${location.pathname.startsWith(link.path) ? isScrolled ? 'text-primary-600' : 'text-primary-100' : ''}`}
                    onClick={() => setIsServicesDropdownOpen(!isServicesDropdownOpen)}
                    onMouseEnter={() => setIsServicesDropdownOpen(true)}
                    onMouseLeave={() => setIsServicesDropdownOpen(false)}
                  >
                    {link.name}
                    <ChevronDown className="ml-1 h-4 w-4" />
                  </button>
                ) : (
                  <Link
                    to={link.path}
                    className={`font-medium transition-colors ${
                      isScrolled ? 'text-neutral-700 hover:text-primary-600' : 'text-white hover:text-primary-100'
                    } ${location.pathname === link.path ? isScrolled ? 'text-primary-600' : 'text-primary-100' : ''}`}
                  >
                    {link.name}
                  </Link>
                )}

                {link.hasDropdown && (
                  <div 
                    className={`absolute left-0 w-64 mt-2 bg-white rounded-md shadow-lg py-2 transition-all origin-top-left ${
                      isServicesDropdownOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
                    }`}
                    onMouseEnter={() => setIsServicesDropdownOpen(true)}
                    onMouseLeave={() => setIsServicesDropdownOpen(false)}
                  >
                    {serviceLinks.map((serviceLink) => (
                      <Link
                        key={serviceLink.name}
                        to={serviceLink.path}
                        className="block px-4 py-2 text-neutral-700 hover:bg-primary-50 hover:text-primary-600"
                      >
                        {serviceLink.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="hidden md:flex items-center">
            <Link to="/client-portal" className="btn-outline">
              Client Portal
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className={`h-6 w-6 ${isScrolled ? 'text-neutral-800' : 'text-white'}`} />
            ) : (
              <Menu className={`h-6 w-6 ${isScrolled ? 'text-neutral-800' : 'text-white'}`} />
            )}
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      <MobileMenu 
        isOpen={isMobileMenuOpen} 
        navLinks={navLinks} 
        serviceLinks={serviceLinks}
        onClose={() => setIsMobileMenuOpen(false)} 
      />
    </header>
  );
};

export default Header;