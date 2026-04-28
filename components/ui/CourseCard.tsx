"use client";
import React from "react";
import { motion } from "framer-motion";
import { Heart, ArrowRight, BookOpen, Star, Shield } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface CourseProps {
  name: string;
  details: string;
  image: string;
  slug: string;
}

const CourseCard = ({ name, details, image, slug }: CourseProps) => {
  const handleEnroll = () => {
    const message = encodeURIComponent(`Hi, I want to enroll in ${name} Course`);
    window.open(`https://wa.me/YOUR_PHONE_NUMBER?text=${message}`, "_blank");
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative h-[650px] w-full rounded-[50px] overflow-hidden group bg-white border border-slate-100 shadow-2xl shadow-slate-200/50"
    >
      {/* 1. Top Image/Visual Area */}
      <div className="h-[55%] w-full bg-slate-50 relative overflow-hidden">
        <Image 
          src={image} 
          alt={name} 
          fill 
          className="object-cover z-0"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-sea/80 to-slate-900/40 opacity-70 z-10" />
        
        {/* Floating Badges */}
        <div className="absolute top-8 left-8 right-8 flex justify-between items-center z-20">
          <span className="bg-white/90 backdrop-blur-md text-brand-sea text-xs font-black px-5 py-2.5 rounded-full shadow-sm uppercase tracking-[0.2em]">
            Best Seller
          </span>
          <button className="p-3 bg-white/90 backdrop-blur-md rounded-full shadow-sm text-slate-300 hover:text-red-500 transition-colors">
            <Heart className="w-6 h-6 fill-current" />
          </button>
        </div>
      </div>

      {/* 2. Content Area */}
      <div className="p-8 flex flex-col justify-between h-[45%] bg-white relative z-20">
        <div>
          <div className="flex items-center gap-2 mb-3">
             <div className="flex gap-0.5">
               {[...Array(5)].map((_, i) => (
                 <Star key={i} className="w-4 h-4 fill-brand-sea text-brand-sea" />
               ))}
             </div>
             <span className="text-sm font-bold text-slate-400">(4.9/5)</span>
          </div>
          <h3 className="text-3xl font-black text-slate-900 leading-none mb-3 line-clamp-2">{name}</h3>
          <div className="flex items-center gap-4 text-slate-500 font-bold text-xs uppercase tracking-widest">
            <span className="flex items-center gap-1.5"><BookOpen className="w-4 h-4 text-brand-sea" /> 15+ Modules</span>
            <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 bg-brand-sea rounded-full" /> Full Access</span>
          </div>
        </div>

        {/* Buttons on the Main Card */}
        <div className="flex items-center gap-3 mt-4">
          <Link href={`/course/${slug}`} className="flex-1 block">
            <button className="w-full py-4 bg-slate-100 text-slate-700 rounded-[20px] font-bold text-sm flex items-center justify-center gap-2 hover:bg-slate-200 transition-colors">
              Course Outline
            </button>
          </Link>
          <button 
            onClick={handleEnroll}
            className="flex-1 py-4 bg-brand-sea text-white rounded-[20px] font-bold text-sm flex items-center justify-center gap-2 hover:scale-[0.98] transition-transform shadow-md"
          >
            Enroll Now <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 3. HOVER OVERLAY (The "Chinese" problem is fixed here because we slide, not rotate) */}
      <motion.div 
        className="absolute inset-0 bg-brand-sea p-12 flex flex-col justify-between z-30 translate-y-[101%]"
        whileHover={{ translateY: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div>
           <span className="text-white/60 font-black uppercase tracking-[0.3em] text-xs">Course Details</span>
           <h3 className="text-5xl font-black text-white mt-6 mb-8 leading-tight">{name}</h3>
           <p className="text-white/80 text-xl font-medium leading-relaxed">
             {details}
           </p>
           
           <ul className="mt-10 space-y-4">
              {["Expert Mentorship", "Career Coaching", "Live Projects"].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-white font-bold">
                   <div className="w-2 h-2 bg-white rounded-full" /> {item}
                </li>
              ))}
           </ul>
        </div>

        <div className="flex flex-col gap-3 mt-4">
          <button 
            onClick={handleEnroll}
            className="w-full py-4 bg-white text-brand-sea rounded-[25px] font-black text-xl flex items-center justify-center gap-3 hover:scale-[0.98] transition-transform active:scale-95 shadow-lg"
          >
            Enroll via WhatsApp <ArrowRight className="w-6 h-6" />
          </button>
          
          <Link href={`/course/${slug}`} className="w-full block">
            <button className="w-full py-4 bg-transparent border-2 border-white/60 text-white rounded-[25px] font-black text-xl flex items-center justify-center gap-3 hover:bg-white/10 transition-colors">
              View Course Outline <BookOpen className="w-6 h-6" />
            </button>
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default CourseCard;