import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LogIn, Shield, AlertCircle, EyeOff, Eye } from 'lucide-react';
import Button from '../components/common/Button';

const ClientPortal: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      
      // For demo purposes, always show error
      setError('Invalid login credentials. Please try again.');
    }, 1500);
  };
  
  return (
    <div className="min-h-screen bg-neutral-50 pt-24">
      <div className="container-custom py-12 md:py-20">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8 animate-on-scroll">
            <div className="flex justify-center mb-4">
              <div className="bg-primary-100 p-3 rounded-full">
                <Shield className="h-10 w-10 text-primary-600" />
              </div>
            </div>
            <h1 className="text-3xl font-bold mb-2">Client Portal</h1>
            <p className="text-neutral-600">
              Access your services, support tickets, and account information.
            </p>
          </div>
          
          <div className="bg-white rounded-lg shadow-card p-8 animate-on-scroll">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md flex items-start mb-6">
                <AlertCircle className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}
            
            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="your@email.com"
                />
              </div>
              
              <div className="mb-6">
                <label htmlFor="password" className="block text-sm font-medium text-neutral-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-500"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>
              
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="remember-me"
                    checked={rememberMe}
                    onChange={() => setRememberMe(!rememberMe)}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-neutral-700">
                    Remember me
                  </label>
                </div>
                
                <div className="text-sm">
                  <Link to="/reset-password" className="text-primary-600 hover:text-primary-700">
                    Forgot password?
                  </Link>
                </div>
              </div>
              
              <Button
                type="submit"
                variant="primary"
                fullWidth
                size="lg"
                disabled={isSubmitting}
                icon={<LogIn className="h-5 w-5" />}
              >
                {isSubmitting ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>
            
            <div className="mt-6 text-center">
              <p className="text-sm text-neutral-600">
                Don't have an account?{' '}
                <Link to="/contact" className="text-primary-600 hover:text-primary-700 font-medium">
                  Contact us
                </Link>{' '}
                to get started.
              </p>
            </div>
          </div>
          
          <div className="mt-8 text-center animate-on-scroll">
            <h3 className="text-lg font-semibold mb-4">Client Portal Features</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-lg shadow-soft">
                <h4 className="font-medium">Support Tickets</h4>
                <p className="text-sm text-neutral-600">Submit and track support requests</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-soft">
                <h4 className="font-medium">Billing & Invoices</h4>
                <p className="text-sm text-neutral-600">Access financial information</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-soft">
                <h4 className="font-medium">Security Reports</h4>
                <p className="text-sm text-neutral-600">View security status and reports</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientPortal;