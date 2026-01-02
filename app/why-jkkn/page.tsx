'use client';

import React from 'react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import {
  Heart,
  Users,
  BookOpen,
  Award,
  Star,
  Globe,
  Lightbulb,
  Target,
  Trophy,
  Zap,
  Shield,
  GraduationCap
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

  @keyframes gradient-xy-reverse {
    0%, 100% {
      background-size: 300% 300%;
      background-position: right center;
    }
    50% {
      background-size: 250% 250%;
      background-position: left center;
    }
  }

  @keyframes float {
    0%, 100% {
      transform: translateY(0px) rotate(0deg);
    }
    50% {
      transform: translateY(-20px) rotate(180deg);
    }
  }

  @keyframes pulse-glow {
    0%, 100% {
      box-shadow: 0 0 20px rgba(59, 130, 246, 0.4);
    }
    50% {
      box-shadow: 0 0 40px rgba(59, 130, 246, 0.8);
    }
  }

  .animate-gradient-xy {
    animation: gradient-xy 15s ease infinite;
  }

  .animate-gradient-xy-reverse {
    animation: gradient-xy-reverse 20s ease infinite;
  }

  .animate-float {
    animation: float 6s ease-in-out infinite;
  }

  .animate-pulse-glow {
    animation: pulse-glow 3s ease-in-out infinite;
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

export default function WhyJKKN() {
  const legacyPoints = [
    {
      icon: <Star className="w-8 h-8" />,
      title: "60+ Years of Excellence",
      description: "A trusted name in education since 1965.",
      color: "from-yellow-400 to-orange-500"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Value-Based Learning",
      description: "Building character alongside academics.",
      color: "from-pink-400 to-red-500"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Expert Faculty",
      description: "Dedicated teachers who care for every student.",
      color: "from-blue-400 to-purple-500"
    }
  ];

  const strengthPoints = [
    {
      icon: <Trophy className="w-8 h-8" />,
      title: "Proven Results",
      description: "Consistent academic excellence in board exams.",
      color: "from-amber-400 to-yellow-500"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Complete Infrastructure",
      description: "Modern labs, library, and sports facilities.",
      color: "from-green-400 to-teal-500"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Holistic Growth",
      description: "Sports, arts, and cultural activities.",
      color: "from-purple-400 to-indigo-500"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <style jsx>{customStyles}</style>

      <Header />

      {/* Our Legacy Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-slate-900 to-blue-900 p-8">
                <svg
                  viewBox="0 0 400 300"
                  className="w-full h-full"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Background Stars */}
                  {[
                    { cx: 32.5, cy: 88.8, r: 1.0 },
                    { cx: 62.8, cy: 45.3, r: 1.5 },
                    { cx: 262.1, cy: 82.7, r: 0.6 },
                    { cx: 253.2, cy: 146.6, r: 1.4 },
                    { cx: 241.9, cy: 30.5, r: 1.2 },
                    { cx: 194.5, cy: 130.0, r: 2.0 },
                    { cx: 28.3, cy: 139.3, r: 1.0 },
                    { cx: 62.5, cy: 60.5, r: 1.1 },
                    { cx: 72.7, cy: 131.9, r: 1.6 },
                    { cx: 274.6, cy: 36.1, r: 2.0 },
                    { cx: 327.6, cy: 94.9, r: 1.1 },
                    { cx: 243.7, cy: 77.9, r: 1.7 },
                    { cx: 196.1, cy: 62.5, r: 0.9 },
                    { cx: 118.4, cy: 38.0, r: 1.0 },
                    { cx: 371.7, cy: 10.3, r: 1.6 },
                    { cx: 159.9, cy: 127.7, r: 1.1 },
                    { cx: 349.7, cy: 55.4, r: 1.5 },
                    { cx: 257.1, cy: 72.0, r: 0.7 },
                    { cx: 162.4, cy: 45.7, r: 1.5 },
                    { cx: 300.7, cy: 23.3, r: 1.6 }
                  ].map((star, i) => (
                    <motion.circle
                      key={`star-${i}`}
                      cx={star.cx}
                      cy={star.cy}
                      r={star.r}
                      fill="white"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{
                        opacity: [0.2, 1, 0.2],
                        scale: [0.8, 1.2, 0.8]
                      }}
                      transition={{
                        duration: Math.random() * 2 + 1,
                        repeat: Infinity,
                        delay: Math.random() * 2
                      }}
                    />
                  ))}

                  {/* Book with Graduation Cap */}
                  <motion.g
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                  >
                    {/* Open Book */}
                    <path
                      d="M120 180 L200 160 L280 180 L280 220 L200 200 L120 220 Z"
                      fill="url(#bookGradient)"
                    />
                    <path
                      d="M200 160 L200 200"
                      stroke="#1E3A8A"
                      strokeWidth="2"
                    />
                    {/* Book Pages */}
                    <path
                      d="M130 185 L195 168"
                      stroke="#93C5FD"
                      strokeWidth="1"
                    />
                    <path
                      d="M130 195 L195 178"
                      stroke="#93C5FD"
                      strokeWidth="1"
                    />
                    <path
                      d="M205 168 L270 185"
                      stroke="#93C5FD"
                      strokeWidth="1"
                    />
                    <path
                      d="M205 178 L270 195"
                      stroke="#93C5FD"
                      strokeWidth="1"
                    />

                    {/* Graduation Cap */}
                    <motion.g
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <path
                        d="M160 120 L200 100 L240 120 L200 140 Z"
                        fill="url(#capGradient)"
                      />
                      <rect x="195" y="105" width="10" height="25" fill="#1E3A8A" />
                      <circle cx="200" cy="105" r="5" fill="#FCD34D" />
                      {/* Tassel */}
                      <motion.path
                        d="M240 120 Q250 130 245 150"
                        stroke="#FCD34D"
                        strokeWidth="2"
                        fill="none"
                        animate={{ d: ["M240 120 Q250 130 245 150", "M240 120 Q255 135 250 150", "M240 120 Q250 130 245 150"] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                      <circle cx="245" cy="150" r="4" fill="#FCD34D" />
                    </motion.g>
                  </motion.g>

                  {/* Floating Elements */}
                  <motion.circle
                    cx="100"
                    cy="100"
                    r="8"
                    fill="#FCD34D"
                    animate={{ y: [0, -10, 0], opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                  <motion.circle
                    cx="300"
                    cy="120"
                    r="6"
                    fill="#60A5FA"
                    animate={{ y: [0, -8, 0], opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                  />

                  {/* Label */}
                  <motion.text
                    x="200"
                    y="260"
                    textAnchor="middle"
                    fill="white"
                    fontSize="24"
                    fontWeight="bold"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1 }}
                  >
                    Our Legacy
                  </motion.text>

                  {/* Gradients */}
                  <defs>
                    <linearGradient id="bookGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#3B82F6" />
                      <stop offset="100%" stopColor="#1E40AF" />
                    </linearGradient>
                    <linearGradient id="capGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#1E3A8A" />
                      <stop offset="100%" stopColor="#1E40AF" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </motion.div>

            {/* Right Column - Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div>
                <h1 className="text-2xl md:text-3xl font-bold mb-4 text-gray-800">
                  Why Choose JKKN?
                </h1>
                <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                  Since 1965, J.K.K. Rangammal Charitable Trust has been transforming lives through quality education. Founded by Shri. J.K.K. Natarajah, our institution stands on a foundation of values, discipline, and academic excellence.
                </p>
              </div>

              <div className="space-y-4">
                <h2 className="text-lg md:text-xl font-bold text-gray-800">Our Legacy</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {legacyPoints.slice(0, 2).map((point, index) => (
                    <div key={point.title} className="bg-white rounded-xl p-4 shadow-md">
                      <div className={`w-8 h-8 md:w-10 md:h-10 rounded-lg bg-gradient-to-br ${point.color} flex items-center justify-center mb-3`}>
                        {React.cloneElement(point.icon, { className: "w-5 h-5 md:w-6 md:h-6 text-white" })}
                      </div>
                      <h3 className="font-semibold text-gray-800 mb-1 text-sm md:text-base">{point.title}</h3>
                      <p className="text-xs md:text-sm text-gray-600">{point.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Strengths Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8 order-2 lg:order-1"
            >
              <div>
                <h1 className="text-2xl md:text-3xl font-bold mb-4 text-gray-800">
                  Our Strengths
                </h1>
                <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                  Part of a trusted network of 10 institutions including colleges in Dental, Pharmacy, Nursing, and Engineering. We provide complete infrastructure with modern facilities for holistic student development.
                </p>
              </div>

              <div className="space-y-4">
                <h2 className="text-lg md:text-xl font-bold text-gray-800">What Sets Us Apart</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {strengthPoints.slice(0, 2).map((point, index) => (
                    <div key={point.title} className="bg-white rounded-xl p-4 shadow-md">
                      <div className={`w-8 h-8 md:w-10 md:h-10 rounded-lg bg-gradient-to-br ${point.color} flex items-center justify-center mb-3`}>
                        {React.cloneElement(point.icon, { className: "w-5 h-5 md:w-6 md:h-6 text-white" })}
                      </div>
                      <h3 className="font-semibold text-gray-800 mb-1 text-sm md:text-base">{point.title}</h3>
                      <p className="text-xs md:text-sm text-gray-600">{point.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Column - Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative order-1 lg:order-2"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-slate-900 to-purple-900 p-6 md:p-8">
                <svg
                  viewBox="0 0 400 300"
                  className="w-full h-full"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Background Stars */}
                  {[
                    { cx: 177.1, cy: 43.8, r: 1.7 },
                    { cx: 340.2, cy: 240.3, r: 1.2 },
                    { cx: 157.6, cy: 249.4, r: 1.7 },
                    { cx: 43.9, cy: 128.4, r: 1.6 },
                    { cx: 357.6, cy: 267.8, r: 1.6 },
                    { cx: 233.5, cy: 146.7, r: 1.3 },
                    { cx: 68.8, cy: 0.3, r: 1.8 },
                    { cx: 71.9, cy: 50.6, r: 0.9 },
                    { cx: 331.2, cy: 255.5, r: 1.6 },
                    { cx: 352.9, cy: 248.8, r: 1.7 },
                    { cx: 287.3, cy: 120.4, r: 0.9 },
                    { cx: 297.2, cy: 279.0, r: 1.6 },
                    { cx: 180.3, cy: 294.3, r: 1.9 },
                    { cx: 307.5, cy: 198.4, r: 0.7 },
                    { cx: 252.0, cy: 263.7, r: 1.9 },
                    { cx: 26.4, cy: 192.1, r: 0.8 },
                    { cx: 199.6, cy: 108.5, r: 0.9 },
                    { cx: 263.5, cy: 295.2, r: 0.7 },
                    { cx: 191.2, cy: 42.8, r: 1.4 },
                    { cx: 293.7, cy: 39.5, r: 0.6 }
                  ].map((star, i) => (
                    <motion.circle
                      key={`star-${i}`}
                      cx={star.cx}
                      cy={star.cy}
                      r={star.r}
                      fill="white"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{
                        opacity: [0.2, 1, 0.2],
                        scale: [0.8, 1.2, 0.8]
                      }}
                      transition={{
                        duration: Math.random() * 2 + 1,
                        repeat: Infinity,
                        delay: Math.random() * 2
                      }}
                    />
                  ))}

                  {/* Trophy */}
                  <motion.g
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1 }}
                  >
                    {/* Trophy Cup */}
                    <path
                      d="M160 100 L240 100 L230 160 L170 160 Z"
                      fill="url(#trophyGradient)"
                    />
                    {/* Trophy Handles */}
                    <path
                      d="M160 110 Q130 110 130 130 Q130 150 160 150"
                      fill="none"
                      stroke="#FCD34D"
                      strokeWidth="8"
                    />
                    <path
                      d="M240 110 Q270 110 270 130 Q270 150 240 150"
                      fill="none"
                      stroke="#FCD34D"
                      strokeWidth="8"
                    />
                    {/* Trophy Base */}
                    <rect x="185" y="160" width="30" height="20" fill="#B45309" />
                    <rect x="170" y="180" width="60" height="15" rx="3" fill="#92400E" />

                    {/* Star on Trophy */}
                    <motion.path
                      d="M200 115 L205 130 L220 130 L208 140 L213 155 L200 145 L187 155 L192 140 L180 130 L195 130 Z"
                      fill="white"
                      animate={{ scale: [1, 1.1, 1], opacity: [0.8, 1, 0.8] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </motion.g>

                  {/* Sparkles around trophy */}
                  {[...Array(8)].map((_, i) => (
                    <motion.circle
                      key={`sparkle-${i}`}
                      cx={200 + Math.cos(i * 45 * Math.PI / 180) * 80}
                      cy={140 + Math.sin(i * 45 * Math.PI / 180) * 60}
                      r="3"
                      fill="#FCD34D"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{
                        scale: [0, 1, 0],
                        opacity: [0, 1, 0]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.25
                      }}
                    />
                  ))}

                  {/* Label */}
                  <motion.text
                    x="200"
                    y="250"
                    textAnchor="middle"
                    fill="white"
                    fontSize="20"
                    fontWeight="bold"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1 }}
                  >
                    Excellence
                  </motion.text>

                  {/* Gradients */}
                  <defs>
                    <linearGradient id="trophyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FCD34D" />
                      <stop offset="50%" stopColor="#F59E0B" />
                      <stop offset="100%" stopColor="#D97706" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Community Service Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-gray-800">
              Beyond Education
            </h2>
            <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto">
              Our trust actively serves the community through free dental camps, health treatments, blood donation drives, scholarships for underprivileged students, and disaster relief support.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <Heart className="w-8 h-8" />,
                title: "Health Camps",
                description: "Free dental treatments and medical support for the community.",
                color: "from-pink-400 to-red-500"
              },
              {
                icon: <GraduationCap className="w-8 h-8" />,
                title: "Scholarships",
                description: "Financial support for deserving students from humble backgrounds.",
                color: "from-blue-400 to-purple-500"
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "Social Welfare",
                description: "Disaster relief and support for the underprivileged.",
                color: "from-green-400 to-teal-500"
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center mb-4`}>
                  {React.cloneElement(item.icon, { className: "w-6 h-6 text-white" })}
                </div>
                <h3 className="font-semibold text-gray-800 mb-2 text-lg">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
