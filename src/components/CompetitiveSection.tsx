import React, { useEffect, useRef, useState } from "react";
import { ChevronRight, Zap, Shield, Heart, TrendingUp } from "lucide-react";

const CompetitiveSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeComparison, setActiveComparison] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const comparisons = [
    {
      id: 1,
      category: "Approche Médicale",
      icon: Shield,
      color: "from-blue-500 to-cyan-500",
      bgGradient: "from-blue-500/10 to-cyan-500/10",
      competitor: {
        title: "Solutions Chirurgicales",
        problems: [
          "Intervention lourde et risquée",
          "Hospitalisation prolongée", 
          "Complications post-opératoires",
          "Suivi médical intensif"
        ],
        score: "2/10",
        risk: "Élevé"
      },
      dreamer: {
        title: "DREAMER",
        advantages: [
          "Solution 100% non invasive",
          "Utilisation immédiate",
          "Aucun risque médical", 
          "Autonomie totale"
        ],
        score: "10/10",
        risk: "Nul"
      }
    },
    {
      id: 2,
      category: "Expérience Utilisateur", 
      icon: Heart,
      color: "from-pink-500 to-rose-500",
      bgGradient: "from-pink-500/10 to-rose-500/10",
      competitor: {
        title: "Prothèses Classiques",
        problems: [
          "Inconfort quotidien",
          "Poids et encombrement",
          "Maintenance complexe",
          "Résultat artificiel"
        ],
        score: "3/10",
        risk: "Moyen"
      },
      dreamer: {
        title: "DREAMER",
        advantages: [
          "Confort exceptionnel",
          "Légèreté révolutionnaire", 
          "Entretien minimal",
          "Aspect ultra-naturel"
        ],
        score: "10/10",
        risk: "Nul"
      }
    },
    {
      id: 3,
      category: "Impact Économique",
      icon: TrendingUp,
      color: "from-green-500 to-emerald-500", 
      bgGradient: "from-green-500/10 to-emerald-500/10",
      competitor: {
        title: "Reconstruction Traditionnelle",
        problems: [
          "Coûts médicaux élevés",
          "Arrêts de travail répétés",
          "Frais de suivi continus",
          "Risque de reprises"
        ],
        score: "4/10",
        risk: "Élevé"
      },
      dreamer: {
        title: "DREAMER", 
        advantages: [
          "Investissement maîtrisé",
          "Reprise d'activité immédiate",
          "Suivi allégé",
          "Solution pérenne"
        ],
        score: "9/10",
        risk: "Faible"
      }
    },
    {
      id: 4,
      category: "Vision Long Terme",
      icon: Zap,
      color: "from-purple-500 to-indigo-500",
      bgGradient: "from-purple-500/10 to-indigo-500/10", 
      competitor: {
        title: "Solutions Existantes",
        problems: [
          "Durabilité limitée",
          "Évolutions technologiques lentes", 
          "Approche standardisée",
          "Innovation freinée"
        ],
        score: "3/10",
        risk: "Moyen"
      },
      dreamer: {
        title: "DREAMER",
        advantages: [
          "Durabilité optimisée",
          "Innovation continue",
          "Personnalisation avancée", 
          "Évolution technologique"
        ],
        score: "10/10",
        risk: "Nul"
      }
    }
  ];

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

  const handleManualComparisonChange = (index: number) => {
    setActiveComparison(index);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    if (isVisible) {
      intervalRef.current = setInterval(() => {
        setActiveComparison((prev) => (prev + 1) % comparisons.length);
      }, 8000);
    }
  };

  useEffect(() => {
    if (isVisible) {
      intervalRef.current = setInterval(() => {
        setActiveComparison((prev) => (prev + 1) % comparisons.length);
      }, 8000);
      return () => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
      };
    }
  }, [isVisible, comparisons.length]);

  const currentComparison = comparisons[activeComparison];
  const { icon: IconComponent } = currentComparison;

  return (
    <section ref={sectionRef} className="relative min-h-screen py-20 bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 overflow-hidden" id="competitive">
      
      {/* Premium background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-primary/10 to-purple-500/10 rounded-full blur-3xl animate-pulse opacity-70"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-pink-500/10 to-primary/10 rounded-full blur-3xl animate-pulse opacity-70" style={{ animationDelay: '2s' }}></div>
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
        
        {/* Premium floating particles */}
        <div className="absolute top-20 left-1/3 w-2 h-2 bg-primary/40 rounded-full animate-ping" style={{ animationDelay: '0.5s', animationDuration: '4s' }}></div>
        <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-purple-400/60 rounded-full animate-ping" style={{ animationDelay: '2s', animationDuration: '5s' }}></div>
        <div className="absolute bottom-1/3 left-1/5 w-1.5 h-1.5 bg-pink-400/50 rounded-full animate-ping" style={{ animationDelay: '3s', animationDuration: '3.5s' }}></div>
      </div>

      <div className="container px-6 lg:px-8 mx-auto relative z-10">
        
        {/* Refined Header */}
        <div className="text-center mb-16">
          <div className="pulse-chip mx-auto mb-8 bg-white/5 backdrop-blur-md border-white/10 text-white hover:bg-white/10 transition-all duration-500">
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-primary text-white mr-2">05</span>
            <span>Avantage Concurrentiel</span>
          </div>
          
          <h2 className={`text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white mb-6 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            DREAMER Redéfinit
            <span className="block bg-gradient-to-r from-primary to-pink-500 bg-clip-text text-transparent">
              Les Standards
            </span>
          </h2>
          
          <p className={`text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`} style={{ transitionDelay: '0.2s' }}>
            Une comparaison objective révèle la supériorité technologique et humaine de notre approche révolutionnaire
          </p>
        </div>

        {/* Premium Category Navigation */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {comparisons.map((comparison, index) => {
            const { icon: CategoryIcon } = comparison;
            return (
              <button
                key={comparison.id}
                onClick={() => handleManualComparisonChange(index)}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`group relative px-6 py-4 rounded-2xl font-medium transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 ${
                  activeComparison === index
                    ? 'bg-gradient-to-r from-primary to-primary/80 text-white shadow-2xl shadow-primary/25'
                    : 'bg-white/5 text-gray-300 hover:bg-white/10 backdrop-blur-md border border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex items-center gap-3">
                  <CategoryIcon className={`w-5 h-5 transition-all duration-300 ${
                    activeComparison === index ? 'text-white' : 'text-primary'
                  } ${hoveredCard === index ? 'scale-110 rotate-12' : ''}`} />
                  <span className="text-sm lg:text-base">{comparison.category}</span>
                </div>
                
                {activeComparison === index && (
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/20 to-primary/10 animate-pulse -z-10"></div>
                )}
              </button>
            );
          })}
        </div>

        {/* Premium Comparison Display */}
        <div className="max-w-7xl mx-auto">
          
          {/* Category Header */}
          <div className={`text-center mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${currentComparison.color} p-4 shadow-2xl`}>
                <IconComponent className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-display font-bold text-white">
                {currentComparison.category}
              </h3>
            </div>
          </div>

          {/* Comparison Cards - Clean Layout */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 mb-16">
            
            {/* Competitor Card */}
            <div className={`group transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
            }`} style={{ transitionDelay: '0.3s' }}>
              <div className="relative h-full">
                
                {/* Clean glass card */}
                <div className="relative bg-gradient-to-br from-red-900/15 to-red-800/10 backdrop-blur-xl border border-red-500/20 rounded-3xl p-8 h-full group-hover:border-red-500/30 transition-all duration-300">
                  
                  {/* Header */}
                  <div className="relative z-10 text-center mb-8">
                    <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-xl">
                      <div className="text-3xl">⚠️</div>
                    </div>
                    <h4 className="text-2xl font-display font-bold text-red-400 mb-3">
                      {currentComparison.competitor.title}
                    </h4>
                    <div className="flex items-center justify-center gap-4 text-sm">
                      <span className="px-3 py-1 bg-red-500/20 text-red-300 rounded-full border border-red-500/30">
                        Score: {currentComparison.competitor.score}
                      </span>
                      <span className="px-3 py-1 bg-red-500/20 text-red-300 rounded-full border border-red-500/30">
                        Risque: {currentComparison.competitor.risk}
                      </span>
                    </div>
                  </div>
                  
                  {/* Problems list */}
                  <div className="relative z-10 space-y-4 mb-8">
                    {currentComparison.competitor.problems.map((problem, index) => (
                      <div 
                        key={index}
                        className="flex items-start gap-4 animate-fade-in"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <div className="w-6 h-6 rounded-full bg-red-500/20 border border-red-500/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <div className="w-2 h-2 rounded-full bg-red-500"></div>
                        </div>
                        <p className="text-gray-300 leading-relaxed">{problem}</p>
                      </div>
                    ))}
                  </div>
                  
                  {/* Status indicator */}
                  <div className="relative z-10 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-center">
                    <p className="text-red-400 font-medium flex items-center justify-center gap-2">
                      <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                      Limitations critiques
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* DREAMER Card */}  
            <div className={`group transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
            }`} style={{ transitionDelay: '0.5s' }}>
              <div className="relative h-full">
                
                {/* Clean glass card with DREAMER branding */}
                <div className="relative bg-gradient-to-br from-primary/20 to-primary/10 backdrop-blur-xl border border-primary/30 rounded-3xl p-8 h-full group-hover:border-primary/50 transition-all duration-300 group-hover:shadow-xl group-hover:shadow-primary/10">
                  
                  {/* Success indicator */}
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center shadow-lg">
                    <div className="text-white text-sm font-bold">✓</div>
                  </div>
                  
                  {/* Header */}
                  <div className="relative z-10 text-center mb-8">
                    <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/80 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-xl group-hover:scale-105 transition-transform duration-300">
                      <div className="text-3xl">✨</div>
                    </div>
                    <h4 className="text-2xl font-display font-bold text-white mb-3">
                      {currentComparison.dreamer.title}
                    </h4>
                    <div className="flex items-center justify-center gap-4 text-sm">
                      <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full border border-green-500/30">
                        Score: {currentComparison.dreamer.score}
                      </span>
                      <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full border border-green-500/30">
                        Risque: {currentComparison.dreamer.risk}
                      </span>
                    </div>
                  </div>
                  
                  {/* Advantages list */}
                  <div className="relative z-10 space-y-4 mb-8">
                    {currentComparison.dreamer.advantages.map((advantage, index) => (
                      <div 
                        key={index}
                        className="flex items-start gap-4 animate-fade-in"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <div className="w-6 h-6 rounded-full bg-green-500/20 border border-green-500/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <ChevronRight className="w-3 h-3 text-green-400" />
                        </div>
                        <p className="text-white leading-relaxed font-medium">{advantage}</p>
                      </div>
                    ))}
                  </div>
                  
                  {/* Status indicator */}
                  <div className="relative z-10 p-4 bg-green-500/10 border border-green-500/30 rounded-xl text-center">
                    <p className="text-green-400 font-medium flex items-center justify-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      Innovation révolutionnaire
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* VS Indicator - Clean Professional Design */}
          <div className="flex justify-center my-12 relative z-10">
            <div className="relative group">
              <div className="w-20 h-20 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-primary/50 rounded-2xl flex items-center justify-center shadow-xl backdrop-blur-sm transition-all duration-500 group-hover:border-primary group-hover:scale-105">
                <span className="text-white font-bold text-xl tracking-wider">VS</span>
              </div>
              
              {/* Subtle pulse effect - only on hover */}
              <div className="absolute inset-0 rounded-2xl bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Clean border glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-2xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
            </div>
          </div>

          {/* Clean Progress Indicators */}
          <div className="flex justify-center gap-4 mt-16">
            {comparisons.map((_, index) => (
              <button
                key={index}
                className={`relative w-4 h-4 rounded-full transition-all duration-300 hover:scale-110 ${
                  activeComparison === index 
                    ? 'bg-primary shadow-lg shadow-primary/30' 
                    : 'bg-white/30 hover:bg-white/50'
                }`}
                onClick={() => handleManualComparisonChange(index)}
              >
                {activeComparison === index && (
                  <div className="absolute inset-0 rounded-full bg-primary/20 animate-pulse"></div>
                )}
              </button>
            ))}
          </div>

          {/* Premium Call to Action */}
          <div className={`text-center mt-20 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`} style={{ transitionDelay: '1s' }}>
            <div className="relative bg-gradient-to-r from-primary/10 to-purple-500/10 backdrop-blur-xl border border-primary/20 rounded-3xl p-10 max-w-4xl mx-auto group hover:border-primary/30 transition-all duration-500">
              
              {/* Background glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-purple-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <h3 className="text-3xl font-display font-bold text-white mb-6">
                  La Différence DREAMER
                </h3>
                <p className="text-gray-300 text-xl mb-8 leading-relaxed max-w-3xl mx-auto">
                  Chaque aspect de DREAMER a été conçu pour surpasser les limitations des solutions actuelles. 
                  L'innovation au service de l'excellence médicale.
                </p>
                
                {/* Statistics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">10/10</div>
                    <div className="text-gray-400 text-sm">Score Moyen DREAMER</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-red-400 mb-2">3/10</div>
                    <div className="text-gray-400 text-sm">Score Moyen Concurrents</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-400 mb-2">+300%</div>
                    <div className="text-gray-400 text-sm">Supériorité Technique</div>
                  </div>
                </div>
                
                <a 
                  href="#technology"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-primary to-primary/80 text-white font-semibold rounded-2xl hover:from-primary/90 hover:to-primary transition-all duration-300 transform hover:scale-105 shadow-2xl shadow-primary/25 cursor-pointer"
                >
                  <span>Découvrir la Technologie</span>
                  <ChevronRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompetitiveSection;