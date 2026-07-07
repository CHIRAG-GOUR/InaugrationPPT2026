"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import confetti from "canvas-confetti";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);

  useEffect(() => {
    // Trigger confetti on initial load (3-4 pops on each side)
    const duration = 2000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#3b82f6', '#eab308', '#ec4899', '#22c55e']
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#3b82f6', '#eab308', '#ec4899', '#22c55e']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    
    // Start after a small delay
    setTimeout(() => {
      frame();
    }, 500);
  }, []);

  return (
    <motion.section
      ref={ref}
      id="slide-0"
      className="relative min-h-screen flex flex-col items-center justify-start px-6 overflow-hidden pt-24"
    >
      <motion.div style={{ y }} className="max-w-6xl mx-auto text-center z-10 w-full flex flex-col items-center">
        
        {/* Animated Logo Reveal - Using CCIS Logo Transparent */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-16 h-16 md:w-24 md:h-24 mb-2 drop-shadow-2xl"
        >
          <Image 
            src="/CCIS Logo Transparent.png" 
            alt="School Logo" 
            fill 
            className="object-contain" 
            priority
          />
        </motion.div>

        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-[6.5rem] font-extrabold tracking-tight leading-[1] mb-3"
        >
          <span className="text-blue-600 drop-shadow-lg">Club</span> <br />
          <span 
            className="text-yellow-400"
            style={{ 
              WebkitTextStroke: '3px black', 
              textShadow: '4px 4px 0px rgba(0,0,0,0.3)',
              paintOrder: 'stroke fill'
            }}
          >
            Inauguration <br /> Ceremony
          </span>
        </motion.h1>
        
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="mb-6 z-20"
        >
          <p className="text-base md:text-xl text-gray-800 max-w-2xl font-bold leading-relaxed bg-white/95 p-6 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.1)] border border-gray-100 inline-block">
            A celebration of creativity, teamwork, and the beginning of new journeys. Welcome to the future of our school's vibrant community.
          </p>
        </motion.div>

        {/* Centered Hero Image - using object-contain and setting explicit height so it does not get cut */}
        <motion.div 
          initial={{ y: 40, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="relative w-full max-w-4xl h-[40vh] min-h-[300px] overflow-hidden rounded-[2rem]"
        >
          <Image 
            src="/welcome_slide.png" 
            alt="Welcome Students" 
            fill 
            className="object-contain" 
            priority
          />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400 z-10"
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}>
          <ArrowDown className="w-6 h-6 text-indigo-500" />
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
