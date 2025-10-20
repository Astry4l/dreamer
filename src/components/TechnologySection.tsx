import React, { useEffect, useRef, useState } from "react";

const TechnologySection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeFeature, setActiveFeature] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const features = [
    {
      title: "Aspiration douce",
      description: "Stimule les tissus cutanés et l'élasticité pour préparer la reconstruction mammaire",
      icon: "💨",
    },
    {
      title: "Vibration ciblée",
      description: "Active la circulation sanguine et favorise la régénération tissulaire",
      icon: "📳",
    },
    {
      title: "Éclairage LED rouge",
      description: "Régénère et cicatrise les tissus grâce à la photobiomodulation",
      icon: "💡",
    },
    {
      title: "Intervention minimale",
      description: "Transfert de graisse uniquement, technique déjà éprouvée en esthétique",
      icon: "🎯",
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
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

  const handleManualFeatureChange = (index: number) => {
    setActiveFeature(index);
    // Réinitialiser le timer
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    if (isVisible) {
      intervalRef.current = setInterval(() => {
        setActiveFeature((prev) => (prev + 1) % features.length);
      }, 5000);
    }
  };

  useEffect(() => {
    if (isVisible) {
      intervalRef.current = setInterval(() => {
        setActiveFeature((prev) => (prev + 1) % features.length);
      }, 5000);
      return () => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
      };
    }
  }, [isVisible, features.length]);

  return (
    <section ref={sectionRef} className="w-full py-16 sm:py-24 bg-white" id="technology">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-12 sm:mb-16">
          <div className="pulse-chip">
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-pulse-500 text-white mr-2">
              06
            </span>
            <span>Technologie</span>
          </div>
          <div className="flex-1 h-[1px] bg-gray-300"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 items-center">
          {/* Left side - Feature Titles Only */}
          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 mb-8">
              DREAMER Catégorie II - Technologie brevetée
            </h2>

            {features.map((feature, index) => (
              <div
                key={index}
                className={`p-6 rounded-2xl border-2 transition-all duration-500 cursor-pointer ${
                  activeFeature === index
                    ? "border-[#FE5C02] bg-[#FE5C02]/5 shadow-lg"
                    : "border-gray-200 bg-white hover:border-gray-300"
                }`}
                onClick={() => handleManualFeatureChange(index)}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`text-3xl transition-transform duration-300 ${
                      activeFeature === index ? "scale-110" : "scale-100"
                    }`}
                  >
                    {feature.icon}
                  </div>
                  <div className="flex-1">
                    <h3
                      className={`text-xl font-display font-semibold transition-colors ${
                        activeFeature === index ? "text-[#FE5C02]" : "text-gray-900"
                      }`}
                    >
                      {feature.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right side - Enhanced Description Panel */}
          <div className="relative">
            <div
              key={`panel-${activeFeature}`}
              className="bg-gradient-to-b from-pulse-900/40 to-dark-900/80 rounded-3xl p-12 h-full flex items-center justify-center min-h-[500px] shadow-xl backdrop-blur-sm overflow-hidden transition-all duration-300 transform hover:scale-[1.02]"
              style={{
                animation: "fadeIn 0.5s ease-out",
              }}
            >
              <div
                className="absolute inset-0 z-0"
                style={{
                  backgroundImage: "url('/background-section2.png')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundBlendMode: "overlay",
                }}
              ></div>

              <div className="relative z-10 text-center max-w-2xl w-full">
                {/* Animated Description Only */}
                <div className="relative overflow-hidden">
                  <p
                    key={activeFeature}
                    className="text-white leading-relaxed text-2xl sm:text-3xl md:text-4xl font-display font-bold animate-fade-in"
                    style={{
                      filter: "blur(0px)",
                      animation: "blurIn 0.8s ease-out",
                      minHeight: "8rem",
                    }}
                  >
                    {features[activeFeature].description}
                  </p>
                </div>
              </div>
            </div>

            {/* Enhanced Progress indicators */}
            <div className="flex justify-center gap-3 mt-8">
              {features.map((_, index) => (
                <button
                  key={index}
                  className={`relative w-4 h-4 rounded-full transition-all duration-500 transform hover:scale-110 ${
                    activeFeature === index
                      ? "bg-[#FE5C02] scale-125 shadow-lg shadow-[#FE5C02]/40"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                  onClick={() => handleManualFeatureChange(index)}
                >
                  {activeFeature === index && (
                    <div className="absolute inset-0 rounded-full animate-ping bg-[#FE5C02] opacity-40"></div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnologySection;
