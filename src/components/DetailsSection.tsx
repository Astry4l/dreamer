import React from "react";
import { toast } from "sonner";
import AccessRequestForm from "./AccessRequestForm";

const DetailsSection = () => {
  return (
    <section id="details" className="w-full bg-white py-0">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-2">
          {/* Left Card - The Impact */}
          <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-elegant">
            {/* Card Header with background image */}
            <div
              className="relative h-48 sm:h-64 p-6 sm:p-8 flex items-end"
              style={{
                backgroundImage: "url('/background-section3.png')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <h2 className="text-2xl sm:text-3xl font-display text-white font-bold">Impact transformateur</h2>
            </div>

            {/* Card Content */}
            <div
              className="bg-white p-4 sm:p-8"
              style={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #ECECEC",
              }}
            >
              <h3 className="text-lg sm:text-xl font-display mb-6 sm:mb-8">Plus qu'une prothèse, un nouveau départ</h3>

              <div className="space-y-4 sm:space-y-6">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#FE5C02] flex items-center justify-center mt-1 flex-shrink-0">
                    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M1 5L5 9L13 1"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="p-3 rounded-lg bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200">
                      <span className="font-semibold text-base text-gray-800">Liberté retrouvée:</span>
                      <p className="text-gray-600 text-sm mt-1">Sport, intimité, vie sociale sans contraintes</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#FE5C02] flex items-center justify-center mt-1 flex-shrink-0">
                    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M1 5L5 9L13 1"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="p-3 rounded-lg bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200">
                      <span className="font-semibold text-base text-gray-800">Confiance restaurée:</span>
                      <p className="text-gray-600 text-sm mt-1">Silhouette naturelle, estime de soi renforcée</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#FE5C02] flex items-center justify-center mt-1 flex-shrink-0">
                    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M1 5L5 9L13 1"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="p-3 rounded-lg bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200">
                      <span className="font-semibold text-base text-gray-800">Sérénité médicale:</span>
                      <p className="text-gray-600 text-sm mt-1">Aucun risque chirurgical, surveillance simplifiée</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#FE5C02] flex items-center justify-center mt-1 flex-shrink-0">
                    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M1 5L5 9L13 1"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="p-3 rounded-lg bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200">
                      <span className="font-semibold text-base text-gray-800">Économie durable:</span>
                      <p className="text-gray-600 text-sm mt-1">Investissement unique vs coûts récurrents</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-4 bg-gradient-to-r from-[#FE5C02]/10 to-orange-100 border border-[#FE5C02]/20 rounded-xl">
                <p className="text-[#FE5C02] font-semibold text-center">
                  ✨ Une révolution pour 3 millions de femmes en Europe
                </p>
              </div>
            </div>
          </div>

          {/* Right Card - Investor Access */}
          <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-elegant">
            {/* Card Header with background image */}
            <div
              className="relative h-48 sm:h-64 p-6 sm:p-8 flex flex-col items-start"
              style={{
                backgroundImage: "url('/background-section1.png')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="inline-block px-4 sm:px-6 py-2 border border-white text-white rounded-full text-xs mb-4">
                Le projet vous intéresse ?
              </div>
              <h2 className="text-2xl sm:text-3xl font-display text-white font-bold mt-auto">Accès investisseurs</h2>
            </div>

            {/* Card Content - Investor Information */}
            <div
              className="bg-white p-4 sm:p-8"
              style={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #ECECEC",
              }}
            >
              <p className="text-gray-600 text-sm sm:text-base mb-6 sm:mb-8 text-center">
                Data room disponible sur demande pour due diligence (résumé PI, feuille de route réglementaire,
                documentation technique).
              </p>

              <div className="mb-6 sm:mb-8">
                <h3 className="text-[#FE5C02] font-semibold text-lg mb-4">Documents disponibles</h3>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-gray-700">
                    <div className="w-2 h-2 rounded-full bg-gray-400 flex-shrink-0"></div>
                    <span className="text-sm sm:text-base">Résumé propriété intellectuelle</span>
                  </div>

                  <div className="flex items-center gap-3 text-gray-700">
                    <div className="w-2 h-2 rounded-full bg-gray-400 flex-shrink-0"></div>
                    <span className="text-sm sm:text-base">Feuille de route réglementaire FDA/CE</span>
                  </div>

                  <div className="flex items-center gap-3 text-gray-700">
                    <div className="w-2 h-2 rounded-full bg-gray-400 flex-shrink-0"></div>
                    <span className="text-sm sm:text-base">Jalons et documentation technique</span>
                  </div>

                  <div className="flex items-center gap-3 text-gray-700">
                    <div className="w-2 h-2 rounded-full bg-gray-400 flex-shrink-0"></div>
                    <span className="text-sm sm:text-base">Études précliniques et protocoles</span>
                  </div>

                  <div className="flex items-center gap-3 text-gray-700">
                    <div className="w-2 h-2 rounded-full bg-gray-400 flex-shrink-0"></div>
                    <span className="text-sm sm:text-base">Modèle économique détaillé</span>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <AccessRequestForm>
                  <button className="px-8 py-3 bg-[#FE5C02] hover:bg-[#E55302] text-white font-medium rounded-full transition-colors duration-300 mb-4">
                    Demander l'accès
                  </button>
                </AccessRequestForm>

                <p className="text-xs text-gray-500">Cliquer "Demander l'accès" pour ouvrir le formulaire de demande</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default DetailsSection;
