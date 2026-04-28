"use client";
import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Play, Users, Globe, ShieldCheck, MapPin, Milestone } from "lucide-react";
import Image from "next/image";

// Extended mock data to include roadmap
const courseData = [
  { 
    name: "Full-Stack Flutter + AI", 
    image: "/media/fluter_ai.jpeg", 
    slug: "full-stack-flutter-ai",
    roadmap: [
      { title: "Dart & Flutter Basics", desc: "Start your journey by setting up the environment and mastering Dart fundamentals." },
      { title: "State Management", desc: "Learn robust state management with Provider, Riverpod, and Bloc to structure large apps." },
      { title: "Animations & UI", desc: "Build pixel-perfect, highly animated UI/UX that wins awards." },
      { title: "AI Integration", desc: "Integrate LLMs like Gemini and OpenAI directly into your mobile application." },
      { title: "Multi-Agent Systems", desc: "Develop advanced agentic workflows that orchestrate complex AI tasks." },
      { title: "Deployment & Scaling", desc: "Prepare for production and launch your masterly crafted app to stores." }
    ]
  },
  { 
    name: "Full-Stack Python", 
    image: "/media/python.jpeg", 
    slug: "full-stack-python",
    roadmap: [
      { title: "Python Fundamentals", desc: "Master the basics: variables, loops, functions, and object-oriented programming." },
      { title: "Data structures", desc: "Optimize your code and learn how to solve complex problems efficiently." },
      { title: "Web Frameworks", desc: "Build robust backend architectures and scalable APIs with Django/FastAPI." },
      { title: "Database Architecture", desc: "Design reliable schema with SQL and NoSQL databases." },
      { title: "Automation & Scripts", desc: "Write scripts that automate repetitive tasks and data processing." },
      { title: "Cloud Deployment", desc: "Deploy your Python backends to AWS and master CI/CD pipelines." }
    ]
  },
  { 
    name: "Flutter Frontend Sprint", 
    image: "/media/fluter.jpeg", 
    slug: "flutter-frontend-sprint",
    roadmap: [
      { title: "UI/UX Foundations", desc: "Understand design systems, typography, and color theory for mobile." },
      { title: "Advanced Layouts", desc: "Master responsive design and complex widget trees in Flutter." },
      { title: "Custom Painters", desc: "Draw intricate shapes, charts, and custom UI elements from scratch." },
      { title: "Micro-Animations", desc: "Enhance user experience with targeted, delightful animations." },
      { title: "Stateful Components", desc: "Manage component-level state seamlessly with animation controllers." },
      { title: "Portfolio Polish", desc: "Refine your UI clones and build a stunning frontend portfolio." }
    ]
  },
  { 
    name: "Social Media Marketing", 
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop", 
    slug: "social-media-marketing",
    roadmap: [
      { title: "Brand Identity", desc: "Establish a strong voice, tone, and visual identity across all platforms." },
      { title: "Content Strategy", desc: "Design content calendars and blueprint campaigns that convert." },
      { title: "AI Automation", desc: "Leverage AI to generate captions, schedule posts, and analyze trends." },
      { title: "Community Building", desc: "Engage deeply with your audience and turn followers into loyal customers." },
      { title: "Performance Ads", desc: "Master Facebook, Instagram, and TikTok ad algorithms for highest ROI." },
      { title: "Analytics & Scaling", desc: "Read the data, adjust strategies, and scale up your successful campaigns." }
    ]
  },
];

import { useParams } from "next/navigation";

export default function CourseDetail() {
  const params = useParams();
  const slug = params?.slug as string;
  const course = courseData.find(c => c.slug === slug) || courseData[0];

  return (
    <main className="min-h-screen bg-slate-50 pt-32 pb-20 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
            <span className="text-brand-sea font-black uppercase tracking-[0.3em] text-xs mb-6 inline-block">Premium Certification</span>
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 leading-[1.1]">
              Scale with <br/><span className="text-brand-sea">{course.name}.</span>
            </h1>
            <p className="text-xl text-slate-500 leading-relaxed mb-10">
              Get comprehensive, hands-on training from industry experts. This course is designed to take you from beginner to job-ready professional in record time.
            </p>
            <div className="flex gap-8">
               <div className="flex flex-col"><span className="text-2xl font-black">12k+</span><span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Students</span></div>
               <div className="flex flex-col"><span className="text-2xl font-black">4.9/5</span><span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Rating</span></div>
               <div className="flex flex-col"><span className="text-2xl font-black">24+</span><span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Hours</span></div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="relative group">
             <div className="aspect-square md:aspect-[4/3] bg-slate-900 rounded-[40px] overflow-hidden relative shadow-2xl shadow-brand-sea/20 border-8 border-white">
                {course.image.startsWith('http') ? (
                   <img src={course.image} alt={course.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                ) : (
                   <Image 
                     src={course.image} 
                     alt={course.name} 
                     fill 
                     className="object-cover group-hover:scale-105 transition-transform duration-700 z-0"
                   />
                )}
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-sea/30 to-transparent z-10 pointer-events-none"></div>
             </div>
          </motion.div>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-40">
           {[
             { title: "Expert Instruction", icon: <Users /> },
             { title: "Verified Certificate", icon: <ShieldCheck /> },
             { title: "Worldwide Access", icon: <Globe /> }
           ].map((item, i) => (
             <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                key={i} 
                className="p-10 bg-white rounded-[35px] shadow-xl shadow-slate-200/50 border border-slate-100 hover:border-brand-sea/30 transition-colors"
             >
                <div className="w-12 h-12 text-brand-sea mb-6">{item.icon}</div>
                <h3 className="text-xl font-black mb-2">{item.title}</h3>
                <p className="text-slate-500 font-medium text-sm">Experience premium learning quality with personalized support.</p>
             </motion.div>
           ))}
        </div>

        {/* Roadmap Outline */}
        <div className="py-20 relative max-w-5xl mx-auto">
           <div className="text-center mb-32">
              <h4 className="text-brand-sea font-bold tracking-[0.3em] uppercase text-xs mb-4">Course Protocol</h4>
              <h2 className="text-5xl md:text-6xl font-black text-slate-900">Your Journey <br/><span className="text-brand-sea">Roadmap</span></h2>
           </div>

           <div className="relative w-full">
              {/* Desktop center line / Mobile left line (The Road) */}
              <div className="absolute top-0 bottom-0 left-8 md:left-1/2 md:-ml-8 w-16 bg-slate-800 rounded-full shadow-inner border-x-[6px] border-slate-700 overflow-hidden">
                  <div className="absolute top-0 bottom-0 left-1/2 -ml-[3px] w-1.5" style={{ background: 'repeating-linear-gradient(to bottom, #facc15, #facc15 30px, transparent 30px, transparent 60px)' }}></div>
              </div>

              <div className="space-y-12 md:space-y-24 relative">
                 {course.roadmap.map((step, index) => {
                    const isEven = index % 2 === 0;
                    
                    const SignBoardCard = () => (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.9, rotate: isEven ? -2 : 2 }}
                        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
                        className="relative z-10 w-full bg-brand-sea text-white p-8 md:p-10 rounded-3xl shadow-[0_20px_50px_rgba(33,150,243,0.3)] border-4 border-white/20 hover:-translate-y-2 transition-transform duration-300"
                      >
                         <div className={`absolute -top-4 ${isEven ? 'right-auto md:-right-4 -left-4 md:left-auto' : '-left-4'} bg-yellow-400 text-slate-900 w-12 h-12 rounded-full flex items-center justify-center font-black text-lg shadow-lg ${isEven ? 'rotate-12' : '-rotate-12'} z-20`}>
                           <Milestone className="w-6 h-6" />
                         </div>
                         <h3 className="text-2xl md:text-3xl font-black mb-4 leading-tight">{step.title}</h3>
                         <p className="text-white/90 font-medium text-base md:text-lg">{step.desc}</p>
                      </motion.div>
                    );

                    return (
                       <div key={index} className="relative flex items-center w-full z-10 min-h-[200px]">
                          {/* Desktop Layout */}
                          {isEven ? (
                             <>
                               <div className="hidden md:flex w-1/2 pr-12 justify-end relative">
                                  <SignBoardCard />
                               </div>
                               <div className="hidden md:block w-1/2 relative"></div>
                             </>
                          ) : (
                             <>
                               <div className="hidden md:block w-1/2 relative"></div>
                               <div className="hidden md:flex w-1/2 pl-12 justify-start relative">
                                  <SignBoardCard />
                               </div>
                             </>
                          )}

                          {/* Mobile Layout */}
                          <div className="flex md:hidden w-full pl-28 pt-8 pb-8 relative">
                             <SignBoardCard />
                          </div>

                          {/* THE DOT ON ROAD */}
                          <div className="absolute left-8 md:left-1/2 top-1/2 md:top-1/2 -mt-8 w-16 h-16 -ml-0 md:-ml-8 bg-slate-900 rounded-full border-[6px] border-slate-300 z-20 flex items-center justify-center shadow-xl">
                             <div className="w-8 h-8 bg-brand-sea rounded-full flex items-center justify-center animate-[pulse_2s_ease-in-out_infinite]">
                                <span className="text-white font-black text-sm">{index + 1}</span>
                             </div>

                             {/* Connector Pole - Mobile */}
                             <div className="block md:hidden absolute top-1/2 -mt-3 h-6 bg-slate-400 z-[-1] border-y-[3px] border-slate-500 left-full w-[40px]"></div>

                             {/* Connector Pole - Desktop */}
                             <div className={`hidden md:block absolute top-1/2 -mt-3 h-6 bg-slate-400 z-[-1] border-y-[3px] border-slate-500 ${isEven ? 'right-full w-[48px]' : 'left-full w-[48px]'}`}></div>
                          </div>
                       </div>
                    );
                 })}
              </div>
              
              {/* End of road / flag */}
              <div className="relative flex justify-start md:justify-center mt-20 md:mt-32 z-20">
                 <motion.div 
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="w-32 h-32 bg-yellow-400 rounded-full border-8 border-white shadow-2xl flex items-center justify-center ml-0 md:ml-0 overflow-hidden relative"
                 >
                    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, #000 2px, transparent 2px)', backgroundSize: '10px 10px' }}></div>
                    <span className="text-slate-900 font-black text-xl uppercase tracking-wider text-center leading-none relative z-10">Finish<br/>Line</span>
                 </motion.div>
              </div>
           </div>
        </div>

      </div>
    </main>
  );
}