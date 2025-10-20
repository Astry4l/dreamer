import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import LottieAnimation from "./LottieAnimation";
const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [lottieData, setLottieData] = useState<any>(null);
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    // Check if mobile on mount and when window resizes
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);
  useEffect(() => {
    fetch("/loop-header.lottie")
      .then((response) => {
        if (!response.ok) throw new Error("Network response was not ok");
        return response.json();
      })
      .then((data) => setLottieData(data))
      .catch((error) => {
        console.log("Using fallback image instead of Lottie animation");
        setLottieData(null);
      });
  }, []);
  useEffect(() => {
    // Skip effect on mobile
    if (isMobile) return;
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current || !imageRef.current) return;
      const { left, top, width, height } = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - left) / width - 0.5;
      const y = (e.clientY - top) / height - 0.5;
      imageRef.current.style.transform = `perspective(1000px) rotateY(${x * 2.5}deg) rotateX(${-y * 2.5}deg) scale3d(1.02, 1.02, 1.02)`;
    };
    const handleMouseLeave = () => {
      if (!imageRef.current) return;
      imageRef.current.style.transform = `perspective(1000px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)`;
    };
    const container = containerRef.current;
    if (container) {
      container.addEventListener("mousemove", handleMouseMove);
      container.addEventListener("mouseleave", handleMouseLeave);
    }
    return () => {
      if (container) {
        container.removeEventListener("mousemove", handleMouseMove);
        container.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, [isMobile]);
  useEffect(() => {
    // Skip parallax on mobile
    if (isMobile) return;
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const elements = document.querySelectorAll(".parallax");
      elements.forEach((el) => {
        const element = el as HTMLElement;
        const speed = parseFloat(element.dataset.speed || "0.1");
        const yPos = -scrollY * speed;
        element.style.setProperty("--parallax-y", `${yPos}px`);
      });
    };
    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMobile]);
  return (
    <section
      id="hero"
      style={{
        backgroundImage: 'url("/Header-background.webp")',
        backgroundPosition: "center 30%",
        padding: isMobile ? "100px 12px 56px" : "120px 20px 84px",
      }}
      className="overflow-hidden relative bg-cover mx-0 py-[175px]"
    >
      <div className="absolute -top-[10%] -right-[5%] w-1/2 h-[70%] bg-pulse-gradient opacity-20 blur-3xl rounded-full"></div>

      {/* Smooth transition gradient to next section */}
      <div className="absolute bottom-0 left-0 w-full h-24 sm:h-28 md:h-32 bg-gradient-to-t from-background via-background/80 to-transparent pointer-events-none z-0 animate-fade-in"></div>

      <div className="container relative z-10 px-4 sm:px-6 lg:px-8" ref={containerRef}>
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-12 items-center">
          <div className="w-full lg:w-1/2">
            <div
              className="pulse-chip mb-3 sm:mb-6 opacity-0 animate-fade-in"
              style={{
                animationDelay: "0.1s",
              }}
            >
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-pulse-500 text-white mr-2">
                01
              </span>
              <span>Technologie Brevetée</span>
            </div>

            <h1
              className="section-title text-3xl sm:text-4xl lg:text-5xl xl:text-6xl leading-tight opacity-0 animate-fade-in"
              style={{
                animationDelay: "0.3s",
              }}
            >
              DREAMER : La révolution
              <br className="hidden sm:inline" />
              de la reconstruction
            </h1>

            <p
              style={{
                animationDelay: "0.5s",
              }}
              className="section-subtitle mt-3 sm:mt-6 mb-4 sm:mb-8 leading-relaxed opacity-0 animate-fade-in text-gray-950 font-normal text-base sm:text-lg text-left"
            >
              DREAMER® est le premier dispositif médical breveté et non-invasif qui permet aux femmes de bénéficier une
              reconstruction mammaire moins contraignante et moins dangereuse. Il ne requiert aucune hospitalisation, ou
              il peut être réalisé en ambulatoire.
            </p>

            <div
              className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-in"
              style={{
                animationDelay: "0.7s",
              }}
            >
              <a
                href="#contact"
                className="flex items-center justify-center group w-full sm:w-auto text-center"
                style={{
                  backgroundColor: "#FE5C02",
                  borderRadius: "1440px",
                  boxSizing: "border-box",
                  color: "#FFFFFF",
                  cursor: "pointer",
                  fontSize: "14px",
                  lineHeight: "20px",
                  padding: "16px 24px",
                  border: "1px solid white",
                }}
              >
                Découvrir la technologie
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
              {/*<a
                href="#details"
                className="flex items-center justify-center group w-full sm:w-auto text-center"
                style={{
                  backgroundColor: "transparent",
                  borderRadius: "1440px",
                  boxSizing: "border-box",
                  color: "#FE5C02",
                  cursor: "pointer",
                  fontSize: "14px",
                  lineHeight: "20px",
                  padding: "16px 24px",
                  border: "2px solid #FE5C02",
                }}
              >
                Demander le Deck
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>*/}
            </div>
          </div>

          <div className="w-full lg:w-1/2 relative mt-6 lg:mt-0">
            {lottieData ? (
              <div
                className="relative z-10 animate-fade-in"
                style={{
                  animationDelay: "0.9s",
                }}
              >
                <LottieAnimation
                  animationPath={lottieData}
                  className="w-full h-auto max-w-lg mx-auto"
                  loop={true}
                  autoplay={true}
                />
              </div>
            ) : (
              <>
                <div className="absolute inset-0 bg-dark-900 rounded-2xl sm:rounded-3xl -z-10 shadow-xl"></div>
                <div className="relative transition-all duration-500 ease-out overflow-hidden rounded-2xl sm:rounded-3xl shadow-2xl">
                  <img
                    ref={imageRef}
                    src="/dreamer-devices-new.png"
                    alt="DREAMER Device"
                    className="w-full h-auto object-cover transition-transform duration-500 ease-out scale-110"
                    style={{
                      transformStyle: "preserve-3d",
                    }}
                  />
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div
        className="hidden lg:block absolute bottom-0 left-1/4 w-64 h-64 bg-pulse-100/30 rounded-full blur-3xl -z-10 parallax"
        data-speed="0.05"
      ></div>
    </section>
  );
};
export default Hero;
