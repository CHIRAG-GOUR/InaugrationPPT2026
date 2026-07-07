"use client";

import { motion } from "framer-motion";
import { Handshake } from "lucide-react";
import Image from "next/image";

export default function Outro() {
  return (
    <section id="slide-5" className="relative min-h-[90vh] flex flex-col items-center justify-center px-6 py-32 z-10 overflow-hidden">
      
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-blue-50/50 pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-5xl mx-auto text-center w-full relative z-10 flex flex-col items-center"
      >
        <div className="relative w-full max-w-4xl h-[400px] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-blue-900/10 border-4 border-white mb-20 group">
          <Image 
            src="/outro_thanks.png" 
            alt="Thank You" 
            fill 
            className="object-cover group-hover:scale-105 transition-transform duration-700" 
          />
        </div>

        <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mx-auto mb-10 shadow-lg shadow-blue-500/30 text-white">
          <Handshake className="w-12 h-12" />
        </div>
        
        <h2 className="text-5xl md:text-7xl lg:text-[6.5rem] font-extrabold tracking-tight mb-12">
          <span 
            className="text-blue-600" 
            style={{ WebkitTextStroke: '3px black', textShadow: '4px 4px 0px rgba(0,0,0,0.3)', paintOrder: 'stroke fill' }}
          >
            Thank
          </span>{' '}
          <span 
            className="text-yellow-400" 
            style={{ WebkitTextStroke: '3px black', textShadow: '4px 4px 0px rgba(0,0,0,0.3)', paintOrder: 'stroke fill' }}
          >
            You
          </span>
        </h2>
        
        <div className="bg-white/95 p-6 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.1)] border border-gray-100 mt-4">
          <p className="text-xl md:text-3xl font-bold leading-relaxed text-gray-800 max-w-3xl">
            Thanks to all of you for your cooperation to make this ceremony successful.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
