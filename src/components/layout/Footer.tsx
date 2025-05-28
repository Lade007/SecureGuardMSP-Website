import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, ArrowRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-800 text-white pt-16 pb-8">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center mb-4">
              <Shield className="h-8 w-8 text-primary-400" />
              <span className="ml-2 text-xl font-bold">SecureGuard</span>
            </div>
            <p className="text-neutral-300 mb-6">
              Enterprise-grade IT management and cybersecurity services for businesses of all sizes.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-neutral-300 hover:text-primary-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-neutral-300 hover:text-primary-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-neutral-300 hover:text-primary-400 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-neutral-300 hover:text-primary-400 transition-colors flex items-center">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-neutral-300 hover:text-primary-400 transition-colors flex items-center">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-neutral-300 hover:text-primary-400 transition-colors flex items-center">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/resources" className="text-neutral-300 hover:text-primary-400 transition-colors flex items-center">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Resources
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-neutral-300 hover:text-primary-400 transition-colors flex items-center">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/client-portal" className="text-neutral-300 hover:text-primary-400 transition-colors flex items-center">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Client Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/services/managed-it" className="text-neutral-300 hover:text-primary-400 transition-colors flex items-center">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Managed IT Services
                </Link>
              </li>
              <li>
                <Link to="/services/cybersecurity" className="text-neutral-300 hover:text-primary-400 transition-colors flex items-center">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Cybersecurity Solutions
                </Link>
              </li>
              <li>
                <Link to="/services/cloud-services" className="text-neutral-300 hover:text-primary-400 transition-colors flex items-center">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Cloud Services
                </Link>
              </li>
              <li>
                <Link to="/services/monitoring" className="text-neutral-300 hover:text-primary-400 transition-colors flex items-center">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  24/7 Monitoring
                </Link>
              </li>
              <li>
                <Link to="/services/incident-response" className="text-neutral-300 hover:text-primary-400 transition-colors flex items-center">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Incident Response
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-primary-400 mt-1 mr-3 flex-shrink-0" />
                <span className="text-neutral-300">
                  123 Security Avenue<br />
                  Suite 500<br />
                  San Francisco, CA 94105
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-primary-400 mr-3 flex-shrink-0" />
                <a href="tel:+18005551234" className="text-neutral-300 hover:text-primary-400 transition-colors">
                  (800) 555-1234
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-primary-400 mr-3 flex-shrink-0" />
                <a href="mailto:info@secureguardmsp.com" className="text-neutral-300 hover:text-primary-400 transition-colors">
                  info@secureguardmsp.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-neutral-700 my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-neutral-400 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} SecureGuard MSP. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <Link to="/privacy-policy" className="text-neutral-400 text-sm hover:text-primary-400 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="text-neutral-400 text-sm hover:text-primary-400 transition-colors">
              Terms of Service
            </Link>
            <Link to="/sitemap" className="text-neutral-400 text-sm hover:text-primary-400 transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;