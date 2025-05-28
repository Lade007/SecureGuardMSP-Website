import React from 'react';
import { Quote } from 'lucide-react';

interface TestimonialCardProps {
  name: string;
  position: string;
  company: string;
  content: string;
  image: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  name,
  position,
  company,
  content,
  image,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-card p-6 h-full flex flex-col animate-on-scroll">
      <div className="mb-4">
        <Quote className="h-8 w-8 text-primary-200" />
      </div>
      <p className="text-neutral-700 mb-6 flex-grow">{content}</p>
      <div className="flex items-center">
        <img
          src={image}
          alt={name}
          className="w-12 h-12 rounded-full object-cover mr-4"
        />
        <div>
          <h4 className="font-semibold text-neutral-800">{name}</h4>
          <p className="text-sm text-neutral-600">{position}, {company}</p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;