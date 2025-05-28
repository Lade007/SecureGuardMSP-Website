import React, { ReactNode, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { useAnimation } from '../../context/AnimationContext';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const { observeElements } = useAnimation();
  
  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
    // Trigger animation observation after route change
    setTimeout(() => {
      observeElements();
    }, 100);
  }, [location.pathname, observeElements]);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;