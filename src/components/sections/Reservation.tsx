"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, Users, User, Phone, MessageSquare, CheckCircle2 } from 'lucide-react';

export default function Reservation() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section id="reserve" className="py-24 bg-luxury-black relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-playfair text-4xl md:text-6xl text-white">
            Secure Your <span className="text-luxury-gold">Table</span>
          </h2>
          <p className="text-gray-400 font-light max-w-lg mx-auto">
            Experience the pinnacle of Mughlai dining. Please provide your details, and our concierge will confirm your reservation.
          </p>
        </div>

        <div className="relative group">
          <div className="absolute -inset-1 bg-luxury-gold/20 blur-xl rounded-3xl group-hover:bg-luxury-gold/30 transition-all duration-500" />

          <div className="relative bg-luxury-charcoal border border-luxury-gold/20 rounded-3xl p-8 md:p-12">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  onSubmit={handleSubmit}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-500 ml-1">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
                      <input
                        required
                        type="text"
                        placeholder="John Doe"
                        className="w-full pl-12 pr-4 py-4 bg-luxury-black border border-white/10 rounded-xl text-white focus:border-luxury-gold transition-all outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-500 ml-1">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
                      <input
                        required
                        type="tel"
                        placeholder="+91 00000 00000"
                        className="w-full pl-12 pr-4 py-4 bg-luxury-black border border-white/10 rounded-xl text-white focus:border-luxury-gold transition-all outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-500 ml-1">Guests</label>
                    <div className="relative">
                      <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
                      <input
                        required
                        type="number"
                        min="1"
                        placeholder="2"
                        className="w-full pl-12 pr-4 py-4 bg-luxury-black border border-white/10 rounded-xl text-white focus:border-luxury-gold transition-all outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-500 ml-1">Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
                      <input
                        required
                        type="date"
                        className="w-full pl-12 pr-4 py-4 bg-luxury-black border border-white/10 rounded-xl text-white focus:border-luxury-gold transition-all outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-500 ml-1">Time</label>
                    <div className="relative">
                      <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
                      <input
                        required
                        type="time"
                        className="w-full pl-12 pr-4 py-4 bg-luxury-black border border-white/10 rounded-xl text-white focus:border-luxury-gold transition-all outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-2 md:col-span-1">
                    <label className="text-xs uppercase tracking-widest text-gray-500 ml-1">Special Requests</label>
                    <textarea
                      rows={1}
                      placeholder="Any allergies or preferences?"
                      className="w-full px-4 py-4 bg-luxury-black border border-white/10 rounded-xl text-white focus:border-luxury-gold transition-all outline-none resize-none"
                    />
                  </div>

                  <div className="md:col-span-2 pt-4 flex flex-col sm:flex-row gap-4">
                    <button
                      type="submit"
                      className="flex-1 px-8 py-4 bg-luxury-gold text-luxury-black font-bold uppercase tracking-widest text-xs hover:bg-luxury-goldLight transition-all duration-300"
                    >
                      Confirm Reservation
                    </button>
                    <a
                      href="https://wa.me/919831223311"
                      target="_blank"
                      className="flex items-center justify-center gap-2 px-8 py-4 border border-white/10 text-white font-bold uppercase tracking-widest text-xs hover:bg-white/10 transition-all duration-300"
                    >
                      <MessageSquare size={16} />
                      WhatsApp Us
                    </a>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12 space-y-6"
                >
                  <div className="w-20 h-20 bg-luxury-gold/20 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="text-luxury-gold" size={48} />
                  </div>
                  <h3 className="font-playfair text-3xl text-white">Reservation Requested</h3>
                  <p className="text-gray-400 font-light max-w-md mx-auto">
                    Your request has been sent. Our concierge will contact you shortly to confirm your table.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-8 py-4 border border-luxury-gold text-luxury-gold uppercase tracking-widest text-xs hover:bg-luxury-gold hover:text-luxury-black transition-all duration-300"
                  >
                    Make Another Request
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
