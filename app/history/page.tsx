'use client';

import React from 'react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { 
  Users, 
  Award, 
  BookOpen, 
  Target, 
  Heart, 
  Star,
  Clock,
  Trophy,
  Building,
  Lightbulb,
  Globe
} from 'lucide-react';

// Custom CSS Animations
const customStyles = `
  @keyframes gradient-xy {
    0%, 100% {
      background-size: 400% 400%;
      background-position: left center;
    }
    50% {
      background-size: 200% 200%;
      background-position: right center;
    }
  }
  
  .animate-gradient-xy {
    animation: gradient-xy 15s ease infinite;
  }
`;

// Loading components
const HeaderSkeleton = () => (
  <div className="fixed top-0 left-0 right-0 z-50 h-20 bg-white shadow-lg animate-pulse">
    <div className="flex items-center justify-between h-full px-8">
      <div className="flex items-center space-x-3">
        <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
        <div className="h-6 w-32 bg-gray-300 rounded"></div>
      </div>
      <div className="h-6 w-6 bg-gray-300 rounded"></div>
    </div>
  </div>
);

const FooterSkeleton = () => (
  <div className="bg-gray-900 text-white py-16">
    <div className="max-w-7xl mx-auto px-4 animate-pulse">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="space-y-4">
            <div className="h-6 w-32 bg-gray-700 rounded"></div>
            <div className="space-y-2">
              <div className="h-4 w-full bg-gray-700 rounded"></div>
              <div className="h-4 w-3/4 bg-gray-700 rounded"></div>
              <div className="h-4 w-1/2 bg-gray-700 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// Dynamically import components with SSR disabled to avoid hydration mismatches
const Header = dynamic(() => import('../components/Header'), { 
  ssr: false,
  loading: () => <HeaderSkeleton />
});
const Footer = dynamic(() => import('../components/Footer'), { 
  ssr: false,
  loading: () => <FooterSkeleton />
});

export default function SchoolHistoryAndVision() {
  const institutions = [
    {
      title: "Dental",
      icon: <Users className="w-8 h-8" />,
      description: "Dental education and healthcare facilities"
    },
    {
      title: "Pharmacy",
      icon: <BookOpen className="w-8 h-8" />,
      description: "Pharmaceutical education and research"
    },
    {
      title: "Nursing",
      icon: <Heart className="w-8 h-8" />,
      description: "Professional nursing education and healthcare training"
    },
    {
      title: "Education",
      icon: <Target className="w-8 h-8" />,
      description: "Teacher training and educational excellence"
    },
    {
      title: "Engineering",
      icon: <Lightbulb className="w-8 h-8" />,
      description: "Technical education and innovation"
    },
    {
      title: "Arts and Science",
      icon: <Star className="w-8 h-8" />,
      description: "Comprehensive liberal arts and scientific education"
    }
  ];

  const communityServices = [
    "Free dental camps and treatments",
    "Free surgeries",
    "Blood donation camps",
    "Motivational and entrepreneurship awareness camps",
    "Medical support for the impoverished",
    "Aid for destitute individuals",
    "Disaster relief support",
    "Educational scholarships for underprivileged students",
    "Cultural support activities"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Custom CSS Styles */}
      <style jsx>{customStyles}</style>
      
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#a51c83] to-[#003f13] animate-gradient-xy opacity-90"></div>
        
        {/* Background Overlay */}
        <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
        
        <div className="relative max-w-7xl mx-auto z-10 h-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center h-full">
            {/* Left Side Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent drop-shadow-lg leading-tight">
                  About J.K.K. Rangammal Charitable Trust
                </h1>
                <p className="text-base md:text-lg text-white/90 leading-relaxed drop-shadow-md mb-8">
                  A pioneering force in education and community welfare since 1969, dedicated to women's empowerment and societal betterment.
                </p>
              </motion.div>

              {/* Stats Cards */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="grid grid-cols-2 gap-4"
              >
                <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6">
                  <div className="flex items-center mb-2">
                    <Clock className="w-6 h-6 text-white mr-2" />
                    <span className="text-white/80 text-sm font-medium">Established</span>
                  </div>
                  <div className="text-lg md:text-xl font-bold text-white">1969</div>
                  <div className="text-white/70 text-sm">Reg No: 33</div>
                </div>
                
                <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6">
                  <div className="flex items-center mb-2">
                    <Building className="w-6 h-6 text-white mr-2" />
                    <span className="text-white/80 text-sm font-medium">Institutions</span>
                  </div>
                  <div className="text-lg md:text-xl font-bold text-white">10+</div>
                  <div className="text-white/70 text-sm">Growing</div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Side - Institution Showcase */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative hidden lg:block"
            >
              <div className="grid grid-cols-2 gap-4">
                {institutions.slice(0, 4).map((institution, index) => (
                  <motion.div
                    key={institution.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    className="bg-white/20 backdrop-blur-md rounded-xl p-4"
                  >
                    <div className="text-white mb-2">{institution.icon}</div>
                    <h3 className="text-white font-semibold mb-1">{institution.title}</h3>
                    <p className="text-white/80 text-sm">{institution.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Visionary Beginnings Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800">
                Visionary Beginnings
              </h2>
              <div className="space-y-6 text-base text-gray-600 leading-relaxed">
                <p>
                  In the 1960s, the girls of Kumarapalayam faced a significant challenge: they had to walk 2.5 kilometers 
                  to the nearby town of Bhavani for schooling. This distance led many parents to hesitate or stop their 
                  daughters' education, leaving many young girls confined to their homes or working in handlooms and 
                  dyeing industries.
                </p>
                <p>
                  Recognizing the urgent need for women's education, visionary philanthropist Shri. J.K.K. Natarajah 
                  founded a girls' school in Kumarapalayam in 1965, four years before establishing the J.K.K. Rangammal 
                  Charitable Trust.
                </p>
              </div>
            </div>
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="bg-white rounded-2xl p-8 shadow-2xl"
              >
                <div className="flex items-center mb-6">
                  <Clock className="w-8 h-8 text-blue-600 mr-3" />
                  <h3 className="text-2xl font-bold text-gray-800">Our Growth Journey</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <span className="text-xl font-bold text-blue-600 mr-4">1965</span>
                    <span className="text-gray-600">First Girls' School established</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-xl font-bold text-purple-600 mr-4">1969</span>
                    <span className="text-gray-600">Trust founded</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-xl font-bold text-pink-600 mr-4">Present</span>
                    <span className="text-gray-600">10+ institutions</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Founding and Mission Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800">
              Founding and Mission
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Established in 1969 (Reg No: 33), the J.K.K. Rangammal Charitable Trust was founded with the goal of 
              promoting literacy and women's empowerment to enhance the socio-economic status of the community.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 shadow-xl max-w-4xl mx-auto"
          >
            <p className="text-base text-gray-700 leading-relaxed text-center">
              Following in her father's footsteps, Shrimathi N. Sendamaraai, the Managing Trustee, expanded the trust's 
              mission to provide multidisciplinary education to both genders.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Institutions Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800">
              Our Institutions
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Today, the trust encompasses 10 institutions, offering education across various fields. Additionally, 
              the trust runs a Government-Aided Girls School and several Matriculation schools.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {institutions.map((institution, index) => (
              <motion.div
                key={institution.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                <div className="text-blue-600 mb-4">{institution.icon}</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{institution.title}</h3>
                <p className="text-gray-600">{institution.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Services Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800">
              Community Services
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              The J.K.K. Rangammal Charitable Trust is deeply involved in numerous social service activities, 
              focusing on health and community welfare.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {communityServices.map((service, index) => (
              <motion.div
                key={service}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                <div className="flex items-center mb-4">
                  <div className="w-3 h-3 bg-green-600 rounded-full mr-3"></div>
                  <span className="text-gray-800 font-medium">{service}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Legacy Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 shadow-xl max-w-4xl mx-auto"
            >
              <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800">
                Our Legacy
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Since its inception, the trust has been a pioneering force in the region, significantly contributing 
                to both educational and community welfare.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Our ongoing dedication to societal betterment remains unwavering and impactful.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
} 