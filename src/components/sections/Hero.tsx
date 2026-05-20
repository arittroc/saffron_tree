"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '@/constants';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Video/Image Overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-luxury-gradient z-10"
        />
        <img
          src="https://images.unsplash.com/photo-1514360464632-dc276274023e?auto=format&fit=crop&w=1920&q=80"
          alt="Luxury Restaurant Interior"
          className="w-full h-full object-cover scale-110 animate-slow-zoom"
        />
      </div>

      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="font-playfair text-5xl md:text-8xl text-white mb-6 leading-tight">
            Luxury Dining Meets <br />
            <span className="text-luxury-gold">Mughlai Excellence</span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed"
          >
            An immersive fine dining experience blending royal flavors, modern elegance, and aquarium-inspired ambiance in the heart of Kolkata.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href="#reserve"
              className="px-8 py-4 bg-luxury-gold text-luxury-black font-bold uppercase tracking-widest text-xs hover:bg-luxury-goldLight transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              Reserve Table
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#dishes"
              className="px-8 py-4 border border-luxury-gold text-luxury-gold font-bold uppercase tracking-widest text-xs hover:bg-luxury-gold hover:text-luxury-black transition-all duration-300 text-center"
            >
              View Menu
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Ambient Glow Effect */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-luxury-black to-transparent z-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-luxury-blue/20 blur-[120px] rounded-full z-10 pointer-events-none" />
    </section>
  );
}
