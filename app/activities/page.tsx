'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Trophy, 
  Music, 
  Palette, 
  Heart, 
  Users, 
  Star,
  Play,
  Pause,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const ActivitiesPage = () => {
  const [activeActivity, setActiveActivity] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const activities = [
    {
      id: 1,
      title: "Sports & Athletics",
      description: "Comprehensive sports programs including indoor and outdoor activities to build physical strength and team spirit.",
      icon: Trophy,
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50",
      features: ["Team Sports", "Individual Sports", "Athletics", "Fitness Training"],
      image: "/images/sports/sport.png"
    },
    {
      id: 2,
      title: "Skating",
      description: "Professional skating training to develop balance, coordination, and confidence on wheels.",
      icon: Sparkles,
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-50",
      features: ["Speed Skating", "Figure Skating", "Safety Training", "Competitions"],
      image: "/images/sports/indoor.jpg"
    },
    {
      id: 3,
      title: "Taekwondo",
      description: "Martial arts training focusing on discipline, respect, and physical fitness through traditional Korean techniques.",
      icon: Heart,
      color: "from-red-500 to-orange-500",
      bgColor: "bg-red-50",
      features: ["Self Defense", "Discipline", "Physical Fitness", "Belt System"],
      image: "/images/sports/yoha.webp"
    },
    {
      id: 4,
      title: "Silambam",
      description: "Traditional Indian martial art using bamboo staffs to develop coordination, strength, and cultural awareness.",
      icon: Users,
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-green-50",
      features: ["Traditional Techniques", "Weapon Training", "Cultural Heritage", "Physical Coordination"],
      image: "/images/sports/outdoor.jpeg"
    },
    {
      id: 5,
      title: "Arts & Creativity",
      description: "Creative expression through various art forms including painting, drawing, and crafts.",
      icon: Palette,
      color: "from-yellow-500 to-amber-500",
      bgColor: "bg-yellow-50",
      features: ["Painting", "Drawing", "Crafts", "Digital Art"],
      image: "/images/photos/1.jpeg"
    },
    {
      id: 6,
      title: "Music & Dance",
      description: "Musical and dance programs to nurture artistic talents and cultural appreciation.",
      icon: Music,
      color: "from-indigo-500 to-purple-500",
      bgColor: "bg-indigo-50",
      features: ["Classical Music", "Western Music", "Classical Dance", "Contemporary Dance"],
      image: "/images/photos/2.png"
    }
  ];

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setActiveActivity((prev) => (prev + 1) % activities.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isPlaying, activities.length]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0, scale: 0.95 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94] as const
      }
    }
  };

  const cardHoverVariants = {
    hover: {
      scale: 1.03,
      y: -8,
      transition: {
        duration: 0.4,
        ease: [0.25, 0.46, 0.45, 0.94] as const
      }
    }
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 pt-20">
                 {/* Hero Section */}
         <motion.div 
           className="relative overflow-hidden bg-white py-8 md:py-16 lg:py-20"
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ duration: 0.8 }}
         >
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
               {/* Left Side - Content */}
               <motion.div 
                 className="order-1 lg:order-1"
                 initial={{ x: -50, opacity: 0 }}
                 animate={{ x: 0, opacity: 1 }}
                 transition={{ duration: 0.8, delay: 0.2 }}
               >
                 {/* Try It Now Label */}
                 <motion.div
                   className="inline-flex items-center px-4 py-2 bg-green-100 text-green-700 text-sm font-semibold rounded-full mb-6"
                   initial={{ y: 20, opacity: 0 }}
                   animate={{ y: 0, opacity: 1 }}
                   transition={{ duration: 0.6, delay: 0.3 }}
                 >
                   TRY IT NOW!
                 </motion.div>

                 {/* Main Heading */}
                 <motion.h1 
                   className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight"
                   initial={{ y: 30, opacity: 0 }}
                   animate={{ y: 0, opacity: 1 }}
                   transition={{ duration: 0.8, delay: 0.4 }}
                 >
                   Extracurricular Activities
                 </motion.h1>

                 {/* Description */}
                 <motion.p 
                   className="text-lg md:text-xl text-gray-600 leading-relaxed mb-8 max-w-lg"
                   initial={{ y: 30, opacity: 0 }}
                   animate={{ y: 0, opacity: 1 }}
                   transition={{ duration: 0.8, delay: 0.5 }}
                 >
                   Our advanced programs and expert instructors provide a comprehensive way to develop talents, allowing you to improve skills and build character.
                 </motion.p>

                 {/* CTA Button */}
                 <motion.div
                   className="flex flex-col sm:flex-row gap-4 mb-8"
                   initial={{ y: 30, opacity: 0 }}
                   animate={{ y: 0, opacity: 1 }}
                   transition={{ duration: 0.8, delay: 0.6 }}
                 >
                   <motion.button
                     className="px-8 py-4 bg-green-600 text-white text-lg font-semibold rounded-full hover:bg-green-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                     whileHover={{ y: -3 }}
                     whileTap={{ scale: 0.95 }}
                   >
                     Get Started Today
                   </motion.button>
                 </motion.div>
               </motion.div>

               {/* Right Side - Visual Cards Grid */}
               <motion.div 
                 className="order-2 lg:order-2"
                 initial={{ x: 50, opacity: 0 }}
                 animate={{ x: 0, opacity: 1 }}
                 transition={{ duration: 0.8, delay: 0.3 }}
               >
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {/* Top Left Card - Sports */}
                   <motion.div
                     className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 shadow-lg"
                     initial={{ scale: 0.8, opacity: 0 }}
                     animate={{ scale: 1, opacity: 1 }}
                     transition={{ duration: 0.6, delay: 0.4 }}
                     whileHover={{ scale: 1.05, y: -5 }}
                   >
                     <div className="flex items-center gap-3 mb-3">
                       <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                         <Trophy size={20} className="text-white" />
                       </div>
                       <span className="text-sm font-medium text-blue-700">Sports & Athletics</span>
                     </div>
                     <div className="text-xs text-blue-600">Team building & fitness</div>
                   </motion.div>

                   {/* Top Right Card - Success */}
                   <motion.div
                     className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 shadow-lg"
                     initial={{ scale: 0.8, opacity: 0 }}
                     animate={{ scale: 1, opacity: 1 }}
                     transition={{ duration: 0.6, delay: 0.5 }}
                     whileHover={{ scale: 1.05, y: -5 }}
                   >
                     <div className="flex items-center gap-3 mb-3">
                       <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                         <div className="w-3 h-3 bg-white rounded-full"></div>
                       </div>
                       <span className="text-sm font-medium text-green-700">Successful Training</span>
                     </div>
                     <div className="text-xs text-green-600">Date: Ongoing</div>
                   </motion.div>

                   {/* Bottom Left Card - Students */}
                   <motion.div
                     className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 shadow-lg"
                     initial={{ scale: 0.8, opacity: 0 }}
                     animate={{ scale: 1, opacity: 1 }}
                     transition={{ duration: 0.6, delay: 0.6 }}
                     whileHover={{ scale: 1.05, y: -5 }}
                   >
                     <div className="text-2xl font-bold text-purple-700 mb-1">100+</div>
                     <div className="text-sm text-purple-600 mb-3">Students Participating</div>
                     <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                       <Users size={20} className="text-white" />
                     </div>
                   </motion.div>

                   {/* Bottom Right Card - Activities */}
                   <motion.div
                     className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-6 shadow-lg"
                     initial={{ scale: 0.8, opacity: 0 }}
                     animate={{ scale: 1, opacity: 1 }}
                     transition={{ duration: 0.6, delay: 0.7 }}
                     whileHover={{ scale: 1.05, y: -5 }}
                   >
                     <div className="flex items-center gap-3 mb-3">
                       <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                         <Palette size={20} className="text-white" />
                       </div>
                       <span className="text-sm font-medium text-orange-700">Arts & Creativity</span>
                     </div>
                     <div className="text-xs text-orange-600">Express yourself</div>
                   </motion.div>
                 </div>
               </motion.div>
             </div>
           </div>
         </motion.div>

        {/* Interactive Activity Showcase */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Discover Our Activities
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Click on any activity to learn more about how we nurture talents and build character
              </p>
            </motion.div>

            {/* Activity Cards Grid */}
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {activities.map((activity, index) => (
                                 <motion.div
                   key={activity.id}
                   className={`relative group cursor-pointer overflow-hidden rounded-2xl shadow-lg ${activity.bgColor} hover:shadow-2xl transition-all duration-500`}
                   variants={itemVariants}
                   whileHover="hover"
                   onClick={() => setActiveActivity(index)}
                   custom={index}
                 >
                  <div className="relative h-64 overflow-hidden">
                                       <motion.img
                     src={activity.image}
                     alt={activity.title}
                     className="w-full h-full object-cover"
                     whileHover={{ scale: 1.08 }}
                     transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const }}
                   />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${activity.color} text-white mb-3`}>
                        {React.createElement(activity.icon, { size: 32 })}
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-2">{activity.title}</h3>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <p className="text-gray-700 mb-4 leading-relaxed">{activity.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {activity.features.map((feature, idx) => (
                        <span 
                          key={idx}
                          className="px-3 py-1 bg-white/80 rounded-full text-sm font-medium text-gray-700"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                    
                                       <motion.div 
                     className="flex items-center text-blue-600 font-semibold group-hover:text-blue-700"
                     whileHover={{ x: 8 }}
                     transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as const }}
                   >
                     Learn More <ArrowRight size={16} className="ml-2" />
                   </motion.div>
                  </div>

                  {/* Active Indicator */}
                                     {activeActivity === index && (
                     <motion.div
                       className="absolute top-4 right-4 w-4 h-4 bg-green-500 rounded-full"
                       initial={{ scale: 0, opacity: 0 }}
                       animate={{ scale: 1, opacity: 1 }}
                       transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const }}
                     />
                   )}
                </motion.div>
              ))}
            </motion.div>

            {/* Auto-play Controls */}
            <motion.div 
              className="flex justify-center items-center space-x-4 mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                <span>{isPlaying ? 'Pause' : 'Auto-play'} Showcase</span>
              </button>
            </motion.div>

            {/* Featured Activity Details */}
            <motion.div 
              className="bg-white rounded-3xl shadow-2xl overflow-hidden"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative h-96 lg:h-full overflow-hidden">
                  <motion.img
                    src={activities[activeActivity].image}
                    alt={activities[activeActivity].title}
                    className="w-full h-full object-cover"
                    key={activeActivity}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent"></div>
                </div>
                
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <motion.div
                    key={activeActivity}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-r ${activities[activeActivity].color} text-white mb-6`}>
                      {React.createElement(activities[activeActivity].icon, { size: 40 })}
                    </div>
                    
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">
                      {activities[activeActivity].title}
                    </h3>
                    
                    <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                      {activities[activeActivity].description}
                    </p>
                    
                    <div className="space-y-3">
                      <h4 className="text-lg font-semibold text-gray-800 mb-3">Key Features:</h4>
                      {activities[activeActivity].features.map((feature, idx) => (
                        <motion.div
                          key={idx}
                          className="flex items-center space-x-3"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: idx * 0.1 }}
                        >
                          <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
                          <span className="text-gray-700">{feature}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-50 to-blue-50">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Why Extracurricular Activities Matter
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Our comprehensive approach to student development goes beyond academics
              </p>
            </motion.div>

            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[
                {
                  icon: Heart,
                  title: "Character Building",
                  description: "Develop discipline, respect, and moral values through structured activities"
                },
                {
                  icon: Users,
                  title: "Teamwork Skills",
                  description: "Learn collaboration, leadership, and communication in group settings"
                },
                {
                  icon: Star,
                  title: "Talent Development",
                  description: "Discover and nurture individual talents and creative abilities"
                },
                {
                  icon: Trophy,
                  title: "Achievement & Recognition",
                  description: "Build confidence through accomplishments and positive reinforcement"
                }
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  className="text-center group"
                  variants={itemVariants}
                >
                                   <motion.div 
                   className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 text-white mb-6 group-hover:scale-110 transition-transform duration-500"
                   whileHover={{ rotate: 360, scale: 1.1 }}
                   transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as const }}
                 >
                    {React.createElement(benefit.icon, { size: 36 })}
                  </motion.div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Ready to Explore Your Talents?
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Join us in discovering and developing your unique abilities through our diverse range of extracurricular activities.
              </p>
                           <motion.button
               className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-lg font-semibold rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-500 shadow-lg hover:shadow-xl transform hover:scale-105"
               whileHover={{ y: -8, scale: 1.05 }}
               whileTap={{ scale: 0.98 }}
               transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as const }}
             >
                Get Started Today
              </motion.button>
            </motion.div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default ActivitiesPage;
