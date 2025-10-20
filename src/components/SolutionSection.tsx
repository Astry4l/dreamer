import React from "react";

const SolutionSection = () => {
  return (
    <section id="solution" className="section-container animate-on-scroll">
      <div className="text-center mb-16">
        <div className="pulse-chip mb-6 mx-auto">
          Dispositif Médical Breveté
        </div>
        <h2 className="section-title text-gray-900">
          DREAMER : La Solution Non Invasive
        </h2>
        <p className="section-subtitle mx-auto">
          Le premier dispositif médical breveté qui révolutionne la reconstruction mammaire 
          en préparant les tissus en douceur, sans chirurgie lourde.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
        <div>
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-pulse-500 to-pink-500 rounded-2xl blur opacity-20"></div>
            <div className="relative bg-white p-8 rounded-2xl shadow-elegant">
              <div className="w-16 h-16 bg-gradient-to-br from-pulse-500 to-pink-500 rounded-2xl mx-auto mb-6 flex items-center justify-center">
                <span className="text-2xl text-white">🔬</span>
              </div>
              <h3 className="text-2xl font-bold text-center mb-6 text-gray-900">
                DREAMER®
              </h3>
              <p className="text-gray-700 text-center mb-6">
                Dispositif médical de <strong>Catégorie II</strong> qui lutte contre la rigidité 
                cicatricielle induite par la mastectomie, chimiothérapie et radiothérapie.
              </p>
              <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-lg">
                <p className="text-center font-medium text-gray-800">
                  Reconstruction moins contraignante, moins dangereuse, ambulatoire
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold text-gray-900 mb-6">
            Avantages Révolutionnaires
          </h3>
          
          <div className="feature-card bg-gradient-to-br from-green-50 to-green-100 border border-green-200">
            <div className="flex items-center mb-3">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white text-lg">✓</span>
              </div>
              <h4 className="font-semibold ml-3 text-green-800">Non Invasif</h4>
            </div>
            <p className="text-green-700">Aucune chirurgie, aucune hospitalisation nécessaire</p>
          </div>

          <div className="feature-card bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200">
            <div className="flex items-center mb-3">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white text-lg">🏥</span>
              </div>
              <h4 className="font-semibold ml-3 text-blue-800">Ambulatoire</h4>
            </div>
            <p className="text-blue-700">Traitement à domicile ou en consultation externe</p>
          </div>

          <div className="feature-card bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200">
            <div className="flex items-center mb-3">
              <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white text-lg">🛡️</span>
              </div>
              <h4 className="font-semibold ml-3 text-purple-800">Sécurisé</h4>
            </div>
            <p className="text-purple-700">Risques minimaux, technologie éprouvée</p>
          </div>

          <div className="feature-card bg-gradient-to-br from-orange-50 to-orange-100 border border-orange-200">
            <div className="flex items-center mb-3">
              <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                <span className="text-white text-lg">💰</span>
              </div>
              <h4 className="font-semibold ml-3 text-orange-800">Économique</h4>
            </div>
            <p className="text-orange-700">Coût réduit par rapport aux méthodes traditionnelles</p>
          </div>
        </div>
      </div>

      <div className="glass-card p-8 text-center">
        <h3 className="text-xl font-bold text-gray-900 mb-4">
          Comment DREAMER Révolutionne la Reconstruction
        </h3>
        <p className="text-gray-700 max-w-4xl mx-auto leading-relaxed">
          DREAMER génère un échafaudage receveur biologique in situ qui favorise la survie 
          de grands volumes de greffe de graisse autologue. Cette expansion tissulaire externe 
          assistée prépare idéalement les tissus pour une reconstruction réussie.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <span className="px-4 py-2 bg-pulse-100 text-pulse-800 rounded-full text-sm font-medium">
            Technologie Brevetée
          </span>
          <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">
            Approche Douce
          </span>
          <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
            Régénération Tissulaire
          </span>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;