"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock } from 'lucide-react';
import { SITE_CONFIG } from '@/constants';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-luxury-charcoal relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-12">
            <div className="space-y-4">
              <h2 className="font-playfair text-4xl md:text-6xl text-white">
                Visit <span className="text-luxury-gold">Our Sanctuary</span>
              </h2>
              <div className="w-20 h-1 bg-luxury-gold" />
            </div>

            <div className="grid gap-8">
              <div className="flex gap-6 items-start group">
                <div className="p-4 rounded-2xl bg-luxury-black border border-luxury-gold/20 text-luxury-gold group-hover:bg-luxury-gold group-hover:text-luxury-black transition-all duration-300">
                  <MapPin size={24} />
                </div>
                <div className="space-y-1">
                  <h4 className="text-white font-medium">Address</h4>
                  <p className="text-gray-400 font-light leading-relaxed">{SITE_CONFIG.location}</p>
                </div>
              </div>

              <div className="flex gap-6 items-start group">
                <div className="p-4 rounded-2xl bg-luxury-black border border-luxury-gold/20 text-luxury-gold group-hover:bg-luxury-gold group-hover:text-luxury-black transition-all duration-300">
                  <Phone size={24} />
                </div>
                <div className="space-y-1">
                  <h4 className="text-white font-medium">Contact</h4>
                  <p className="text-gray-400 font-light leading-relaxed">{SITE_CONFIG.phone}</p>
                </div>
              </div>

              <div className="flex gap-6 items-start group">
                <div className="p-4 rounded-2xl bg-luxury-black border border-luxury-gold/20 text-luxury-gold group-hover:bg-luxury-gold group-hover:text-luxury-black transition-all duration-300">
                  <Clock size={24} />
                </div>
                <div className="space-y-1">
                  <h4 className="text-white font-medium">Hours</h4>
                  <p className="text-gray-400 font-light leading-relaxed">Mon - Sun: 12:00 PM - 11:30 PM</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative h-[400px] rounded-3xl overflow-hidden border border-luxury-gold/20 group">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3643.825334515762!2d88.3472!3d22.5173!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f89f39d1a3a3a3%3A0x1234567890abcdef!2sThe%20Saffron%20Tree!5e0!3m2!1sen!2sin!4v1715850000000!5m2!1sen!2sin"
              className="w-full h-full grayscale invert contrast-125 opacity-80 group-hover:grayscale-0 group-hover:invert-0 group-hover:opacity-100 transition-all duration-700"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
