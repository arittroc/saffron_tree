"use client";
import React from 'react';
import { motion } from 'framer-motion';

export default function AquariumExperience() {
  return (
    <section className="relative py-24 bg-luxury-black overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-aquarium-glow opacity-60" />
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          {/* Animated Bubble-like Glows */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -100, 0],
                x: [0, 20, 0],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 5 + i * 2,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute w-32 h-32 bg-luxury-blue/30 blur-3xl rounded-full"
              style={{
                left: `${20 * i}%`,
                top: `${40 + i * 10}%`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h2 className="font-playfair text-4xl md:text-6xl text-white leading-tight">
                Dine Amidst the <br />
                <span className="text-luxury-blueLight">Ocean's Serenity</span>
              </h2>
              <div className="w-20 h-1 bg-luxury-blueLight" />
            </div>

            <p className="text-gray-400 text-lg leading-relaxed font-light">
              Step into a world where luxury meets the deep blue. Our signature aquarium ambiance creates a cinematic escape from the bustle of Kolkata, offering a tranquil backdrop to your royal culinary journey.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10">
                <h4 className="text-white font-playfair text-xl mb-2">Visual Tranquility</h4>
                <p className="text-gray-400 text-sm font-light">Immersive aquatic displays that soothe the soul.</p>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10">
                <h4 className="text-white font-playfair text-xl mb-2">Modern Aesthetics</h4>
                <p className="text-gray-400 text-sm font-light">A perfect blend of contemporary design and nature.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="absolute -inset-4 bg-luxury-blue/30 blur-2xl rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative aspect-square rounded-3xl overflow-hidden border border-white/20">
              <img
                src="https://images.unsplash.com/photo-1544551763-4656de99e65f?auto=format&fit=crop&w=800&q=80"
                alt="Aquarium Ambiance"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent opacity-60" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
