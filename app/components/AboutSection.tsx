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
          At Nattraja Vidhyalya , we are dedicated to nurturing young minds and fostering a love for learning in a dynamic and inclusive environment. From Pre K.G. to Grade 10, our comprehensive education program is designed to inspire excellence, creativity, and lifelong learning.

        </motion.p>
      </div>
    </section>
  );
};

export default AboutSection;