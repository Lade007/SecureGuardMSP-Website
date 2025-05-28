import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, CheckCircle } from 'lucide-react';
import Button from '../common/Button';

interface HeroProps {
  title: string;
  subtitle: string;
  primaryButtonText: string;
  primaryButtonLink: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  features?: string[];
  backgroundImage?: string;
}

const Hero: React.FC<HeroProps> = ({
  title,
  subtitle,
  primaryButtonText,
  primaryButtonLink,
  secondaryButtonText,
  secondaryButtonLink,
  features,
  backgroundImage = 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div 
      className="relative min-h-screen flex items-center py-24"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(17, 24, 39, 0.8), rgba(17, 24, 39, 0.7)), url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <div className="container-custom relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className={`flex justify-center mb-6 transition-all duration-700 ${isVisible ? 'opacity-100' : 'opacity-0 transform translate-y-10'}`}>
            <div className="inline-flex items-center justify-center rounded-full bg-primary-100 bg-opacity-20 p-2">
              <Shield className="h-6 w-6 text-primary-300" />
              <span className="ml-2 mr-2 text-sm font-medium text-primary-100">Enterprise-grade security for businesses of all sizes</span>
            </div>
          </div>
          
          <h1 
            className={`text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100' : 'opacity-0 transform translate-y-10'}`}
            dangerouslySetInnerHTML={{ __html: title }}
          ></h1>
          
          <p 
            className={`text-xl text-neutral-200 mb-8 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100' : 'opacity-0 transform translate-y-10'}`}
          >
            {subtitle}
          </p>
          
          <div className={`flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 mb-12 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100' : 'opacity-0 transform translate-y-10'}`}>
            <Link to={primaryButtonLink}>
              <Button size="lg" variant="primary">
                {primaryButtonText}
              </Button>
            </Link>
            
            {secondaryButtonText && secondaryButtonLink && (
              <Link to={secondaryButtonLink}>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:bg-opacity-10">
                  {secondaryButtonText}
                </Button>
              </Link>
            )}
          </div>
          
          {features && features.length > 0 && (
            <div className={`grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl mx-auto transition-all duration-700 delay-400 ${isVisible ? 'opacity-100' : 'opacity-0 transform translate-y-10'}`}>
              {features.map((feature, index) => (
                <div key={index} className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-primary-400 mr-2 flex-shrink-0" />
                  <span className="text-neutral-200">{feature}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      
      {/* Subtle wave shape divider at bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 100" fill="#ffffff">
          <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,100L1360,100C1280,100,1120,100,960,100C800,100,640,100,480,100C320,100,160,100,80,100L0,100Z"></path>
        </svg>
      </div>
    </div>
  );
};

export default Hero;