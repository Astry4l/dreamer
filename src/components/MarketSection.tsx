import React, { useEffect, useRef, useState } from "react";

const MarketSection = () => {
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
    <section ref={sectionRef} className="w-full py-16 sm:py-24 bg-gradient-to-b from-white to-gray-50" id="market">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-12 sm:mb-16">
          <div className="pulse-chip">
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-pulse-500 text-white mr-2">
              04
            </span>
            <span>Marché</span>
          </div>
          <div className="flex-1 h-[1px] bg-gray-300"></div>
        </div>

        {/* Market Size Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 mb-16">
          <div
            className={`transform transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
            style={{ transitionDelay: "0.2s" }}
          >
            <div className="bg-white rounded-3xl shadow-elegant p-8 sm:p-10 border border-gray-100">
              <div className="text-center">
                <h3 className="text-5xl sm:text-6xl font-display font-bold text-[#FE5C02] mb-4">593,61M$</h3>
                <p className="text-xl font-display font-semibold text-gray-900 mb-4">Marché mondial 2020</p>
                <p className="text-gray-700 leading-relaxed">
                  Marché de la reconstruction mammaire estimé à 593,61 millions USD en 2020
                </p>
              </div>
            </div>
          </div>

          <div
            className={`transform transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
            style={{ transitionDelay: "0.4s" }}
          >
            <div className="bg-white rounded-3xl shadow-elegant p-8 sm:p-10 border border-gray-100">
              <div className="text-center">
                <h3 className="text-5xl sm:text-6xl font-display font-bold text-[#FE5C02] mb-4">945,27M$</h3>
                <p className="text-xl font-display font-semibold text-gray-900 mb-4">Projection 2028</p>
                <p className="text-gray-700 leading-relaxed">
                  Croissance projetée avec un taux annuel moyen de 6,1% jusqu'en 2028
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Market Opportunity */}
        <div className="max-w-4xl mx-auto mb-16">
          <div
            className={`transform transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
            style={{ transitionDelay: "0.6s" }}
          >
            <div className="bg-gradient-to-r from-[#FE5C02]/5 to-[#FF8A50]/5 rounded-3xl p-8 sm:p-12 border border-[#FE5C02]/10">
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-gray-900 mb-6 text-center">
                Opportunité de marché exceptionnelle
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div>
                  <div className="text-3xl font-display font-bold text-[#FE5C02] mb-2">2 Mds$</div>
                  <p className="text-gray-700">Potentiel de marché d'ici 2030</p>
                </div>
                <div>
                  <div className="text-3xl font-display font-bold text-[#FE5C02] mb-2">6,1%</div>
                  <p className="text-gray-700">Taux de croissance annuel moyen</p>
                </div>
                <div>
                  <div className="text-3xl font-display font-bold text-[#FE5C02] mb-2">90%</div>
                  <p className="text-gray-700">des femmes renoncent à la reconstruction actuelle</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Projections Financières */}
        <div className="max-w-4xl mx-auto mb-16">
          <div
            className={`transform transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
            style={{ transitionDelay: "0.8s" }}
          >
            <div className="bg-white rounded-3xl shadow-elegant p-8 sm:p-12 border border-gray-100">
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-gray-900 mb-8 text-center">
                Projections financières
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center">
                <div className="p-6 bg-gradient-to-br from-[#FE5C02]/10 to-[#FF8A50]/10 rounded-2xl">
                  <div className="text-2xl font-display font-bold text-[#FE5C02] mb-2">Année 3</div>
                  <p className="text-gray-700 font-medium">Seuil de rentabilité opérationnelle attendu</p>
                </div>
                <div className="p-6 bg-gradient-to-br from-[#FE5C02]/10 to-[#FF8A50]/10 rounded-2xl">
                  <div className="text-2xl font-display font-bold text-[#FE5C02] mb-2">Année 5</div>
                  <p className="text-gray-700 font-medium">
                    Croissance exponentielle visée : 10M€ de chiffre d'affaires avec marge nette de 30 %
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Jalons Réglementaires */}
        <div className="max-w-4xl mx-auto">
          <div
            className={`transform transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
            style={{ transitionDelay: "1s" }}
          >
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-3xl p-8 sm:p-12 border border-gray-200">
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-gray-900 mb-8 text-center">
                Roadmap réglementaire
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div className="p-6">
                  <div className="text-lg font-display font-bold text-gray-900 mb-2">Brevets</div>
                  <p className="text-gray-700">Dépôt des brevets PCT et européens</p>
                </div>
                <div className="p-6">
                  <div className="text-lg font-display font-bold text-[#FE5C02] mb-2">FDA 2026</div>
                  <p className="text-gray-700">Autorisations prévues FDA</p>
                </div>
                <div className="p-6">
                  <div className="text-lg font-display font-bold text-[#FE5C02] mb-2">CE 2027</div>
                  <p className="text-gray-700">Certification européenne</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarketSection;
