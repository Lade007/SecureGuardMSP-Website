import React from 'react';
import Hero from '../components/sections/Hero';
import SectionHeading from '../components/common/SectionHeading';
import { CheckCircle2, Award, Users, Target, TrendingUp } from 'lucide-react';
import Testimonials from '../components/sections/Testimonials';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';

const About: React.FC = () => {
  const teamMembers = [
    {
      name: 'Sarah Johnson',
      position: 'CEO & Founder',
      bio: 'With over 20 years of experience in IT and cybersecurity, Sarah founded SecureGuard MSP to help businesses protect and optimize their technology investments.',
      image: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      name: 'Michael Chen',
      position: 'CTO',
      bio: 'Michael leads our technical operations, bringing expertise from his background at leading technology companies and a passion for innovative security solutions.',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      name: 'Rachel Patel',
      position: 'Director of Security',
      bio: 'A certified security expert with experience in both government and private sectors, Rachel ensures our security services meet the highest standards.',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      name: 'David Rodriguez',
      position: 'Client Success Manager',
      bio: 'David works closely with our clients to ensure they receive exceptional service and that our solutions are aligned with their business objectives.',
      image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600'
    }
  ];
  
  return (
    <>
      <Hero
        title="About <span class='text-primary-300'>SecureGuard MSP</span>"
        subtitle="We're a team of technology experts dedicated to securing and optimizing your business IT infrastructure"
        primaryButtonText="Meet Our Team"
        primaryButtonLink="#team"
        backgroundImage="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
      />
      
      {/* Our Story */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-on-scroll">
              <SectionHeading
                title="Our Story"
                subtitle="Founded in 2010 with a mission to provide enterprise-grade IT management and security services to businesses of all sizes."
              />
              
              <p className="text-neutral-700 mb-6">
                SecureGuard MSP was born from a vision to bridge the gap between enterprise-level IT security and the needs of small to medium-sized businesses. Our founder, Sarah Johnson, recognized that while large corporations had the resources to build robust IT departments, smaller organizations were often left vulnerable.
              </p>
              
              <p className="text-neutral-700 mb-6">
                Starting with just a small team of IT specialists, we've grown to become a trusted partner for hundreds of businesses across industries. Our growth has been driven by a commitment to excellence, continuous innovation, and a genuine care for our clients' success.
              </p>
              
              <p className="text-neutral-700">
                Today, we offer a comprehensive suite of managed IT and security services, but our mission remains the same: to provide businesses with the technology foundation they need to thrive in an increasingly digital world.
              </p>
            </div>
            
            <div className="relative animate-on-scroll">
              <div className="aspect-w-4 aspect-h-3 overflow-hidden rounded-lg shadow-xl">
                <img 
                  src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                  alt="SecureGuard MSP team" 
                  className="object-cover w-full h-full"
                />
              </div>
              
              {/* Floating badge */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-lg shadow-lg p-4 max-w-[180px]">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-600">15+</div>
                  <p className="text-sm text-neutral-600">Years of excellence in IT security</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Mission & Values */}
      <section className="section bg-neutral-50">
        <div className="container-custom">
          <SectionHeading
            title="Our Mission & Values"
            subtitle="Guided by a commitment to excellence, integrity, and client success."
            centered
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div className="bg-white p-8 rounded-lg shadow-card animate-on-scroll">
              <div className="flex items-center mb-6">
                <Target className="h-10 w-10 text-primary-600 mr-4" />
                <h3 className="text-2xl font-semibold">Our Mission</h3>
              </div>
              <p className="text-neutral-700">
                Our mission is to empower businesses through technology, providing secure, reliable, and optimized IT solutions that drive growth and success. We strive to be more than a service provider—we aim to be a strategic partner in our clients' journey, offering the expertise and support they need to navigate the complex digital landscape with confidence.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-card animate-on-scroll">
              <div className="flex items-center mb-6">
                <TrendingUp className="h-10 w-10 text-primary-600 mr-4" />
                <h3 className="text-2xl font-semibold">Our Vision</h3>
              </div>
              <p className="text-neutral-700">
                We envision a future where businesses of all sizes can harness the full potential of technology without being hindered by security concerns or technical limitations. SecureGuard MSP aims to lead this transformation by setting new standards in managed IT and security services, consistently delivering innovative solutions that anticipate and address the evolving needs of our clients.
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-card animate-on-scroll">
              <div className="flex items-center mb-4">
                <CheckCircle2 className="h-6 w-6 text-primary-600 mr-3" />
                <h3 className="text-xl font-semibold">Excellence</h3>
              </div>
              <p className="text-neutral-600">
                We are committed to delivering exceptional service and solutions that exceed expectations. Our team continuously pursues knowledge and improvement to ensure we remain at the forefront of our industry.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-card animate-on-scroll">
              <div className="flex items-center mb-4">
                <CheckCircle2 className="h-6 w-6 text-primary-600 mr-3" />
                <h3 className="text-xl font-semibold">Integrity</h3>
              </div>
              <p className="text-neutral-600">
                We operate with honesty, transparency, and ethical practices in all our interactions. Our clients trust us with their critical systems and data, and we honor that trust through accountability and reliability.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-card animate-on-scroll">
              <div className="flex items-center mb-4">
                <CheckCircle2 className="h-6 w-6 text-primary-600 mr-3" />
                <h3 className="text-xl font-semibold">Innovation</h3>
              </div>
              <p className="text-neutral-600">
                We embrace change and continuously seek innovative solutions to address complex challenges. By staying ahead of technology trends, we help our clients leverage new opportunities for growth and efficiency.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-card animate-on-scroll">
              <div className="flex items-center mb-4">
                <CheckCircle2 className="h-6 w-6 text-primary-600 mr-3" />
                <h3 className="text-xl font-semibold">Partnership</h3>
              </div>
              <p className="text-neutral-600">
                We believe in building strong, collaborative relationships with our clients. By understanding their business goals and challenges, we provide tailored solutions that create lasting value and support their success.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-card animate-on-scroll">
              <div className="flex items-center mb-4">
                <CheckCircle2 className="h-6 w-6 text-primary-600 mr-3" />
                <h3 className="text-xl font-semibold">Security</h3>
              </div>
              <p className="text-neutral-600">
                Security is at the core of everything we do. We are dedicated to protecting our clients' data, systems, and operations from threats through proactive measures, continuous monitoring, and rapid response capabilities.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-card animate-on-scroll">
              <div className="flex items-center mb-4">
                <CheckCircle2 className="h-6 w-6 text-primary-600 mr-3" />
                <h3 className="text-xl font-semibold">Empowerment</h3>
              </div>
              <p className="text-neutral-600">
                We strive to empower both our clients and our team members through knowledge sharing, skill development, and creating an environment where everyone can achieve their full potential.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Team Section */}
      <section id="team" className="section bg-white">
        <div className="container-custom">
          <SectionHeading
            title="Meet Our Leadership Team"
            subtitle="Experienced professionals dedicated to delivering exceptional IT and security services."
            centered
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 stagger-animation">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-white rounded-lg shadow-card overflow-hidden animate-on-scroll">
                <div className="aspect-w-3 aspect-h-4">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                  <p className="text-primary-600 font-medium mb-3">{member.position}</p>
                  <p className="text-neutral-600 text-sm">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12 animate-on-scroll">
            <p className="text-neutral-700 mb-6">
              Our leadership team is supported by a talented group of IT specialists, security experts, and client support professionals who share our commitment to excellence.
            </p>
            <Link to="/contact">
              <Button variant="outline">
                Join Our Team
              </Button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* Credentials */}
      <section className="section bg-neutral-900 text-white">
        <div className="container-custom">
          <SectionHeading
            title="Our Credentials"
            subtitle="Industry certifications and recognitions that validate our expertise and commitment to quality."
            centered
            titleClassName="text-white"
            subtitleClassName="text-neutral-300"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 stagger-animation">
            <div className="bg-neutral-800 p-6 rounded-lg animate-on-scroll">
              <Award className="h-12 w-12 text-primary-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">SOC 2 Type II Certified</h3>
              <p className="text-neutral-400">
                Verified compliance with strict information security policies and procedures to ensure the security, availability, and confidentiality of customer data.
              </p>
            </div>
            
            <div className="bg-neutral-800 p-6 rounded-lg animate-on-scroll">
              <Award className="h-12 w-12 text-primary-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">ISO 27001 Certified</h3>
              <p className="text-neutral-400">
                Internationally recognized standard for information security management systems (ISMS), demonstrating our commitment to best practices.
              </p>
            </div>
            
            <div className="bg-neutral-800 p-6 rounded-lg animate-on-scroll">
              <Award className="h-12 w-12 text-primary-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">CMMC Level 3 Compliant</h3>
              <p className="text-neutral-400">
                Validated capabilities to protect controlled unclassified information (CUI) in accordance with Department of Defense requirements.
              </p>
            </div>
            
            <div className="bg-neutral-800 p-6 rounded-lg animate-on-scroll">
              <Award className="h-12 w-12 text-primary-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">HIPAA Compliance Partner</h3>
              <p className="text-neutral-400">
                Specialized expertise in healthcare security and compliance requirements, helping medical organizations protect patient data.
              </p>
            </div>
            
            <div className="bg-neutral-800 p-6 rounded-lg animate-on-scroll">
              <Award className="h-12 w-12 text-primary-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">PCI DSS Qualified</h3>
              <p className="text-neutral-400">
                Validated expertise in implementing and maintaining systems that adhere to Payment Card Industry Data Security Standards.
              </p>
            </div>
            
            <div className="bg-neutral-800 p-6 rounded-lg animate-on-scroll">
              <Users className="h-12 w-12 text-primary-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Microsoft Gold Partner</h3>
              <p className="text-neutral-400">
                Highest level of Microsoft partnership, recognizing our expertise in delivering Microsoft-based solutions and services.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Testimonials */}
      <Testimonials />
      
      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary-800 to-primary-900 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 animate-on-scroll">Ready to work with our team?</h2>
          <p className="text-xl text-primary-100 max-w-3xl mx-auto mb-8 animate-on-scroll">
            Contact us today to discuss how our expertise can help secure and optimize your business technology.
          </p>
          <div className="animate-on-scroll">
            <Link to="/contact">
              <Button size="lg" variant="secondary">
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;