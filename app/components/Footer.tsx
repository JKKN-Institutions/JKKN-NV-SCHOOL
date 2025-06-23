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

      {/* Statistics Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0, transition: { duration: 0.8 } }}
        onViewportEnter={animateCounters}
        viewport={{ once: true }}
        className="relative py-16 border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="flex items-center justify-center mb-4">
                  <stat.icon className="w-8 h-8 text-blue-600" />
                </div>
                <div className="text-4xl font-bold text-gray-900 mb-2">{stat.count}+</div>
                <div className="text-gray-700">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Main Footer Content */}
      <div className="relative py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* School Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="flex items-center space-x-3">
                <div className="w-35 h-12  from-blue-400 to-purple-500  flex items-center justify-center">
                  <img src="/images/nvlogo.png" alt="NV School Logo" className="h-15" />
                </div>

              </div>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-gray-800">
                  <MapPin className="w-10 h-10 text-blue-600" />
                  <span>Nattraja Vidhyalya,Thiruvalluvar Nagar,
                    Kumarapalayam, Namakkal District,
                    <br />Tamil Nadu – 638183.</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-800">
                  <Phone className="w-5 h-5 text-blue-600" />
                  <span>+91 99658 91999</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-800">
                  <Mail className="w-5 h-5 text-blue-600" />
                  <span>school@jkkn.org</span>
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
              <h4 className="text-xl font-semibold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <motion.a
                      href={link.href}
                      whileHover={{ x: 5 }}
                      className="text-gray-800 hover:text-black transition-colors duration-200 block"
                    >
                      {link.name}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Academic Partners */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="text-xl font-semibold mb-6">Our Institution</h4>
              <ul className="space-y-3">
                {academicLinks.map((link) => (
                  <li key={link.name}>
                    <motion.a
                      href={link.href}
                      whileHover={{ x: 5 }}
                      className="text-gray-800 hover:text-black transition-colors duration-200 block"
                    >
                      {link.name}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Location Map */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h4 className="text-xl font-semibold mb-6">Find Us</h4>
              <div className="bg-white/90 backdrop-blur-lg rounded-lg overflow-hidden shadow-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d62567.83681711391!2d77.706386!3d11.44453!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba9427f376c42bd%3A0x565ad675223fcdc4!2sNattraja%20Vidhyalya!5e0!3m2!1sen!2sin!4v1750414936763!5m2!1sen!2sin"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Nattraja Vidhyalya Location"
                ></iframe>
              </div>
              
              {/* Social Links */}
              <div className="mt-8">
                <h5 className="text-lg font-medium mb-4">Follow Us</h5>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.href}
                      whileHover={{ scale: 1.2, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                      className={`w-10 h-10 bg-white/90 backdrop-blur-lg rounded-full flex items-center justify-center text-gray-800 ${social.color} transition-colors duration-200`}
                    >
                      <social.icon className="w-5 h-5" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="relative border-t border-white/10 py-8"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col space-y-6 md:flex-row md:items-center md:justify-between md:space-y-0">
            <div className="flex flex-col space-y-2 text-gray-800 md:flex-row md:items-center md:space-x-2 md:space-y-0">
              <span>&copy; 2025 NV School. All rights reserved.</span>
              <span className="hidden md:inline text-red-600">|</span>
              <span className="flex items-center space-x-1">
                <span><a href='https://jicate.solutions/'>jicate solutions</a></span>
              </span>
            </div>

            <div className="flex flex-col space-y-4 text-gray-800 md:flex-row md:space-x-6 md:space-y-0">
              <motion.a
                href="#privacy"
                whileHover={{ y: -2 }}
                className="hover:text-black transition-colors"
              >
                Privacy Policy
              </motion.a>
              <motion.a
                href="#terms"
                whileHover={{ y: -2 }}
                className="hover:text-black transition-colors"
              >
                Terms of Service
              </motion.a>
              <motion.a
                href="#accessibility"
                whileHover={{ y: -2 }}
                className="hover:text-black transition-colors"
              >
                Accessibility
              </motion.a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Back to Top Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{
          opacity: showBackToTop ? 1 : 0,
          scale: showBackToTop ? 1 : 0
        }}
        onClick={scrollToTop}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 z-50"
      >
        <ArrowUp className="w-6 h-6 text-white" />
      </motion.button>
    </footer>
  );
};

export default Footer; 