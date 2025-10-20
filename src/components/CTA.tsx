import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Linkedin } from "lucide-react";
import ContactForm from "./ContactForm";

const CTA = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className="w-full py-20 sm:py-32" id="contact" style={{
      background: 'linear-gradient(135deg, #FE5C02 0%, #FF8A50 100%)'
    }}>
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className={`text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-6 transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            Rejoignez la Révolution DREAMER
          </h2>
          
          <div className={`flex flex-col sm:flex-row gap-6 justify-center items-center transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`} style={{ transitionDelay: '0.4s' }}>
            <ContactForm>
              <button className="group flex items-center justify-center px-8 py-4 bg-white text-[#FE5C02] font-display font-bold text-lg rounded-full hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-xl">
                Nous contacter
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
            </ContactForm>
            
            <a 
              href="https://www.linkedin.com/in/ellen-tiguert-28b5391a1/?originalSubdomain=fr" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white text-white font-display font-bold text-lg rounded-full hover:bg-white hover:text-[#FE5C02] transition-all duration-300 hover:scale-105 shadow-xl"
            >
              <Linkedin className="mr-2 w-5 h-5" />
              Suivez-nous sur LinkedIn
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;