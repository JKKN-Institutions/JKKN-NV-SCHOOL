'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Users, Award, BookOpen, Star } from 'lucide-react';

const HeroSection = () => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-orange-50 overflow-hidden pt-20 md:pt-24 xl:pt-20">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0">
        {/* Floating geometric shapes - Hidden on mobile for cleaner look */}
        <div className="hidden md:block absolute top-20 left-10 w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-r from-orange-200 to-pink-200 rounded-full opacity-20"></div>
        <div className="hidden md:block absolute top-40 right-20 w-12 h-12 lg:w-16 lg:h-16 bg-purple-200 rounded-full opacity-30"></div>
        <div className="hidden xl:block absolute bottom-32 left-20 w-8 h-8 lg:w-12 lg:h-12 bg-pink-200 rounded-full opacity-25"></div>
        <div className="hidden xl:block absolute top-60 left-1/4 w-6 h-6 lg:w-8 lg:h-8 bg-yellow-200 rounded-full opacity-20"></div>
        
        {/* Decorative icons - Hidden on mobile */}
        <div className="hidden xl:block absolute top-32 right-1/3 text-transparent bg-gradient-to-r from-orange-300 to-purple-300 bg-clip-text opacity-30">
          <BookOpen className="w-8 h-8" />
        </div>
        <div className="hidden md:block absolute bottom-40 right-10 text-purple-300 opacity-30">
          <Award className="w-6 h-6" />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-10 xl:px-20 min-h-screen flex items-center">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 md:gap-12 items-center w-full py-16">
        
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center xl:text-left space-y-6 order-2 xl:order-1"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-block"
            >
              <span className="bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-wide">
                Best Education School
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-3xl md:text-4xl xl:text-5xl font-bold text-gray-900 leading-tight"
            >
              Nattaraja
              <br />
              <span className="bg-gradient-to-r from-orange-600 to-purple-600 bg-clip-text text-transparent relative">
                Vidhyalay
                <div className="absolute -bottom-1 md:-bottom-2 left-0 xl:left-0 w-16 md:w-20 xl:w-24 h-0.5 md:h-1 bg-gradient-to-r from-orange-400 to-purple-400 rounded-full mx-auto xl:mx-0"></div>
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-gray-600 text-sm md:text-base xl:text-base max-w-lg xl:max-w-[500px] mx-auto xl:mx-0 leading-relaxed"
            >
              Built Wicket longer admire do barton vanity itself do in it. 
              Preferred to sportsmen it engrossed listening. Park gate 
              sell they west hard for the.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-col md:flex-row gap-4 pt-4 items-center xl:items-start xl:justify-start"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full md:w-auto px-4 py-2 md:px-5 md:py-2 xl:px-6 xl:py-3 bg-gradient-to-r from-orange-400 to-yellow-400 text-white rounded-full font-semibold text-sm md:text-base xl:text-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Apply Now
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full md:w-auto flex items-center justify-center gap-3 text-gray-700 font-semibold text-sm md:text-base xl:text-lg group"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 xl:w-12 xl:h-12 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <Play className="w-5 h-5 md:w-6 md:h-6 xl:w-6 xl:h-6 text-orange-500 ml-0.5" fill="currentColor" />
                </div>
                Play Demo
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Content - Circular Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative flex justify-center xl:justify-end order-1 xl:order-2 mb-8 xl:mb-0"
          >
            {/* Main circular image container */}
            <div className="relative">
              {/* Background decorative circle */}
              <div className="absolute -inset-4 md:-inset-6 xl:-inset-8 bg-gradient-to-br from-orange-100 to-purple-100 rounded-full opacity-50"></div>
              
              {/* Main image circle */}
              <div className="relative w-64 h-64 md:w-96 md:h-96 xl:w-[450px] xl:h-[450px] rounded-full overflow-hidden shadow-2xl">
                <img
                  src="/images/students.jpg"
                  alt="Students with medals"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating elements around the circle - Responsive sizes */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-4 -right-2 md:top-6 md:-right-4 xl:top-10 xl:-right-6 w-8 h-8 md:w-12 md:h-12 xl:w-16 xl:h-16 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg"
              >
                <Award className="w-4 h-4 md:w-6 md:h-6 xl:w-8 xl:h-8 text-white" />
              </motion.div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-2 -left-2 md:-bottom-3 md:-left-4 xl:-bottom-4 xl:-left-6 w-10 h-10 md:w-16 md:h-16 xl:w-20 xl:h-20 bg-gradient-to-r from-orange-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg"
              >
                <BookOpen className="w-5 h-5 md:w-8 md:h-8 xl:w-10 xl:h-10 text-white" />
              </motion.div>

              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute top-16 -left-3 md:top-24 md:-left-5 xl:top-32 xl:-left-8 w-6 h-6 md:w-10 md:h-10 xl:w-12 xl:h-12 bg-purple-500 rounded-full flex items-center justify-center shadow-lg"
              >
                <Star className="w-3 h-3 md:w-5 md:h-5 xl:w-6 xl:h-6 text-white" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection; 