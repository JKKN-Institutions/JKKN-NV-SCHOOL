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
    <section className="relative min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-orange-50 overflow-hidden pt-0 md:pt-16 lg:pt-20">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0">
        {/* Floating geometric shapes - Hidden on mobile for cleaner look */}
        <div className="hidden md:block absolute top-20 left-10 w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-r from-orange-200 to-pink-200 rounded-full opacity-20"></div>
        <div className="hidden md:block absolute top-40 right-20 w-12 h-12 lg:w-16 lg:h-16 bg-purple-200 rounded-full opacity-30"></div>
        <div className="hidden lg:block absolute bottom-32 left-20 w-8 h-8 lg:w-12 lg:h-12 bg-pink-200 rounded-full opacity-25"></div>
        <div className="hidden lg:block absolute top-60 left-1/4 w-6 h-6 lg:w-8 lg:h-8 bg-yellow-200 rounded-full opacity-20"></div>
        
        {/* Decorative icons - Hidden on mobile */}
        <div className="hidden lg:block absolute top-32 right-1/3 text-transparent bg-gradient-to-r from-orange-300 to-purple-300 bg-clip-text opacity-30">
          <BookOpen className="w-6 h-6 lg:w-8 lg:h-8" />
        </div>
        <div className="hidden md:block absolute bottom-40 right-10 text-purple-300 opacity-30">
          <Award className="w-4 h-4 lg:w-6 lg:h-6" />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 min-h-screen flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10 lg:gap-12 items-center w-full py-16 md:py-20">
        
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left lg:text-left text-center space-y-4 md:space-y-6 order-1 lg:order-1"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-block"
            >
              <span className="bg-orange-100 text-orange-600 px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-semibold uppercase tracking-wide">
                Best Education School
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-[54px] font-bold text-gray-900 leading-tight"
            >
              <span className="relative">
                <span className="text-[54px] bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent relative z-10">
                  Nattraja
                </span>
                {/* Circular background animation */}
                <motion.div
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 360]
                  }}
                  transition={{ 
                    duration: 8, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                  }}
                  className="absolute inset-0 -z-10 w-full h-full bg-gradient-to-r from-blue-200 to-cyan-200 rounded-full opacity-30 blur-sm"
                  style={{
                    width: '120%',
                    height: '120%',
                    left: '-10%',
                    top: '-10%'
                  }}
                />
              </span>
              <br />
              <span className=" text-[60px] bg-gradient-to-r from-orange-600 to-purple-600 bg-clip-text text-transparent relative">
              Vidhyalya
                <div className="absolute -bottom-1 md:-bottom-2 left-0 lg:left-0 w-16 md:w-20 lg:w-24 h-0.5 md:h-1 bg-gradient-to-r from-orange-400 to-purple-400 rounded-full mx-auto lg:mx-0"></div>
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-gray-600 text-[16px] max-w-lg lg:max-w-[450px] xl:max-w-[500px] mx-auto lg:mx-0 leading-relaxed px-2 lg:px-0"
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
              className="flex flex-row gap-3 md:gap-4 pt-2 md:pt-4  lg:justify-start pr-4 md:pl-0 lg:px-0"
            >
              <motion.a
                href="https://docs.google.com/forms/d/e/1FAIpQLScjARfAJTc5FcApDHRjwtIIH145l5P_2BfyRcyWNJAIG35NVQ/viewform?usp=header"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-32 h-9 md:w-40 md:h-10 lg:w-48 lg:h-12 bg-gradient-to-r from-orange-400 to-yellow-400 text-white rounded-full font-semibold text-[14px] lg:text-[16px] shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center"
              >
                Apply Now
              </motion.a>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-32 h-9 md:w-40 md:h-10 lg:w-48 lg:h-12 flex items-center justify-center gap-3 text-gray-700 font-semibold text-[14px] lg:text-[16px] group"
              >
                <div className="w-9 h-9 md:w-10 md:h-10 lg:w-12 lg:h-12 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <Play className="w-[18px] h-[18px] md:w-[20px] md:h-[20px] lg:w-[24px] lg:h-[24px] text-orange-500 ml-0.5" fill="currentColor" />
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
            className="relative flex justify-center lg:justify-end order-2 lg:order-2 mb-8 lg:mb-0"
          >
            {/* Main circular image container */}
            <div className="relative">
              {/* Background decorative circle */}
              <div className="absolute -inset-4 md:-inset-6 lg:-inset-8 bg-gradient-to-br from-orange-100 to-purple-100 rounded-full opacity-50"></div>
              
              {/* Main image circle */}
              <div className="relative w-80 h-80 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[450px] lg:h-[450px] xl:w-[500px] xl:h-[500px] rounded-full overflow-hidden shadow-2xl">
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
                className="absolute top-4 -right-2 md:top-6 md:-right-4 lg:top-10 lg:-right-6 w-10 h-10 md:w-12 md:h-12 lg:w-16 lg:h-16 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg"
              >
                <Award className="w-5 h-5 md:w-6 md:h-6 lg:w-8 lg:h-8 text-white" />
              </motion.div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-2 -left-2 md:-bottom-3 md:-left-4 lg:-bottom-4 lg:-left-6 w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 bg-gradient-to-r from-orange-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg"
              >
                <BookOpen className="w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 text-white" />
              </motion.div>

              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute top-16 -left-3 md:top-24 md:-left-5 lg:top-32 lg:-left-8 w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 bg-purple-500 rounded-full flex items-center justify-center shadow-lg"
              >
                <Star className="w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 text-white" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection; 