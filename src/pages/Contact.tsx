import React from 'react';
import Hero from '../components/sections/Hero';
import SectionHeading from '../components/common/SectionHeading';
import ContactForm from '../components/common/ContactForm';
import { Mail, Phone, MapPin, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Contact: React.FC = () => {
  const faqItems = [
    {
      question: 'What types of businesses do you serve?',
      answer: 'We work with businesses of all sizes across various industries, including healthcare, financial services, manufacturing, professional services, and more. Our solutions are tailored to meet the specific needs of each client.'
    },
    {
      question: 'How quickly can you respond to IT emergencies?',
      answer: 'Our emergency response time for critical issues is typically under 15 minutes. We provide 24/7 monitoring and support to ensure rapid response to any IT or security incidents.'
    },
    {
      question: 'What is your pricing structure?',
      answer: 'We offer flexible pricing models, including fixed monthly fees and pay-as-you-go options. After understanding your specific needs, we\'ll provide a customized quote that aligns with your budget and requirements.'
    }
  ];
  
  return (
    <>
      <Hero
        title="Contact <span class='text-primary-300'>SecureGuard MSP</span>"
        subtitle="Reach out to our team to discuss your IT management and security needs"
        primaryButtonText="Send a Message"
        primaryButtonLink="#contact-form"
        backgroundImage="https://images.pexels.com/photos/3987066/pexels-photo-3987066.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
      />
      
      <section id="contact-form" className="section bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="animate-on-scroll">
              <SectionHeading
                title="Get in Touch"
                subtitle="Fill out the form below and our team will get back to you shortly."
              />
              
              <ContactForm />
            </div>
            
            <div className="animate-on-scroll">
              <SectionHeading
                title="Contact Information"
                subtitle="Reach out directly or visit our office."
              />
              
              <div className="bg-white rounded-lg shadow-card p-6 mb-8">
                <div className="space-y-6">
                  <div className="flex">
                    <MapPin className="h-6 w-6 text-primary-600 mt-1 mr-4 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Our Office</h3>
                      <p className="text-neutral-600">
                        123 Security Avenue<br />
                        Suite 500<br />
                        San Francisco, CA 94105
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex">
                    <Phone className="h-6 w-6 text-primary-600 mt-1 mr-4 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Phone</h3>
                      <p className="text-neutral-600">
                        Main: <a href="tel:+18005551234" className="text-primary-600 hover:text-primary-700">(800) 555-1234</a><br />
                        Support: <a href="tel:+18005555678" className="text-primary-600 hover:text-primary-700">(800) 555-5678</a>
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex">
                    <Mail className="h-6 w-6 text-primary-600 mt-1 mr-4 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Email</h3>
                      <p className="text-neutral-600">
                        General: <a href="mailto:info@secureguardmsp.com" className="text-primary-600 hover:text-primary-700">info@secureguardmsp.com</a><br />
                        Support: <a href="mailto:support@secureguardmsp.com" className="text-primary-600 hover:text-primary-700">support@secureguardmsp.com</a>
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex">
                    <Clock className="h-6 w-6 text-primary-600 mt-1 mr-4 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Hours</h3>
                      <p className="text-neutral-600">
                        Monday - Friday: 8:00 AM - 6:00 PM PT<br />
                        24/7 Emergency Support Available
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-card p-6">
                <h3 className="text-xl font-semibold mb-6">Frequently Asked Questions</h3>
                
                <div className="space-y-6">
                  {faqItems.map((item, index) => (
                    <div key={index} className="border-b border-neutral-200 pb-4 last:border-b-0 last:pb-0">
                      <h4 className="font-semibold text-lg mb-2">{item.question}</h4>
                      <p className="text-neutral-600">{item.answer}</p>
                    </div>
                  ))}
                  
                  <div className="pt-2">
                    <Link 
                      to="/resources" 
                      className="flex items-center font-medium text-primary-600 hover:text-primary-700 transition-colors"
                    >
                      View more FAQs
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Map Section */}
      <section className="py-16 bg-neutral-50">
        <div className="container-custom">
          <div className="rounded-lg overflow-hidden shadow-lg animate-on-scroll">
            <div className="aspect-w-16 aspect-h-9">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.1151330522225!2d-122.39891128468204!3d37.78891801975484!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085807ded297e89%3A0xcaaf08e15ba6e89a!2sSan%20Francisco%2C%20CA%2094105!5e0!3m2!1sen!2sus!4v1650000000000!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Office Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;