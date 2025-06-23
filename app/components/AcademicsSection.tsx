'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, 
  GraduationCap, 
  Users, 
  Clock, 
  Award, 
  ChevronRight,
  Calendar,
  MapPin,
  Star
} from 'lucide-react';
import { typography, spacing, grid } from '../styles/typography';

type AcademicLevel = 'elementary' | 'middle' | 'high';

interface Subject {
  name: string;
  description: string;
  icon: React.ComponentType<any>;
  duration: string;
  highlights: string[];
}

const academicLevels = [
  {
    id: 'elementary' as AcademicLevel,
    title: 'Elementary',
    grade: 'Grades K-5',
    description: 'Foundation learning with creative exploration',
    color: 'from-pink-400 to-red-400',
    textColor: 'text-pink-600',
    bgColor: 'bg-pink-50'
  },
  {
    id: 'middle' as AcademicLevel,
    title: 'Middle School',
    grade: 'Grades 6-8',
    description: 'Critical thinking and skill development',
    color: 'from-blue-400 to-indigo-400',
    textColor: 'text-blue-600',
    bgColor: 'bg-blue-50'
  },
  {
    id: 'high' as AcademicLevel,
    title: 'High School',
    grade: 'Grades 9-12',
    description: 'Advanced preparation for college and careers',
    color: 'from-purple-400 to-pink-400',
    textColor: 'text-purple-600',
    bgColor: 'bg-purple-50'
  }
];

const subjects: Record<AcademicLevel, Subject[]> = {
  elementary: [
    {
      name: 'Language Arts',
      description: 'Reading, writing, speaking, and listening skills',
      icon: BookOpen,
      duration: '90 min/day',
      highlights: ['Phonics', 'Creative Writing', 'Storytelling']
    },
    {
      name: 'Mathematics',
      description: 'Number sense, problem solving, and logical thinking',
      icon: Award,
      duration: '60 min/day',
      highlights: ['Basic Operations', 'Geometry', 'Problem Solving']
    },
    {
      name: 'Science',
      description: 'Exploration of natural world and scientific method',
      icon: Star,
      duration: '45 min/day',
      highlights: ['Nature Studies', 'Simple Experiments', 'Discovery']
    },
    {
      name: 'Social Studies',
      description: 'Community, culture, and basic geography',
      icon: MapPin,
      duration: '45 min/day',
      highlights: ['Community Helpers', 'Maps', 'Cultures']
    }
  ],
  middle: [
    {
      name: 'English Language Arts',
      description: 'Advanced literacy, literature analysis, and composition',
      icon: BookOpen,
      duration: '85 min/day',
      highlights: ['Literature Analysis', 'Essay Writing', 'Public Speaking']
    },
    {
      name: 'Mathematics',
      description: 'Algebra foundations, geometry, and data analysis',
      icon: Award,
      duration: '85 min/day',
      highlights: ['Pre-Algebra', 'Geometry', 'Statistics']
    },
    {
      name: 'Science',
      description: 'Physical, life, and earth sciences with lab work',
      icon: Star,
      duration: '85 min/day',
      highlights: ['Lab Experiments', 'Scientific Method', 'Research Projects']
    },
    {
      name: 'Social Studies',
      description: 'World history, geography, and civic responsibility',
      icon: MapPin,
      duration: '85 min/day',
      highlights: ['World History', 'Geography', 'Current Events']
    }
  ],
  high: [
    {
      name: 'Advanced English',
      description: 'College-level writing, critical analysis, and literature',
      icon: BookOpen,
      duration: '90 min/day',
      highlights: ['AP Literature', 'College Prep', 'Research Papers']
    },
    {
      name: 'Advanced Mathematics',
      description: 'Calculus, statistics, and advanced problem solving',
      icon: Award,
      duration: '90 min/day',
      highlights: ['Calculus', 'AP Statistics', 'Advanced Functions']
    },
    {
      name: 'Advanced Sciences',
      description: 'Chemistry, physics, biology with intensive lab work',
      icon: Star,
      duration: '90 min/day',
      highlights: ['AP Chemistry', 'Physics', 'Advanced Biology']
    },
    {
      name: 'Advanced Social Studies',
      description: 'Government, economics, and advanced history courses',
      icon: MapPin,
      duration: '90 min/day',
      highlights: ['AP History', 'Government', 'Economics']
    }
  ]
};

const AcademicsSection = () => {
  const [activeLevel, setActiveLevel] = useState<AcademicLevel>('elementary');
  const [activeSubject, setActiveSubject] = useState<string | null>(null);

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 ${typography.caption} mb-4`}>
            <GraduationCap className="w-4 h-4" />
            Academic Excellence
          </div>
          <h2 className="text-2xl sm:text-xl md:text-2xl lg:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4 sm:mb-6">
            Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Curriculum</span>
          </h2>
          <p className="text-sm sm:text-sm md:text-base leading-relaxed text-gray-600 max-w-3xl mx-auto px-4 sm:px-0">
            Comprehensive education programs designed to nurture intellectual growth, 
            critical thinking, and lifelong learning at every stage of development.
          </p>
        </motion.div>

        {/* Level Selection Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {academicLevels.map((level) => (
            <button
              key={level.id}
              onClick={() => setActiveLevel(level.id)}
              className={`relative px-6 py-3 md:px-8 md:py-4 rounded-2xl font-semibold transition-all duration-300 ${
                activeLevel === level.id
                  ? 'text-white shadow-lg transform scale-105'
                  : 'text-gray-600 bg-white/70 hover:bg-white hover:shadow-md'
              }`}
            >
              {activeLevel === level.id && (
                <motion.div
                  layoutId="activeTab"
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${level.color}`}
                  transition={{ type: "spring", duration: 0.5 }}
                />
              )}
              <div className="relative z-10 text-center">
                <div className={`${typography.cardSubtitle} font-bold`}>{level.title}</div>
                <div className={`${typography.caption} opacity-90`}>{level.grade}</div>
              </div>
            </button>
          ))}
        </motion.div>

        {/* Level Description */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeLevel}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            {academicLevels.map((level) => (
              activeLevel === level.id && (
                <div key={level.id} className={`inline-block px-6 py-3 rounded-xl ${level.bgColor}`}>
                  <p className={`${typography.cardSubtitle} ${level.textColor}`}>
                    {level.description}
                  </p>
                </div>
              )
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Subjects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeLevel}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className={`${grid.subjects} ${grid.gapMedium} mb-20`}
          >
            {subjects[activeLevel]?.map((subject: Subject, index: number) => {
              const IconComponent = subject.icon;
              return (
                <motion.div
                  key={subject.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group h-full"
                >
                  <div className="bg-white/80 backdrop-blur-sm border border-white/50 rounded-2xl p-4 md:p-6 h-full hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer flex flex-col"
                       onClick={() => setActiveSubject(activeSubject === subject.name ? null : subject.name)}>
                    
                    {/* Icon */}
                    <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${academicLevels.find(l => l.id === activeLevel)?.color} mb-4 self-start`}>
                      <IconComponent className="w-5 h-5 md:w-6 md:h-6 text-white" />
                    </div>

                    {/* Content */}
                    <h3 className={`${typography.cardTitle} text-gray-900 mb-2 group-hover:text-blue-600 transition-colors`}>
                      {subject.name}
                    </h3>
                    <p className={`${typography.cardBody} text-gray-600 mb-4 flex-grow`}>
                      {subject.description}
                    </p>

                    {/* Duration */}
                    <div className={`flex items-center gap-2 ${typography.caption} text-gray-500 mb-4`}>
                      <Clock className="w-4 h-4" />
                      {subject.duration}
                    </div>

                    {/* Expand indicator */}
                    <div className="flex items-center justify-between mt-auto">
                      <span className={`${typography.caption} text-blue-600`}>View Details</span>
                      <ChevronRight className={`w-4 h-4 text-blue-600 transition-transform duration-300 ${
                        activeSubject === subject.name ? 'rotate-90' : ''
                      }`} />
                    </div>

                    {/* Expandable Content */}
                    <AnimatePresence>
                      {activeSubject === subject.name && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden mt-4 pt-4 border-t border-gray-200"
                        >
                          <h4 className={`${typography.cardSubtitle} text-gray-900 mb-2`}>Key Areas:</h4>
                          <div className="space-y-2">
                            {subject.highlights.map((highlight: string, idx: number) => (
                              <div key={idx} className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0"></div>
                                <span className={`${typography.body3} text-gray-600`}>{highlight}</span>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Action Cards Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12"
        >
          {/* Admission Card */}
          <motion.div 
            className="relative bg-gradient-to-br from-orange-400 to-amber-500 rounded-3xl overflow-hidden cursor-pointer group"
            whileHover={{ 
              scale: 1.03,
              boxShadow: "0 25px 50px -12px rgba(251, 146, 60, 0.4)"
            }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex flex-row h-full min-h-[200px]">
              {/* Content Section - Left Side */}
              <div className="flex-1 p-4 sm:p-6 md:p-8 flex flex-col justify-center z-10 relative">
                <motion.div 
                  className="text-white/90 text-xs sm:text-sm font-semibold mb-2 uppercase tracking-wide"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  ADMISSION WITH SCHOLARSHIP
                </motion.div>
                <motion.h3 
                  className="text-white text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-4 sm:mb-6 leading-tight"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                >
                  OUR ADMISSION<br />PROCESS
                </motion.h3>
                <motion.a
                  href="https://jkkn.in/admission-form"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-orange-600 px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold shadow-lg relative overflow-hidden text-sm sm:text-base w-fit cursor-pointer"
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 10px 25px rgba(0,0,0,0.2)" 
                  }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1 }}
                >
                  <motion.span
                    className="absolute inset-0 bg-orange-50"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "0%" }}
                    transition={{ duration: 0.3 }}
                  />
                  <span className="relative z-10">APPLY NOW</span>
                </motion.a>
              </div>

              {/* Image Section - Right Side */}
              <div className="w-40 sm:w-48 md:w-56 lg:w-64 flex-shrink-0 relative">
                <img
                  src="/images/admisson/admission.png"
                  alt="Child graduate with certificate"
                  className="w-full h-full object-contain object-center transition-opacity duration-300"
                />
                {/* Subtle overlay to blend with card */}
                <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-orange-400/10 pointer-events-none" />
              </div>
            </div>

            {/* Background Elements */}
            <motion.div 
              className="absolute right-0 bottom-0 w-32 h-32 opacity-10"
              animate={{ 
                rotate: [0, 360],
                scale: [1, 1.1, 1] 
              }}
              transition={{ 
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              <div className="w-full h-full bg-white/10 rounded-full"></div>
            </motion.div>

            {/* Floating Dots */}
            <motion.div
              className="absolute top-4 left-4 w-2 h-2 bg-white/30 rounded-full"
              animate={{
                y: [0, -10, 0],
                opacity: [0.3, 0.7, 0.3]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: 0
              }}
            />
          </motion.div>

          {/* Chat Support Card */}
          <motion.div 
            className="relative bg-gradient-to-br from-green-500 to-emerald-600 rounded-3xl overflow-hidden cursor-pointer group"
            whileHover={{ 
              scale: 1.03,
              boxShadow: "0 25px 50px -12px rgba(34, 197, 94, 0.4)"
            }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex flex-row h-full min-h-[200px]">
              {/* Content Section - Left Side */}
              <div className="flex-1 p-4 sm:p-6 md:p-8 flex flex-col justify-center z-10 relative">
                <motion.div 
                  className="text-white/90 text-xs sm:text-sm font-semibold mb-2 uppercase tracking-wide"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  CHAT INSTANTLY
                </motion.div>
                <motion.h3 
                  className="text-white text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-4 sm:mb-6 leading-tight"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                >
                  GET AN EXPERT<br />ADVICE INSTANTLY
                </motion.h3>
                <motion.a
                  href="https://wa.me/9965891999?text=Hello%2C%20I%20would%20like%20to%20get%20expert%20advice%20about%20JKKN%20NV%20School%20admission%20process."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-green-600 px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold shadow-lg flex items-center gap-2 relative overflow-hidden text-sm sm:text-base w-fit cursor-pointer"
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 10px 25px rgba(0,0,0,0.2)" 
                  }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1 }}
                >
                  <motion.span
                    className="absolute inset-0 bg-green-50"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "0%" }}
                    transition={{ duration: 0.3 }}
                  />
                  <span className="relative z-10 flex items-center gap-2">
                    <motion.svg 
                      className="w-4 h-4 sm:w-5 sm:h-5" 
                      fill="currentColor" 
                      viewBox="0 0 24 24"
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.515z"/>
                    </motion.svg>
                    CHAT NOW
                  </span>
                </motion.a>
              </div>

              {/* Image Section - Right Side */}
              <div className="w-48 sm:w-56 md:w-64 lg:w-72 flex-shrink-0 relative">
                <img
                  src="/images/admisson/whatsapp.png"
                  alt="Hand holding phone with WhatsApp"
                  className="w-full h-full object-contain object-bottom absolute bottom-0 transition-opacity duration-300"
                />
                {/* Subtle overlay to blend with card */}
                <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-green-500/10 pointer-events-none" />
              </div>
            </div>

            {/* Background Elements */}
            <motion.div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `radial-gradient(circle at 20% 80%, white 1px, transparent 1px),
                                 radial-gradient(circle at 80% 20%, white 1px, transparent 1px)`,
                backgroundSize: '20px 20px'
              }}
              animate={{
                backgroundPosition: ['0px 0px', '20px 20px', '0px 0px']
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear"
              }}
            />

            {/* Floating Chat Bubbles */}
            <motion.div
              className="absolute top-6 left-6 w-3 h-3 bg-white/30 rounded-full"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: 0
              }}
            />
          </motion.div>
        </motion.div>

        {/* View Full Curriculum Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          
        </motion.div>
      </div>
    </section>
  );
};

export default AcademicsSection; 