"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function AnimatedBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Speeds for different layers
  const pY1 = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const pY2 = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);
  const pY3 = useTransform(scrollYProgress, [0, 1], ["0%", "-90%"]);
  const graffitiY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);

  return (
    <div ref={containerRef} className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#e6e2d3]">
      
      {/* 1. Realistic Wall Texture - Plaster / Paper feel */}
      <div 
        className="absolute inset-0 opacity-[0.8]"
        style={{
          background: `
            linear-gradient(90deg, rgba(200, 195, 175, 0.2) 50%, transparent 50%),
            linear-gradient(rgba(200, 195, 175, 0.2) 50%, transparent 50%)
          `,
          backgroundSize: '10px 10px',
        }}
      />
      <div 
        className="absolute inset-0 opacity-40 mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />

      {/* 2. Top Left Shining Light (More realistic yellowish light bulb glow) */}
      <div className="absolute top-[-30%] left-[-20%] w-[120vw] h-[120vw] rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#fff7d6] via-[#fcf6e3]/80 to-transparent blur-[100px] z-[1]" />

      {/* 3. Top Center Spinning Ceiling Fan */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 origin-top z-[2]">
        {/* Fan Rod */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-24 bg-gradient-to-b from-gray-700 to-gray-400 shadow-md rounded-b" />
        <div className="absolute top-22 left-1/2 -translate-x-1/2 w-8 h-4 bg-gray-600 rounded-full" />
        
        {/* Fan Blades Wrapper */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          className="absolute top-24 left-1/2 -translate-x-1/2 w-40 h-40 origin-center"
        >
          {/* Motor / Center */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-gradient-to-br from-gray-200 to-gray-500 rounded-full shadow-xl z-10 border border-gray-400" />
          
          {/* 4 Blades */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-6 h-16 bg-gradient-to-b from-gray-100 to-gray-300 rounded-t-full shadow-[0_10px_20px_rgba(0,0,0,0.3)] border border-gray-200/50" />
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-6 h-16 bg-gradient-to-t from-gray-100 to-gray-300 rounded-b-full shadow-[0_10px_20px_rgba(0,0,0,0.3)] border border-gray-200/50" />
          <div className="absolute top-1/2 left-2 -translate-y-1/2 w-16 h-6 bg-gradient-to-l from-gray-100 to-gray-300 rounded-l-full shadow-[0_10px_20px_rgba(0,0,0,0.3)] border border-gray-200/50" />
          <div className="absolute top-1/2 right-2 -translate-y-1/2 w-16 h-6 bg-gradient-to-r from-gray-100 to-gray-300 rounded-r-full shadow-[0_10px_20px_rgba(0,0,0,0.3)] border border-gray-200/50" />
        </motion.div>
      </div>

      {/* 4. Wall Graffiti / Chalk Drawings */}
      <motion.div style={{ y: graffitiY }} className="absolute inset-0 opacity-40 z-[1] mix-blend-multiply">
        <svg className="absolute top-[20%] left-[8%] w-40 h-40 text-blue-800/40" viewBox="0 0 100 100" fill="currentColor">
          <path d="M 10 50 Q 50 10 90 50 T 10 90 Z" />
        </svg>
        <svg className="absolute top-[40%] right-[10%] w-32 h-32 text-red-800/30" viewBox="0 0 100 100" fill="currentColor">
          <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="4" fill="none" strokeDasharray="10 5" />
          <line x1="10" y1="50" x2="90" y2="50" stroke="currentColor" strokeWidth="2" />
          <line x1="50" y1="10" x2="50" y2="90" stroke="currentColor" strokeWidth="2" />
        </svg>
        <div className="absolute top-[60%] left-[15%] font-mono text-5xl text-purple-900/40 -rotate-12 font-bold tracking-widest">
          E = mc²
        </div>
        <div className="absolute top-[15%] right-[20%] font-serif text-7xl text-green-900/30 rotate-6 font-extrabold italic">
          CREATE!
        </div>
        <svg className="absolute bottom-[20%] left-[40%] w-20 h-20 text-orange-800/40 rotate-[20deg]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z" />
        </svg>
      </motion.div>

      {/* 5. Realistic Taped Posters */}
      
      {/* Poster 1 */}
      <motion.div style={{ y: pY1 }} className="absolute top-[25%] left-[5%] w-[18vw] h-[14vw] min-w-[200px] min-h-[150px] rotate-[-4deg] bg-[#f9f9f9] p-2 shadow-[0_15px_30px_rgba(0,0,0,0.15)] rounded-sm border border-[#e5e5e5] z-[3]">
        <div className="absolute -top-3 left-[45%] w-12 h-5 bg-[#e0d69a] rotate-3 shadow-[0_1px_2px_rgba(0,0,0,0.2)] opacity-90" /> {/* Masking Tape */}
        <div className="relative w-full h-full overflow-hidden">
          <Image src="/posters.png" alt="Poster" fill className="object-cover object-[0%_0%] filter contrast-110" />
        </div>
      </motion.div>

      {/* Poster 2 */}
      <motion.div style={{ y: pY2 }} className="absolute top-[15%] right-[8%] w-[15vw] h-[20vw] min-w-[150px] min-h-[200px] rotate-[6deg] bg-white p-2 shadow-[0_20px_40px_rgba(0,0,0,0.2)] rounded-sm border border-[#e5e5e5] z-[3]">
        <div className="absolute -top-2 left-[20%] w-10 h-4 bg-[#e0d69a] -rotate-6 shadow-[0_1px_2px_rgba(0,0,0,0.2)] opacity-90" /> {/* Masking Tape */}
        <div className="absolute -top-2 right-[20%] w-10 h-4 bg-[#e0d69a] rotate-6 shadow-[0_1px_2px_rgba(0,0,0,0.2)] opacity-90" /> {/* Masking Tape */}
        <div className="relative w-full h-full overflow-hidden">
          <Image src="/posters.png" alt="Poster" fill className="object-cover object-[30%_30%] filter contrast-110" />
        </div>
      </motion.div>

      {/* Poster 3 */}
      <motion.div style={{ y: pY3 }} className="absolute top-[50%] left-[8%] w-[16vw] h-[16vw] min-w-[180px] min-h-[180px] rotate-[2deg] bg-[#fffaeb] p-3 shadow-[0_15px_30px_rgba(0,0,0,0.15)] rounded-sm border border-[#e5e5e5] z-[3]">
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-14 h-5 bg-[#e0d69a] rotate-1 shadow-[0_1px_2px_rgba(0,0,0,0.2)] opacity-90" /> {/* Masking Tape */}
        <div className="relative w-full h-full overflow-hidden">
          <Image src="/posters.png" alt="Poster" fill className="object-cover object-[60%_60%] filter contrast-110" />
        </div>
      </motion.div>

      {/* Poster 4 */}
      <motion.div style={{ y: pY1 }} className="absolute top-[45%] right-[5%] w-[22vw] h-[12vw] min-w-[240px] min-h-[140px] rotate-[-5deg] bg-white p-2 shadow-[0_15px_30px_rgba(0,0,0,0.2)] rounded-sm border border-[#e5e5e5] z-[3]">
        <div className="absolute -top-2 left-[50%] -translate-x-1/2 w-12 h-5 bg-[#e0d69a] rotate-[-2deg] shadow-[0_1px_2px_rgba(0,0,0,0.2)] opacity-90" /> {/* Masking Tape */}
        <div className="relative w-full h-full overflow-hidden">
          <Image src="/posters.png" alt="Poster" fill className="object-cover object-[100%_100%] filter contrast-110" />
        </div>
      </motion.div>

      {/* Poster 5 */}
      <motion.div style={{ y: pY2 }} className="absolute top-[75%] left-[15%] w-[18vw] h-[22vw] min-w-[200px] min-h-[240px] rotate-[4deg] bg-[#fdfdfd] p-2.5 shadow-[0_25px_50px_rgba(0,0,0,0.25)] rounded-sm border border-[#e5e5e5] z-[3]">
        <div className="absolute -top-2 left-[10%] w-10 h-5 bg-[#e0d69a] rotate-[-8deg] shadow-[0_1px_2px_rgba(0,0,0,0.2)] opacity-90" /> {/* Masking Tape */}
        <div className="relative w-full h-full overflow-hidden">
          <Image src="/posters.png" alt="Poster" fill className="object-cover object-[80%_20%] filter contrast-110" />
        </div>
      </motion.div>

      {/* Poster 6 */}
      <motion.div style={{ y: pY3 }} className="absolute top-[80%] right-[15%] w-[20vw] h-[15vw] min-w-[220px] min-h-[160px] rotate-[-3deg] bg-white p-2 shadow-[0_15px_30px_rgba(0,0,0,0.15)] rounded-sm border border-[#e5e5e5] z-[3]">
        <div className="absolute -top-3 left-[40%] w-14 h-5 bg-[#e0d69a] rotate-2 shadow-[0_1px_2px_rgba(0,0,0,0.2)] opacity-90" /> {/* Masking Tape */}
        <div className="relative w-full h-full overflow-hidden border border-gray-100">
          <Image src="/posters.png" alt="Poster" fill className="object-cover object-[20%_80%] filter contrast-110" />
        </div>
      </motion.div>

      {/* Global Blur Overlay */}
      <div className="absolute inset-0 backdrop-blur-[2px] z-[4] pointer-events-none" />

    </div>
  );
}
