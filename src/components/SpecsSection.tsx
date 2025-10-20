import React from "react";

const SpecsSection = () => {
  return (
    <section className="w-full py-6 sm:py-10 bg-white" id="specifications">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        {/* Header with badge and line */}
        <div className="flex items-center gap-4 mb-8 sm:mb-16">
          <div className="flex items-center gap-4">
            <div className="pulse-chip">
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-pulse-500 text-white mr-2">
                3
              </span>
              <span>Innovation</span>
            </div>
          </div>
          <div className="flex-1 h-[1px] bg-gray-300"></div>
        </div>

        {/* Main content with text mask image and scroll reveal animation */}
        <div className="max-w-6xl pl-4 sm:pl-8 w-full">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display leading-tight mb-8 sm:mb-12 animate-on-scroll">
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-[#FE5C02] to-[#FF8A50]">
              DREAMER combine innovation technologique et excellence médicale.
            </span>
          </h2>
          <p className="font-bold text-[#FE5C02]">
            NOTRE DISPOSITIF BREVETÉ UTILISE UNE APPROCHE RÉVOLUTIONNAIRE POUR RESTAURER NATURELLEMENT LA SYMÉTRIE
            MAMMAIRE, SANS CHIRURGIE INVASIVE NI COMPLICATIONS POST-OPÉRATOIRES.
          </p>

          {/* Technical specifications with reveal animation */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-12 sm:mt-16">
            <div
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg animate-on-scroll border border-gray-100"
              style={{ animationDelay: "0.2s" }}
            >
              <h3 className="font-display font-bold text-xl mb-3 text-gray-900">Technologie brevetée</h3>
              <p className="text-gray-700">Innovation protégée depuis 2016 avec ambition réglementaire FDA/CE</p>
            </div>

            <div
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg animate-on-scroll border border-gray-100"
              style={{ animationDelay: "0.4s" }}
            >
              <h3 className="font-display font-bold text-xl mb-3 text-gray-900">Non-invasif</h3>
              <p className="text-gray-700">Aucune chirurgie supplémentaire, aucune complication post-opératoire</p>
            </div>

            <div
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg animate-on-scroll border border-gray-100"
              style={{ animationDelay: "0.6s" }}
            >
              <h3 className="font-display font-bold text-xl mb-3 text-gray-900">Résultats naturels</h3>
              <p className="text-gray-700">
                Restauration de la symétrie mammaire avec un aspect et un toucher authentiques
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecsSection;
