"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Maximize, Minimize, Play, Pause, ChevronUp } from "lucide-react";
import AnimatedBackground from "@/components/AnimatedBackground";
import Hero from "@/components/Hero";
import GaneshVandana from "@/components/GaneshVandana";
import ClubsGrid from "@/components/ClubsGrid";
import Importance from "@/components/Importance";
import SuccessMantra from "@/components/SuccessMantra";
import Outro from "@/components/Outro";

export default function PresentationPage() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeSection, setActiveSection] = useState(0);
  const sectionNames = [
    "Welcome",
    "Ganesh Vandana",
    "The Hubs of Excellence",
    "The Power of Clubs",
    "Success Mantra",
    "Thank You"
  ];
  const sections = sectionNames.length;

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const scrollToSection = (index: number) => {
    const element = document.getElementById(`slide-${index}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setActiveSection((prev) => {
          const next = prev === sections - 1 ? 0 : prev + 1;
          scrollToSection(next);
          return next;
        });
      }, 5000); 
    }
    return () => clearInterval(interval);
  }, [isPlaying, sections]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          const index = parseInt(id.split('-')[1]);
          if (!isNaN(index)) {
            setActiveSection(index);
          }
        }
      });
    }, { threshold: 0.3 });

    sectionNames.forEach((_, i) => {
      const el = document.getElementById(`slide-${i}`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sectionNames]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        scrollToSection(Math.min(activeSection + 1, sections - 1));
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        scrollToSection(Math.max(activeSection - 1, 0));
      }
    };
    
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeSection, sections]);

  return (
    <div className="relative min-h-screen selection:bg-primary selection:text-white">
      
      {/* Global Cinematic Background */}
      <AnimatedBackground />

      {/* Top Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-primary origin-left z-[60]"
        style={{ scaleX }}
      />

      {/* Fullscreen Button */}
      <button 
        onClick={toggleFullscreen}
        className="fixed top-6 right-6 z-50 p-3 glass-navbar border border-white/50 rounded-full hover:bg-white transition-colors text-gray-700 shadow-xl shadow-blue-900/5"
        title="Toggle Fullscreen"
      >
        {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
      </button>

      {/* Side Navigation Dots & Slideshow Button */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-4">
        <div className="flex flex-col gap-3 p-3 glass-navbar rounded-full shadow-lg border border-white/40">
          {sectionNames.map((name, i) => (
            <div key={i} className="group relative flex items-center justify-center">
              <button
                onClick={() => scrollToSection(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-500 ${
                  activeSection === i ? "bg-primary scale-150" : "bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
              <span className="absolute right-6 opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 text-white text-xs font-medium whitespace-nowrap px-3 py-1.5 rounded-md pointer-events-none shadow-lg">
                {name}
              </span>
            </div>
          ))}
        </div>
        
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className={`p-3 rounded-full transition-all duration-500 shadow-lg ${isPlaying ? 'bg-primary text-white shadow-primary/30' : 'glass-navbar text-gray-600 hover:bg-white border border-white/40'}`}
          aria-label={isPlaying ? "Pause Slideshow" : "Play Slideshow"}
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
        </button>
      </div>

      {/* Presentation Content Sections */}
      <main className="relative z-10 flex flex-col w-full">
        <Hero />
        <GaneshVandana />
        <ClubsGrid />
        <Importance />
        <SuccessMantra />
        <Outro />
      </main>

      {/* Back to top button for long scrolling */}
      <button 
        onClick={() => scrollToSection(0)}
        className={`fixed bottom-6 right-6 p-4 bg-foreground text-white rounded-full shadow-2xl transition-all duration-500 z-50 hover:scale-110 active:scale-95 ${activeSection > 0 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
      >
        <ChevronUp className="w-5 h-5" />
      </button>
    </div>
  );
}
