'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, LayoutGroup, easeOut, easeInOut } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';

const LibraryPage = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Hero section animations
  const fadeInUp = {
    initial: { y: 60, opacity: 0 },
    animate: { 
      y: 0, 
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.4, 0, 0.2, 1] as const
      }
    }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const heroImage = {
    initial: { scale: 1.2, opacity: 0 },
    animate: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: easeOut
      }
    }
  };

  const galleryImages = [
    {
      id: 1,
      src: "/images/classroom.png",
      alt: "Main Reading Area",
      title: "Main Reading Area",
      description: "A spacious and well-lit reading area for students",
      size: "large"
    },
    {
      id: 2,
      src: "/images/classroom.png",
      alt: "Digital Resource Center",
      title: "Digital Resource Center",
      description: "Modern computers and digital resources for research",
      size: "small"
    },
    {
      id: 3,
      src: "/images/classroom.png",
      alt: "Group Study Space",
      title: "Group Study Space",
      description: "Collaborative spaces for group discussions",
      size: "small"
    },
    {
      id: 4,
      src: "/images/classroom.png",
      alt: "Reference Section",
      title: "Reference Section",
      description: "Extensive collection of reference materials",
      size: "medium"
    },
    {
      id: 5,
      src: "/images/classroom.png",
      alt: "Quiet Study Area",
      title: "Quiet Study Area",
      description: "Silent zones for focused individual study",
      size: "small"
    },
    {
      id: 6,
      src: "/images/classroom.png",
      alt: "Magazine Corner",
      title: "Magazine Corner",
      description: "Latest magazines and periodicals",
      size: "medium"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 20
      }
    }
  };

  const imageVariants = {
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.7,
        ease: easeInOut
      }
    }
  };

  const overlayVariants = {
    hover: {
      opacity: 1,
      transition: {
        duration: 0.3,
        ease: easeOut
      }
    }
  };

  const textVariants = {
    initial: { y: 30, opacity: 0 },
    hover: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.3,
        ease: easeOut
      }
    }
  };

  return (
    <>
      <Header />
      
      <main className="min-h-screen bg-white ">
        {/* Hero Section */}
        <section className="container mx-auto py-12 px-8 pt-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center min-h-[400px]">
            {/* Left Content */}
            <motion.div
              variants={staggerContainer}
              initial="initial"
              animate="animate"
              className="space-y-4"
            >
              <motion.h1 
                variants={fadeInUp}
                className="text-3xl lg:text-4xl font-bold leading-tight"
              >
                Discover Your Next
                <span className="block text-blue-600">Great Adventure</span>
                in Our Library
              </motion.h1>
              
              <motion.p 
                variants={fadeInUp}
                className="text-base text-gray-600 max-w-md"
              >
                In Nattraja Vidhyalya the library has a collection of fiction and non-fiction books for students to check out, as well as reference materials, such as encyclopedias and dictionaries.
              </motion.p>

              <motion.p 
                variants={fadeInUp}
                className="text-base text-gray-600 max-w-md"
              >
                Additionally, the library has a collection of books in different languages to cater to the diverse student population.
              </motion.p>

              <motion.p 
                variants={fadeInUp}
                className="text-base text-gray-600 max-w-md"
              >
                Overall, the library in Nattraja Vidhyalya would be a valuable resource for students to access information, improve their reading skills, and develop their love for learning.
              </motion.p>
              
              <motion.div 
                variants={fadeInUp}
                className="flex flex-wrap gap-3"
              >
                
              </motion.div>

              
            </motion.div>

            {/* Right Image */}
            <motion.div
              initial="initial"
              animate="animate"
              variants={heroImage}
              className="relative h-[300px] w-full rounded-xl overflow-hidden"
            >
              <Image
                src="/images/library.png"
                alt="Library Interior"
                fill
                className="object-cover"
                priority
              />
              {/* Animated overlay elements */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-lg shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm font-medium">Currently Open</span>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-lg"
              >
                <span className="text-sm font-medium text-blue-600">Virtual Tour Available</span>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="container mx-auto py-16 px-8">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-2xl font-bold text-center mb-12"
          >
            Explore Our Library
          </motion.h2>
          
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-6 auto-rows-[180px] gap-4"
          >
            {galleryImages.map((image, index) => (
              <motion.div
                layout
                key={image.id}
                variants={itemVariants}
                whileHover="hover"
                className={`relative group cursor-pointer rounded-lg overflow-hidden
                  ${image.size === 'large' ? 'md:col-span-4 md:row-span-2' : 
                    image.size === 'medium' ? 'md:col-span-3 md:row-span-2' : 
                    'md:col-span-2 md:row-span-1'}
                `}
                onClick={() => setSelectedImage(index)}
              >
                <motion.div
                  className="absolute inset-0 w-full h-full"
                  variants={imageVariants}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover"
                    onLoadingComplete={() => setIsLoaded(true)}
                  />
                </motion.div>

                <motion.div
                  variants={overlayVariants}
                  initial={{ opacity: 0 }}
                  className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60"
                />

                <motion.div
                  variants={textVariants}
                  initial="initial"
                  className="absolute bottom-0 left-0 right-0 p-4 text-white"
                >
                  <h3 className="font-bold text-base mb-1">{image.title}</h3>
                  <p className="text-xs opacity-90">{image.description}</p>
                </motion.div>

                <motion.div
                  variants={textVariants}
                  initial="initial"
                  className="absolute top-4 right-4 text-white text-xs font-medium"
                >
                  {index + 1}s
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        <AnimatePresence mode="wait">
          {selectedImage !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.3 } }}
              onClick={() => setSelectedImage(null)}
              className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ 
                  scale: 1, 
                  opacity: 1,
                  transition: {
                    type: "spring",
                    stiffness: 300,
                    damping: 30
                  }
                }}
                exit={{ 
                  scale: 0.5, 
                  opacity: 0,
                  transition: { duration: 0.3 }
                }}
                className="relative max-w-3xl w-full aspect-[16/9]"
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={galleryImages[selectedImage].src}
                  alt={galleryImages[selectedImage].alt}
                  fill
                  className="object-contain"
                />
                <motion.button
                  whileHover={{ 
                    scale: 1.1,
                    backgroundColor: "rgba(0,0,0,0.7)" 
                  }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 text-white text-xl bg-black/50 w-10 h-10 rounded-full transition-colors"
                >
                  ×
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </>
  );
};

export default LibraryPage; 