"use client";

import { useEffect, useRef } from "react";
import { Users, Code, LineChart, BookOpen, Leaf, Bot, Music, Drum, Palette, Shield } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

const CLUBS = [
  { name: "Debators Dynamos", classes: "VI - IX", icon: Users, color: "from-blue-500 to-cyan-500", borderColor: "rgba(59, 130, 246, 0.5)" },
  { name: "Quiz Masters Club", classes: "I - IX", icon: Code, color: "from-indigo-500 to-purple-500", borderColor: "rgba(99, 102, 241, 0.5)" },
  { name: "Technocrats Club", classes: "I - IX", icon: Bot, color: "from-cyan-500 to-teal-500", borderColor: "rgba(6, 182, 212, 0.5)" },
  { name: "Finance Club", classes: "I - IX", icon: LineChart, color: "from-emerald-500 to-green-500", borderColor: "rgba(16, 185, 129, 0.5)" },
  { name: "Literary Club", classes: "I - IX", icon: BookOpen, color: "from-purple-500 to-pink-500", borderColor: "rgba(168, 85, 247, 0.5)" },
  { name: "Eco Warrior Club", classes: "VI - IX", icon: Leaf, color: "from-green-500 to-lime-500", borderColor: "rgba(34, 197, 94, 0.5)" },
  { name: "Robo Innovators Club", classes: "III - IX", icon: Bot, color: "from-rose-500 to-red-500", borderColor: "rgba(244, 63, 94, 0.5)" },
  { name: "Symphony Club", classes: "I - IX", icon: Music, color: "from-amber-500 to-yellow-500", borderColor: "rgba(245, 158, 11, 0.5)" },
  { name: "Rhythm Rebels Club", classes: "I - IX", icon: Drum, color: "from-orange-500 to-amber-500", borderColor: "rgba(249, 115, 22, 0.5)" },
  { name: "Art Expressions Club", classes: "III - IX", icon: Palette, color: "from-pink-500 to-rose-500", borderColor: "rgba(236, 72, 153, 0.5)" },
  { name: "Cybersonic Club", classes: "VI - IX", icon: Shield, color: "from-teal-500 to-cyan-500", borderColor: "rgba(20, 184, 166, 0.5)" },
];

export default function ClubsGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (containerRef.current) {
      gsap.fromTo(cardsRef.current,
        { y: 60, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.05,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          }
        }
      );
    }
  }, []);

  return (
    <section id="slide-2" className="relative py-32 z-10 flex flex-col items-center">
      
      {/* Add custom keyframes for the rotating border and gradient text */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes spin-slow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.8; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.05); }
        }
        @keyframes gradient-x {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-spin-slow { animation: spin-slow 4s linear infinite; }
        .animate-gradient-x { animation: gradient-x 3s ease infinite; background-size: 200% auto; }
      `}} />

      <div className="max-w-7xl mx-auto px-6 w-full" ref={containerRef}>
        
        <div className="flex flex-col md:flex-row items-stretch gap-12 mb-24 mt-12 w-full">
          
          {/* Left Side: Heading */}
          <div className="w-full md:w-1/2 flex flex-col justify-center text-left bg-white/95 p-10 md:p-14 rounded-[2rem] shadow-xl border border-white/50 relative z-20">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-100 text-indigo-800 font-bold text-sm mb-6 shadow-sm w-max">
              <span>Explore Opportunities</span>
            </div>
            <h2 
              className="text-5xl md:text-7xl lg:text-[5rem] font-extrabold tracking-tight mb-8 text-yellow-400 leading-tight"
              style={{ 
                WebkitTextStroke: '2px black', 
                textShadow: '4px 4px 0px rgba(0,0,0,0.3)',
                paintOrder: 'stroke fill'
              }}
            >
              The Hubs of Excellence
            </h2>
            <p className="text-xl text-gray-900 font-semibold leading-relaxed">
              Discover the dynamic clubs that drive innovation, creativity, and knowledge in our community across all classes.
            </p>
          </div>

          {/* Right Side: Image */}
          <div className="w-full md:w-1/2 relative min-h-[400px] md:min-h-[500px] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white bg-white">
            <Image 
              src="/clubs_activities.png" 
              alt="Clubs Activities" 
              fill 
              className="object-cover p-2" 
            />
          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {CLUBS.map((club, index) => {
            const Icon = club.icon;
            return (
              <div
                key={index}
                ref={(el) => { cardsRef.current[index] = el; }}
                className="group relative rounded-[2rem] p-[3px] overflow-hidden hover:-translate-y-2 transition-transform duration-300 shadow-xl"
                style={{ boxShadow: `0 10px 30px -10px ${club.borderColor}` }}
              >
                {/* Animated Rotating Border Background */}
                <div className="absolute inset-[-100%] animate-spin-slow bg-[conic-gradient(from_0deg,transparent_0_340deg,white_360deg)] opacity-70" />
                <div className={`absolute inset-[-100%] animate-spin-slow bg-[conic-gradient(transparent_0_180deg,var(--tw-gradient-stops)_360deg)] from-white via-white to-transparent opacity-30`} />
                
                {/* Solid Card Content */}
                <div className="relative h-full bg-white rounded-[calc(2rem-3px)] p-6 z-10 flex flex-col justify-between overflow-hidden">
                  
                  {/* Accent glow behind icon */}
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${club.color} opacity-10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:opacity-20 transition-opacity duration-500`} />

                  <div>
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 bg-gradient-to-br ${club.color} text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    {/* Animated Heading inside Card */}
                    <h3 className={`text-2xl font-bold mb-3 text-transparent bg-clip-text bg-gradient-to-r ${club.color} animate-gradient-x`}>
                      {club.name}
                    </h3>
                  </div>
                  
                  <div className="mt-6 flex items-center gap-3">
                    <span className="text-sm font-bold text-gray-500 uppercase tracking-wider">Classes</span>
                    <div className="relative">
                      <div className={`absolute inset-0 bg-gradient-to-r ${club.color} blur-sm opacity-50 rounded-lg group-hover:opacity-80 transition-opacity duration-300`} />
                      <span className="relative px-3 py-1.5 bg-white rounded-lg text-sm font-extrabold text-gray-800 border border-gray-100 shadow-sm">
                        {club.classes}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
