import React from "react";

const ProblemSection = () => {
  return (
    <section id="problem" className="section-container animate-on-scroll">
      <div className="text-center mb-16">
        <h2 className="section-title text-gray-900">
          Un Défi Médical Majeur
        </h2>
        <p className="section-subtitle mx-auto">
          Le cancer du sein est le cancer le plus fréquent au monde avec plus de 2,5 millions de nouveaux cas en 2024 contre 2,3 millions en 2020, soit une augmentation de 1,1 % par an. Environ 30 % impliquent une mastectomie.
        </p>
        <p className="text-sm text-gray-500 mt-4 italic">
          Sources : GLOBOCAN report – World Health Organization (WHO), INCa, Santé Publique France (BEH), Société Française de Sénologie et Pathologie Mammaire (SFSPM), PubMed, Journal of Clinical Oncology.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="glass-card p-8">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="text-xl font-bold ml-4 text-gray-900">Chiffres Alarmants</h3>
            </div>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-pulse-500 rounded-full mr-3"></span>
                <strong>2,5M</strong> nouveaux cas en 2024 vs 2,3M en 2020 (+1,1%/an)
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-pulse-500 rounded-full mr-3"></span>
                <strong>30%</strong> nécessitent une mastectomie
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-pulse-500 rounded-full mr-3"></span>
                Seulement <strong>10%</strong> optent pour la reconstruction
              </li>
            </ul>
          </div>

          <div className="glass-card p-8">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">⚠️</span>
              </div>
              <h3 className="text-xl font-bold ml-4 text-gray-900">Limitations Actuelles</h3>
            </div>
            <div className="space-y-4">
              <div className="border-l-4 border-red-300 pl-4">
                <h4 className="font-semibold text-gray-900">Autogreffe abdominale ou dorsale</h4>
                <p className="text-sm text-gray-600">Intervention de 7 à 8 heures sous anesthésie générale, risque d'échec allant de 2 à 4 %</p>
                <span className="text-pulse-600 font-medium">Coût total environ 12 000 €</span>
              </div>
              <div className="border-l-4 border-red-300 pl-4">
                <h4 className="font-semibold text-gray-900">Prothèses mammaires</h4>
                <p className="text-sm text-gray-600">Risque de complications post-opératoires, rejet de l'implant, capsule fibreuse, risque rare de lymphome (LAGC-AIM)</p>
                <span className="text-pulse-600 font-medium">Coût environ 9 000 €</span>
              </div>
              <div className="border-l-4 border-red-300 pl-4">
                <h4 className="font-semibold text-gray-900">Injections de tissus graisseux</h4>
                <p className="text-sm text-gray-600">Technique difficile sous une peau rigide, risque d'échec si les cellules ne prennent pas ou si les réserves sont insuffisantes</p>
                <span className="text-pulse-600 font-medium">Coût environ 10 000 €</span>
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="bg-gray-50 rounded-2xl p-8 text-center">
            <div className="w-24 h-24 bg-red-100 rounded-full mx-auto mb-6 flex items-center justify-center">
              <span className="text-4xl">💔</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Une Solution Urgente Nécessaire
            </h3>
            <div className="space-y-4 text-left">
              <p className="text-gray-700">
                <strong>Pourquoi si peu de femmes choisissent la reconstruction ?</strong>
              </p>
              <ul className="space-y-2 text-gray-600">
                <li>• Risques chirurgicaux élevés</li>
                <li>• Procédures complexes et longues</li>
                <li>• Coûts importants avec dépassements</li>
                <li>• Hospitalisations prolongées</li>
                <li>• Résultats incertains</li>
              </ul>
              <div className="mt-6 p-4 bg-pulse-50 rounded-lg border border-pulse-200">
                <p className="text-pulse-700 font-medium text-center">
                  Il faut une alternative non invasive, sûre et accessible
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;