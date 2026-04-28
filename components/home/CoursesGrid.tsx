"use client";
import React from "react";
import CourseCard from "../ui/CourseCard";

const courses = [
  { name: "Full-Stack Flutter + AI", details: "Build world-class mobile applications with deep AI integration. Learn Multi-agent systems with Flutter.", image: "/media/fluter_ai.jpeg", slug: "full-stack-flutter-ai" },
  { name: "Full-Stack Python", details: "Master the world's most versatile language. From Automation scripts to professional Web Backends.", image: "/media/python.jpeg", slug: "full-stack-python" },
  { name: "Flutter Frontend Sprint", details: "Become a UI/UX wizard. Learn to build pixel-perfect, highly animated interfaces that win awards.", image: "/media/fluter.jpeg", slug: "flutter-frontend-sprint" },
  { name: "Social Media Marketing", details: "Scale businesses using AI content automation and data-driven marketing strategies.", image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop", slug: "social-media-marketing" },
];

const CoursesGrid = () => {
  return (
    <section id="courses" className="py-32 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20">
            <h4 className="text-brand-sea font-bold tracking-[0.3em] uppercase text-xs mb-4">Elite Training</h4>
            <h2 className="text-6xl font-black text-slate-900 leading-none">CHOOSE YOUR <br /><span className="text-brand-sea">EXPERTISE.</span></h2>
        </div>
        
        {/* Changed to 2 columns for massive look */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {courses.map((course, i) => (
            <CourseCard key={i} {...course} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoursesGrid;