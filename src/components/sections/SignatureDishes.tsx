"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { SITE_CONFIG } from '@/constants';
import { cn } from '@/lib/utils';

export default function SignatureDishes() {
  return (
    <section id="dishes" className="py-24 bg-luxury-black relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="font-playfair text-4xl md:text-6xl text-white"
          >
            Signature <span className="text-luxury-gold">Masterpieces</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="h-1 bg-luxury-gold mx-auto"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SITE_CONFIG.signatureDishes.map((dish, idx) => (
            <motion.div
              key={dish.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-2xl bg-luxury-charcoal border border-luxury-gold/10"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent opacity-60" />
              </div>

              <div className="p-8 space-y-3">
                <h3 className="font-playfair text-2xl text-white group-hover:text-luxury-gold transition-colors">
                  {dish.name}
                </h3>
                <p className="text-gray-400 font-light leading-relaxed">
                  {dish.description}
                </p>
                <div className="pt-4">
                  <span className="text-xs uppercase tracking-widest text-luxury-gold font-bold cursor-pointer hover:underline underline-offset-4">
                    Explore Taste →
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
