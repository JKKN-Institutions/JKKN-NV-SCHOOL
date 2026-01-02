'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import dynamic from 'next/dynamic';
import {
  BookOpen,
  Shield,
  Bus,
  Heart,
  Users,
  Award,
  GraduationCap,
  ArrowRight,
  Trophy,
  CheckCircle,
  Star,
  Play
} from 'lucide-react';

const Header = dynamic(() => import('../components/Header'), { ssr: false });
const Footer = dynamic(() => import('../components/Footer'), { ssr: false });

export default function WhyChooseUsPage() {
  const [activeTab, setActiveTab] = useState(0);

  const pillars = [
    {
      id: 0,
      icon: <BookOpen className="w-8 h-8" />,
      title: 'Academic Excellence',
      subtitle: 'CBSE Curriculum',
      color: 'from-violet-500 to-purple-600',
      lightColor: 'bg-violet-50',
      borderColor: 'border-violet-200',
      details: [
        'CBSE-aligned curriculum from Pre-KG to Grade 10',
        '45+ Smart classrooms with interactive whiteboards',
        'Focus on conceptual understanding over rote learning',
        'Regular assessments with personalized feedback'
      ]
    },
    {
      id: 1,
      icon: <Shield className="w-8 h-8" />,
      title: 'Safe Environment',
      subtitle: '24/7 Security',
      color: 'from-emerald-500 to-teal-600',
      lightColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
      details: [
        '150+ HD CCTV cameras with night vision across campus',
        '12 trained security officers with round-the-clock monitoring',
        'Card-based access control at 50+ entry points',
        'Regular safety drills and evacuation protocols'
      ]
    },
    {
      id: 2,
      icon: <Heart className="w-8 h-8" />,
      title: 'Caring Faculty',
      subtitle: '50+ Expert Teachers',
      color: 'from-rose-500 to-pink-600',
      lightColor: 'bg-rose-50',
      borderColor: 'border-rose-200',
      details: [
        'Experienced and qualified teaching staff',
        'Regular professional development training',
        'Individual attention to every student',
        'Open communication with parents'
      ]
    },
    {
      id: 3,
      icon: <Bus className="w-8 h-8" />,
      title: 'Transport Facility',
      subtitle: 'GPS Enabled Fleet',
      color: 'from-amber-500 to-orange-600',
      lightColor: 'bg-amber-50',
      borderColor: 'border-amber-200',
      details: [
        'Fleet of GPS-enabled school buses',
        'Trained drivers and attendants on every bus',
        'Coverage across major city routes',
        'Real-time tracking for parent peace of mind'
      ]
    }
  ];

  const stats = [
    { number: '60+', label: 'Years of Excellence', icon: <Star className="w-5 h-5" /> },
    { number: '5000+', label: 'Alumni Network', icon: <Users className="w-5 h-5" /> },
    { number: '95%', label: 'University Acceptance', icon: <Award className="w-5 h-5" /> },
    { number: '50+', label: 'Expert Faculty', icon: <GraduationCap className="w-5 h-5" /> }
  ];

  const coreValues = [
    {
      title: 'Academic Excellence',
      desc: 'Culture of continuous learning preparing students for global success'
    },
    {
      title: 'Character Building',
      desc: 'Strong moral values, empathy, and ethical leadership'
    },
    {
      title: 'Community Spirit',
      desc: 'Supportive, inclusive environment where all feel valued'
    },
    {
      title: 'Global Perspective',
      desc: 'Preparing responsible global citizens for tomorrow'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      {/* Hero Section - Unique Split Design */}
      <section className="relative min-h-[90vh] pt-20 overflow-hidden">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
          {/* Floating Geometric Shapes */}
          <motion.div
            className="absolute top-20 left-10 w-72 h-72 bg-violet-500/10 rounded-full blur-3xl"
            animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
            transition={{ duration: 15, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
            animate={{ x: [0, -30, 0], y: [0, -50, 0] }}
            transition={{ duration: 18, repeat: Infinity }}
          />
          <motion.div
            className="absolute top-1/2 left-1/2 w-64 h-64 bg-rose-500/10 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          {/* Grid Pattern */}
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[70vh]">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6"
              >
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-white/80 text-sm font-medium">Admissions Open 2025-26</span>
              </motion.div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Why Parents
                <span className="block mt-2 bg-gradient-to-r from-violet-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                  Trust Us
                </span>
              </h1>

              <p className="text-lg text-slate-300 mb-8 max-w-lg leading-relaxed">
                Since 1965, J.K.K. Rangammal Charitable Trust has been transforming lives through quality education. Part of a network of 10+ institutions, Nattraja Vidhyalya stands as a beacon of academic excellence in Kumarapalayam.
              </p>

              <div className="flex flex-wrap gap-4">
                <motion.a
                  href="https://docs.google.com/forms/d/e/1FAIpQLScjARfAJTc5FcApDHRjwtIIH145l5P_2BfyRcyWNJAIG35NVQ/viewform?usp=header"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-violet-600 to-pink-600 text-white px-8 py-4 rounded-full font-semibold shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-shadow"
                >
                  Apply for Admission
                  <ArrowRight className="w-5 h-5" />
                </motion.a>
                <motion.a
                  href="/contact"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-colors"
                >
                  <Play className="w-5 h-5" />
                  Schedule Visit
                </motion.a>
              </div>
            </motion.div>

            {/* Right - Stats Cards */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="grid grid-cols-2 gap-4"
            >
              {stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + idx * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="relative group"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl blur-xl group-hover:from-white/15 group-hover:to-white/10 transition-all" />
                  <div className="relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-colors">
                    <div className="flex items-center gap-2 text-violet-400 mb-3">
                      {stat.icon}
                    </div>
                    <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.number}</div>
                    <div className="text-slate-400 text-sm">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V120Z" fill="#f8fafc"/>
          </svg>
        </div>
      </section>

      {/* Interactive Pillars Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 bg-violet-100 text-violet-700 rounded-full text-sm font-semibold mb-4">
              Our Foundation
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Four Pillars of Excellence
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">
              Our commitment to your child's success is built on these core principles that have guided us for over 60 years
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-8">
            {/* Tab Buttons */}
            <div className="lg:col-span-4 space-y-3">
              {pillars.map((pillar, idx) => (
                <motion.button
                  key={pillar.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => setActiveTab(idx)}
                  className={`w-full text-left p-5 rounded-2xl border-2 transition-all duration-300 ${
                    activeTab === idx
                      ? `${pillar.lightColor} ${pillar.borderColor} shadow-lg`
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${pillar.color} text-white shadow-lg`}>
                      {pillar.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">{pillar.title}</h3>
                      <p className="text-sm text-slate-500">{pillar.subtitle}</p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Content Area */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className={`${pillars[activeTab].lightColor} rounded-3xl p-8 md:p-10 border-2 ${pillars[activeTab].borderColor}`}
                >
                  <div className="flex items-center gap-4 mb-8">
                    <div className={`p-4 rounded-2xl bg-gradient-to-br ${pillars[activeTab].color} text-white shadow-xl`}>
                      {React.cloneElement(pillars[activeTab].icon, { className: 'w-10 h-10' })}
                    </div>
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold text-slate-900">{pillars[activeTab].title}</h3>
                      <p className="text-slate-600">{pillars[activeTab].subtitle}</p>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {pillars[activeTab].details.map((detail, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-start gap-3 bg-white/80 rounded-xl p-4"
                      >
                        <CheckCircle className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                          activeTab === 0 ? 'text-violet-500' :
                          activeTab === 1 ? 'text-emerald-500' :
                          activeTab === 2 ? 'text-rose-500' : 'text-amber-500'
                        }`} />
                        <span className="text-slate-700">{detail}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="inline-block px-4 py-1.5 bg-rose-100 text-rose-700 rounded-full text-sm font-semibold mb-4">
              What We Stand For
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">
              Guided by the vision of our founder Shri. J.K.K. Natarajah, we nurture students with strong values
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value, idx) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-6 border border-slate-200 hover:shadow-lg hover:border-rose-200 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-pink-600 rounded-xl flex items-center justify-center text-white font-bold text-xl mb-4">
                  {idx + 1}
                </div>
                <h3 className="font-bold text-slate-900 text-lg mb-2">{value.title}</h3>
                <p className="text-slate-600 text-sm">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Legacy Banner */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600" />
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }} />

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              Part of J.K.K. Rangammal
              <span className="block mt-2">Charitable Trust Legacy</span>
            </h2>
            <p className="text-white/80 text-lg max-w-3xl mx-auto mb-10">
              Founded in 1965 by visionary philanthropist Shri. J.K.K. Natarajah, our trust has grown to encompass 10+ institutions including Dental, Pharmacy, Nursing, and Engineering colleges. Beyond education, we serve the community through free health camps, scholarships, and disaster relief.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <motion.a
                href="https://docs.google.com/forms/d/e/1FAIpQLScjARfAJTc5FcApDHRjwtIIH145l5P_2BfyRcyWNJAIG35NVQ/viewform?usp=header"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 bg-white text-violet-600 px-8 py-4 rounded-full font-bold shadow-xl hover:shadow-2xl transition-shadow"
              >
                Start Admission Process
                <ArrowRight className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="/our-trust"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-colors"
              >
                Learn About Our Trust
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Principal's Message */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-slate-50 to-violet-50 rounded-3xl p-8 md:p-12 border border-slate-200"
          >
            <div className="grid md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-4 text-center">
                <div className="w-32 h-32 mx-auto bg-gradient-to-br from-violet-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-xl mb-4">
                  <GraduationCap className="w-16 h-16 text-white" />
                </div>
                <h3 className="font-bold text-slate-900 text-lg">M. Koshi Priya</h3>
                <p className="text-slate-600 text-sm">Principal</p>
                <p className="text-slate-500 text-xs mt-1">20+ Years in Education</p>
              </div>
              <div className="md:col-span-8">
                <div className="text-4xl text-violet-300 mb-4">"</div>
                <p className="text-slate-700 text-lg leading-relaxed mb-4">
                  Nattraja Vidhyalya is not just an institution — it's a thriving community where academic excellence goes hand-in-hand with personal growth. Our dedicated educators employ innovative teaching methods, and our curriculum is designed to foster critical thinking, creativity, and a lifelong love for learning.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  We believe in the partnership between school, parents, and community to nurture every child's potential.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-200 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-violet-100 to-pink-100 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

            <div className="relative z-10 text-center">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-violet-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-xl">
                <Trophy className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                Ready to Give Your Child the Best Start?
              </h2>
              <p className="text-slate-600 mb-8 max-w-xl mx-auto">
                Visit our 25-acre campus in Kumarapalayam, meet our faculty, and discover why thousands of parents have trusted us with their children's education since 1965.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLScjARfAJTc5FcApDHRjwtIIH145l5P_2BfyRcyWNJAIG35NVQ/viewform?usp=header"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-pink-600 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow"
                >
                  Apply Now
                  <ArrowRight className="w-5 h-5" />
                </a>
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 border-2 border-slate-300 text-slate-700 px-8 py-4 rounded-full font-semibold hover:border-slate-400 hover:bg-slate-50 transition-colors"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
