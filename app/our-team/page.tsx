'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Award,
  GraduationCap,
  Mail
} from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

interface StaffMember {
  id: number;
  name: string;
  position: string;
  department: string;
  image: string;
  bio: string;
  qualifications: string[];
  experience: string;
  specializations: string[];
  achievements: string[];
  contact: {
    email: string;
    phone: string;
    office: string;
  };
  social: {
    linkedin?: string;
    twitter?: string;
    instagram?: string;
  };
  category: 'leadership' | 'faculty' | 'administration' | 'support';
}

const staffData: StaffMember[] = [
  {
    id: 1,
    name: "Dr. Saravanan",
    position: "Principal",
    department: "Leadership",
    image: "/images/student1.webp",
    bio: "A visionary educator with over 20 years of experience in school leadership and educational innovation. Dr. Saravanan is committed to fostering academic excellence and holistic development.",
    qualifications: ["Ph.D. in Education Leadership", "M.Ed. in Educational Administration", "B.Ed. in Science Education"],
    experience: "20+ years in education leadership",
    specializations: ["Educational Leadership", "Curriculum Development", "Student Development"],
    achievements: ["Best Principal Award 2023", "Educational Innovation Award 2022", "Published 15+ research papers"],
    contact: {
      email: "principal@nvschool.edu",
      phone: "+91 98765 43210",
      office: "Principal's Office, Block A"
    },
    social: {
      linkedin: "https://linkedin.com/in/dr-saravanan",
      twitter: "https://twitter.com/dr_saravanan"
    },
    category: "leadership"
  },
  {
    id: 2,
    name: "Mrs. Senthamarai",
    position: "Vice Principal",
    department: "Leadership",
    image: "/images/student1.webp",
    bio: "Dedicated administrator with expertise in student affairs and academic coordination. Mrs. Senthamarai ensures smooth day-to-day operations and student welfare.",
    qualifications: ["M.Ed. in Educational Administration", "B.Ed. in Mathematics", "Diploma in School Management"],
    experience: "18 years in educational administration",
    specializations: ["Student Affairs", "Academic Coordination", "School Administration"],
    achievements: ["Excellence in Administration Award 2023", "Student Welfare Champion 2022"],
    contact: {
      email: "viceprincipal@nvschool.edu",
      phone: "+91 98765 43211",
      office: "Vice Principal's Office, Block A"
    },
    social: {},
    category: "leadership"
  },
  {
    id: 3,
    name: "Mr. NV Prince",
    position: "Head of Science Department",
    department: "Faculty",
    image: "/images/student1.webp",
    bio: "Passionate science educator with innovative teaching methodologies. Mr. Prince inspires students to explore the wonders of science through hands-on experiments.",
    qualifications: ["M.Sc. in Physics", "B.Ed. in Science Education", "Certificate in STEM Education"],
    experience: "15 years in science education",
    specializations: ["Physics", "Chemistry", "STEM Education", "Laboratory Management"],
    achievements: ["Best Science Teacher Award 2023", "Innovation in Teaching Award 2022", "Student Choice Award 2021"],
    contact: {
      email: "nprince@nvschool.edu",
      phone: "+91 98765 43212",
      office: "Science Lab, Block B"
    },
    social: {
      linkedin: "https://linkedin.com/in/nv-prince"
    },
    category: "faculty"
  },
  {
    id: 4,
    name: "Ms. Priya Sharma",
    position: "Head of Mathematics Department",
    department: "Faculty",
    image: "/images/student1.webp",
    bio: "Dynamic mathematics teacher who makes complex concepts accessible and engaging. Ms. Sharma believes in building strong mathematical foundations through practical applications.",
    qualifications: ["M.Sc. in Mathematics", "B.Ed. in Mathematics Education", "Certificate in Advanced Mathematics"],
    experience: "12 years in mathematics education",
    specializations: ["Advanced Mathematics", "Mathematical Modeling", "Competitive Math", "Problem Solving"],
    achievements: ["Mathematics Excellence Award 2023", "Student Achievement Award 2022", "Innovation in Math Teaching 2021"],
    contact: {
      email: "psharma@nvschool.edu",
      phone: "+91 98765 43213",
      office: "Mathematics Department, Block B"
    },
    social: {},
    category: "faculty"
  },
  {
    id: 5,
    name: "Mr. Rajesh Kumar",
    position: "Head of English Department",
    department: "Faculty",
    image: "/images/student1.webp",
    bio: "Literature enthusiast and communication expert who nurtures students' language skills and creative expression. Mr. Kumar organizes various literary events and competitions.",
    qualifications: ["M.A. in English Literature", "B.Ed. in English Education", "Certificate in Creative Writing"],
    experience: "14 years in English education",
    specializations: ["English Literature", "Creative Writing", "Communication Skills", "Public Speaking"],
    achievements: ["English Excellence Award 2023", "Literary Event Organizer Award 2022", "Creative Teaching Award 2021"],
    contact: {
      email: "rkumar@nvschool.edu",
      phone: "+91 98765 43214",
      office: "English Department, Block B"
    },
    social: {},
    category: "faculty"
  },
  {
    id: 6,
    name: "Mrs. Lakshmi Devi",
    position: "Head of Computer Science",
    department: "Faculty",
    image: "/images/student1.webp",
    bio: "Technology expert who prepares students for the digital future. Mrs. Devi introduces cutting-edge programming concepts and digital literacy skills.",
    qualifications: ["M.Tech in Computer Science", "B.Ed. in Computer Education", "Certified in Python, Java, Web Development"],
    experience: "13 years in computer education",
    specializations: ["Programming", "Web Development", "Digital Literacy", "Coding Competitions"],
    achievements: ["Computer Science Excellence Award 2023", "Digital Innovation Award 2022", "Student Project Mentor Award 2021"],
    contact: {
      email: "ldevi@nvschool.edu",
      phone: "+91 98765 43215",
      office: "Computer Lab, Block C"
    },
    social: {
      linkedin: "https://linkedin.com/in/lakshmi-devi"
    },
    category: "faculty"
  },
  {
    id: 7,
    name: "Mr. Suresh Babu",
    position: "Administrative Officer",
    department: "Administration",
    image: "/images/student1.webp",
    bio: "Efficient administrator who manages school operations, admissions, and administrative processes. Mr. Babu ensures smooth functioning of all administrative activities.",
    qualifications: ["MBA in Education Management", "B.Com in Commerce", "Diploma in Office Management"],
    experience: "16 years in educational administration",
    specializations: ["School Operations", "Admissions Management", "Financial Administration", "Staff Coordination"],
    achievements: ["Administrative Excellence Award 2023", "Best Support Staff Award 2022"],
    contact: {
      email: "sbabu@nvschool.edu",
      phone: "+91 98765 43216",
      office: "Administrative Office, Block A"
    },
    social: {},
    category: "administration"
  },
  {
    id: 8,
    name: "Mrs. Geetha Rani",
    position: "Librarian",
    department: "Support",
    image: "/images/student1.webp",
    bio: "Knowledge curator who manages the school's extensive library collection and promotes reading culture among students. Mrs. Rani organizes reading programs and literary events.",
    qualifications: ["M.Lib in Library Science", "B.A. in Literature", "Certificate in Digital Library Management"],
    experience: "11 years in library management",
    specializations: ["Library Management", "Reading Programs", "Digital Resources", "Literary Events"],
    achievements: ["Library Excellence Award 2023", "Reading Promotion Award 2022", "Best Support Staff 2021"],
    contact: {
      email: "grani@nvschool.edu",
      phone: "+91 98765 43217",
      office: "Library, Block D"
    },
    social: {},
    category: "support"
  }
];

const OurTeamPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 pt-0 md:pt-16 lg:pt-20">
      <Header />
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-indigo-700 via-sky-600 to-cyan-500 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Meet Our Team
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Dedicated educators, administrators, and support staff committed to nurturing excellence in education
            </p>
          </motion.div>
        </div>
        
        {/* Floating Elements */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute top-20 left-10 text-white opacity-20"
        >
          <Users size={40} />
        </motion.div>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-32 right-20 text-white opacity-20"
        >
          <Award size={35} />
        </motion.div>
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 3.5, repeat: Infinity }}
          className="absolute bottom-20 left-20 text-white opacity-20"
        >
          <GraduationCap size={45} />
        </motion.div>
      </section>

      {/* Staff Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            {staffData.map((staff, index) => (
              <motion.div
                key={staff.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="cursor-default"
              >
                {/* Image Card with hover overlay (name, qualification, school) */}
                <div className="relative h-96 w-full bg-white rounded-2xl shadow-lg overflow-hidden group">
                  <img
                    src={staff.image}
                    alt={staff.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center text-white px-4">
                      <h4 className="text-xl font-bold mb-1">{staff.name}</h4>
                      <p className="text-sm mb-1">{staff.qualifications[0]}</p>
                      <p className="text-xs text-blue-100">NV School</p>
                    </div>
                    <a
                      href={`mailto:${staff.contact.email}`}
                      className="absolute bottom-4 right-4 p-3 rounded-full bg-white text-indigo-600 hover:bg-indigo-50 transition-colors"
                      aria-label={`Email ${staff.name}`}
                    >
                      <Mail size={18} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default OurTeamPage;
