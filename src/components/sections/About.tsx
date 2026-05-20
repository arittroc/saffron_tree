"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-luxury-charcoal relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-luxury-gold/30 relative group">
              <img
                src="https://images.unsplash.com/photo-1559339352-16b972575371?auto=format&fit=crop&w=800&q=80"
                alt="About The Saffron Tree"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-luxury-black/20 group-hover:bg-transparent transition-all duration-500" />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-luxury-gold/10 blur-3xl rounded-full -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h2 className="font-playfair text-4xl md:text-6xl text-white leading-tight">
                A Symphony of <span className="text-luxury-gold">Royal Taste</span> & Modernity
              </h2>
              <div className="w-20 h-1 bg-luxury-gold" />
            </div>

            <p className="text-gray-400 text-lg leading-relaxed font-light">
              The Saffron Tree is not just a restaurant; it is a destination. We blend the timeless richness of Mughlai and North Indian cuisine with an ambiance that transcends the ordinary. From the royal aromatics of our hand-crafted kebabs to the serene glow of our signature aquarium surroundings, every moment here is designed for the sophisticated palate.
            </p>

            <div className="grid gap-4">
              {[
                "Authentic Mughlai & North Indian Heritage",
                "Immersive Aquarium-Themed Ambiance",
                "Bespoke Luxury Hospitality",
                "Designed for Memorable Celebrations",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-gray-300">
                  <CheckCircle2 className="text-luxury-gold" size={20} />
                  <span className="font-light tracking-wide">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
