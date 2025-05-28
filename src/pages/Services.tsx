import React from 'react';
import Hero from '../components/sections/Hero';
import SectionHeading from '../components/common/SectionHeading';
import { services } from '../data/services';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight } from 'lucide-react';
import * as Icons from 'lucide-react';
import Button from '../components/common/Button';

type IconName = keyof typeof Icons;

const Services: React.FC = () => {
  return (
    <>
      <Hero
        title="Comprehensive <span class='text-primary-300'>IT & Security</span> Services"
        subtitle="Protect, optimize, and transform your business with our full spectrum of managed IT and security solutions"
        primaryButtonText="Contact Us"
        primaryButtonLink="/contact"
        backgroundImage="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
      />
      
      <section className="section bg-white">
        <div className="container-custom">
          <SectionHeading
            title="Our Services"
            subtitle="We provide comprehensive IT management and security solutions tailored to your business needs."
            centered
          />
          
          <div className="space-y-16">
            {services.map((service, index) => {
              const IconComponent = Icons[service.icon as IconName] || Icons.HelpCircle;
              const isEven = index % 2 === 0;
              
              return (
                <div 
                  key={service.id}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${isEven ? '' : 'lg:flex-row-reverse'}`}
                >
                  <div className={`animate-on-scroll ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="bg-primary-50 inline-flex rounded-lg p-3 mb-6">
                      <IconComponent className="h-8 w-8 text-primary-600" />
                    </div>
                    <h2 className="text-3xl font-bold mb-4">{service.title}</h2>
                    <p className="text-neutral-700 mb-6">{service.description}</p>
                    
                    <h3 className="text-xl font-semibold mb-3">Key Features</h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-primary-600 mt-1 mr-3 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <Link to={`/services/${service.id}`}>
                      <Button 
                        variant="primary" 
                        iconPosition="right" 
                        icon={<ArrowRight className="h-5 w-5" />}
                      >
                        Learn More
                      </Button>
                    </Link>
                  </div>
                  
                  <div className={`animate-on-scroll ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="aspect-w-4 aspect-h-3 overflow-hidden rounded-lg shadow-lg">
                      <img 
                        src={`https://images.pexels.com/photos/${1000000 + index * 100}/pexels-photo-${1000000 + index * 100}.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2`}
                        alt={service.title}
                        className="object-cover w-full h-full"
                        onError={(e) => {
                          // Fallback image if the dynamic URL fails
                          (e.target as HTMLImageElement).src = "https://images.pexels.com/photos/4194650/pexels-photo-4194650.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2";
                        }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-neutral-100">
        <div className="container-custom">
          <div className="bg-white rounded-lg shadow-card p-8 md:p-12 text-center max-w-4xl mx-auto animate-on-scroll">
            <h2 className="text-3xl font-bold mb-6">Ready to transform your IT operations?</h2>
            <p className="text-lg text-neutral-700 mb-8">
              Contact us today to discuss how our services can be tailored to your specific business needs.
            </p>
            <Link to="/contact">
              <Button 
                size="lg" 
                variant="primary"
              >
                Get a Free Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;