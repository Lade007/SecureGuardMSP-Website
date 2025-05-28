import React from 'react';
import ServiceCard from '../common/ServiceCard';
import SectionHeading from '../common/SectionHeading';
import { services } from '../../data/services';

interface ServicesProps {
  limit?: number;
  className?: string;
}

const Services: React.FC<ServicesProps> = ({ limit, className = '' }) => {
  // If limit is provided, only show that many services
  const displayServices = limit ? services.slice(0, limit) : services;

  return (
    <section className={`section bg-neutral-50 ${className}`}>
      <div className="container-custom">
        <SectionHeading
          title="Our Services"
          subtitle="We provide comprehensive IT management and security solutions to keep your business running smoothly and securely."
          centered
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 stagger-animation">
          {displayServices.map((service) => (
            <ServiceCard
              key={service.id}
              id={service.id}
              title={service.title}
              description={service.shortDescription}
              icon={service.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;