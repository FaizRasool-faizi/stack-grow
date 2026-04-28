"use client";
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { BriefcaseBusiness, Globe, Server, Code2 } from 'lucide-react';

const Instructor = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const bgParallax = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const imageParallax = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  return (
    <section ref={containerRef} className="py-32 bg-slate-50 relative overflow-hidden">
       {/* Background Subtle Elements */}
       <motion.div style={{ y: bgParallax }} className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-brand-sea/5 rounded-full blur-[100px] pointer-events-none" />
       <motion.div style={{ y: bgParallax, x: 200 }} className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-yellow-400/5 rounded-full blur-[120px] pointer-events-none" />
       
       <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center">
             
             {/* Left side: Image */}
             <div className="lg:col-span-5 relative mt-10 md:mt-0">
                {/* Glow & Backdrop */}
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-sea to-blue-400 rounded-[40px] transform rotate-[-4deg] scale-105 opacity-20 blur-2xl"></div>
                <div className="absolute inset-0 bg-brand-sea rounded-[40px] transform rotate-[-3deg] scale-100 opacity-10"></div>
                
                {/* Image Container with Overflow */}
                <motion.div 
                   style={{ y: imageParallax }}
                   className="relative bg-white p-3 md:p-4 rounded-[40px] shadow-2xl z-10"
                >
                   <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden bg-slate-200">
                      <Image 
                         src="/media/faraz.jpeg"
                         alt="Faraz Rasool"
                         fill
                         className="object-cover object-top scale-105 hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
                      
                      {/* Floating overlay chip */}
                      <motion.div 
                         initial={{ opacity: 0, y: 20 }}
                         whileInView={{ opacity: 1, y: 0 }}
                         viewport={{ once: true }}
                         transition={{ delay: 0.3 }}
                         className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-xl flex items-center gap-4"
                      >
                         <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0">
                           <span className="font-black text-slate-900 text-lg">10+</span>
                         </div>
                         <div>
                            <h4 className="font-black text-slate-900 leading-tight">Years Exp.</h4>
                            <p className="text-xs font-bold text-slate-500 uppercase">Industry Veteran</p>
                         </div>
                      </motion.div>
                   </div>
                </motion.div>
             </div>

             {/* Right side: Text + Content */}
             <div className="lg:col-span-7 lg:pl-4">
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                   <h4 className="text-brand-sea font-bold tracking-[0.3em] uppercase text-xs mb-4">Expert Instructor</h4>
                   <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-6 leading-[1.1]">
                      Learn from the Architect of <span className="text-brand-sea">SG Stack Grow.</span>
                   </h2>
                   
                   <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed font-medium">
                      Meet <span className="font-bold text-slate-900">Faraz Rasool</span>, the visionary founder behind SG Stack Grow. With over a decade of hands-on experience building enterprise solutions, he brings a deeply practical, 1-on-1 mentorship approach designed to cut through the noise and teach exactly what the tech industry demands today.
                   </p>

                   {/* Vision Block */}
                   <div className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/50 border border-slate-100 mb-10 border-l-4 border-l-yellow-400 relative overflow-hidden group">
                      <div className="absolute right-0 top-0 w-32 h-32 bg-yellow-400/5 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-150"></div>
                      <h3 className="text-2xl font-black text-slate-900 mb-3 relative z-10">The Learning Vision</h3>
                      <p className="text-slate-600 font-medium relative z-10">
                         Backed by <strong>Acme Digital Solutions</strong>, SG Stack Grow focuses heavily on physical students and intensive 1-on-1 sessions. Our goal is simple: transition you from theory to real-world practical training that yields industry-ready professionals.
                      </p>
                   </div>

                   {/* Social Proof Badges */}
                   <div className="flex flex-col sm:flex-row gap-4 mb-10">
                      <div className="flex items-center gap-4 bg-white p-5 rounded-2xl shadow-md border border-slate-100 flex-1 hover:-translate-y-1 transition-transform">
                         <div className="w-12 h-12 bg-brand-sea/10 rounded-xl flex items-center justify-center">
                            <BriefcaseBusiness className="w-6 h-6 text-brand-sea" />
                         </div>
                         <div>
                            <span className="block text-3xl font-black text-slate-900 leading-none mb-1">30+</span>
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Completed Projects</span>
                         </div>
                      </div>
                      <div className="flex items-center gap-4 bg-white p-5 rounded-2xl shadow-md border border-slate-100 flex-1 hover:-translate-y-1 transition-transform">
                         <div className="w-12 h-12 bg-yellow-400/20 rounded-xl flex items-center justify-center">
                            <Globe className="w-6 h-6 text-yellow-600" />
                         </div>
                         <div>
                            <span className="block text-3xl font-black text-slate-900 leading-none mb-1">30+</span>
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Real Clients</span>
                         </div>
                      </div>
                   </div>

                  {/* Tech Logos */}
                  <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Technologies Mastered</h4>
                  <div className="flex flex-wrap gap-4 items-center">
                     <span className="flex items-center gap-2 bg-slate-100/80 border border-slate-200 text-slate-700 px-4 py-2.5 rounded-xl font-bold text-sm shadow-sm hover:bg-slate-200 transition-colors">
                        <Globe className="w-5 h-5 text-blue-500" /> Google Ecosystem
                     </span>
                     
                     {/* Flutter Tag */}
                     <span className="flex items-center gap-2 bg-slate-100/80 border border-slate-200 text-slate-700 px-4 py-2.5 rounded-xl font-bold text-sm shadow-sm hover:bg-slate-200 transition-colors">
                        <div className="w-5 h-5 flex items-center justify-center">
                        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-sky-500" xmlns="http://www.w3.org/2000/svg">
                           <path d="M14.314 0L2.3 12L6 15.7L21.686 0H14.314ZM21.686 8.3L17.9 12.1L21.686 15.9V8.3ZM14.314 12.1L6 20.4L9.7 24L21.686 12.1H14.314Z"/>
                        </svg>
                        </div>
                        Flutter
                     </span>

                     {/* Python Tag */}
                     <span className="flex items-center gap-2 bg-slate-100/80 border border-slate-200 text-slate-700 px-4 py-2.5 rounded-xl font-bold text-sm shadow-sm hover:bg-slate-200 transition-colors">
                        <Code2 className="w-5 h-5 text-yellow-600" /> Python
                     </span>
                  </div>
                  </div>
                </motion.div>
             </div>

          </div>
       </div>
    </section>
  )
}

export default Instructor;
