import React, { createContext, useEffect, useContext, ReactNode } from 'react';

interface AnimationContextProps {
  observeElements: () => void;
}

const AnimationContext = createContext<AnimationContextProps | undefined>(undefined);

export const useAnimation = () => {
  const context = useContext(AnimationContext);
  if (!context) {
    throw new Error('useAnimation must be used within an AnimationProvider');
  }
  return context;
};

interface AnimationProviderProps {
  children: ReactNode;
}

const AnimationProvider: React.FC<AnimationProviderProps> = ({ children }) => {
  const observeElements = () => {
    const elements = document.querySelectorAll('.animate-on-scroll');
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    
    elements.forEach((element) => {
      observer.observe(element);
    });
  };

  useEffect(() => {
    // Initial observation
    observeElements();
    
    // Re-observe on route changes or dynamic content updates
    const mutationObserver = new MutationObserver(() => {
      observeElements();
    });
    
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });
    
    return () => {
      mutationObserver.disconnect();
    };
  }, []);

  return (
    <AnimationContext.Provider value={{ observeElements }}>
      {children}
    </AnimationContext.Provider>
  );
};

export default AnimationProvider;