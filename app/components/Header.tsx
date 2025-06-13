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
      if (window.innerWidth >= 1024) {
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
      <nav className="w-full px-0">
        <div className="flex items-center justify-between min-h-[3.5rem] xs:min-h-[4rem] sm:min-h-[4.5rem] md:min-h-[5rem] lg:min-h-[6rem] px-3 xs:px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
          
          {/* Logo Section - Left (No left padding) */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="flex items-center space-x-2 sm:space-x-3 md:space-x-4 flex-shrink-0 cursor-pointer"
            onClick={() => window.location.href = '/'}
          >
            <img
              src="/images/nvlogo.png"
              alt="NV School Logo"
              className="w-24 xs:w-28 sm:w-32 h-auto object-contain max-h-[48px] sm:max-h-[56px] lg:max-h-[64px]"
            />
          </motion.div>

          {/* Navigation Menu - Center (Hidden on mobile/tablet) */}
          <div className="hidden xl:flex items-center justify-center flex-1 max-w-4xl 2xl:max-w-5xl mx-2 sm:mx-3 md:mx-4">
            <div className="flex items-center space-x-2 sm:space-x-3 xl:space-x-4 2xl:space-x-6">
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
                    className={`flex items-center space-x-1 font-semibold text-[13px] sm:text-sm xl:text-base transition-all duration-300 py-1.5 sm:py-2 px-1.5 sm:px-2 xl:px-3 rounded-lg group whitespace-nowrap text-gray-700 hover:text-blue-600 hover:bg-blue-50/80`}
                  >
                    <span className="relative">
                      {item.name}
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full bg-blue-600"></span>
                    </span>
                    {item.dropdown && (
                      <ChevronDown 
                        className={`w-3 h-3 xl:w-4 xl:h-4 transition-all duration-300 flex-shrink-0 ${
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
                        className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 sm:mt-3 w-56 sm:w-64 xl:w-72 bg-white/98 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-100 py-3 sm:py-4 z-50"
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
                              className="w-full text-left px-3 sm:px-4 py-2.5 sm:py-3 text-[13px] sm:text-sm xl:text-base text-gray-700 hover:text-blue-600 transition-all duration-200 rounded-xl font-medium"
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

          {/* Compact Navigation for Large screens (lg to xl) */}
          <div className="hidden lg:flex xl:hidden items-center justify-center flex-1 mx-2 lg:mx-4">
            <div className="flex items-center space-x-2 lg:space-x-4">
              {/* Show only essential menu items */}
              {menuItems.slice(0, 5).map((item, index) => (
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
                    className={`flex items-center space-x-1 font-semibold text-sm lg:text-[15px] transition-all duration-300 py-2 px-2 lg:px-3 rounded-lg group whitespace-nowrap text-gray-700 hover:text-blue-600 hover:bg-blue-50/80`}
                  >
                    <span className="relative">
                      {item.name}
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full bg-blue-600"></span>
                    </span>
                    {item.dropdown && (
                      <ChevronDown 
                        className={`w-3 h-3 lg:w-3.5 lg:h-3.5 transition-all duration-300 flex-shrink-0 ${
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
                        className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-60 lg:w-64 bg-white/98 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-100 py-3 z-50"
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
                              className="w-full text-left px-3 lg:px-4 py-2.5 text-sm lg:text-[15px] text-gray-700 hover:text-blue-600 transition-all duration-200 rounded-xl font-medium"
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
              
              {/* More Menu for remaining items */}
              <div
                className="relative"
                onMouseEnter={() => setActiveDropdown('more')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <motion.button
                  whileHover={{ y: -2 }}
                  className={`flex items-center space-x-1 font-semibold text-sm lg:text-[15px] transition-all duration-300 py-2 px-2 lg:px-3 rounded-lg group whitespace-nowrap text-gray-700 hover:text-blue-600 hover:bg-blue-50/80`}
                >
                  <span className="relative">
                    More
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full bg-blue-600"></span>
                  </span>
                  <ChevronDown 
                    className={`w-3 h-3 lg:w-3.5 lg:h-3.5 transition-all duration-300 flex-shrink-0 ${
                      activeDropdown === 'more' ? 'rotate-180' : ''
                    }`} 
                  />
                </motion.button>

                <AnimatePresence>
                  {activeDropdown === 'more' && (
                    <motion.div
                      initial={{ opacity: 0, y: 15, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 15, scale: 0.95 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute top-full right-0 mt-2 w-56 lg:w-60 bg-white/98 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-100 py-3 z-50"
                    >
                      <div className="px-2">
                        {menuItems.slice(5).map((item, index) => (
                          <motion.button
                            key={item.name}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                            whileHover={{ x: 8, backgroundColor: '#f8fafc' }}
                            onClick={() => scrollToSection(item.href)}
                            className="w-full text-left px-3 lg:px-4 py-2.5 text-sm lg:text-[15px] text-gray-700 hover:text-blue-600 transition-all duration-200 rounded-xl font-medium"
                          >
                            {item.name}
                          </motion.button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* CTA Buttons - Right */}
          <div className="flex items-center space-x-2 sm:space-x-3 md:space-x-4 flex-shrink-0">
            {/* Mobile Menu Button */}
            <motion.button
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-1.5 xs:p-2 sm:p-2.5 md:p-3 rounded-full transition-all duration-300 hover:bg-gray-100 text-gray-700"
            >
              {isMobileMenuOpen ? (
                <X className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6" />
              ) : (
                <Menu className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6" />
              )}
            </motion.button>
          </div>
        </div>
      </nav>

      {/* Enhanced Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-white/98 backdrop-blur-xl border-t border-gray-100 shadow-2xl max-h-[calc(100vh-3.5rem)] xs:max-h-[calc(100vh-4rem)] sm:max-h-[calc(100vh-4.5rem)] md:max-h-[calc(100vh-5rem)] lg:max-h-[calc(100vh-6rem)] overflow-y-auto"
          >
            <div className="px-3 xs:px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-3 xs:py-4 sm:py-6 space-y-1">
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
                    className="w-full text-left py-2.5 xs:py-3 sm:py-4 px-3 xs:px-4 sm:px-6 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-200 font-semibold text-[13px] xs:text-sm sm:text-base flex justify-between items-center"
                  >
                    {item.name}
                    {item.dropdown && (
                      <ChevronDown 
                        className={`w-3.5 h-3.5 xs:w-4 xs:h-4 transition-transform duration-300 ${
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
                        className="pb-2 pl-4 xs:pl-6 sm:pl-8"
                      >
                        {item.dropdown.map((dropdownItem, dropIndex) => (
                          <motion.button
                            key={dropdownItem.name}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: dropIndex * 0.05 }}
                            whileHover={{ x: 8 }}
                            onClick={() => scrollToSection(dropdownItem.href)}
                            className="w-full text-left py-2 px-3 xs:px-4 text-[13px] xs:text-sm sm:text-base text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-200 font-medium"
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