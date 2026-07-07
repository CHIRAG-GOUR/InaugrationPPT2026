"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Quote } from "lucide-react";
import Image from "next/image";

export default function SuccessMantra() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.6, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [150, -150]);
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section id="slide-4" ref={containerRef} className="relative py-40 bg-foreground text-background overflow-hidden z-10 flex flex-col items-center">
      
      {/* Deep Parallax Background Element */}
      <motion.div 
        style={{ y: backgroundY }}
        className="absolute inset-0 opacity-20 pointer-events-none"
      >
        <div className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] rounded-full bg-blue-600/30 blur-[150px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-purple-600/30 blur-[150px]" />
      </motion.div>

      <motion.div 
        style={{ scale, opacity, y }}
        className="max-w-6xl mx-auto px-6 text-center relative z-10 flex flex-col items-center w-full"
      >
        <Quote className="w-20 h-20 text-white/20 mb-12" />
        
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight mb-12">
          <span className="text-white/40 block mb-6 transition-colors hover:text-white/60">"The strength of the team is each individual member"</span>
          <span className="text-white block bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-white">"The strength of each member is the team"</span>
        </h2>
        
        <div className="w-32 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent my-12" />

        <p className="text-3xl md:text-4xl font-light italic text-blue-200 mb-20">
          Always remember your focus determines your reality.
        </p>

        {/* Centered Decorative Image with glow */}
        <div className="relative w-full max-w-4xl h-[400px] rounded-[2rem] overflow-hidden shadow-[0_0_80px_-20px_rgba(59,130,246,0.3)] border border-white/20">
          <Image 
            src="/success_mantra.png" 
            alt="Success Mantra Team" 
            fill 
            className="object-cover" 
          />
        </div>
      </motion.div>
    </section>
  );
}
