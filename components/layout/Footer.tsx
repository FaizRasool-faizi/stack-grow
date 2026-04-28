"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
// Facebook/Instagram ki jagah hum generic icons ya Lucide ke compatible icons use kar rahe hain
import { 
  Globe, 
  MessageCircle, 
  Share2, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowUpRight,
  Info
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Social icons ka alternative array
  const socialLinks = [
    { Icon: Globe, href: "#" },
    { Icon: MessageCircle, href: "#" }, // WhatsApp/Chat ka ehsas dilata hai
    { Icon: Share2, href: "#" },
    { Icon: Info, href: "#" }
  ];

  return (
    <footer className="bg-slate-950 text-white pt-24 pb-12 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-sea/10 rounded-full blur-[120px] -mr-64 -mt-64 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-8 mb-20">
          
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block mb-8 transition-transform hover:scale-105">
              <div className="relative w-28 h-28">
                <Image
                  src="/media/stack.png"
                  alt="Stack Grow Logo"
                  fill
                  className="object-contain brightness-0 invert"
                />
              </div>
            </Link>
            <p className="text-slate-400 text-lg leading-relaxed mb-8 max-w-sm">
              Empowering the next generation of developers with industry-led 1-on-1 mentorship and real-world project training.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <Link 
                  key={index} 
                  href={social.href} 
                  className="w-12 h-12 rounded-full border border-slate-800 flex items-center justify-center hover:bg-brand-sea hover:border-brand-sea transition-all duration-300 group"
                >
                  <social.Icon className="w-5 h-5 text-slate-400 group-hover:text-white" />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-lg font-bold mb-8">Navigation</h4>
            <ul className="space-y-4">
              {["Home", "Courses", "About Us", "Contact"].map((item) => (
                <li key={item}>
                  <Link 
                    href={`#${item.toLowerCase().replace(" ", "")}`} 
                    className="text-slate-400 hover:text-brand-sea transition-colors flex items-center group"
                  >
                    {item} <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h4 className="text-lg font-bold mb-8">Get In Touch</h4>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-brand-sea" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-widest mb-1">Call Us</p>
                  <Link href="tel:+923174804970" className="text-slate-200 hover:text-brand-sea transition-colors">+92 317 4804970</Link>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-brand-sea" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-widest mb-1">Email Us</p>
                  <Link href="mailto:info@stackgrow.com" className="text-slate-200 hover:text-brand-sea transition-colors">info@stackgrow.com</Link>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter / CTA */}
          <div className="lg:col-span-3">
            <div className="p-8 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-sea/10 rounded-full -mr-12 -mt-12 blur-2xl" />
              <h4 className="text-xl font-black mb-4 leading-tight">Ready to start?</h4>
              <p className="text-slate-400 text-sm mb-6">Join our physical bootcamps today.</p>
              <Link 
                href="https://wa.me/03174804970"
                className="block w-full py-4 bg-brand-sea text-white rounded-2xl font-bold text-center hover:shadow-[0_10px_25px_rgba(32,178,170,0.3)] transition-all active:scale-95"
              >
                Enroll Now
              </Link>
            </div>
          </div>

        </div>

        <div className="pt-12 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <p className="text-slate-500 text-sm">
            © {currentYear} <span className="text-slate-200 font-bold tracking-tighter">STACK<span className="text-brand-sea">GROW</span></span>.
          </p>
          <div className="flex gap-8 text-sm text-slate-500">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;