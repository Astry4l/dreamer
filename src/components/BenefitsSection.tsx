import React, { useEffect, useRef, useState } from "react";
import { Users, Stethoscope, AlertTriangle, CheckCircle2 } from "lucide-react";

// Micro item with scroll-reveal + line-draw animation
const BenefitItem: React.FC<{ text: string; delay?: number }> = ({ text, delay = 0 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.unobserve(entry.target as Element);
          }
        });
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`group/item flex items-center gap-4 transition-all duration-500 ${
        visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="relative flex items-center gap-3 w-24">
        <span
          className={`w-2.5 h-2.5 rounded-full bg-pulse-500 transition-transform duration-500 ${
            visible ? "scale-100" : "scale-0"
          }`}
        />
        <span
          className={`h-[2px] flex-1 bg-pulse-300/70 origin-left transition-transform duration-700 ${
            visible ? "scale-x-100" : "scale-x-0"
          }`}
        />
      </div>
      <span className="text-gray-700 group-hover/item:text-gray-900 transition-colors">
        {text}
      </span>
    </div>
  );
};

const BenefitsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  const patientBenefits = [
    "Moins contraignant",
    "Ambulatoire",
    "Amélioration de l'expérience",
  ];

  const clinicianBenefits = [
    "Protocole complémentaire",
    "Préparation tissulaire",
    "Réduction des risques",
  ];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 bg-white relative overflow-hidden"
      id="benefits"
    >
      {/* Background subtle accents (staying on-brand) */}
      <div className="absolute -top-24 right-10 w-72 h-72 bg-pulse-50 rounded-full opacity-60 blur-3xl -z-10" />
      <div className="absolute bottom-24 left-0 w-64 h-64 bg-gray-50 rounded-full opacity-70 blur-3xl -z-10" />

      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="pulse-chip mx-auto mb-4">
            <span>Bénéfices</span>
          </div>
          <h2 className="section-title mb-4">Bénéfices multi-acteurs</h2>
          <p className="section-subtitle mx-auto">
            DREAMER apporte des avantages tangibles à tous les acteurs de l'écosystème médical
          </p>
        </div>

        {/* Dual, perfectly symmetric panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full mb-16">
          {/* Patients */}
          <article className="group rounded-2xl border border-gray-200/70 bg-white/70 backdrop-blur-sm p-8 shadow-sm transition-all duration-500 hover:shadow-lg hover:-translate-y-[2px]">
            <header className="flex items-center gap-4 mb-8">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-pulse-500 text-white shadow-md">
                <Users className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Pour les patientes</h3>
            </header>
            <div className="space-y-5">
              {patientBenefits.map((b, i) => (
                <BenefitItem key={b} text={b} delay={i * 120} />
              ))}
            </div>
          </article>

          {/* Clinicians */}
          <article className="group rounded-2xl border border-gray-200/70 bg-white/70 backdrop-blur-sm p-8 shadow-sm transition-all duration-500 hover:shadow-lg hover:-translate-y-[2px]">
            <header className="flex items-center gap-4 mb-8">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-pulse-500 text-white shadow-md">
                <Stethoscope className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Pour les cliniciens</h3>
            </header>
            <div className="space-y-5">
              {clinicianBenefits.map((b, i) => (
                <BenefitItem key={b} text={b} delay={i * 120} />
              ))}
            </div>
          </article>
        </div>

        {/* Compact Compliance Notice */}
        <div className="max-w-3xl mx-auto">
          <div className="relative rounded-xl p-5 bg-amber-50/80 border border-amber-200/60">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 p-1.5 bg-amber-100 rounded-lg">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-amber-800 mb-1">
                  Dispositif en trajectoire de certification
                </h4>
                <p className="text-xs text-amber-700 leading-relaxed">
                  Dispositif médical en trajectoire de certification : aucune revendication d'efficacité clinique avant validation par études et autorisations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
