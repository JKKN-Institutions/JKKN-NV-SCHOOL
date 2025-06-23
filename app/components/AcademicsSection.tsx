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
    <section className="py-8 md:py-12 xl:py-16 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 md:px-10 xl:px-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-4">
            <GraduationCap className="w-5 h-5 xl:w-8 xl:h-8" />
            Academic Excellence
          </div>
          <h2 className="text-3xl md:text-4xl xl:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Curriculum</span>
          </h2>
          <p className="text-sm md:text-base xl:text-base text-gray-600 max-w-3xl mx-auto">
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
              className={`relative px-4 py-2 md:px-5 md:py-2 xl:px-6 xl:py-3 rounded-2xl font-semibold text-sm md:text-base xl:text-lg transition-all duration-300 ${
                activeLevel === level.id
                  ? 'text-white shadow-lg transform scale-105'
                  : 'text-gray-600 bg-white/70 hover:bg-white hover:shadow-md'
              }`}
            >
              {activeLevel === level.id && (
                <motion.div
                  layoutId="activeTab"
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${level.color}`}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10">
                <div className="font-bold">{level.title}</div>
                <div className="text-xs opacity-80">{level.grade}</div>
              </span>
            </button>
          ))}
        </motion.div>

        {/* Active Level Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeLevel}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            {/* Level Description */}
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl xl:text-4xl font-bold text-gray-900 mb-4">
                {academicLevels.find(level => level.id === activeLevel)?.title} Program
              </h3>
              <p className="text-sm md:text-base xl:text-base text-gray-600 max-w-2xl mx-auto">
                {academicLevels.find(level => level.id === activeLevel)?.description}
              </p>
            </div>

            {/* Subjects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 xl:gap-8">
              {subjects[activeLevel].map((subject, index) => {
                const Icon = subject.icon;
                const isActive = activeSubject === subject.name;
                
                return (
                  <motion.div
                    key={subject.name}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                    onClick={() => setActiveSubject(isActive ? null : subject.name)}
                    className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100"
                  >
                    {/* Subject Header */}
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`w-12 h-12 xl:w-16 xl:h-16 rounded-xl ${academicLevels.find(level => level.id === activeLevel)?.bgColor} flex items-center justify-center`}>
                        <Icon className={`w-6 h-6 xl:w-8 xl:h-8 ${academicLevels.find(level => level.id === activeLevel)?.textColor}`} />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg xl:text-xl font-bold text-gray-900">{subject.name}</h4>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Clock className="w-4 h-4" />
                          {subject.duration}
                        </div>
                      </div>
                    </div>

                    {/* Subject Description */}
                    <p className="text-sm xl:text-base text-gray-600 mb-4">
                      {subject.description}
                    </p>

                    {/* Highlights */}
                    <div className="space-y-2">
                      <h5 className="text-sm font-semibold text-gray-900">Key Topics:</h5>
                      <div className="flex flex-wrap gap-2">
                        {subject.highlights.map((highlight, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-gray-100 rounded-full text-xs text-gray-700"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Expand Button */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-4 flex items-center justify-between"
                    >
                      <span className="text-sm text-gray-500">Learn more</span>
                      <ChevronRight 
                        className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${
                          isActive ? 'rotate-90' : ''
                        }`} 
                      />
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 xl:gap-8 mt-16"
        >
          {[
            { number: '500+', label: 'Students', icon: Users },
            { number: '50+', label: 'Expert Teachers', icon: GraduationCap },
            { number: '15+', label: 'Years of Excellence', icon: Award },
            { number: '95%', label: 'Success Rate', icon: Star }
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-16 h-16 xl:w-20 xl:h-20 mx-auto mb-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center">
                  <Icon className="w-8 h-8 xl:w-10 xl:h-10 text-white" />
                </div>
                <div className="text-2xl xl:text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-sm xl:text-base text-gray-600">{stat.label}</div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default AcademicsSection; 