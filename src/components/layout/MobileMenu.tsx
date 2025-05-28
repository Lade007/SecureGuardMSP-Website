import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface NavLink {
  name: string;
  path: string;
  hasDropdown?: boolean;
}

interface MobileMenuProps {
  isOpen: boolean;
  navLinks: NavLink[];
  serviceLinks: NavLink[];
  onClose: () => void;
}

const MobileMenu: React.FC<MobileMenuProps> = ({ 
  isOpen, 
  navLinks, 
  serviceLinks, 
  onClose 
}) => {
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="md:hidden bg-white shadow-lg absolute top-full left-0 right-0 animate-fade-in">
      <div className="py-4">
        {navLinks.map((link) => (
          <div key={link.name} className="border-b border-gray-100 last:border-b-0">
            {link.hasDropdown ? (
              <div>
                <button
                  className="flex items-center justify-between w-full px-4 py-3 text-neutral-800 hover:text-primary-600"
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                >
                  <span>{link.name}</span>
                  {isServicesOpen ? (
                    <ChevronUp className="h-5 w-5" />
                  ) : (
                    <ChevronDown className="h-5 w-5" />
                  )}
                </button>
                
                {isServicesOpen && (
                  <div className="bg-neutral-50 py-2">
                    {serviceLinks.map((serviceLink) => (
                      <Link
                        key={serviceLink.name}
                        to={serviceLink.path}
                        className="block px-8 py-2 text-neutral-700 hover:text-primary-600"
                        onClick={onClose}
                      >
                        {serviceLink.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                to={link.path}
                className="block px-4 py-3 text-neutral-800 hover:text-primary-600"
                onClick={onClose}
              >
                {link.name}
              </Link>
            )}
          </div>
        ))}
        
        <div className="px-4 pt-4">
          <Link 
            to="/client-portal" 
            className="btn-primary w-full flex justify-center"
            onClick={onClose}
          >
            Client Portal
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;