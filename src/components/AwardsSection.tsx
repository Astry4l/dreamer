import React, { useEffect, useRef, useState } from "react";
import { Trophy, Medal, Rocket, Heart, Shield } from "lucide-react";

const AwardsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visibleAwards, setVisibleAwards] = useState<boolean[]>([]);
  const timelineRef = useRef<HTMLDivElement>(null);
  const awardsRefs = useRef<(HTMLDivElement | null)[]>([]);

  const awards = [
    {
      id: 1,
      title: "Lauréat DEEPTECH NEO",
      organization: "Bpifrance",
      year: "2024",
      description: "Récompense pour l'innovation technologique et le potentiel de développement dans les deep tech",
      Icon: Trophy,
      category: "Innovation",
      color: "from-yellow-400 to-orange-500",
      bgColor: "bg-yellow-50",
      borderColor: "border-yellow-200",
    },
    {
      id: 2,
      title: "Prix de l'Innovation pour les Patients",
      organization: "Secteur de la Santé",
      year: "2023",
      description: "Distinction pour l'impact positif sur la qualité de vie des patientes",
      Icon: Heart,
      category: "Impact Social",
      color: "from-pink-400 to-rose-500",
      bgColor: "bg-pink-50",
      borderColor: "border-pink-200",
    },
    {
      id: 3,
      title: "Lauréat French Tech Tremplin",
      organization: "French Tech",
      year: "2022",
      description: "Soutien pour le développement de startups innovantes à fort potentiel",
      Icon: Rocket,
      category: "Développement",
      color: "from-blue-400 to-indigo-500",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
    },
    {
      id: 4,
      title: "Certification Qualité",
      organization: "Organismes de Certification",
      year: "2023",
      description: "Validation de la qualité et de la sécurité du dispositif médical",
      Icon: Shield,
      category: "Qualité",
      color: "from-green-400 to-emerald-500",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
    },
  ];

  useEffect(() => {
    setVisibleAwards(new Array(awards.length).fill(false));
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = parseInt(entry.target.getAttribute("data-award-index") || "0");
          if (entry.isIntersecting) {
            setVisibleAwards((prev) => {
              const newVisible = [...prev];
              newVisible[index] = true;
              return newVisible;
            });
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: "-50px",
      },
    );

    awardsRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      awardsRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen py-20 bg-gradient-to-br from-gray-900 via-dark-900 to-pulse-900 overflow-hidden"
      id="awards"
    >
      {/* Premium Dynamic background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pulse-500/15 rounded-full blur-3xl animate-pulse opacity-60"></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/15 rounded-full blur-3xl animate-pulse opacity-60"
          style={{ animationDelay: "1s" }}
        ></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-pulse-500/8 to-transparent rounded-full"></div>

        {/* Premium floating particles */}
        <div
          className="absolute top-20 left-1/3 w-2 h-2 bg-pulse-400/40 rounded-full animate-ping"
          style={{ animationDelay: "0.5s", animationDuration: "3s" }}
        ></div>
        <div
          className="absolute top-1/3 right-1/4 w-1 h-1 bg-purple-400/60 rounded-full animate-ping"
          style={{ animationDelay: "2s", animationDuration: "4s" }}
        ></div>
        <div
          className="absolute bottom-1/3 left-1/5 w-1.5 h-1.5 bg-blue-400/50 rounded-full animate-ping"
          style={{ animationDelay: "1.5s", animationDuration: "3.5s" }}
        ></div>

        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.3) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        ></div>
      </div>

      <div className="section-container relative z-10">
        {/* Enhanced Header */}
        <div className="text-center mb-20">
          <div className="pulse-chip mx-auto mb-6 bg-white/10 backdrop-blur-md border-white/20 text-white">
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-pulse-500 text-white mr-2">
              07
            </span>
            <span>Reconnaissances</span>
          </div>
          <h2 className="section-title text-white mb-6">Excellence reconnue</h2>
          <p className="section-subtitle text-gray-300 max-w-2xl mx-auto">
            DREAMER accumule les distinctions prestigieuses, témoignant de son innovation révolutionnaire
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Premium Central Timeline Line */}
          <div
            ref={timelineRef}
            className="absolute left-1/2 transform -translate-x-1/2 w-1 rounded-full"
            style={{ height: `${awards.length * 400}px` }}
          >
            {/* Main gradient line */}
            <div className="absolute inset-0 bg-gradient-to-b from-pulse-500 via-purple-500 to-green-500 rounded-full"></div>

            {/* Premium glow effect */}
            <div className="absolute inset-0 bg-gradient-to-b from-pulse-500/60 via-purple-500/60 to-green-500/60 rounded-full blur-sm animate-pulse"></div>

            {/* Animated flowing light */}
            <div
              className="absolute inset-0 bg-gradient-to-b from-transparent via-white/30 to-transparent rounded-full"
              style={{
                background:
                  "linear-gradient(0deg, transparent 0%, rgba(255,255,255,0.4) 30%, rgba(255,255,255,0.6) 50%, rgba(255,255,255,0.4) 70%, transparent 100%)",
                animation: "flow-up 4s ease-in-out infinite",
              }}
            ></div>

            {/* Premium start indicator */}
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-pulse-500 rounded-full shadow-2xl shadow-pulse-500/60">
              <div className="absolute inset-1 bg-white rounded-full"></div>
              <div className="absolute inset-0 rounded-full animate-ping bg-pulse-500 opacity-40"></div>
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pulse-400 to-pulse-600 animate-pulse"></div>
            </div>
          </div>

          {/* Awards Timeline Items */}
          <div className="space-y-32">
            {awards.map((award, index) => {
              const isLeft = index % 2 === 0;
              const { Icon } = award;

              return (
                <div
                  key={award.id}
                  ref={(el) => (awardsRefs.current[index] = el)}
                  data-award-index={index}
                  className={`relative flex items-center ${isLeft ? "justify-start" : "justify-end"}`}
                >
                  {/* Premium Timeline Node */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 z-20">
                    <div
                      className={`relative w-16 h-16 rounded-full bg-gradient-to-br ${award.color} shadow-2xl transition-all duration-700 ${
                        visibleAwards[index] ? "scale-100 rotate-0" : "scale-0 rotate-180"
                      } hover:scale-110 group cursor-pointer`}
                    >
                      {/* Outer glow ring */}
                      <div
                        className={`absolute -inset-2 rounded-full bg-gradient-to-br ${award.color} opacity-20 blur-md transition-opacity duration-500 ${
                          visibleAwards[index] ? "opacity-30" : "opacity-0"
                        } group-hover:opacity-50`}
                      ></div>

                      {/* Main node */}
                      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white to-gray-100 shadow-inner"></div>
                      <div className="absolute inset-1 bg-white rounded-full flex items-center justify-center shadow-lg">
                        <Icon
                          className={`w-6 h-6 text-gray-800 transition-all duration-300 group-hover:scale-110 group-hover:text-gray-900`}
                        />
                      </div>

                      {/* Premium pulse effects */}
                      {visibleAwards[index] && (
                        <>
                          <div
                            className="absolute inset-0 rounded-full animate-ping bg-gradient-to-br opacity-30"
                            style={{
                              background: `linear-gradient(135deg, ${award.color.split(" ")[1]}, ${award.color.split(" ")[3]})`,
                              animationDuration: "2s",
                            }}
                          ></div>
                          <div
                            className="absolute inset-0 rounded-full animate-pulse bg-gradient-to-br opacity-20"
                            style={{
                              background: `linear-gradient(135deg, ${award.color.split(" ")[1]}, ${award.color.split(" ")[3]})`,
                              animationDuration: "3s",
                            }}
                          ></div>
                        </>
                      )}

                      {/* Micro rotation animation */}
                      <div
                        className="absolute inset-0 rounded-full animate-spin opacity-30"
                        style={{
                          animationDuration: "20s",
                          background: `conic-gradient(from 0deg, transparent, ${award.color.split(" ")[1]}, transparent)`,
                        }}
                      ></div>
                    </div>
                  </div>

                  {/* Award Card */}
                  <div
                    className={`relative w-80 transition-all duration-1000 ${
                      visibleAwards[index]
                        ? `opacity-100 ${isLeft ? "translate-x-0" : "translate-x-0"}`
                        : `opacity-0 ${isLeft ? "-translate-x-20" : "translate-x-20"}`
                    }`}
                    style={{
                      transitionDelay: `${index * 150}ms`,
                      marginLeft: isLeft ? "0" : "auto",
                      marginRight: isLeft ? "auto" : "0",
                    }}
                  >
                    <div
                      className={`glass-card bg-white/5 backdrop-blur-md border-white/10 p-8 hover:bg-white/10 transition-all duration-500 group hover:scale-105 hover:rotate-1 ${award.borderColor} relative overflow-hidden`}
                    >
                      {/* Premium card background effects */}
                      <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${award.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                      ></div>

                      {/* Micro breathing animation */}
                      <div className="absolute inset-0 animate-pulse opacity-30" style={{ animationDuration: "4s" }}>
                        <div className={`w-full h-full bg-gradient-to-br ${award.color} opacity-5 rounded-lg`}></div>
                      </div>

                      {/* Card Header */}
                      <div className="flex items-start justify-between mb-6 relative z-10">
                        <div
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${award.bgColor} ${award.borderColor} border transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg`}
                        >
                          <div
                            className={`w-2 h-2 rounded-full bg-gradient-to-r ${award.color} mr-2 animate-pulse`}
                          ></div>
                          {award.category}
                        </div>
                        <div className="text-2xl font-bold text-white/80 group-hover:text-white transition-all duration-300 group-hover:scale-110">
                          {award.year}
                        </div>
                      </div>

                      {/* Award Content */}
                      <div className="space-y-4 relative z-10">
                        <h3 className="text-xl font-display font-bold text-white group-hover:text-white transition-all duration-300 leading-tight group-hover:tracking-wide">
                          {award.title}
                        </h3>
                        <p className="text-pulse-300 font-medium text-sm transition-all duration-300 group-hover:text-pulse-200">
                          {award.organization}
                        </p>
                        <p className="text-gray-300 leading-relaxed text-sm group-hover:text-gray-200 transition-all duration-300">
                          {award.description}
                        </p>
                      </div>

                      {/* Enhanced Decorative Elements */}
                      <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-60 transition-all duration-500 group-hover:rotate-12 group-hover:scale-125">
                        <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${award.color} shadow-lg`}></div>
                        <div
                          className={`absolute inset-0 w-8 h-8 rounded-full bg-gradient-to-br ${award.color} animate-ping opacity-30`}
                        ></div>
                      </div>

                      {/* Premium corner accent */}
                      <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
                        <div
                          className={`absolute -top-8 -right-8 w-16 h-16 bg-gradient-to-br ${award.color} opacity-10 group-hover:opacity-20 transition-opacity duration-500 rounded-full`}
                        ></div>
                      </div>

                      {/* Enhanced Connection Line to Timeline */}
                      <div
                        className={`absolute top-1/2 ${isLeft ? "-right-12" : "-left-12"} w-12 h-px transform -translate-y-1/2 overflow-hidden`}
                      >
                        <div
                          className={`w-full h-full bg-gradient-to-r ${
                            isLeft
                              ? "from-white/20 via-white/40 to-transparent"
                              : "from-transparent via-white/40 to-white/20"
                          } transition-all duration-500 group-hover:from-white/40 group-hover:via-white/60 group-hover:to-white/40`}
                        ></div>

                        {/* Flowing light effect on connection */}
                        <div
                          className={`absolute inset-0 bg-gradient-to-r ${
                            isLeft ? "from-pulse-400/50 to-transparent" : "from-transparent to-pulse-400/50"
                          } opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                          style={{
                            animation: isLeft
                              ? "flow-right 2s ease-in-out infinite"
                              : "flow-left 2s ease-in-out infinite",
                          }}
                        ></div>
                      </div>

                      {/* Hover glow effect */}
                      <div className="absolute -inset-1 bg-gradient-to-br from-white/10 via-transparent to-white/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm -z-10"></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Premium End Timeline Element */}
          <div className="flex justify-center mt-16">
            <div className="relative group">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pulse-500 to-purple-500 shadow-2xl group-hover:scale-110 transition-transform duration-300"></div>
              <div className="absolute inset-0 rounded-full animate-ping bg-pulse-500 opacity-40"></div>
              <div
                className="absolute inset-0 rounded-full animate-pulse bg-purple-500 opacity-30"
                style={{ animationDuration: "3s" }}
              ></div>

              {/* Premium completion glow */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-pulse-500/20 to-purple-500/20 blur-md animate-pulse"></div>

              {/* Success indicator */}
              <div
                className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-bounce"
                style={{ animationDelay: "1s" }}
              >
                <div className="absolute inset-0 rounded-full animate-ping bg-green-400 opacity-60"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AwardsSection;
