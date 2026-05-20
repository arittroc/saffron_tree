"use client";
import React from 'react';
import { Share2, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '@/constants';

export default function Footer() {
  return (
    <footer className="py-12 bg-luxury-black border-t border-luxury-gold/10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left space-y-2">
          <div className="text-luxury-gold font-playfair text-2xl font-bold tracking-tighter">
            {SITE_CONFIG.name}
          </div>
          <p className="text-gray-500 text-xs uppercase tracking-widest">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.fullTitle}. All Rights Reserved.
          </p>
        </div>

        <div className="flex gap-6">
          {[
            {
              icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.5" y1="6.5" y2="6.5"/></svg>,
              link: "#"
            },
            {
              icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3v-4h-3V7a5 5 0 0 0-5-5z"/><path d="M4 7.5h4"/><path d="M16 7.5h4"/></svg>,
              link: "#"
            },
            {
              icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-1 0-1-1 0-1-1-1a4 4 0 0 0-8 0 4 4 0 0 0-8 0 1 1 0 1 10 0 0 0 1 1"/><path d="M22 12c0 4-3 6-6 6s-6-2-6-6"/><path d="M2 12c0 4 3 6 6 6s6-2 6-6"/></svg>,
              link: "#"
            },
          ].map((social, i) => (
            <a
              key={i}
              href={social.link}
              className="p-3 rounded-full border border-white/10 text-gray-400 hover:text-luxury-gold hover:border-luxury-gold transition-all duration-300"
            >
              {social.icon}
            </a>
          ))}
        </div>

        <div className="flex gap-8 text-xs uppercase tracking-widest text-gray-500 font-medium">
          <a href="#home" className="hover:text-luxury-gold transition-colors">Home</a>
          <a href="#about" className="hover:text-luxury-gold transition-colors">About</a>
          <a href="#reserve" className="hover:text-luxury-gold transition-colors">Privacy</a>
        </div>
      </div>
    </footer>
  );
}
