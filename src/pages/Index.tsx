
import React, { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HumanoidSection from "@/components/HumanoidSection";
import SpecsSection from "@/components/SpecsSection";
import MarketSection from "@/components/MarketSection";
import CompetitiveSection from "@/components/CompetitiveSection";
import TechnologySection from "@/components/TechnologySection";
import AwardsSection from "@/components/AwardsSection";
import TeamSection from "@/components/TeamSection";
import BusinessSection from "@/components/BusinessSection";
import DetailsSection from "@/components/DetailsSection";
import Features from "@/components/Features";
import Testimonials from "@/components/Testimonials";
import BenefitsSection from "@/components/BenefitsSection";
import FAQSection from "@/components/FAQSection";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

const Index = () => {
  // Restore original intersection observer to detect when elements enter viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    
    const elements = document.querySelectorAll(".animate-on-scroll");
    elements.forEach((el) => observer.observe(el));
    
    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  // Enhanced smooth scrolling with easing - keeping the improvement
  useEffect(() => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href')?.substring(1);
        if (!targetId) return;
        
        const targetElement = document.getElementById(targetId);
        if (!targetElement) return;
        
        const offset = window.innerWidth < 768 ? 100 : 80;
        const targetPosition = targetElement.offsetTop - offset;
        
        // Add smooth transition class to target section
        targetElement.classList.add('section-transition-enhanced');
        setTimeout(() => {
          targetElement.classList.add('in-viewport');
        }, 50);
        
        // Enhanced smooth scroll with better easing
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        const duration = Math.min(Math.abs(distance) / 1.8, 1100); // Slightly smoother
        let start: number | null = null;
        
        function smoothScroll(timestamp: number) {
          if (!start) start = timestamp;
          const progress = timestamp - start;
          const percentage = Math.min(progress / duration, 1);
          
          // Enhanced easing function (ease-in-out-quart for smoother feel)
          const easing = percentage < 0.5 
            ? 8 * percentage * percentage * percentage * percentage
            : 1 - Math.pow(-2 * percentage + 2, 4) / 2;
          
          window.scrollTo(0, startPosition + distance * easing);
          
          if (progress < duration) {
            requestAnimationFrame(smoothScroll);
          }
        }
        
        requestAnimationFrame(smoothScroll);
      });
    });

    // Enhanced intersection observer for smoother section transitions
    const transitionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-section-in');
            entry.target.classList.add('in-view');
          }
        });
      },
      { 
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    // Observe all sections for enhanced transitions
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
      section.classList.add('section-transition-enhanced');
      // Stagger the animation slightly
      setTimeout(() => {
        transitionObserver.observe(section);
      }, index * 50);
    });

    return () => {
      sections.forEach((section) => {
        transitionObserver.unobserve(section);
      });
    };
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="space-y-0"> {/* Remove gaps for scroll sections */}
        <Hero />
        <HumanoidSection />
        <SpecsSection />
        <MarketSection />
        <CompetitiveSection />
        <TechnologySection />
        <AwardsSection />
        <TeamSection />
        <BusinessSection />
        <DetailsSection />
        <Features />
        <Testimonials />
        <BenefitsSection />
        <FAQSection />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
