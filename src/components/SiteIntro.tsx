import React, { useEffect, useState } from 'react';

interface SiteIntroProps {
  onComplete: () => void;
}

const SiteIntro: React.FC<SiteIntroProps> = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Animation sequence: fade in, stay, fade out
    const timer = setTimeout(() => {
      setIsVisible(false);
      // Wait for fade out animation to complete
      setTimeout(onComplete, 500);
    }, 2500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!isVisible) {
    return (
      <div className="fixed inset-0 bg-white z-[9999] flex items-center justify-center animate-fade-out">
        <div className="text-center animate-scale-out">
          <img 
            src="/dreamer-logo-correct.png" 
            alt="DREAMER" 
            className="h-32 md:h-40 lg:h-48 mx-auto mb-6 opacity-0"
          />
          <div className="w-12 h-[2px] bg-pulse-500 mx-auto opacity-0"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-white z-[9999] flex items-center justify-center">
      <div className="text-center">
        <img 
          src="/dreamer-logo-correct.png" 
          alt="DREAMER" 
          className="h-32 md:h-40 lg:h-48 mx-auto mb-6 animate-fade-in"
          style={{ animationDelay: '0.3s', animationFillMode: 'both' }}
        />
        <div 
          className="w-12 h-[2px] bg-pulse-500 mx-auto animate-fade-in"
          style={{ animationDelay: '0.8s', animationFillMode: 'both' }}
        ></div>
      </div>
    </div>
  );
};

export default SiteIntro;