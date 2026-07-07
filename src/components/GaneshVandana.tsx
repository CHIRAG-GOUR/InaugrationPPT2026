"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

export default function GaneshVandana() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const imageRef2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    if (sectionRef.current && textRef.current && imageRef.current && imageRef2.current && containerRef.current) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "center center",
          scrub: 1,
        }
      });

      tl.fromTo(containerRef.current,
        { y: 100, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, ease: "power3.out" }
      ).fromTo(textRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, ease: "power2.out" },
        "<0.2"
      ).fromTo([imageRef.current, imageRef2.current],
        { scale: 0.9, opacity: 0, filter: "blur(10px)" },
        { scale: 1, opacity: 1, filter: "blur(0px)", ease: "power2.out", stagger: 0.1 },
        "<0.2"
      );
    }
  }, []);

  return (
    <section ref={sectionRef} id="slide-1" className="relative py-32 flex flex-col items-center justify-center z-10">
      
      <div 
        ref={containerRef} 
        className="relative z-10 text-center px-6 py-16 md:py-24 w-full max-w-7xl mx-4 bg-white/95 rounded-[3rem] border border-white shadow-xl flex flex-col items-center"
      >
        <h2 
          ref={textRef}
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-orange-500 mb-16 relative z-10"
        >
          Ganesh Vandana
        </h2>
        
        <div className="flex flex-col md:flex-row gap-8 items-stretch justify-center w-full relative z-10 px-4">
          {/* Left: Generated Image */}
          <div ref={imageRef} className="relative w-full md:w-1/2 min-h-[300px] md:min-h-[500px] rounded-[2rem] overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.15)] border-4 border-gray-100 bg-white group">
            <Image 
              src="/ganesh_vandana.png" 
              alt="Ganesh Vandana Ceremony" 
              fill 
              className="object-cover group-hover:scale-105 transition-transform duration-700" 
            />
          </div>
          
          {/* Right: Ganesh Ji Image */}
          <div ref={imageRef2} className="relative w-full md:w-1/2 min-h-[300px] md:min-h-[500px] rounded-[2rem] overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.15)] border-4 border-gray-100 bg-white group">
            <Image 
              src="/Ganesh Ji.jpg" 
              alt="Lord Ganesha" 
              fill 
              className="object-contain p-2 group-hover:scale-105 transition-transform duration-700 bg-orange-50/30" 
            />
          </div>
        </div>

      </div>
    </section>
  );
}
