import React, { useState, useEffect, useRef } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "Le dispositif est-il déjà approuvé par une autorité réglementaire ?",
    answer: "En cours de préparation réglementaire avec étapes planifiées, sans commercialisation avant autorisations (FDA puis CE)."
  },
  {
    question: "En quoi DREAMER diffère-t-il des approches invasives ?",
    answer: "Positionnement non invasif pour la préparation tissulaire et la lutte contre la rigidité cicatricielle."
  },
  {
    question: "Quelles protections PI sont en place ?",
    answer: "Famille de brevets incluant dépôts PCT et brevet européen."
  },
  {
    question: "Quel est le plan d'adoption clinique ?",
    answer: "Sites pilotes à forte expertise, KOLs reconstructeurs, protocole d'évaluation progressif."
  },
  {
    question: "Quel est l'usage des fonds levés ?",
    answer: "Finalisation techniques/préséries, documentation, études et premières mises sur le marché."
  },
  {
    question: "Quels sont les risques principaux ?",
    answer: "Risques réglementaires, concurrence, validation clinique."
  },
  {
    question: "Calendrier réglementaire ?",
    answer: "FDA 2026, CE 2027, lancement commercial 2027."
  },
  {
    question: "Différenciation vs existant ?",
    answer: "Non invasif, ambulatoire, technologie brevetée."
  }
];

const FAQItem = ({ item, index, isOpen, onToggle }: { 
  item: FAQItem; 
  index: number; 
  isOpen: boolean; 
  onToggle: () => void; 
}) => {
  return (
    <div 
      className={`border border-gray-200 rounded-2xl overflow-hidden transition-all duration-500 ${
        isOpen ? 'bg-gradient-to-r from-orange-50 to-red-50 border-[#FE5C02]/30 shadow-lg' : 'bg-white hover:shadow-md'
      }`}
      style={{ transitionDelay: `${index * 50}ms` }}
    >
      <button
        className="w-full p-6 text-left flex items-center justify-between group transition-all duration-300"
        onClick={onToggle}
      >
        <span className={`font-display font-semibold text-lg pr-4 transition-colors duration-300 ${
          isOpen ? 'text-[#FE5C02]' : 'text-gray-800 group-hover:text-[#FE5C02]'
        }`}>
          {item.question}
        </span>
        <ChevronDown 
          className={`w-6 h-6 transition-all duration-300 flex-shrink-0 ${
            isOpen ? 'rotate-180 text-[#FE5C02]' : 'text-gray-400 group-hover:text-[#FE5C02]'
          }`}
        />
      </button>
      
      <div className={`overflow-hidden transition-all duration-500 ${
        isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="px-6 pb-6">
          <div className="h-px bg-gradient-to-r from-[#FE5C02]/20 to-transparent mb-4"></div>
          <p className="text-gray-700 leading-relaxed font-medium">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
};

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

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

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section 
      ref={sectionRef}
      className="w-full py-20 sm:py-32 bg-gradient-to-br from-gray-50 via-white to-orange-50/30 relative overflow-hidden"
      id="faq"
    >
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#FE5C02]/5 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-orange-100/50 to-transparent rounded-full blur-2xl"></div>
      
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto relative z-10">
        {/* Header */}
        <div className={`text-center mb-16 transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="p-3 bg-[#FE5C02]/10 rounded-2xl">
              <HelpCircle className="w-8 h-8 text-[#FE5C02]" />
            </div>
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-gray-900 mb-6">
            FAQ Investisseurs
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Réponses aux questions essentielles pour comprendre l'opportunité DREAMER
          </p>
        </div>

        {/* FAQ Items */}
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqData.map((item, index) => (
              <div
                key={index}
                className={`transform transition-all duration-700 ${
                  isVisible 
                    ? 'translate-y-0 opacity-100' 
                    : 'translate-y-8 opacity-0'
                }`}
                style={{ transitionDelay: `${(index + 2) * 100}ms` }}
              >
                <FAQItem
                  item={item}
                  index={index}
                  isOpen={openIndex === index}
                  onToggle={() => toggleFAQ(index)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom decorative element */}
        <div className={`mt-16 text-center transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`} style={{ transitionDelay: '1000ms' }}>
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#FE5C02]/10 to-orange-100/50 rounded-full border border-[#FE5C02]/20">
            <div className="w-2 h-2 bg-[#FE5C02] rounded-full animate-pulse"></div>
            <span className="text-[#FE5C02] font-semibold text-sm">
              Questions supplémentaires ? Contactez notre équipe
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;