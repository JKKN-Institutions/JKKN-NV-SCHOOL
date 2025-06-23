'use client';

import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import { typography } from '../styles/typography';
import { useRouter } from 'next/navigation';

const ModernCardsSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const cardData = [
    {
      id: 1,
      title: 'School News',
      image: '/images/photos/9.png',
      link: '/school-news'
    },
    {
      id: 2,
      title: 'Past Events',
      image: '/images/photos/2.png',
      link: '/past-events'
    },
    {
      id: 3,
      title: "Latest News",
      image: '/images/photos/3.png',
      link: '/latest-news'
    },
    {
      id: 4,
      title: 'Events',
      image: '/images/photos/4.png',
      link: '/events'
    }
  ];

  const scrollLeft = () => {
    if (scrollRef.current) {
      const cardWidth = 208; // w-52 = 208px
      const gap = 16; // gap-4 = 16px
      const scrollAmount = cardWidth + gap;
      
      scrollRef.current.scrollBy({
        left: -scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      const cardWidth = 208; // w-52 = 208px  
      const gap = 16; // gap-4 = 16px
      const scrollAmount = cardWidth + gap;
      
      scrollRef.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const handleCardClick = (link: string) => {
    router.push(link);
  };

  return (
    <section id="school-news" className="py-8 md:py-12 xl:py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 md:px-10 xl:px-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h4 className="text-3xl md:text-4xl xl:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
            What's Happening at NV School
          </h4>
          <p className="text-sm md:text-base xl:text-base text-gray-600 max-w-3xl mx-auto">
            Stay updated with the latest news, achievements, and events from our vibrant school community
          </p>
        </motion.div>

        {/* Mobile Scroll Buttons - Only visible on mobile */}
        <div className="md:hidden flex justify-end gap-2 mb-4">
          <button
            onClick={scrollLeft}
            className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center hover:bg-white hover:shadow-xl transition-all duration-300 border border-gray-200"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-5 h-5 text-gray-700" />
          </button>

          <button
            onClick={scrollRight}
            className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center hover:bg-white hover:shadow-xl transition-all duration-300 border border-gray-200"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-5 h-5 text-gray-700" />
          </button>
        </div>

        {/* Cards Container */}
        <div className="relative">
          {/* Mobile: Horizontal scroll */}
          <motion.div
            ref={scrollRef}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="md:hidden overflow-x-auto scroll-smooth flex gap-4 pb-4 px-4 scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] snap-x snap-mandatory"
          >
            {cardData.map((card, index) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.05, 
                  y: -10, 
                  transition: { duration: 0.3, ease: "easeOut" }
                }}
                onClick={() => handleCardClick(card.link)}
                className="group relative flex-shrink-0 w-52 h-56 rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-300 snap-start"
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img 
                    src={card.image} 
                    alt={card.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Light black overlay */}
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors duration-300" />

                {/* Dark gradient overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent group-hover:from-black/40 group-hover:to-transparent transition-all duration-300" />

                {/* Circular View Button - Shows on Hover */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-400 z-30"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ 
                      opacity: 1, 
                      scale: 1, 
                      y: 0,
                      transition: { duration: 0.4, delay: 0.1, ease: "easeOut" }
                    }}
                    className="flex flex-col items-center gap-3"
                  >
                    <motion.button
                      whileHover={{ scale: 1.15, transition: { duration: 0.2 } }}
                      whileTap={{ scale: 0.95 }}
                      className="w-12 h-12 bg-white/95 backdrop-blur-lg rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-white/60 hover:border-white/80"
                    >
                      <Eye className="w-5 h-5 text-gray-800" />
                    </motion.button>
                    
                    <motion.span
                      initial={{ opacity: 0, y: 15, scale: 0.8 }}
                      animate={{ 
                        opacity: 1, 
                        y: 0, 
                        scale: 1,
                        transition: { duration: 0.4, delay: 0.25, ease: "easeOut" }
                      }}
                      className="text-white font-semibold text-xs bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/40 hover:bg-black/70 hover:border-white/60 transition-all duration-300"
                    >
                      View
                    </motion.span>
                  </motion.div>
                </motion.div>

                {/* Content */}
                <div className="relative z-20 p-6 h-full flex flex-col justify-end">
                  <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="text-white font-bold text-lg leading-tight"
                  >
                    {card.title}
                  </motion.h3>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Tablet and Desktop: Grid Layout */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="hidden md:grid md:grid-cols-2 xl:grid-cols-4 gap-6 xl:gap-8"
          >
            {cardData.map((card, index) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.05, 
                  y: -10, 
                  transition: { duration: 0.3, ease: "easeOut" }
                }}
                onClick={() => handleCardClick(card.link)}
                className="group relative h-64 xl:h-72 rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-300"
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img 
                    src={card.image} 
                    alt={card.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Light black overlay */}
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors duration-300" />

                {/* Dark gradient overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent group-hover:from-black/40 group-hover:to-transparent transition-all duration-300" />

                {/* Circular View Button - Shows on Hover */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-400 z-30"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ 
                      opacity: 1, 
                      scale: 1, 
                      y: 0,
                      transition: { duration: 0.4, delay: 0.1, ease: "easeOut" }
                    }}
                    className="flex flex-col items-center gap-3"
                  >
                    <motion.button
                      whileHover={{ scale: 1.15, transition: { duration: 0.2 } }}
                      whileTap={{ scale: 0.95 }}
                      className="w-16 h-16 xl:w-20 xl:h-20 bg-white/95 backdrop-blur-lg rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-white/60 hover:border-white/80"
                    >
                      <Eye className="w-6 h-6 xl:w-8 xl:h-8 text-gray-800" />
                    </motion.button>
                    
                    <motion.span
                      initial={{ opacity: 0, y: 15, scale: 0.8 }}
                      animate={{ 
                        opacity: 1, 
                        y: 0, 
                        scale: 1,
                        transition: { duration: 0.4, delay: 0.25, ease: "easeOut" }
                      }}
                      className="text-white font-semibold text-sm xl:text-base bg-black/60 backdrop-blur-sm px-4 py-2 rounded-full border border-white/40 hover:bg-black/70 hover:border-white/60 transition-all duration-300"
                    >
                      View
                    </motion.span>
                  </motion.div>
                </motion.div>

                {/* Content */}
                <div className="relative z-20 p-6 h-full flex flex-col justify-end">
                  <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="text-white font-bold text-xl xl:text-2xl leading-tight"
                  >
                    {card.title}
                  </motion.h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ModernCardsSection; 