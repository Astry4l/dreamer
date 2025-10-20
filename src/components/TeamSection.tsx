import React, { useEffect, useRef, useState } from "react";

const TeamSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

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

  // Micro-animations for numbers counting effect
  const [counters, setCounters] = useState({ hospitals: 0, women: 0 });
  
  useEffect(() => {
    if (isVisible) {
      const hospitalsTarget = 100;
      const womenTarget = 50000;
      
      const duration = 2000;
      const steps = 60;
      const increment = duration / steps;
      
      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;
        
        setCounters({
          hospitals: Math.floor(hospitalsTarget * progress),
          women: Math.floor(womenTarget * progress)
        });
        
        if (currentStep >= steps) {
          setCounters({ hospitals: hospitalsTarget, women: womenTarget });
          clearInterval(timer);
        }
      }, increment);
      
      return () => clearInterval(timer);
    }
  }, [isVisible]);

  return (
    <section ref={sectionRef} className="w-full py-16 sm:py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden" id="team">
      
      {/* Subtle animated background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/5 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '4s' }}></div>
        <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-primary/3 rounded-full blur-2xl animate-pulse" style={{ animationDuration: '6s', animationDelay: '2s' }}></div>
      </div>
      
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto relative z-10">
        {/* Header with enhanced animations */}
        <div className="flex items-center gap-4 mb-12 sm:mb-16">
          <div className="pulse-chip hover:scale-105 transition-all duration-300 cursor-pointer">
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-pulse-500 text-white mr-2 animate-pulse">08</span>
            <span>Équipe</span>
          </div>
          <div className="flex-1 h-[1px] bg-gray-300 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/30 to-transparent w-1/3 animate-pulse" style={{ animationDuration: '3s' }}></div>
          </div>
        </div>

        {/* Team Introduction with breathing effect */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className={`text-3xl sm:text-4xl font-display font-bold text-gray-900 mb-6 transform transition-all duration-1000 hover:scale-105 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`} style={{ transition: 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}>
            Équipe DREAMER
          </h2>
          <p className={`text-lg text-gray-700 leading-relaxed transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`} style={{ transitionDelay: '0.2s' }}>
            Une équipe d'experts dédiée à révolutionner la reconstruction mammaire avec des compétences complémentaires
          </p>
        </div>

        {/* Team Members with enhanced micro-animations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {[
            {
              emoji: "👩‍💼",
              name: "Ellen Tiguert",
              role: "Fondatrice/CEO",
              description: "Mon parcours entrepreneurial a débuté après une mastectomie du sein gauche due à un cancer. Après plusieurs tentatives infructueuses de reconstruction mammaire, qui ont failli me coûter la vie, j'ai mené des recherches et créé une solution innovante. Ce chemin a révélé ma force intérieure. Mon entreprise est née de ce combat personnel : aider les femmes à retrouver confiance et féminité via une reconstruction adaptée et novatrice.",
              delay: 0.3
            },
            {
              emoji: "👨‍💼",
              name: "Benjamin Tiguert",
              role: "Cofondateur",
              description: "Expertise technique et stratégique, partenaire clé dans le développement de l'innovation DREAMER.",
              delay: 0.4
            },
            {
              emoji: "👨‍⚕️",
              name: "Pr Michael Atlan",
              role: "Chef de service - Hôpital Tenon France",
              description: "Spécialiste en chirurgie reconstructrice, expertise médicale et validation clinique du dispositif.",
              delay: 0.5
            },
            {
              emoji: "👨‍⚕️",
              name: "Pr Alain Danino",
              role: "Chef de service - CHUM",
              description: "Spécialiste en chirurgie reconstructrice, collaboration internationale et expertise clinique avancée.",
              delay: 0.6
            }
          ].map((member, index) => (
            <div
              key={index}
              className={`bg-white rounded-3xl p-8 shadow-elegant border border-gray-100 transform transition-all duration-700 hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02] group cursor-pointer ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
              style={{ 
                transitionDelay: `${member.delay}s`,
                transition: 'all 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
              }}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className={`text-4xl mb-4 text-center transition-all duration-500 ${
                hoveredCard === index ? 'scale-125 rotate-12' : 'scale-100 rotate-0'
              }`} 
                   style={{ 
                     filter: hoveredCard === index ? 'drop-shadow(0 4px 8px rgba(254, 92, 2, 0.3))' : 'none',
                     animation: hoveredCard === index ? 'none' : 'gentle-bounce 3s ease-in-out infinite'
                   }}>
                {member.emoji}
              </div>
              <h3 className="text-xl font-display font-bold text-gray-900 mb-2 text-center group-hover:text-primary transition-colors duration-300">
                {member.name}
              </h3>
              <p className="text-[#FE5C02] font-medium text-center mb-3 group-hover:scale-105 transition-transform duration-300">
                {member.role}
              </p>
              <p className="text-gray-700 text-center leading-relaxed group-hover:text-gray-900 transition-colors duration-300">
                {member.description}
              </p>
              
              {/* Subtle hover indicator */}
              <div className={`mt-4 h-1 bg-gradient-to-r from-primary to-primary/50 rounded-full transition-all duration-500 ${
                hoveredCard === index ? 'w-full opacity-100' : 'w-0 opacity-0'
              }`}></div>
            </div>
          ))}
        </div>

        {/* Vision & Partnership with animated counters */}
        <div className="max-w-4xl mx-auto">
          <div className={`bg-gradient-to-r from-[#FE5C02]/5 to-[#FF8A50]/5 rounded-3xl p-8 sm:p-12 border border-[#FE5C02]/10 transform transition-all duration-1000 hover:border-[#FE5C02]/20 hover:shadow-xl group ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`} style={{ transitionDelay: '0.9s' }}>
            
            {/* Animated background gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
            
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-gray-900 mb-8 text-center relative z-10 group-hover:scale-105 transition-transform duration-500">
              Vision à Long Terme
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center relative z-10">
              <div className="p-6 hover:scale-110 transition-all duration-500 cursor-pointer group/stat">
                <div className="text-3xl font-display font-bold text-[#FE5C02] mb-2 group-hover/stat:animate-pulse">
                  {counters.hospitals}+
                </div>
                <p className="text-gray-700 group-hover/stat:text-gray-900 transition-colors duration-300">
                  Hôpitaux et cliniques dans 20 pays d'ici 2030
                </p>
              </div>
              <div className="p-6 hover:scale-110 transition-all duration-500 cursor-pointer group/stat">
                <div className="text-3xl font-display font-bold text-[#FE5C02] mb-2 group-hover/stat:animate-pulse">
                  {counters.women.toLocaleString()}+
                </div>
                <p className="text-gray-700 group-hover/stat:text-gray-900 transition-colors duration-300">
                  Femmes accompagnées vers la reconstruction
                </p>
              </div>
              <div className="p-6 hover:scale-110 transition-all duration-500 cursor-pointer group/stat">
                <div className="text-3xl font-display font-bold text-[#FE5C02] mb-2 group-hover/stat:animate-pulse">
                  Global
                </div>
                <p className="text-gray-700 group-hover/stat:text-gray-900 transition-colors duration-300">
                  Accessibilité universelle et réduction des inégalités
                </p>
              </div>
            </div>
            
            <div className="mt-8 text-center relative z-10">
              <p className="text-gray-700 italic hover:text-gray-900 transition-colors duration-500 hover:scale-105 transform cursor-pointer">
                "Accompagner plus de 50 000 femmes à retrouver leur confiance et leur féminité d'ici 2030"
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;