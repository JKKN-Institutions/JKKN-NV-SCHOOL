'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Linkedin,
  ArrowUp,
  Send,
  Heart,
  Users,
  BookOpen,
  Award,
  Calendar
} from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [counters, setCounters] = useState({
    students: 0,
    teachers: 0,
    courses: 0,
    awards: 0
  });

  const targetCounters = {
    students: 1200,
    teachers: 85,
    courses: 25,
    awards: 50
  };

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const animateCounters = () => {
    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = {
      students: targetCounters.students / steps,
      teachers: targetCounters.teachers / steps,
      courses: targetCounters.courses / steps,
      awards: targetCounters.awards / steps
    };

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      setCounters({
        students: Math.min(Math.floor(increment.students * currentStep), targetCounters.students),
        teachers: Math.min(Math.floor(increment.teachers * currentStep), targetCounters.teachers),
        courses: Math.min(Math.floor(increment.courses * currentStep), targetCounters.courses),
        awards: Math.min(Math.floor(increment.awards * currentStep), targetCounters.awards)
      });

      if (currentStep >= steps) {
        clearInterval(timer);
        setCounters(targetCounters);
      }
    }, duration / steps);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Newsletter subscription:', email);
    setEmail('');
  };

  const quickLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Academics', href: '#academics' },
    { name: 'Admissions', href: '#admissions' },
    { name: 'Faculty', href: '#faculty' },
    { name: 'Student Life', href: '#student-life' },
    { name: 'Events', href: '#events' },
    { name: 'Contact', href: '#contact' },
    { name: 'Blog', href: '#blog' }
  ];

  const academicLinks = [
    { name: 'JKKN Dental College and Hospital', href: 'https://dental.jkkn.ac.in/' },
    { name: 'JKKN College of Allied Health Science', href: 'https://ahs.jkkn.ac.in/' },
    { name: 'JKKN College of Pharmacy', href: 'https://pharmacy.jkkn.ac.in/' },
    { name: 'Sresakthimayeil Institute of Nursing and Research', href: 'https://nursing.jkkn.ac.in/' },
    { name: 'JKKN College of Education', href: 'https://edu.jkkn.ac.in/' },
    { name: 'JKKN College of Arts and Science', href: 'https://cas.jkkn.ac.in/' },
    { name: 'JKKN College of Engineering and Technology', href: 'https://engg.jkkn.ac.in/' },
    { name: 'JKKN Matriculation Higher Secondary School', href: 'https://school.jkkn.ac.in/' },
    { name: 'Nattraja Vidhyalya', href: 'https://nv.jkkn.ac.in/' },
  ];

  const socialLinks = [
    { icon: Facebook, href: 'https://www.facebook.com/jkkncbse', color: 'hover:text-blue-600' },
    { icon: Twitter, href: 'https://www.facebook.com/jkkncbse', color: 'hover:text-sky-500' },
    { icon: Instagram, href: 'https://www.instagram.com/jkkn_nv', color: 'hover:text-pink-600' },
    { icon: Youtube, href: 'https://www.youtube.com/channel/UCaWdKhxnRoq1HTavIf22YVg', color: 'hover:text-red-600' },
    { icon: Linkedin, href: 'https://www.linkedin.com/school/jkknschool', color: 'hover:text-blue-700' }
  ];

  const stats = [
    { icon: Users, count: counters.students, label: 'Students' },
    { icon: BookOpen, count: counters.teachers, label: 'Faculty' },
    { icon: Calendar, count: counters.courses, label: 'Courses' },
    { icon: Award, count: counters.awards, label: 'Awards' }
  ];

  return (
    <footer className="relative text-black overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/images/footerimg.png)'
        }}
      />
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)',
          backgroundSize: '20px 20px'
        }} />
      </div>

      {/* Main Footer Content */}
      <div className="relative py-8 md:py-12 xl:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-10 xl:px-20">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 md:gap-12">
            {/* School Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="flex items-center space-x-3">
                <div className="w-35 h-12 flex items-center justify-center">
                  <img src="/images/nvlogo.png" alt="NV School Logo" className="h-15" />
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-start space-x-3 text-gray-800">
                  <MapPin className="w-5 h-5 xl:w-8 xl:h-8 text-blue-600 mt-1 flex-shrink-0" />
                  <span className="text-sm md:text-base xl:text-base">Nattraja Vidhyalya,Thiruvalluvar Nagar, Kumarapalayam, Namakkal District, Tamil Nadu – 638183.</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-800">
                  <Phone className="w-5 h-5 xl:w-8 xl:h-8 text-blue-600" />
                  <span className="text-sm md:text-base xl:text-base">+91 99658 91999</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-800">
                  <Mail className="w-5 h-5 xl:w-8 xl:h-8 text-blue-600" />
                  <span className="text-sm md:text-base xl:text-base">school@jkkn.org</span>
                </div>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg md:text-xl xl:text-2xl font-semibold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <motion.a
                      href={link.href}
                      whileHover={{ x: 5 }}
                      className="text-gray-800 hover:text-black transition-colors duration-200 block text-sm md:text-base xl:text-base"
                    >
                      {link.name}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Academic Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg md:text-xl xl:text-2xl font-semibold mb-6">Academic Partners</h4>
              <ul className="space-y-3">
                {academicLinks.slice(0, 6).map((link) => (
                  <li key={link.name}>
                    <motion.a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ x: 5 }}
                      className="text-gray-800 hover:text-black transition-colors duration-200 block text-sm md:text-base xl:text-base"
                    >
                      {link.name}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Newsletter & Social */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h4 className="text-lg md:text-xl xl:text-2xl font-semibold">Stay Connected</h4>
              
              {/* Newsletter */}
              <form onSubmit={handleNewsletterSubmit} className="space-y-4">
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full px-4 py-2 md:px-5 md:py-2 xl:px-6 xl:py-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg text-gray-800 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm md:text-base xl:text-lg"
                    required
                  />
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-colors duration-200"
                  >
                    <Send className="w-4 h-4 md:w-5 md:h-5" />
                  </motion.button>
                </div>
              </form>

              {/* Social Links */}
              <div className="space-y-4">
                <h5 className="text-lg font-semibold">Follow Us</h5>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => {
                    const Icon = social.icon;
                    return (
                      <motion.a
                        key={index}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.2, y: -2 }}
                        whileTap={{ scale: 0.9 }}
                        className={`p-2 md:p-3 bg-white/20 backdrop-blur-sm rounded-full text-gray-800 ${social.color} transition-all duration-200 hover:bg-white/30`}
                      >
                        <Icon className="w-5 h-5 xl:w-8 xl:h-8" />
                      </motion.a>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0, transition: { duration: 0.8 } }}
            onViewportEnter={animateCounters}
            viewport={{ once: true }}
            className="mt-12 md:mt-16 pt-8 border-t border-gray-300"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="text-center"
                  >
                    <div className="flex items-center justify-center mb-2 md:mb-4">
                      <Icon className="w-6 h-6 md:w-8 md:h-8 xl:w-10 xl:h-10 text-blue-600" />
                    </div>
                    <div className="text-2xl md:text-3xl xl:text-4xl font-bold text-gray-900">{stat.count}+</div>
                    <div className="text-sm md:text-base xl:text-lg text-gray-700">{stat.label}</div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Copyright */}
      <div className="relative border-t border-gray-300 py-6">
        <div className="max-w-7xl mx-auto px-4 md:px-10 xl:px-20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-gray-700 flex items-center text-sm md:text-base xl:text-base"
            >
              © 2024 NV School. Made with{' '}
              <Heart className="w-4 h-4 mx-1 text-red-500" fill="currentColor" />{' '}
              by JKKN Team
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex space-x-6 text-sm md:text-base xl:text-base"
            >
              <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">Terms of Service</a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ 
          opacity: showBackToTop ? 1 : 0,
          y: showBackToTop ? 0 : 20
        }}
        transition={{ duration: 0.3 }}
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-50"
      >
        <ArrowUp className="w-6 h-6" />
      </motion.button>
    </footer>
  );
};

export default Footer; 