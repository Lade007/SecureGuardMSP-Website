import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, CheckCircle2, Server, Cloud, Clock, Activity } from 'lucide-react';
import Hero from '../components/sections/Hero';
import Services from '../components/sections/Services';
import Testimonials from '../components/sections/Testimonials';
import Button from '../components/common/Button';

const Home: React.FC = () => {
  const heroFeatures = [
    'Enterprise-grade cybersecurity',
    '24/7 monitoring & support',
    'Trusted by 250+ businesses',
    'SOC 2 & ISO 27001 certified'
  ];
  
  return (
    <>
      <Hero
        title="Secure, Reliable <span class='text-primary-300'>IT Management</span> for Modern Businesses"
        subtitle="We provide enterprise-grade IT management and cybersecurity services to protect and optimize your business technology"
        primaryButtonText="Explore Our Services"
        primaryButtonLink="/services"
        secondaryButtonText="Contact Us"
        secondaryButtonLink="/contact"
        features={heroFeatures}
      />
      
      {/* Why Choose Us */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-on-scroll">
              <h2 className="text-3xl font-bold mb-6">Why Choose SecureGuard MSP?</h2>
              <p className="text-neutral-700 mb-8">
                We understand that every business has unique technology needs. Our approach combines strategic guidance, proactive management, and responsive support to deliver IT solutions that drive your business forward while keeping your data secure.
              </p>
              
              <ul className="space-y-4">
                <li className="flex">
                  <CheckCircle2 className="h-6 w-6 text-primary-600 mr-3 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg">Proactive Approach</h3>
                    <p className="text-neutral-600">We identify and resolve potential issues before they impact your business.</p>
                  </div>
                </li>
                
                <li className="flex">
                  <CheckCircle2 className="h-6 w-6 text-primary-600 mr-3 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg">Security-First Mindset</h3>
                    <p className="text-neutral-600">Every service we offer is designed with security as a fundamental principle.</p>
                  </div>
                </li>
                
                <li className="flex">
                  <CheckCircle2 className="h-6 w-6 text-primary-600 mr-3 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg">Experienced Team</h3>
                    <p className="text-neutral-600">Our certified experts bring decades of experience to solve your most complex IT challenges.</p>
                  </div>
                </li>
                
                <li className="flex">
                  <CheckCircle2 className="h-6 w-6 text-primary-600 mr-3 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg">Strategic Partnership</h3>
                    <p className="text-neutral-600">We work as an extension of your team, aligning technology with your business goals.</p>
                  </div>
                </li>
              </ul>
              
              <div className="mt-8">
                <Link to="/about">
                  <Button 
                    variant="outline" 
                    iconPosition="right" 
                    icon={<ArrowRight className="h-5 w-5" />}
                  >
                    Learn More About Us
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="relative animate-on-scroll">
              <div className="aspect-w-4 aspect-h-3 overflow-hidden rounded-lg shadow-xl">
                <img 
                  src="https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                  alt="IT professionals working together" 
                  className="object-cover w-full h-full"
                />
              </div>
              
              {/* Floating badge */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-lg shadow-lg p-4 max-w-[200px]">
                <div className="flex items-center mb-2">
                  <Shield className="h-5 w-5 text-primary-600 mr-2" />
                  <span className="font-semibold">SOC 2 Type II</span>
                </div>
                <p className="text-sm text-neutral-600">Certified for operational excellence and security</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Services Section */}
      <Services limit={3} />
      
      {/* Stats Section */}
      <section className="py-16 bg-primary-900 text-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="animate-on-scroll">
              <div className="text-4xl font-bold mb-2">250+</div>
              <p className="text-primary-200">Active Clients</p>
            </div>
            
            <div className="animate-on-scroll">
              <div className="text-4xl font-bold mb-2">99.9%</div>
              <p className="text-primary-200">Uptime Guaranteed</p>
            </div>
            
            <div className="animate-on-scroll">
              <div className="text-4xl font-bold mb-2">15+</div>
              <p className="text-primary-200">Years of Experience</p>
            </div>
            
            <div className="animate-on-scroll">
              <div className="text-4xl font-bold mb-2">24/7</div>
              <p className="text-primary-200">Support Available</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Features Grid */}
      <section className="section bg-white">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-12 animate-on-scroll">Comprehensive IT & Security Solutions</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 stagger-animation">
            <div className="bg-neutral-50 p-6 rounded-lg shadow-soft animate-on-scroll">
              <Server className="h-10 w-10 text-primary-600 mb-4" />
              <h3 className="text-xl font-semibold mb-3">Infrastructure Management</h3>
              <p className="text-neutral-600">
                End-to-end management of your servers, networks, and workstations to ensure optimal performance and reliability.
              </p>
            </div>
            
            <div className="bg-neutral-50 p-6 rounded-lg shadow-soft animate-on-scroll">
              <Shield className="h-10 w-10 text-primary-600 mb-4" />
              <h3 className="text-xl font-semibold mb-3">Advanced Threat Protection</h3>
              <p className="text-neutral-600">
                Multi-layered security solutions to defend against ransomware, malware, phishing, and other cyber threats.
              </p>
            </div>
            
            <div className="bg-neutral-50 p-6 rounded-lg shadow-soft animate-on-scroll">
              <Cloud className="h-10 w-10 text-primary-600 mb-4" />
              <h3 className="text-xl font-semibold mb-3">Cloud Transformation</h3>
              <p className="text-neutral-600">
                Strategic migration and management of cloud services for improved agility, scalability, and cost efficiency.
              </p>
            </div>
            
            <div className="bg-neutral-50 p-6 rounded-lg shadow-soft animate-on-scroll">
              <Activity className="h-10 w-10 text-primary-600 mb-4" />
              <h3 className="text-xl font-semibold mb-3">Business Continuity</h3>
              <p className="text-neutral-600">
                Robust backup and disaster recovery solutions to protect your data and maintain operations during disruptions.
              </p>
            </div>
            
            <div className="bg-neutral-50 p-6 rounded-lg shadow-soft animate-on-scroll">
              <Clock className="h-10 w-10 text-primary-600 mb-4" />
              <h3 className="text-xl font-semibold mb-3">24/7 Help Desk</h3>
              <p className="text-neutral-600">
                Around-the-clock support from certified technicians to resolve issues quickly and keep your team productive.
              </p>
            </div>
            
            <div className="bg-neutral-50 p-6 rounded-lg shadow-soft animate-on-scroll">
              <CheckCircle2 className="h-10 w-10 text-primary-600 mb-4" />
              <h3 className="text-xl font-semibold mb-3">Compliance Management</h3>
              <p className="text-neutral-600">
                Expert guidance and solutions to help you meet regulatory requirements and industry standards.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Testimonials */}
      <Testimonials />
      
      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-800 to-primary-900 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 animate-on-scroll">Ready to secure your business technology?</h2>
          <p className="text-xl text-primary-100 max-w-3xl mx-auto mb-8 animate-on-scroll">
            Contact us today for a free consultation and discover how our managed IT and security services can protect and optimize your business.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4 animate-on-scroll">
            <Link to="/contact">
              <Button size="lg" variant="secondary">
                Get Started
              </Button>
            </Link>
            <Link to="/services">
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:bg-opacity-10"
              >
                Explore All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;