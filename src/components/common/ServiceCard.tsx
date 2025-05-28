import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import * as Icons from 'lucide-react';

interface ServiceCardProps {
  id: string;
  title: string;
  description: string;
  icon: string;
}

type IconName = keyof typeof Icons;

const ServiceCard: React.FC<ServiceCardProps> = ({ id, title, description, icon }) => {
  const IconComponent = Icons[icon as IconName] || Icons.HelpCircle;

  return (
    <div className="bg-white rounded-lg shadow-card p-6 transition-all duration-300 hover:shadow-lg hover:translate-y-[-5px] animate-on-scroll">
      <div className="rounded-full bg-primary-50 p-4 w-16 h-16 flex items-center justify-center mb-6">
        <IconComponent className="text-primary-600 h-8 w-8" />
      </div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-neutral-600 mb-6">{description}</p>
      <Link 
        to={`/services/${id}`} 
        className="flex items-center font-medium text-primary-600 hover:text-primary-700 transition-colors"
      >
        Learn More
        <ArrowRight className="ml-2 h-4 w-4" />
      </Link>
    </div>
  );
};

export default ServiceCard;