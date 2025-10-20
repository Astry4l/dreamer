import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

const FeatureCard = ({ icon, title, description, index }: FeatureCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className={cn(
        "feature-card glass-card opacity-0 p-6 sm:p-8 rounded-3xl bg-white shadow-elegant border border-gray-100",
        "transform transition-all duration-700 hover:scale-105 hover:shadow-2xl hover:-translate-y-2",
        "hover:bg-gradient-to-br hover:from-[#FE5C02]/5 hover:to-[#FF8A50]/5",
        "perspective-1000 transform-gpu",
      )}
      style={{
        animationDelay: `${0.15 * index}s`,
        transform: `translateZ(${index * 10}px) rotateY(${index * 2}deg)`,
      }}
    >
      <div className="rounded-2xl bg-gradient-to-br from-[#FE5C02]/10 to-[#FF8A50]/10 w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110">
        {icon}
      </div>
      <h3 className="text-xl sm:text-2xl font-display font-bold mb-4 text-gray-900">{title}</h3>
      <p className="text-gray-700 leading-relaxed">{description}</p>
    </div>
  );
};

const Features = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const elements = entry.target.querySelectorAll(".fade-in-element");
            elements.forEach((el, index) => {
              setTimeout(() => {
                el.classList.add("animate-fade-in");
              }, index * 100);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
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
    <section className="py-16 sm:py-24 bg-gradient-to-b from-white to-gray-50" id="features" ref={sectionRef}>
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-16 animate-on-scroll">
          <div className="flex items-center gap-4 mb-8 justify-center">
            <div className="pulse-chip">
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-pulse-500 text-white mr-2">
                10
              </span>
              <span>Avantages</span>
            </div>
            <div className="flex-1 h-[1px] bg-gray-300 max-w-xs"></div>
          </div>
          <h2 className="text-4xl font-display font-bold tracking-tight text-gray-900 mb-4">
            Avantages concurrentiels
          </h2>
          <p className="text-lg text-gray-600">
            Des fonctionnalités révolutionnaires qui transforment l'expérience de la reconstruction mammaire.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-1000">
          <FeatureCard
            icon={<span className="text-2xl">🔬</span>}
            title="Innovation brevetée"
            description="Technologie révolutionnaire développée depuis 2016 avec protection intellectuelle complète et ambitions réglementaires FDA/CE."
            index={0}
          />
          <FeatureCard
            icon={<span className="text-2xl">🩺</span>}
            title="Non-invasif"
            description="Aucune chirurgie supplémentaire, aucune cicatrice, aucune complication. Une approche douce qui respecte le corps."
            index={1}
          />
          <FeatureCard
            icon={<span className="text-2xl">✨</span>}
            title="Confort optimal"
            description="Dispositif ultra-léger et discret, conçu pour un port confortable 24h/24 sans gêne ni contrainte."
            index={2}
          />
          <FeatureCard
            icon={<span className="text-2xl">🎯</span>}
            title="Personnalisation"
            description="Adaptation parfaite à chaque morphologie pour un résultat naturel et sur-mesure unique."
            index={3}
          />
          <FeatureCard
            icon={<span className="text-2xl">💎</span>}
            title="Qualité premium"
            description="Matériaux biocompatibles de haute qualité certifiés, durabilité exceptionnelle garantie 5+ ans."
            index={4}
          />
          <FeatureCard
            icon={<span className="text-2xl">🌟</span>}
            title="Résultats naturels"
            description="Restauration de la symétrie avec un aspect et un toucher authentiques, redonnant confiance et dignité."
            index={5}
          />
        </div>
      </div>
    </section>
  );
};

export default Features;
