import React, { useEffect, useRef, useState } from "react";

const BusinessSection = () => {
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
    <section ref={sectionRef} className="w-full py-16 sm:py-24 bg-white" id="business">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-12 sm:mb-16">
          <div className="pulse-chip">
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-pulse-500 text-white mr-2">
              09
            </span>
            <span>Business Model</span>
          </div>
          <div className="flex-1 h-[1px] bg-gray-300"></div>
        </div>

        {/* Business Model Overview */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2
            className={`text-3xl sm:text-4xl font-display font-bold text-gray-900 mb-6 text-center transform transition-all duration-1000 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            Modèle économique évolutif
          </h2>
          <p
            className={`text-lg text-gray-700 leading-relaxed text-center transform transition-all duration-1000 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
            style={{ transitionDelay: "0.2s" }}
          >
            Un modèle B2B2C innovant qui maximise l'impact tout en assurant une rentabilité durable
          </p>
        </div>

        {/* Revenue Streams */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div
            className={`transform transition-all duration-1000 ${
              isVisible ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"
            }`}
            style={{ transitionDelay: "0.4s" }}
          >
            <div className="bg-gradient-to-br from-[#FE5C02]/5 to-[#FF8A50]/5 rounded-3xl p-8 h-full border border-[#FE5C02]/10">
              <h3 className="text-2xl font-display font-bold text-gray-900 mb-6">Sources de revenus</h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#FE5C02] flex items-center justify-center text-white text-sm font-bold">
                    1
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-gray-900 mb-2">Vente directe des dispositifs</h4>
                    <p className="text-gray-700 text-sm">
                      Prix premium justifié par l'innovation technologique et les bénéfices patients
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#FE5C02] flex items-center justify-center text-white text-sm font-bold">
                    2
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-gray-900 mb-2">Services d'accompagnement</h4>
                    <p className="text-gray-700 text-sm">Formation, suivi personnalisé et support technique continu</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#FE5C02] flex items-center justify-center text-white text-sm font-bold">
                    3
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-gray-900 mb-2">Licences technologiques</h4>
                    <p className="text-gray-700 text-sm">Expansion internationale via partenariats stratégiques</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className={`transform transition-all duration-1000 ${
              isVisible ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"
            }`}
            style={{ transitionDelay: "0.6s" }}
          >
            <div className="bg-white rounded-3xl p-8 shadow-elegant border border-gray-100 h-full">
              <h3 className="text-2xl font-display font-bold text-gray-900 mb-6">Commercialisation</h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-gray-900 flex items-center justify-center text-white text-sm font-bold">
                    1
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-gray-900 mb-2">Hôpitaux privés</h4>
                    <p className="text-gray-700 text-sm">Centres de cancérologie et cliniques spécialisées</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-gray-900 flex items-center justify-center text-white text-sm font-bold">
                    2
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-gray-900 mb-2">Chirurgiens libéraux</h4>
                    <p className="text-gray-700 text-sm">Réseau de praticiens spécialisés en reconstruction</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-gray-900 flex items-center justify-center text-white text-sm font-bold">
                    3
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-gray-900 mb-2">Expansion européenne</h4>
                    <p className="text-gray-700 text-sm">Déploiement progressif sur les marchés européens</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Financial Projections */}
        <div className="max-w-4xl mx-auto">
          <div
            className={`bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-8 sm:p-12 transform transition-all duration-1000 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
            style={{ transitionDelay: "0.8s" }}
          >
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-8 text-center">
              Projections financières
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="p-6">
                <div className="text-4xl font-display font-bold text-[#FE5C02] mb-2">Année 3</div>
                <div className="text-2xl font-display font-semibold text-white mb-2">Seuil de rentabilité</div>
                <p className="text-gray-300 text-sm">Équilibre opérationnel atteint</p>
              </div>
              <div className="p-6">
                <div className="text-4xl font-display font-bold text-[#FE5C02] mb-2">Année 5</div>
                <div className="text-2xl font-display font-semibold text-white mb-2">10M€ CA</div>
                <p className="text-gray-300 text-sm">Croissance exponentielle</p>
              </div>
              <div className="p-6">
                <div className="text-4xl font-display font-bold text-[#FE5C02] mb-2">30%</div>
                <div className="text-2xl font-display font-semibold text-white mb-2">Marge nette</div>
                <p className="text-gray-300 text-sm">Profitabilité élevée</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BusinessSection;
