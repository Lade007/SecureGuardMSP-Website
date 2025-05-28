import React, { useState } from 'react';
import Hero from '../components/sections/Hero';
import SectionHeading from '../components/common/SectionHeading';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, Clock, User, Tag } from 'lucide-react';
import Button from '../components/common/Button';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  category: string;
  image: string;
  featured?: boolean;
}

interface ResourceCategory {
  id: string;
  name: string;
}

const Resources: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  const categories: ResourceCategory[] = [
    { id: 'all', name: 'All Resources' },
    { id: 'cybersecurity', name: 'Cybersecurity' },
    { id: 'cloud', name: 'Cloud Computing' },
    { id: 'managed-services', name: 'Managed Services' },
    { id: 'business', name: 'Business Technology' },
    { id: 'compliance', name: 'Compliance' }
  ];
  
  const blogPosts: BlogPost[] = [
    {
      id: 1,
      title: 'The Essential Guide to Ransomware Protection for SMBs',
      excerpt: 'Learn practical strategies to protect your business from the growing threat of ransomware attacks with our comprehensive guide.',
      date: 'April 15, 2025',
      author: 'Sarah Johnson',
      category: 'cybersecurity',
      image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      featured: true
    },
    {
      id: 2,
      title: 'Cloud Migration: 5 Critical Steps for a Successful Transition',
      excerpt: 'Considering moving your business to the cloud? This guide outlines the essential steps to ensure a smooth and secure migration process.',
      date: 'April 10, 2025',
      author: 'Michael Chen',
      category: 'cloud',
      image: 'https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    },
    {
      id: 3,
      title: 'The True Cost of IT Downtime (And How to Minimize It)',
      excerpt: 'Unplanned downtime can cost businesses thousands per hour. Discover the real impact on your bottom line and strategies to prevent it.',
      date: 'April 5, 2025',
      author: 'Rachel Patel',
      category: 'managed-services',
      image: 'https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    },
    {
      id: 4,
      title: 'HIPAA Compliance: Technology Requirements for Healthcare Providers',
      excerpt: 'A comprehensive breakdown of the technical safeguards required for HIPAA compliance and how to implement them effectively.',
      date: 'March 28, 2025',
      author: 'David Rodriguez',
      category: 'compliance',
      image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    },
    {
      id: 5,
      title: 'Zero Trust Security: Beyond the Buzzword',
      excerpt: 'What zero trust security actually means for your business and practical steps to implement this essential security framework.',
      date: 'March 22, 2025',
      author: 'Sarah Johnson',
      category: 'cybersecurity',
      image: 'https://images.pexels.com/photos/6547275/pexels-photo-6547275.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    },
    {
      id: 6,
      title: 'Optimizing Microsoft 365 for Business Productivity',
      excerpt: 'Unlock the full potential of Microsoft 365 with these advanced tips and configurations to boost team collaboration and efficiency.',
      date: 'March 15, 2025',
      author: 'Michael Chen',
      category: 'business',
      image: 'https://images.pexels.com/photos/6804108/pexels-photo-6804108.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    }
  ];
  
  const filteredPosts = blogPosts.filter(post => {
    // Category filter
    if (selectedCategory !== 'all' && post.category !== selectedCategory) {
      return false;
    }
    
    // Search filter
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      return (
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.author.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query)
      );
    }
    
    return true;
  });
  
  const featuredPost = blogPosts.find(post => post.featured);
  
  return (
    <>
      <Hero
        title="Resources & <span class='text-primary-300'>Insights</span>"
        subtitle="Expert guidance, tips, and best practices for IT management and cybersecurity"
        primaryButtonText="Browse Resources"
        primaryButtonLink="#resources"
        backgroundImage="https://images.pexels.com/photos/4064226/pexels-photo-4064226.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
      />
      
      {/* Featured Post */}
      {featuredPost && (
        <section className="section bg-white">
          <div className="container-custom">
            <SectionHeading
              title="Featured Article"
              subtitle="Our latest insights to help you stay informed and secure"
              centered
            />
            
            <div className="bg-white rounded-lg shadow-card overflow-hidden animate-on-scroll">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="aspect-w-4 aspect-h-3 lg:aspect-none lg:h-full">
                  <img 
                    src={featuredPost.image} 
                    alt={featuredPost.title} 
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="p-8 flex flex-col">
                  <div className="flex items-center mb-4">
                    <span className="bg-primary-100 text-primary-800 text-xs font-medium px-3 py-1 rounded-full">
                      {categories.find(cat => cat.id === featuredPost.category)?.name}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4">{featuredPost.title}</h3>
                  <p className="text-neutral-600 mb-6 flex-grow">{featuredPost.excerpt}</p>
                  
                  <div className="flex items-center text-sm text-neutral-500 mb-6">
                    <div className="flex items-center mr-4">
                      <Clock className="h-4 w-4 mr-1" />
                      <span>{featuredPost.date}</span>
                    </div>
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-1" />
                      <span>{featuredPost.author}</span>
                    </div>
                  </div>
                  
                  <Link 
                    to={`/resources/${featuredPost.id}`} 
                    className="inline-flex items-center text-primary-600 font-medium hover:text-primary-700 transition-colors"
                  >
                    Read Full Article
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
      
      {/* Resource Listing */}
      <section id="resources" className="section bg-neutral-50">
        <div className="container-custom">
          <SectionHeading
            title="Resources Library"
            subtitle="Browse our collection of articles, guides, and tools to help strengthen your IT and security posture."
            centered
          />
          
          {/* Filter Controls */}
          <div className="bg-white rounded-lg shadow-card p-6 mb-8 animate-on-scroll">
            <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-4">
              <div className="flex-grow">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search resources..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 h-5 w-5" />
                </div>
              </div>
              
              <div className="flex-shrink-0">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full md:w-auto px-4 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                >
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
          
          {/* Resource Cards */}
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 stagger-animation">
              {filteredPosts.map((post) => (
                <div key={post.id} className="bg-white rounded-lg shadow-card overflow-hidden animate-on-scroll">
                  <div className="aspect-w-16 aspect-h-9">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center mb-3">
                      <Tag className="h-4 w-4 text-primary-600 mr-2" />
                      <span className="text-sm text-primary-600">
                        {categories.find(cat => cat.id === post.category)?.name}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold mb-3">{post.title}</h3>
                    <p className="text-neutral-600 mb-4 line-clamp-3">{post.excerpt}</p>
                    
                    <div className="flex items-center text-sm text-neutral-500 mb-4">
                      <div className="flex items-center mr-4">
                        <Clock className="h-4 w-4 mr-1" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center">
                        <User className="h-4 w-4 mr-1" />
                        <span>{post.author}</span>
                      </div>
                    </div>
                    
                    <Link 
                      to={`/resources/${post.id}`} 
                      className="inline-flex items-center text-primary-600 font-medium hover:text-primary-700 transition-colors"
                    >
                      Read More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-lg shadow-card">
              <h3 className="text-xl font-semibold mb-2">No resources found</h3>
              <p className="text-neutral-600 mb-6">
                Try adjusting your search or filter criteria to find what you're looking for.
              </p>
              <Button 
                variant="outline" 
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
              >
                Reset Filters
              </Button>
            </div>
          )}
        </div>
      </section>
      
      {/* Resource Types */}
      <section className="section bg-white">
        <div className="container-custom">
          <SectionHeading
            title="Additional Resources"
            subtitle="Explore our other educational content and tools."
            centered
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-animation">
            <div className="bg-neutral-50 p-6 rounded-lg shadow-card animate-on-scroll">
              <h3 className="text-xl font-semibold mb-4">White Papers</h3>
              <p className="text-neutral-600 mb-6">
                In-depth research and analysis on key IT and security topics, providing comprehensive insights for business leaders.
              </p>
              <Link 
                to="/resources/white-papers" 
                className="inline-flex items-center text-primary-600 font-medium hover:text-primary-700 transition-colors"
              >
                Browse White Papers
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
            
            <div className="bg-neutral-50 p-6 rounded-lg shadow-card animate-on-scroll">
              <h3 className="text-xl font-semibold mb-4">Webinars & Events</h3>
              <p className="text-neutral-600 mb-6">
                Join our live and on-demand webinars featuring industry experts discussing the latest trends and best practices.
              </p>
              <Link 
                to="/resources/webinars" 
                className="inline-flex items-center text-primary-600 font-medium hover:text-primary-700 transition-colors"
              >
                View Upcoming Events
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
            
            <div className="bg-neutral-50 p-6 rounded-lg shadow-card animate-on-scroll">
              <h3 className="text-xl font-semibold mb-4">Security Tools</h3>
              <p className="text-neutral-600 mb-6">
                Free assessment tools and checklists to help you evaluate your current security posture and identify improvement areas.
              </p>
              <Link 
                to="/resources/tools" 
                className="inline-flex items-center text-primary-600 font-medium hover:text-primary-700 transition-colors"
              >
                Access Free Tools
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* Newsletter */}
      <section className="py-16 bg-primary-900 text-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center animate-on-scroll">
            <h2 className="text-3xl font-bold mb-6">Stay Informed</h2>
            <p className="text-primary-100 mb-8">
              Subscribe to our newsletter to receive the latest insights, tips, and best practices in IT management and cybersecurity.
            </p>
            
            <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-grow px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-300"
              />
              <Button variant="secondary" size="lg" type="submit">
                Subscribe
              </Button>
            </form>
            
            <p className="text-sm text-primary-200 mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Resources;