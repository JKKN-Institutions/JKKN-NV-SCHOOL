'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause } from 'lucide-react';
import { typography } from '../styles/typography';

const AboutSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayClick = () => {
    setIsPlaying(!isPlaying);
    // Add video play/pause logic here if needed
  };

  return (
    <section id="about" className="relative h-[50vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/aboutback.png"
          alt="About Background"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-lg md:text-xl text-white max-w-2xl mx-auto leading-relaxed font-medium"
        >
          Nattraja Vidhyalya is a prestigious school that is a part of J.K.K.N Educational Institutions, which is run by the Rangammal Charitable Trust. The school was founded in 2009 with the aim of providing quality education to children and preparing them to succeed in life.
        </motion.p>
      </div>
    </section>
  );
};

export default AboutSection;