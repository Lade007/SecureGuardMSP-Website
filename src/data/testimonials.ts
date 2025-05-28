export interface Testimonial {
  id: number;
  name: string;
  position: string;
  company: string;
  content: string;
  image: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Michael Chen',
    position: 'CTO',
    company: 'Meridian Financial',
    content: 'SecureGuard MSP transformed our IT operations. Their proactive approach to cybersecurity and IT management has eliminated downtime and given us confidence in our technology infrastructure. Their team feels like an extension of our own.',
    image: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    position: 'CEO',
    company: 'Horizon Healthcare',
    content: 'As a healthcare provider, security and compliance are non-negotiable. SecureGuard MSP has been instrumental in maintaining our HIPAA compliance while modernizing our IT systems. Their 24/7 monitoring gives us peace of mind that our patient data is protected.',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 3,
    name: 'David Rodriguez',
    position: 'Operations Director',
    company: 'Vertex Manufacturing',
    content: 'We needed an IT partner who understood our unique manufacturing environment. SecureGuard MSP exceeded our expectations, implementing solutions that improved efficiency while enhancing security. Their response time is exceptional.',
    image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 4,
    name: 'Jennifer Park',
    position: 'Managing Partner',
    company: 'Lighthouse Law Group',
    content: 'SecureGuard MSP has been a trusted advisor for our firm for over 5 years. Their cybersecurity expertise and strategic IT guidance have been invaluable as we\'ve grown. They understand the unique needs of legal professionals.',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=600'
  }
];