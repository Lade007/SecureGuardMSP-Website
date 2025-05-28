import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { services, Service } from '../data/services';
import { CheckCircle, ArrowRight, ChevronRight } from 'lucide-react';
import * as Icons from 'lucide-react';
import Button from '../components/common/Button';
import SectionHeading from '../components/common/SectionHeading';

type IconName = keyof typeof Icons;

const ServiceDetail: React.FC = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const [service, setService] = useState<Service | null>(null);
  
  useEffect(() => {
    const foundService = services.find(s => s.id === serviceId);
    setService(foundService || null);
    
    // Set page title
    if (foundService) {
      document.title = `${foundService.title} - SecureGuard MSP`;
    }
    
    return () => {
      document.title = 'SecureGuard MSP | Managed IT & Security Services';
    };
  }, [serviceId]);
  
  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Service not found</h2>
          <p className="mb-6">The service you're looking for doesn't exist or has been moved.</p>
          <Link to="/services">
            <Button variant="primary">View All Services</Button>
          </Link>
        </div>
      </div>
    );
  }
  
  const IconComponent = Icons[service.icon as IconName] || Icons.HelpCircle;
  
  return (
    <>
      {/* Header */}
      <div className="bg-primary-900 text-white pt-36 pb-20">
        <div className="container-custom">
          <div className="flex items-center text-sm mb-4">
            <Link to="/" className="text-primary-300 hover:text-primary-200">Home</Link>
            <ChevronRight className="h-4 w-4 mx-2 text-primary-400" />
            <Link to="/services" className="text-primary-300 hover:text-primary-200">Services</Link>
            <ChevronRight className="h-4 w-4 mx-2 text-primary-400" />
            <span className="text-primary-100">{service.title}</span>
          </div>
          
          <div className="flex items-center mb-6">
            <div className="bg-primary-800 p-3 rounded-lg mr-4">
              <IconComponent className="h-8 w-8 text-primary-300" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold">{service.title}</h1>
          </div>
          
          <p className="text-xl text-primary-100 max-w-3xl">{service.description}</p>
        </div>
      </div>
      
      {/* Main Content */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <SectionHeading
                title="Key Features"
                subtitle="Our comprehensive approach ensures your business receives the highest level of service and security."
              />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                {service.features.map((feature, index) => (
                  <div key={index} className="bg-neutral-50 p-6 rounded-lg shadow-soft animate-on-scroll">
                    <div className="flex items-start">
                      <CheckCircle className="h-6 w-6 text-primary-600 mt-1 mr-4 flex-shrink-0" />
                      <div>
                        <h3 className="text-lg font-semibold mb-2">{feature}</h3>
                        <p className="text-neutral-600">
                          {/* This would ideally come from a more detailed data structure */}
                          We provide comprehensive solutions tailored to your specific business needs.
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <SectionHeading
                title="Business Benefits"
                subtitle="Here's how our services can transform your business operations and security posture."
              />
              
              <div className="space-y-6 mb-12">
                {service.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start animate-on-scroll">
                    <div className="bg-primary-50 rounded-full w-8 h-8 flex items-center justify-center text-primary-600 font-bold mr-4 flex-shrink-0">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-1">{benefit}</h3>
                      <p className="text-neutral-600">
                        {/* This would ideally come from a more detailed data structure */}
                        Our solutions are designed to deliver measurable improvements to your business.
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Additional Information */}
              <div className="bg-neutral-50 p-6 rounded-lg animate-on-scroll">
                <h3 className="text-xl font-semibold mb-4">Our Approach</h3>
                <p className="text-neutral-700 mb-4">
                  At SecureGuard MSP, we take a personalized approach to every client engagement. We begin with a thorough assessment of your current environment, identify vulnerabilities and opportunities for improvement, and develop a tailored strategy to meet your specific business needs.
                </p>
                <p className="text-neutral-700">
                  Our team of certified professionals implements solutions using industry best practices, provides comprehensive documentation, and offers ongoing support to ensure your continued success.
                </p>
              </div>
            </div>
            
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-card p-6 sticky top-24 animate-on-scroll">
                <h3 className="text-xl font-semibold mb-6">Ready to Get Started?</h3>
                
                <div className="bg-primary-50 p-4 rounded-lg mb-6">
                  <h4 className="font-semibold mb-2">Why choose this service?</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-primary-600 mt-0.5 mr-2 flex-shrink-0" />
                      <span className="text-sm">Tailored to your specific needs</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-primary-600 mt-0.5 mr-2 flex-shrink-0" />
                      <span className="text-sm">Implemented by certified experts</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-primary-600 mt-0.5 mr-2 flex-shrink-0" />
                      <span className="text-sm">Ongoing support and optimization</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-primary-600 mt-0.5 mr-2 flex-shrink-0" />
                      <span className="text-sm">Transparent pricing with no surprises</span>
                    </li>
                  </ul>
                </div>
                
                <Link to="/contact">
                  <Button 
                    variant="primary" 
                    fullWidth 
                    className="mb-4" 
                    size="lg"
                  >
                    Request a Consultation
                  </Button>
                </Link>
                
                <Link to="/services">
                  <Button 
                    variant="outline" 
                    fullWidth 
                    iconPosition="right" 
                    icon={<ArrowRight className="h-5 w-5" />}
                  >
                    View All Services
                  </Button>
                </Link>
                
                <hr className="my-6" />
                
                <div>
                  <h4 className="font-semibold mb-4">Have questions?</h4>
                  <p className="text-neutral-600 mb-4">Our team is ready to answer any questions you may have about our services.</p>
                  <div className="flex items-center">
                    <Button 
                      variant="ghost" 
                      iconPosition="right" 
                      icon={<ArrowRight className="h-5 w-5" />}
                      className="text-primary-600 p-0 hover:bg-transparent"
                    >
                      View FAQ
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Related Services */}
      <section className="section bg-neutral-50">
        <div className="container-custom">
          <SectionHeading
            title="Related Services"
            subtitle="Explore our other services that complement and enhance your IT and security strategy."
            centered
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services
              .filter(s => s.id !== service.id)
              .slice(0, 3)
              .map(relatedService => {
                const RelatedIconComponent = Icons[relatedService.icon as IconName] || Icons.HelpCircle;
                
                return (
                  <div key={relatedService.id} className="bg-white rounded-lg shadow-card p-6 animate-on-scroll">
                    <div className="rounded-full bg-primary-50 p-3 w-12 h-12 flex items-center justify-center mb-4">
                      <RelatedIconComponent className="text-primary-600 h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{relatedService.title}</h3>
                    <p className="text-neutral-600 mb-4">{relatedService.shortDescription}</p>
                    <Link 
                      to={`/services/${relatedService.id}`} 
                      className="flex items-center font-medium text-primary-600 hover:text-primary-700 transition-colors"
                    >
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </div>
                );
              })}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-primary-900 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 animate-on-scroll">Ready to elevate your IT and security?</h2>
          <p className="text-xl text-primary-100 max-w-3xl mx-auto mb-8 animate-on-scroll">
            Contact us today for a personalized consultation and see how our {service.title} can transform your business.
          </p>
          <div className="animate-on-scroll">
            <Link to="/contact">
              <Button size="lg" variant="secondary">
                Contact Us Today
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServiceDetail;