'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, GraduationCap } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeMobileDropdown, setActiveMobileDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on window resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const scrollToSection = (href: string) => {
    try {
      if (href.startsWith('/')) {
        // Navigate to external page
        window.location.href = href;
      } else if (href.startsWith('#')) {
        // Scroll to section on current page
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        } else {
          console.warn(`Element with selector "${href}" not found`);
        }
      } else {
        // Handle relative URLs without leading slash
        window.location.href = `/${href}`;
      }
      setIsMobileMenuOpen(false);
    } catch (error) {
      console.error('Error in scrollToSection:', error);
      if (error && typeof error === 'object' && 'type' in error) {
        console.error('Caught Event object in scrollToSection, converting to Error');
        throw new Error(`Navigation error: ${(error as any).type || 'Unknown'}`);
      }
      throw error;
    }
  };

  const menuItems = [
    { name: 'Home', href: '#home' },
    { 
      name: 'About Us', 
      href: '#about',
      dropdown: [
        { name: 'Our Trust', href: '/our-trust' },
        { name: 'Our History', href: '/history' },
        { name: 'Our Management', href: '/management' },
        { name: 'The Principal', href: '/principal-message' },
        { name: 'Vision & Mission', href: '/mission' },
        { name: 'Why JKKN?', href: '/why-jkkn' },
      ]
    },
    { 
      name: 'Admissions', 
      href: '#admissions',
      dropdown: [
        { name: 'Why Choose Us', href: 'admissions/why-choose-us' },
        { name: 'Admission Process', href: 'admissions/process' },
        { name: 'Fee Structure', href: 'admissions/fee-structure' },
        { name: 'Contact for Admissions', href: 'admissions/contact' },
      ]
    },
    { 
      name: 'Academics', 
      href: '#academics',
      dropdown: [
        { name: 'Faculty', href: 'academics/faculty' },
        { name: 'Assessment & Evaluation', href: 'academics/assessment' },
        { name: 'Academic Calendar', href: '/academic-calendar' },
      ]
    },
    { 
      name: 'Student Life', 
      href: '#student-life',
      dropdown: [
        { name: 'Extracurricular Activities', href: 'student-life/activities' },
        { name: 'Student Councils & Committees', href: 'student-life/councils' },
        { name: 'Events & Celebrations', href: 'student-life/events' },
        { name: 'Student Achievements', href: 'student-life/achievements' },
      ]
    },
    { 
      name: 'Facilities', 
      href: '#facilities',
      dropdown: [
        { name: 'Campus Overview', href: '/campus' },
        { name: 'Classrooms & Laboratories', href: '/classrooms' },
        { name: 'Sports & Recreation', href: '/sports' },
        { name: 'Library', href: '/library' },
        { name: 'Transport', href: '/port' },
        { name: 'Lab', href: '/lab' },
      ]
    },
    // { 
    //   name: 'Infrastructure', 
    //   href: '#infrastructure',
    //   dropdown: [
    //     { name: 'Staffs Details', href: 'infrastructure/staff' },
    //     { name: 'Committees & Clubs', href: 'infrastructure/committees' },
    //   ]
    // },
    { name: 'Gallery', href: 'gallery' },
    { name: 'Contact', href: 'contact' }
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white backdrop-blur-xl shadow-2xl border-b border-gray-100' 
          : 'bg-white'
      }`}
    >
      <nav className="w-full">
        <div className="flex items-center justify-between min-h-[5rem] md:min-h-[6rem] xl:min-h-[6rem] px-4 md:px-10 xl:px-20">
          
          {/* Logo Section - Left */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="flex items-center space-x-3 flex-shrink-0 cursor-pointer"
            onClick={() => window.location.href = '/'}
          >
            <img
              src="/images/nvlogo.png"
              alt="NV School Logo"
              className="w-8 h-auto object-contain max-h-[32px] md:max-h-[40px] xl:max-h-[48px]"
            />
          </motion.div>

          {/* Navigation Menu - Center (Hidden on mobile and tablet) */}
          <div className="hidden xl:flex items-center justify-center flex-1 max-w-4xl mx-4">
            <div className="flex items-center space-x-6">
              {menuItems.map((item, index) => (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => item.dropdown && setActiveDropdown(item.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    whileHover={{ y: -2 }}
                    onClick={() => scrollToSection(item.href)}
                    className="flex items-center space-x-1 font-semibold text-lg transition-all duration-300 py-3 px-6 rounded-lg group whitespace-nowrap text-gray-700 hover:text-blue-600 hover:bg-blue-50/80"
                  >
                    <span className="relative">
                      {item.name}
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full bg-blue-600"></span>
                    </span>
                    {item.dropdown && (
                      <ChevronDown 
                        className={`w-5 h-5 transition-all duration-300 flex-shrink-0 ${
                          activeDropdown === item.name ? 'rotate-180' : ''
                        }`} 
                      />
                    )}
                  </motion.button>

                  {/* Dropdown Menu */}
                  <AnimatePresence>
                    {item.dropdown && activeDropdown === item.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 15, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 15, scale: 0.95 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute top-full left-1/2 transform -translate-x-1/2 mt-3 w-72 bg-white/98 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-100 py-4 z-50"
                      >
                        <div className="px-2">
                          {item.dropdown.map((dropdownItem, dropIndex) => (
                            <motion.button
                              key={dropdownItem.name}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.3, delay: dropIndex * 0.05 }}
                              whileHover={{ x: 8, backgroundColor: '#f8fafc' }}
                              onClick={() => scrollToSection(dropdownItem.href)}
                              className="w-full text-left px-4 py-3 text-base text-gray-700 hover:text-blue-600 transition-all duration-200 rounded-xl font-medium"
                            >
                              {dropdownItem.name}
                            </motion.button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

          {/* Hamburger Menu Button - Right (Visible on mobile and tablet) */}
          <div className="flex items-center xl:hidden">
            <motion.button
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-full transition-all duration-300 hover:bg-gray-100 text-gray-700"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </motion.button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="xl:hidden bg-white/98 backdrop-blur-xl border-t border-gray-100 shadow-2xl max-h-[calc(100vh-5rem)] md:max-h-[calc(100vh-6rem)] overflow-y-auto"
          >
            <div className="px-4 md:px-10 py-6 space-y-1">
              {menuItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="border-b border-gray-100 last:border-b-0"
                >
                  <button
                    onClick={() => {
                      if (item.dropdown) {
                        setActiveMobileDropdown(prev => prev === item.name ? null : item.name);
                      } else {
                        scrollToSection(item.href);
                      }
                    }}
                    className="w-full text-left py-4 px-6 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-200 font-semibold text-sm md:text-base flex justify-between items-center"
                  >
                    {item.name}
                    {item.dropdown && (
                      <ChevronDown 
                        className={`w-5 h-5 transition-transform duration-300 ${
                          activeMobileDropdown === item.name ? 'rotate-180' : ''
                        }`} 
                      />
                    )}
                  </button>
                  <AnimatePresence>
                    {item.dropdown && activeMobileDropdown === item.name && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="pb-2 pl-8"
                      >
                        {item.dropdown.map((dropdownItem, dropIndex) => (
                          <motion.button
                            key={dropdownItem.name}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: dropIndex * 0.05 }}
                            whileHover={{ x: 8 }}
                            onClick={() => scrollToSection(dropdownItem.href)}
                            className="w-full text-left py-2 px-4 text-sm md:text-base text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-200 font-medium"
                          >
                            {dropdownItem.name}
                          </motion.button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header; 