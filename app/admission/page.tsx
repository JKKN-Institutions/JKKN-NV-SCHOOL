'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import {
  GraduationCap,
  Calendar,
  Phone,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  BookOpen,
  Shield,
  Bus,
  Smile
} from 'lucide-react';

const fadeIn = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as const, delay }
  })
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const, delay }
  })
};

export default function AdmissionPage() {
  return (
    <>
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 pt-24 md:pt-28 lg:pt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              className="order-1 lg:order-none"
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              custom={0.1}
            >
              <div className="inline-flex items-center space-x-2 rounded-full border border-blue-200 bg-white px-4 py-1 text-sm text-blue-700 shadow-sm">
                <Sparkles size={16} />
                <span>Admissions 2025–2026</span>
              </div>
              <h1 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Begin Your Child's Learning Journey
              </h1>
              <p className="mt-5 text-lg md:text-xl text-gray-600 max-w-2xl">
                Discover a caring and supportive environment committed to academic excellence and holistic development.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <a
                  href="#admission-info"
                  className="inline-flex items-center justify-center rounded-full bg-blue-600 px-7 py-3 text-white font-semibold shadow-lg hover:bg-blue-700 transition-all duration-300 hover:shadow-xl"
                >
                  Learn More
                  <ArrowRight size={18} className="ml-2" />
                </a>
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-gray-300 bg-white px-7 py-3 text-gray-800 font-semibold shadow hover:shadow-md transition-all duration-300"
                >
                  Contact Office
                </a>
              </div>
            </motion.div>

            <motion.div
              className="relative order-2 lg:order-none"
              initial="hidden"
              animate="visible"
              variants={scaleIn}
              custom={0.2}
            >
              {/* Layered concentric abstract circles background */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-end pr-2 md:pr-6 z-0">
                <div className="relative w-[300px] h-[300px] md:w-[380px] md:h-[380px]">
                  {/* Outer soft glow */}
                  <div className="absolute -inset-2 rounded-full bg-gradient-to-br from-blue-300 to-purple-300 opacity-35 blur-3xl" />
                  {/* Primary gradient disc */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-200 to-pink-200 opacity-40 blur-2xl" />
                  {/* Inner gradient layers (no borders) */}
                  <div className="absolute inset-16 rounded-full bg-gradient-to-br from-indigo-200/60 to-emerald-200/50 opacity-70 blur-md" />
                  <div className="absolute inset-24 rounded-full bg-gradient-to-tr from-pink-200/60 via-transparent to-blue-200/50" />
                  <div className="absolute inset-28 rounded-full bg-gradient-to-br from-emerald-200/40 to-blue-200/30 blur" />
                  {/* Accent dots */}
                  <div className="absolute top-3 right-24 h-3 w-3 rounded-full bg-gradient-to-br from-fuchsia-400 to-rose-400 opacity-70 blur-[1px]" />
                  <div className="absolute bottom-8 right-8 h-4 w-4 rounded-full bg-gradient-to-br from-teal-400 to-emerald-400 opacity-70 blur-[1px]" />
                </div>
              </div>

              <img
                src="/images/admisson/admission.png"
                alt="Admissions"
                className="relative z-10 block w-auto max-w-sm md:max-w-md h-auto object-contain ml-auto"
              />
            </motion.div>
          </div>
        </div>
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-48 w-[110%] rounded-[50%] bg-gradient-to-b from-blue-200/30 to-transparent blur-3xl" />
      </section>

      {/* Announcement using provided content */}
      <section id="admission-info" className="py-12 md:py-16 px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-5xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeIn}
          custom={0.1}
        >
          <div className="relative rounded-3xl border border-blue-100 bg-white shadow-xl">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5" />
            <div className="relative p-6 md:p-10">
              <div className="flex flex-col md:flex-row items-center md:items-center text-center md:text-left gap-3 md:gap-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-lg flex-shrink-0">
                  <GraduationCap size={26} />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Admissions Open</h2>
                  <p className="mt-3 text-base md:text-lg leading-relaxed text-gray-700">
                    Admissions are open for the academic year 2025-2026. Join us to give your child the gift of quality education in a caring and supportive environment. For more information on the admission process, please visit our Admissions page or contact our office directly.
                  </p>
                </div>
              </div>
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a href="/contact" className="inline-flex items-center rounded-full bg-green-600 px-6 py-3 text-white font-semibold shadow-lg hover:bg-green-700 transition-all duration-300">
                  <Phone size={18} className="mr-2" /> Contact Office
                </a>
                <a href="#process" className="inline-flex items-center rounded-full bg-white px-6 py-3 text-gray-800 font-semibold border border-gray-300 shadow hover:shadow-md transition-all duration-300">
                  <Calendar size={18} className="mr-2" /> View Process
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Why Choose Us - Admission Focused */}
      <section id="why-choose-us" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            className="text-center mb-14"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            custom={0.1}
          >
            <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
              For Parents
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Why Parents Choose Us
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Giving your child the best start in their educational journey with a nurturing environment and complete facilities.
            </p>
          </motion.div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              {
                icon: <BookOpen className="w-7 h-7" />,
                title: 'Quality Curriculum',
                desc: 'CBSE-aligned curriculum from Pre-KG to Grade 10 with focus on conceptual learning.',
                gradient: 'from-blue-500 to-indigo-600',
                bgLight: 'bg-blue-50'
              },
              {
                icon: <Shield className="w-7 h-7" />,
                title: 'Safe Campus',
                desc: 'Secure environment with CCTV surveillance and trained staff for child safety.',
                gradient: 'from-emerald-500 to-teal-600',
                bgLight: 'bg-emerald-50'
              },
              {
                icon: <Bus className="w-7 h-7" />,
                title: 'Transport Facility',
                desc: 'GPS-enabled buses covering major routes with trained drivers and attendants.',
                gradient: 'from-amber-500 to-orange-600',
                bgLight: 'bg-amber-50'
              },
              {
                icon: <Smile className="w-7 h-7" />,
                title: 'Caring Teachers',
                desc: 'Experienced and compassionate faculty who give personal attention to each child.',
                gradient: 'from-pink-500 to-rose-600',
                bgLight: 'bg-pink-50'
              }
            ].map((item, idx) => (
              <motion.div
                key={item.title}
                className={`relative rounded-2xl p-6 ${item.bgLight} border border-gray-100 hover:shadow-xl transition-all duration-300`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={scaleIn}
                custom={0.1 + idx * 0.1}
                whileHover={{ y: -8 }}
              >
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${item.gradient} text-white shadow-lg mb-5`}>
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            className="mt-14 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            custom={0.5}
          >
            <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl">
              <div className="text-left">
                <p className="text-gray-900 font-semibold">Ready to enroll your child?</p>
                <p className="text-gray-600 text-sm">Schedule a campus visit or contact us for admission details.</p>
              </div>
              <a
                href="/contact"
                className="inline-flex items-center whitespace-nowrap rounded-full bg-blue-600 px-6 py-3 text-white font-semibold shadow-lg hover:bg-blue-700 transition-all duration-300"
              >
                Contact Us
                <ArrowRight size={18} className="ml-2" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Simple process timeline */}
      <section id="process" className="py-12 md:py-20 bg-gradient-to-b from-gray-50 to-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.h3
            className="text-center text-3xl md:text-4xl font-bold text-gray-900 mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            custom={0.1}
          >
            Admission Process Snapshot
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                step: '01',
                title: 'Inquiry',
                desc: 'Reach out to our office for details and counseling.'
              },
              {
                step: '02',
                title: 'Application',
                desc: 'Fill the application and submit necessary documents.'
              },
              {
                step: '03',
                title: 'Confirmation',
                desc: 'Complete formalities and secure the admission.'
              }
            ].map((it, i) => (
              <motion.div
                key={it.step}
                className="relative rounded-3xl bg-white p-6 md:p-8 shadow-lg ring-1 ring-gray-100"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                custom={0.15 + i * 0.1}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-blue-600 text-white font-bold shadow">
                    {it.step}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">{it.title}</h4>
                    <p className="mt-2 text-gray-600">{it.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a href="/contact" className="inline-flex items-center rounded-full bg-blue-600 px-8 py-3 text-white font-semibold shadow-lg hover:bg-blue-700 transition-all duration-300">
              Get Guidance
              <ArrowRight size={18} className="ml-2" />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}


