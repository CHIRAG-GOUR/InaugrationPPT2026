"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Users, Lightbulb, TrendingUp } from "lucide-react";
import Image from "next/image";

const BENEFITS = [
  {
    icon: Users,
    title: "Communication & Collaboration",
    description: "Clubs hone your communication skills, foster creative thinking, and teach you how to work effectively with other people.",
    color: "text-blue-600", bg: "bg-blue-500/20", border: "border-blue-200", iconBg: "bg-blue-100"
  },
  {
    icon: Lightbulb,
    title: "Practical Training",
    description: "Club activities supplement academics and give students practical training which they require in day-to-day life.",
    color: "text-amber-600", bg: "bg-amber-500/20", border: "border-amber-200", iconBg: "bg-amber-100"
  },
  {
    icon: TrendingUp,
    title: "Unity & Teamwork",
    description: "Develop a sense of unity and teamwork, learning how to work with others in reaching the same goals while developing social skills.",
    color: "text-emerald-600", bg: "bg-emerald-500/20", border: "border-emerald-200", iconBg: "bg-emerald-100"
  }
];

export default function Importance() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const isMobile = window.innerWidth < 768;

      cardsRef.current.forEach((card, i) => {
        gsap.fromTo(card,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top bottom-=100",
              toggleActions: "play none none none",
            }
          }
        );
      });
  }, []);

  return (
    <section ref={containerRef} id="slide-3" className="relative py-24 z-10 flex flex-col items-center">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-16 md:gap-8 items-start w-full relative">
        
        <div ref={leftColRef} className="w-full md:w-5/12 pt-0 sticky top-32 h-fit self-start">
          <div className="bg-white/90 backdrop-blur-xl p-10 rounded-[2.5rem] shadow-2xl border-4 border-indigo-50 relative z-20 group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-400/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-purple-400/30 transition-colors duration-700 pointer-events-none" />
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-100 text-cyan-800 font-bold text-sm mb-6 shadow-sm">
              <span>Why it matters</span>
            </div>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8 leading-[1.1] text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-indigo-600">
              The Power <br /> of Clubs
            </h2>
            <p className="text-xl text-gray-800 font-semibold max-w-md leading-relaxed mb-10">
              Beyond the classroom, clubs build character, practical experience, and essential life skills necessary for future success.
            </p>
            {/* Added Image Here */}
            <div className="relative w-full h-64 rounded-2xl overflow-hidden shadow-lg border-2 border-white transform group-hover:scale-[1.02] transition-transform duration-500">
              <Image 
                src="/power_of_clubs.png" 
                alt="Power of Clubs" 
                fill 
                className="object-cover" 
              />
            </div>
          </div>
        </div>

        <div className="w-full md:w-7/12 flex flex-col gap-8 md:gap-24 py-12 md:py-[20vh] relative z-20">
          {BENEFITS.map((benefit, i) => {
            const Icon = benefit.icon;
            return (
              <div 
                key={i} 
                ref={el => { cardsRef.current[i] = el; }}
                className={`bg-white p-8 md:p-12 rounded-[2.5rem] relative overflow-hidden group shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-4 transition-all duration-500 hover:shadow-[0_30px_60px_rgba(0,0,0,0.2)] ${benefit.border} hover:-translate-y-2`}
              >
                <div className={`absolute top-0 right-0 w-64 h-64 rounded-full ${benefit.bg} blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-[2] transition-transform duration-1000 ease-out`} />
                
                <div className="relative z-10">
                  <div className={`w-20 h-20 rounded-3xl flex items-center justify-center border-2 mb-8 shadow-lg ${benefit.iconBg} ${benefit.border} ${benefit.color} group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}>
                    <Icon className="w-10 h-10" />
                  </div>
                  <h3 className={`text-3xl font-extrabold mb-4 ${benefit.color}`}>{benefit.title}</h3>
                  <p className="text-lg text-gray-700 leading-relaxed font-bold">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
