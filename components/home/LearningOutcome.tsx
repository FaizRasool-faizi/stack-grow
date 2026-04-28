"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { BriefcaseBusiness, Award, Users, Layers } from 'lucide-react';

const LearningOutcome = () => {
  // Container variants for staggered animation
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  // Item variants with "as const" to fix TypeScript Type Error
  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring" as const, // Fix: Explicitly casting as const
        stiffness: 100,
        damping: 15
      }
    },
  };

  const hoverEffect = {
    scale: 1.05,
    transition: { type: "spring" as const, stiffness: 300, damping: 20 }
  };

  return (
    <section className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="mb-20 text-center md:text-left">
          <motion.h4 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-sea font-bold tracking-[0.3em] uppercase text-xs mb-4"
          >
            Learning Outcome
          </motion.h4>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-black text-slate-900 leading-[1.1]"
          >
            Beyond the Code: <br className="hidden md:block" />
            <span className="text-brand-sea">Your Growth Path.</span>
          </motion.h2>
        </div>

        {/* Bento Grid Layout */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-auto lg:auto-rows-[280px]"
        >
          {/* Card 1: Real-world Projects (Large) */}
          <motion.div 
            variants={itemVariants}
            whileHover={hoverEffect}
            className="lg:col-span-2 lg:row-span-2 relative bg-slate-900 rounded-[32px] p-10 flex flex-col justify-end overflow-hidden group shadow-2xl shadow-slate-200/50 min-h-[400px] lg:min-h-full origin-bottom"
          >
             <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:opacity-20 group-hover:scale-110 transition-all duration-700 pointer-events-none">
                 <BriefcaseBusiness className="w-64 h-64 text-brand-sea" />
             </div>
             
             <div className="relative z-10">
                <div className="w-16 h-16 bg-brand-sea/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6">
                   <BriefcaseBusiness className="w-8 h-8 text-brand-sea" />
                </div>
                <h3 className="text-4xl font-black text-white mb-4 leading-tight">Real-world<br />Projects</h3>
                <p className="text-slate-400 font-medium text-lg max-w-md">
                   Stop watching tutorials. Start building enterprise-grade applications that solve actual problems. Graduate with a stunning portfolio.
                </p>
             </div>
          </motion.div>

          {/* Card 2: Industry Tech Stack (Medium) */}
          <motion.div 
            variants={itemVariants}
            whileHover={hoverEffect}
            className="lg:col-span-2 lg:row-span-1 bg-gradient-to-br from-brand-sea to-blue-500 rounded-[32px] p-8 md:p-10 flex flex-col justify-center overflow-hidden relative shadow-xl shadow-brand-sea/20 min-h-[250px] lg:min-h-full origin-bottom group"
          >
             <div className="absolute -right-8 -bottom-16 opacity-20 group-hover:scale-110 transition-transform duration-500 pointer-events-none">
                <Layers className="w-56 h-56 text-white" />
             </div>

             <div className="relative z-10">
                 <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6">
                    <Layers className="w-7 h-7 text-white" />
                 </div>
                 <h3 className="text-3xl font-black text-white mb-3">Industry-relevant Tech</h3>
                 <p className="text-white/90 font-medium md:max-w-sm">
                    Master the modern tech stack that top companies are actually hiring for right now. No outdated technologies.
                 </p>
             </div>
          </motion.div>

          {/* Card 3: Mentorship (Small) */}
          <motion.div 
            variants={itemVariants}
            whileHover={hoverEffect}
            className="lg:col-span-1 lg:row-span-1 bg-slate-50 border border-slate-100 rounded-[32px] p-8 flex flex-col justify-between overflow-hidden shadow-xl shadow-slate-200/50 hover:bg-white min-h-[250px] lg:min-h-full origin-bottom"
          >
             <div className="w-14 h-14 bg-brand-sea/10 rounded-2xl flex items-center justify-center mb-6">
                 <Users className="w-7 h-7 text-brand-sea" />
             </div>
             <div>
                <h3 className="text-2xl font-black text-slate-900 mb-2">Mentorship</h3>
                <p className="text-slate-500 font-medium text-sm leading-relaxed">
                   Get 1-on-1 guidance from seasoned developers who have been exactly where you are now.
                </p>
             </div>
          </motion.div>

          {/* Card 4: Certification (Small) */}
          <motion.div 
            variants={itemVariants}
            whileHover={hoverEffect}
            className="lg:col-span-1 lg:row-span-1 bg-yellow-400 rounded-[32px] p-8 flex flex-col justify-between overflow-hidden shadow-xl shadow-yellow-400/20 hover:bg-yellow-300 transition-colors min-h-[250px] lg:min-h-full origin-bottom"
          >
             <div className="w-14 h-14 bg-white/40 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6">
                 <Award className="w-7 h-7 text-slate-900" />
             </div>
             <div>
                <h3 className="text-2xl font-black text-slate-900 mb-2">Certification</h3>
                <p className="text-slate-800 font-medium text-sm leading-relaxed">
                   Earn a verified graduation certificate to drastically boost your resume and LinkedIn profile.
                </p>
             </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default LearningOutcome;