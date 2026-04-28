"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image"; // Image import kiya
import { ArrowRight, PlayCircle } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white pt-20">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-brand-sea/5 rounded-full blur-3xl" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-brand-sea/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left Side: Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block py-1 px-4 rounded-full bg-brand-sea/10 text-brand-sea text-xs font-bold tracking-widest uppercase mb-6"
          >
            Future-Ready Learning
          </motion.span>
          
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-8 text-slate-900">
            GROW YOUR <br />
            <span className="text-brand-sea">SKILLS</span> TO THE <br />
            NEXT LEVEL.
          </h1>
          
          <p className="text-lg text-slate-500 max-w-lg mb-10 leading-relaxed">
            Master high-demand tech skills with premium courses designed for the next generation of developers and creators.
          </p>

          <div className="flex flex-wrap gap-5">
            <button className="bg-brand-sea text-white px-8 py-4 rounded-full font-bold flex items-center gap-3 hover:shadow-[0_20px_40_rgba(32,178,170,0.3)] transition-all transform hover:-translate-y-1">
              Explore Courses <ArrowRight className="w-5 h-5" />
            </button>
            <button className="flex items-center gap-3 font-bold px-8 py-4 border border-slate-200 rounded-full hover:bg-slate-50 transition-all text-slate-900">
              <PlayCircle className="w-6 h-6 text-brand-sea" /> Watch Demo
            </button>
          </div>
        </motion.div>

        {/* Right Side: Image Visual */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          {/* Image Container */}
          <div className="relative w-full aspect-[4/5] md:aspect-square bg-slate-50 rounded-3xl overflow-hidden border border-slate-100 shadow-2xl">
            <Image
              src="/media/certificate.jpg" // Aapka image path
              alt="Professional Certification"
              fill
              className="object-cover" // Image ko box mein fill karne ke liye
              priority
            />
            
            {/* Overlay for depth (Optional) */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
            
            {/* Floating Card UI */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 right-6 md:right-10 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-2xl border border-white/20 flex items-center gap-4 z-20"
            >
              <div className="w-12 h-12 bg-brand-sea rounded-full flex items-center justify-center text-white font-bold shadow-lg shadow-brand-sea/30">1k+</div>
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Active Students</p>
                <p className="text-sm font-black text-slate-900">Joining Every Day</p>
              </div>
            </motion.div>
          </div>

          {/* Decorative element behind image */}
          <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-brand-sea/20 rounded-2xl -z-10 blur-xl" />
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;