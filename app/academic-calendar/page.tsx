'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';



interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  isWeekend: boolean;
  events: CalendarEvent[];
  isHoliday: boolean;
}

// Types for calendar events with image support
interface CalendarEvent {
  id: string;
  title: string;
  type: 'holiday' | 'event' | 'exam' | 'break';
  description?: string;
  image?: string;
  emoji?: string;
}

// Sample academic calendar data for 2024-2025 with images and enhanced emojis
const academicEvents: Record<string, CalendarEvent[]> = {
  // 2024 Events
  '2024-01-01': [{ 
    id: '1', 
    title: 'New Year', 
    type: 'holiday', 
    description: 'Public Holiday - School Closed',
    image: '/images/holidays/new-year.jpg',
    emoji: '🎊'
  }],
  '2024-01-26': [{ 
    id: '2', 
    title: 'Republic Day', 
    type: 'holiday', 
    description: 'National Holiday - Flag Hoisting Ceremony',
    image: '/images/holidays/republic-day.jpg',
    emoji: '🇮🇳'
  }],
  '2024-02-14': [{ 
    id: '3', 
    title: 'Valentine\'s Day Celebration', 
    type: 'event', 
    description: 'School celebration event',
    image: '/images/events/valentines-day.jpg',
    emoji: '💕'
  }],
  '2024-03-08': [{ 
    id: '4', 
    title: 'Women\'s Day', 
    type: 'event', 
    description: 'Special assembly and celebrations',
    image: '/images/events/womens-day.jpg',
    emoji: '👩‍🎓'
  }],
  '2024-03-15': [{ 
    id: '5', 
    title: 'Annual Exams Begin', 
    type: 'exam', 
    description: 'Final examinations start for all classes',
    image: '/images/events/exam.jpg',
    emoji: '📚'
  }],
  '2024-03-25': [{ 
    id: '6', 
    title: 'Annual Exams End', 
    type: 'exam', 
    description: 'Final examinations conclude',
    image: '/images/events/exam-end.jpg',
    emoji: '🎯'
  }],
  '2024-04-01': [{ 
    id: '7', 
    title: 'Summer Break Begins', 
    type: 'break', 
    description: 'Summer vacation starts - School closed',
    image: '/images/holidays/summer-break.jpg',
    emoji: '☀️'
  }],
  '2024-04-13': [{ 
    id: '8', 
    title: 'Tamil New Year', 
    type: 'holiday', 
    description: 'Regional Holiday',
    image: '/images/holidays/tamil-new-year.jpg',
    emoji: '🌺'
  }],
  '2024-05-01': [{ 
    id: '9', 
    title: 'Labour Day', 
    type: 'holiday', 
    description: 'Public Holiday',
    image: '/images/holidays/labour-day.jpg',
    emoji: '⚒️'
  }],
  '2024-06-01': [{ 
    id: '10', 
    title: 'New Academic Year', 
    type: 'event', 
    description: 'School reopens for new session 2024-25',
    image: '/images/events/new-academic-year.jpg',
    emoji: '🎓'
  }],
  '2024-06-15': [{ 
    id: '11', 
    title: 'Admission Process', 
    type: 'event', 
    description: 'New student admissions',
    image: '/images/events/admission.jpg',
    emoji: '📝'
  }],
  '2024-08-15': [{ 
    id: '12', 
    title: 'Independence Day', 
    type: 'holiday', 
    description: 'National Holiday - Flag Hoisting',
    image: '/images/holidays/independence-day.jpg',
    emoji: '🏁'
  }],
  '2024-09-05': [{ 
    id: '13', 
    title: 'Teachers\' Day', 
    type: 'event', 
    description: 'Special celebration for teachers',
    image: '/images/events/teachers-day.jpg',
    emoji: '👨‍🏫'
  }],
  '2024-09-15': [{ 
    id: '14', 
    title: 'First Term Exams', 
    type: 'exam', 
    description: 'First terminal examinations',
    image: '/images/events/first-term-exam.jpg',
    emoji: '📖'
  }],
  '2024-10-02': [{ 
    id: '15', 
    title: 'Gandhi Jayanti', 
    type: 'holiday', 
    description: 'National Holiday',
    image: '/images/holidays/gandhi-jayanti.jpg',
    emoji: '🕊️'
  }],
  '2024-10-15': [{ 
    id: '16', 
    title: 'Dussehra', 
    type: 'holiday', 
    description: 'Festival Holiday - 3 days',
    image: '/images/holidays/dussehra.jpg',
    emoji: '🏹'
  }],
  '2024-11-01': [{ 
    id: '17', 
    title: 'Diwali', 
    type: 'holiday', 
    description: 'Festival Holiday - 2 days',
    image: '/images/holidays/diwali.jpg',
    emoji: '🪔'
  }],
  '2024-11-14': [{ 
    id: '18', 
    title: 'Children\'s Day', 
    type: 'event', 
    description: 'Special programs for students',
    image: '/images/events/childrens-day.jpg',
    emoji: '🧒'
  }],
  '2024-12-15': [{ 
    id: '19', 
    title: 'Second Term Exams', 
    type: 'exam', 
    description: 'Second terminal examinations',
    image: '/images/events/second-term-exam.jpg',
    emoji: '📊'
  }],
  '2024-12-25': [{ 
    id: '20', 
    title: 'Christmas', 
    type: 'holiday', 
    description: 'Public Holiday',
    image: '/images/holidays/christmas.jpg',
    emoji: '🎄'
  }],
  '2024-12-31': [{ 
    id: '21', 
    title: 'Winter Break Begins', 
    type: 'break', 
    description: 'Winter vacation starts',
    image: '/images/holidays/winter-break.jpg',
    emoji: '❄️'
  }],
  
  // 2025 Events
  '2025-01-01': [{ 
    id: '22', 
    title: 'New Year', 
    type: 'holiday', 
    description: 'Public Holiday',
    image: '/images/holidays/new-year.jpg',
    emoji: '🎊'
  }],
  '2025-01-15': [{ 
    id: '23', 
    title: 'School Reopens', 
    type: 'event', 
    description: 'Classes resume after winter break',
    image: '/images/events/school-reopens.jpg',
    emoji: '🏫'
  }],
  '2025-01-26': [{ 
    id: '24', 
    title: 'Republic Day', 
    type: 'holiday', 
    description: 'National Holiday',
    image: '/images/holidays/republic-day.jpg',
    emoji: '🇮🇳'
  }],
  '2025-02-14': [{ 
    id: '25', 
    title: 'Valentine\'s Day', 
    type: 'event', 
    description: 'Love and friendship celebration',
    image: '/images/events/valentines-day.jpg',
    emoji: '💕'
  }],
  '2025-03-01': [{ 
    id: '26', 
    title: 'Annual Sports Day', 
    type: 'event', 
    description: 'School sports competition',
    image: '/images/events/sports-day.jpg',
    emoji: '🏆'
  }],
  '2025-03-08': [{ 
    id: '27', 
    title: 'Women\'s Day', 
    type: 'event', 
    description: 'Women empowerment programs',
    image: '/images/events/womens-day.jpg',
    emoji: '👩‍🎓'
  }],
  '2025-03-15': [{ 
    id: '28', 
    title: 'Final Exams Begin', 
    type: 'exam', 
    description: 'Annual final examinations',
    image: '/images/events/final-exam.jpg',
    emoji: '📚'
  }],
  '2025-03-30': [{ 
    id: '29', 
    title: 'Results Declaration', 
    type: 'event', 
    description: 'Annual results announced',
    image: '/images/events/results.jpg',
    emoji: '🎉'
  }],
  '2025-04-01': [{ 
    id: '30', 
    title: 'Summer Break', 
    type: 'break', 
    description: 'Summer vacation 2025',
    image: '/images/holidays/summer-break.jpg',
    emoji: '☀️'
  }],
};

export default function AcademicCalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewDate, setViewDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<'monthly' | 'yearly'>('monthly');
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [showTooltip, setShowTooltip] = useState<{ 
    show: boolean; 
    x: number; 
    y: number; 
    event: CalendarEvent | null 
  }>({ show: false, x: 0, y: 0, event: null });
  const [isClient, setIsClient] = useState(false);
  const [timeKey, setTimeKey] = useState(0); // For animation key
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update time every second
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now);
      setCurrentDate(now);
      setTimeKey(prev => prev + 1); // Trigger animation on time change
    };

    // Update immediately
    updateTime();
    
    // Set up interval to update every second
    const timer = setInterval(updateTime, 1000);

    return () => clearInterval(timer);
  }, []);

  // Handle hydration
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Generate calendar days for a specific month
  const generateCalendarDays = (year: number, month: number): CalendarDay[] => {
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const firstDayOfWeek = firstDay.getDay();
    const daysInMonth = lastDay.getDate();
    
    const days: CalendarDay[] = [];

    // Add days from previous month
    const prevMonth = new Date(year, month - 1, 0);
    for (let i = firstDayOfWeek - 1; i >= 0; i--) {
      const date = new Date(year, month - 1, prevMonth.getDate() - i);
      days.push(createCalendarDay(date, false));
    }

    // Add days of current month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      days.push(createCalendarDay(date, true));
    }

    // Add days from next month to complete the grid
    const remainingDays = 42 - days.length;
    for (let day = 1; day <= remainingDays; day++) {
      const date = new Date(year, month + 1, day);
      days.push(createCalendarDay(date, false));
    }

    return days;
  };

  const createCalendarDay = (date: Date, isCurrentMonth: boolean): CalendarDay => {
    const dateKey = date.toISOString().split('T')[0];
    const events = academicEvents[dateKey] || [];
    const isToday = isClient && date.toDateString() === currentDate.toDateString();
    const isWeekend = date.getDay() === 0 || date.getDay() === 6;
    const isHoliday = events.some(event => event.type === 'holiday');

    return {
      date,
      isCurrentMonth,
      isToday,
      isWeekend,
      events,
      isHoliday
    };
  };

  // Calculate working days and holidays for current month
  const calculateMonthStats = (year: number, month: number) => {
    const days = generateCalendarDays(year, month);
    const currentMonthDays = days.filter(day => day.isCurrentMonth);
    
    const workingDays = currentMonthDays.filter(day => 
      !day.isWeekend && !day.isHoliday
    ).length;
    
    const holidays = currentMonthDays.filter(day => day.isHoliday).length;
    const weekends = currentMonthDays.filter(day => day.isWeekend).length;
    const events = currentMonthDays.filter(day => 
      day.events.some(event => event.type === 'event')
    ).length;
    
    return { workingDays, holidays, weekends, events, totalDays: currentMonthDays.length };
  };

  const monthStats = calculateMonthStats(viewDate.getFullYear(), viewDate.getMonth());

  // Event type styling
  const getEventTypeStyle = (type: string) => {
    switch (type) {
      case 'holiday':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'event':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'exam':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'break':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getEventIcon = (event: CalendarEvent) => {
    return event.emoji || (() => {
      switch (event.type) {
        case 'holiday':
          return '🏖️';
        case 'event':
          return '🎉';
        case 'exam':
          return '📝';
        case 'break':
          return '🌴';
        default:
          return '📅';
      }
    })();
  };

  const getEventImage = (event: CalendarEvent) => {
    return event.image || `/images/default-${event.type}.jpg`;
  };

  const getDayStyle = (day: CalendarDay) => {
    let baseStyle = 'h-32 border border-gray-200 p-2 cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-105 relative overflow-hidden rounded-lg';
    
    if (!day.isCurrentMonth) {
      baseStyle += ' bg-gray-50 text-gray-400';
    } else if (day.isToday) {
      baseStyle += ' bg-gradient-to-br from-blue-50 to-blue-100 border-blue-300 ring-2 ring-blue-200 shadow-md';
    } else if (day.isHoliday) {
      baseStyle += ' bg-gradient-to-br from-red-100 to-red-200 border-red-300 ring-2 ring-red-200 shadow-lg';
    } else if (day.isWeekend) {
      baseStyle += ' bg-gradient-to-br from-gray-50 to-gray-100';
    } else {
      baseStyle += ' bg-white hover:bg-gray-50';
    }
    
    return baseStyle;
  };

  const handlePrint = () => {
    const printStyles = `
      <style>
        @media print {
          body * { visibility: hidden; }
          .calendar-container, .calendar-container * { visibility: visible; }
          .calendar-container { position: absolute; left: 0; top: 0; width: 100%; }
          .no-print { display: none !important; }
        }
      </style>
    `;
    
    const originalContents = document.body.innerHTML;
    const calendarElement = document.querySelector('.calendar-container');
    
    if (calendarElement) {
      document.head.insertAdjacentHTML('beforeend', printStyles);
      window.print();
    }
  };

  const handleExportPDF = () => {
    alert('PDF export feature would integrate with libraries like jsPDF or Puppeteer for server-side generation. This would create a downloadable PDF with the current calendar view.');
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const weekDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const weekDaysShort = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const calendarDays = generateCalendarDays(viewDate.getFullYear(), viewDate.getMonth());

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#FDF9F3] to-[#E8F5E9] pt-16">
      <Header />
      <br /><br /><br /><br />
      
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl calendar-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-green-900 mb-4">📅 Academic Calendar</h1>
          <p className="text-lg text-gray-600">Stay updated with important dates and events throughout the academic year</p>
        </motion.div>

        {/* Live Clock and Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-2xl shadow-xl p-4 md:p-6 mb-8"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
            {/* Live Analog Clock */}
            <div className="text-center lg:col-span-1">
              <motion.h3 
                className="text-lg font-semibold text-gray-700 mb-3"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                🕐 Current Time
              </motion.h3>
              
              {/* Analog Clock */}
              <div className="flex flex-col items-center">
                <motion.div 
                  className="relative w-32 h-32 md:w-40 md:h-40"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  <svg 
                    width="100%" 
                    height="100%" 
                    viewBox="0 0 200 200" 
                    className="drop-shadow-lg"
                  >
                    {/* Outer Circle */}
                    <circle
                      cx="100"
                      cy="100"
                      r="98"
                      fill="white"
                      stroke="#374151"
                      strokeWidth="4"
                      className="filter drop-shadow-md"
                    />
                    
                    {/* Inner Circle */}
                    <circle
                      cx="100"
                      cy="100"
                      r="92"
                      fill="white"
                      stroke="#E5E7EB"
                      strokeWidth="1"
                    />

                    {/* Hour Markers */}
                    {Array.from({ length: 12 }, (_, i) => {
                      const angle = (i * 30) - 90;
                      const isMainHour = i % 3 === 0;
                      const innerRadius = isMainHour ? 75 : 82;
                      const outerRadius = 90;
                      
                      const x1 = 100 + innerRadius * Math.cos(angle * Math.PI / 180);
                      const y1 = 100 + innerRadius * Math.sin(angle * Math.PI / 180);
                      const x2 = 100 + outerRadius * Math.cos(angle * Math.PI / 180);
                      const y2 = 100 + outerRadius * Math.sin(angle * Math.PI / 180);
                      
                      return (
                        <line
                          key={i}
                          x1={x1}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          stroke="#374151"
                          strokeWidth={isMainHour ? "2" : "1"}
                          className="opacity-70"
                        />
                      );
                    })}

                    {/* Minute Markers */}
                    {Array.from({ length: 60 }, (_, i) => {
                      if (i % 5 !== 0) { // Skip hour positions
                        const angle = (i * 6) - 90;
                        const innerRadius = 87;
                        const outerRadius = 90;
                        
                        const x1 = 100 + innerRadius * Math.cos(angle * Math.PI / 180);
                        const y1 = 100 + innerRadius * Math.sin(angle * Math.PI / 180);
                        const x2 = 100 + outerRadius * Math.cos(angle * Math.PI / 180);
                        const y2 = 100 + outerRadius * Math.sin(angle * Math.PI / 180);
                        
                        return (
                          <line
                            key={`min-${i}`}
                            x1={x1}
                            y1={y1}
                            x2={x2}
                            y2={y2}
                            stroke="#9CA3AF"
                            strokeWidth="0.5"
                            className="opacity-50"
                          />
                        );
                      }
                      return null;
                    })}

                    {/* Hour Numbers */}
                    {Array.from({ length: 12 }, (_, i) => {
                      const hour = i === 0 ? 12 : i;
                      const angle = (i * 30) - 90;
                      const radius = 65;
                      
                      const x = 100 + radius * Math.cos(angle * Math.PI / 180);
                      const y = 100 + radius * Math.sin(angle * Math.PI / 180);
                      
                      return (
                        <text
                          key={hour}
                          x={x}
                          y={y}
                          textAnchor="middle"
                          dominantBaseline="central"
                          className="fill-gray-800 text-sm font-bold"
                          style={{ fontSize: '14px' }}
                        >
                          {hour}
                        </text>
                      );
                    })}

                    {/* Clock Hands */}
                    {isClient && (
                      <>
                        {/* Hour Hand */}
                        <motion.line
                          x1="100"
                          y1="100"
                          x2="100"
                          y2="50"
                          stroke="#374151"
                          strokeWidth="6"
                          strokeLinecap="round"
                          initial={{ rotate: 0 }}
                          animate={{ 
                            rotate: (currentDate.getHours() % 12) * 30 + (currentDate.getMinutes() * 0.5)
                          }}
                          transition={{ duration: 0.5, ease: "easeOut" }}
                          style={{ originX: "100px", originY: "100px" }}
                        />

                        {/* Minute Hand */}
                        <motion.line
                          x1="100"
                          y1="100"
                          x2="100"
                          y2="25"
                          stroke="#374151"
                          strokeWidth="4"
                          strokeLinecap="round"
                          initial={{ rotate: 0 }}
                          animate={{ 
                            rotate: currentDate.getMinutes() * 6 + (currentDate.getSeconds() * 0.1)
                          }}
                          transition={{ duration: 0.5, ease: "easeOut" }}
                          style={{ originX: "100px", originY: "100px" }}
                        />

                        {/* Second Hand */}
                        <motion.line
                          x1="100"
                          y1="100"
                          x2="100"
                          y2="20"
                          stroke="#EF4444"
                          strokeWidth="2"
                          strokeLinecap="round"
                          initial={{ rotate: 0 }}
                          animate={{ rotate: currentDate.getSeconds() * 6 }}
                          transition={{ duration: 0.1, ease: "easeOut" }}
                          style={{ originX: "100px", originY: "100px" }}
                        />
                      </>
                    )}

                    {/* Center Logo Background */}
                    <circle
                      cx="100"
                      cy="100"
                      r="22"
                      fill="white"
                      stroke="#10B981"
                      strokeWidth="2"
                      className="drop-shadow-md"
                    />
                    
                    {/* JKKN School Logo */}
                    <image
                      x="78"
                      y="78"
                      width="44"
                      height="44"
                      href="/images/jkkn-logo.png"
                      className="opacity-100"
                      onError={(e) => {
                        // Fallback to nvlogo.png if JKKN logo fails
                        e.currentTarget.href.baseVal = '/images/nvlogo.png';
                        e.currentTarget.setAttribute('width', '38');
                        e.currentTarget.setAttribute('height', '38');
                        e.currentTarget.setAttribute('x', '81');
                        e.currentTarget.setAttribute('y', '81');
                      }}
                    />
                    
                    {/* Fallback JKKN text if both logos fail */}
                    <text
                      x="100"
                      y="105"
                      textAnchor="middle"
                      dominantBaseline="central"
                      className="fill-green-600 text-sm font-bold"
                      style={{ fontSize: '12px', display: 'none' }}
                      id="fallback-text"
                    >
                      JKKN
                    </text>

                    {/* Center Hub/Dot */}
                    <circle
                      cx="100"
                      cy="100"
                      r="4"
                      fill="#374151"
                      className="drop-shadow-sm"
                    />
                  </svg>
                </motion.div>


              </div>
            </div>

            {/* Month Stats */}
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">💼 Working Days</h3>
              <div className="text-2xl md:text-3xl font-bold text-blue-600 bg-blue-50 rounded-lg p-2">
                {monthStats.workingDays}
              </div>
              <div className="text-sm text-gray-500">This Month</div>
            </div>

            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">🏖️ Holidays</h3>
              <div className="text-2xl md:text-3xl font-bold text-red-600 bg-red-50 rounded-lg p-2">
                {monthStats.holidays}
              </div>
              <div className="text-sm text-gray-500">This Month</div>
            </div>

            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">🎉 Events</h3>
              <div className="text-2xl md:text-3xl font-bold text-purple-600 bg-purple-50 rounded-lg p-2">
                {monthStats.events}
              </div>
              <div className="text-sm text-gray-500">This Month</div>
            </div>

            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">📊 Total Days</h3>
              <div className="text-2xl md:text-3xl font-bold text-gray-600 bg-gray-50 rounded-lg p-2">
                {monthStats.totalDays}
              </div>
              <div className="text-sm text-gray-500">In {monthNames[viewDate.getMonth()]}</div>
            </div>
          </div>
        </motion.div>

        {/* Controls Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-white rounded-2xl shadow-xl p-4 md:p-6 mb-8"
        >
          <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
            {/* View Mode Toggle */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('monthly')}
                className={`px-4 py-2 rounded-md transition-all duration-200 font-medium ${
                  viewMode === 'monthly'
                    ? 'bg-green-600 text-white shadow-md transform scale-105'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-200'
                }`}
              >
                📅 Monthly View
              </button>
              <button
                onClick={() => setViewMode('yearly')}
                className={`px-4 py-2 rounded-md transition-all duration-200 font-medium ${
                  viewMode === 'yearly'
                    ? 'bg-green-600 text-white shadow-md transform scale-105'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-200'
                }`}
              >
                📊 Yearly View
              </button>
            </div>

            {/* Navigation Controls */}
            {viewMode === 'monthly' && (
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1))}
                  className="p-3 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors hover:scale-110 transform"
                  title="Previous Month"
                >
                  ⬅️
                </button>
                <h2 className="text-xl font-semibold text-gray-800 min-w-48 text-center">
                  {monthNames[viewDate.getMonth()]} {viewDate.getFullYear()}
                </h2>
                <button
                  onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1))}
                  className="p-3 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors hover:scale-110 transform"
                  title="Next Month"
                >
                  ➡️
                </button>
              </div>
            )}

            {viewMode === 'yearly' && (
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setViewDate(new Date(viewDate.getFullYear() - 1, viewDate.getMonth()))}
                  className="p-3 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors hover:scale-110 transform"
                  title="Previous Year"
                >
                  ⬅️
                </button>
                <h2 className="text-xl font-semibold text-gray-800 min-w-32 text-center">
                  {viewDate.getFullYear()}
                </h2>
                <button
                  onClick={() => setViewDate(new Date(viewDate.getFullYear() + 1, viewDate.getMonth()))}
                  className="p-3 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors hover:scale-110 transform"
                  title="Next Year"
                >
                  ➡️
                </button>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-2 no-print">
              <button
                onClick={handlePrint}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors transform hover:scale-105 shadow-md"
                title="Print Calendar"
              >
                🖨️ Print
              </button>
              <button
                onClick={handleExportPDF}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors transform hover:scale-105 shadow-md"
                title="Export as PDF"
              >
                📄 Export PDF
              </button>
            </div>
          </div>
        </motion.div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white rounded-2xl shadow-xl p-4 md:p-6 mb-8"
        >
          <h3 className="text-lg font-semibold text-gray-700 mb-4">🏷️ Legend</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-red-50 border border-red-200">
              <div className="w-4 h-4 bg-red-100 border border-red-200 rounded flex items-center justify-center">
                🏖️
              </div>
              <span className="text-sm font-medium text-red-800">Holidays</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-blue-50 border border-blue-200">
              <div className="w-4 h-4 bg-blue-100 border border-blue-200 rounded flex items-center justify-center">
                🎉
              </div>
              <span className="text-sm font-medium text-blue-800">Events</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-yellow-50 border border-yellow-200">
              <div className="w-4 h-4 bg-yellow-100 border border-yellow-200 rounded flex items-center justify-center">
                📝
              </div>
              <span className="text-sm font-medium text-yellow-800">Exams</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-purple-50 border border-purple-200">
              <div className="w-4 h-4 bg-purple-100 border border-purple-200 rounded flex items-center justify-center">
                🌴
              </div>
              <span className="text-sm font-medium text-purple-800">Breaks</span>
            </div>
          </div>
        </motion.div>

        {/* Monthly Events Summary */}
        {viewMode === 'monthly' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-white rounded-2xl shadow-xl p-4 md:p-6 mb-8"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
              <h3 className="text-xl font-bold text-gray-800">
                📅 {monthNames[viewDate.getMonth()]} {viewDate.getFullYear()} - Special Events & Holidays
              </h3>
              
              {/* Holiday Quick Navigation */}
              <div className="flex flex-wrap gap-2">
                <span className="text-sm text-gray-600 mr-2">Quick jump to holidays:</span>
                {[0, 1, 2, 3, 7, 9, 11].map(monthIndex => {
                  const monthHolidays = Object.keys(academicEvents).filter(dateKey => {
                    const date = new Date(dateKey);
                    return date.getFullYear() === viewDate.getFullYear() && 
                           date.getMonth() === monthIndex &&
                           academicEvents[dateKey].some(event => event.type === 'holiday');
                  }).length;
                  
                  return monthHolidays > 0 ? (
                    <button
                      key={monthIndex}
                      onClick={() => setViewDate(new Date(viewDate.getFullYear(), monthIndex))}
                      className={`px-2 py-1 text-xs rounded-lg transition-colors ${
                        viewDate.getMonth() === monthIndex
                          ? 'bg-red-600 text-white'
                          : 'bg-red-100 text-red-700 hover:bg-red-200'
                      }`}
                      title={`${monthHolidays} holiday(s) in ${monthNames[monthIndex]}`}
                    >
                      {monthNames[monthIndex].substring(0, 3)} ({monthHolidays})
                    </button>
                  ) : null;
                })}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Holidays */}
              <div className="bg-red-50 rounded-lg p-4 border border-red-200">
                <h4 className="font-semibold text-red-800 mb-3 flex items-center gap-2">
                  🏖️ Holidays ({monthStats.holidays})
                </h4>
                <div className="space-y-2">
                  {calendarDays
                    .filter(day => day.isCurrentMonth && day.isHoliday)
                    .map(day => day.events.filter(event => event.type === 'holiday'))
                    .flat()
                    .map(event => (
                      <div key={event.id} className="text-sm flex items-center gap-2 p-2 rounded-lg hover:bg-red-100 transition-colors cursor-pointer"
                           onClick={() => setSelectedEvent(event)}>
                        {event.image && (
                          <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-red-200 flex-shrink-0">
                            <img 
                              src={getEventImage(event)} 
                              alt={event.title}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                              }}
                            />
                          </div>
                        )}
                        <div className="flex-1">
                          <div className="font-medium text-red-700 flex items-center gap-1">
                            <span>{getEventIcon(event)}</span>
                            {event.title}
                          </div>
                          <div className="text-red-600 text-xs">
                            {calendarDays.find(day => day.events.some(e => e.id === event.id))?.date.getDate()}{' '}
                            {monthNames[viewDate.getMonth()].substring(0, 3)}
                          </div>
                        </div>
                      </div>
                    ))}
                  {monthStats.holidays === 0 && (
                    <div className="text-red-600 text-sm italic">No holidays this month</div>
                  )}
                </div>
              </div>

              {/* Events */}
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-3 flex items-center gap-2">
                  🎉 Events ({monthStats.events})
                </h4>
                <div className="space-y-2">
                  {calendarDays
                    .filter(day => day.isCurrentMonth && day.events.some(event => event.type === 'event'))
                    .map(day => day.events.filter(event => event.type === 'event'))
                    .flat()
                    .map(event => (
                      <div key={event.id} className="text-sm">
                        <div className="font-medium text-blue-700">{event.title}</div>
                        <div className="text-blue-600 text-xs">
                          {calendarDays.find(day => day.events.some(e => e.id === event.id))?.date.getDate()}{' '}
                          {monthNames[viewDate.getMonth()].substring(0, 3)}
                        </div>
                      </div>
                    ))}
                  {monthStats.events === 0 && (
                    <div className="text-blue-600 text-sm italic">No events this month</div>
                  )}
                </div>
              </div>

              {/* Exams */}
              <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
                <h4 className="font-semibold text-yellow-800 mb-3 flex items-center gap-2">
                  📝 Exams
                </h4>
                <div className="space-y-2">
                  {calendarDays
                    .filter(day => day.isCurrentMonth && day.events.some(event => event.type === 'exam'))
                    .map(day => day.events.filter(event => event.type === 'exam'))
                    .flat()
                    .map(event => (
                      <div key={event.id} className="text-sm">
                        <div className="font-medium text-yellow-700">{event.title}</div>
                        <div className="text-yellow-600 text-xs">
                          {calendarDays.find(day => day.events.some(e => e.id === event.id))?.date.getDate()}{' '}
                          {monthNames[viewDate.getMonth()].substring(0, 3)}
                        </div>
                      </div>
                    ))}
                  {!calendarDays.some(day => day.isCurrentMonth && day.events.some(event => event.type === 'exam')) && (
                    <div className="text-yellow-600 text-sm italic">No exams this month</div>
                  )}
                </div>
              </div>

              {/* Breaks */}
              <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                <h4 className="font-semibold text-purple-800 mb-3 flex items-center gap-2">
                  🌴 Breaks
                </h4>
                <div className="space-y-2">
                  {calendarDays
                    .filter(day => day.isCurrentMonth && day.events.some(event => event.type === 'break'))
                    .map(day => day.events.filter(event => event.type === 'break'))
                    .flat()
                    .map(event => (
                      <div key={event.id} className="text-sm">
                        <div className="font-medium text-purple-700">{event.title}</div>
                        <div className="text-purple-600 text-xs">
                          {calendarDays.find(day => day.events.some(e => e.id === event.id))?.date.getDate()}{' '}
                          {monthNames[viewDate.getMonth()].substring(0, 3)}
                        </div>
                      </div>
                    ))}
                  {!calendarDays.some(day => day.isCurrentMonth && day.events.some(event => event.type === 'break')) && (
                    <div className="text-purple-600 text-sm italic">No breaks this month</div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Calendar Views */}
        <AnimatePresence mode="wait">
          {viewMode === 'monthly' ? (
            <motion.div
              key="monthly"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl shadow-xl overflow-hidden"
            >
              {/* Calendar Header */}
              <div className="grid grid-cols-7 bg-gradient-to-r from-green-600 to-green-700 text-white">
                {weekDaysShort.map((day, index) => (
                  <div key={day} className="p-3 md:p-4 text-center font-semibold border-r border-green-500 last:border-r-0">
                    <div className="hidden md:block">{weekDays[index]}</div>
                    <div className="md:hidden">{day}</div>
                  </div>
                ))}
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-1 p-1 bg-gray-100">
                {calendarDays.map((day, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.01 }}
                    className={getDayStyle(day)}
                    onMouseEnter={(e) => {
                      if (day.events.length > 0) {
                        const rect = e.currentTarget.getBoundingClientRect();
                        setShowTooltip({
                          show: true,
                          x: rect.left + rect.width / 2,
                          y: rect.top - 10,
                          event: day.events[0]
                        });
                      }
                    }}
                    onMouseLeave={() => setShowTooltip({ show: false, x: 0, y: 0, event: null })}
                    onClick={() => {
                      if (day.events.length > 0) {
                        setSelectedEvent(day.events[0]);
                      }
                    }}
                  >
                    {/* Holiday Corner Banner */}
                    {day.isHoliday && (
                      <div className="absolute top-0 right-0 w-0 h-0 border-l-[20px] border-l-transparent border-t-[20px] border-t-red-500">
                        <span className="absolute -top-4 -right-3 text-white text-xs rotate-45 transform">🏖️</span>
                      </div>
                    )}
                    
                    <div className={`font-bold mb-1 flex items-center justify-between ${day.isToday ? 'text-blue-700' : day.isCurrentMonth ? 'text-gray-800' : 'text-gray-400'}`}>
                      <span className={day.isHoliday ? 'text-red-700' : ''}>{day.date.getDate()}</span>
                      <div className="flex items-center gap-1">
                        {day.isToday && <span className="text-blue-500">⭐</span>}
                        {day.isHoliday && <span className="text-red-600 text-sm">HOLIDAY</span>}
                        {day.events.some(e => e.type === 'exam') && <span className="text-yellow-500">📝</span>}
                      </div>
                    </div>
                    <div className="space-y-1">
                      {day.events.slice(0, day.isHoliday ? 3 : 2).map((event) => (
                        <div
                          key={event.id}
                          className={`text-xs px-1 py-0.5 rounded border ${getEventTypeStyle(event.type)} flex items-center gap-1 font-medium ${
                            event.type === 'holiday' ? 'font-bold shadow-sm relative' : ''
                          }`}
                          title={event.description || event.title}
                        >
                          {/* Event Image for holidays */}
                          {event.type === 'holiday' && event.image && (
                            <div className="w-4 h-4 rounded-full overflow-hidden border">
                              <img 
                                src={getEventImage(event)} 
                                alt={event.title}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  e.currentTarget.style.display = 'none';
                                }}
                              />
                            </div>
                          )}
                          <span>{getEventIcon(event)}</span>
                          <span className="truncate">
                            {event.type === 'holiday' 
                              ? event.title.length > 8 ? `${event.title.substring(0, 6)}...` : event.title
                              : event.title.length > 8 ? `${event.title.substring(0, 6)}...` : event.title
                            }
                          </span>
                        </div>
                      ))}
                      {day.events.length > (day.isHoliday ? 3 : 2) && (
                        <div className="text-xs text-gray-500 font-medium bg-gray-100 rounded px-1 py-0.5">
                          +{day.events.length - (day.isHoliday ? 3 : 2)} more
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="yearly"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl shadow-xl p-4 md:p-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {Array.from({ length: 12 }, (_, monthIndex) => {
                  const monthDays = generateCalendarDays(viewDate.getFullYear(), monthIndex);
                  const monthWorkingDays = monthDays.filter(day => 
                    day.isCurrentMonth && !day.isWeekend && !day.isHoliday
                  ).length;
                  const monthHolidays = monthDays.filter(day => 
                    day.isCurrentMonth && day.isHoliday
                  ).length;
                  
                  return (
                    <motion.div 
                      key={monthIndex}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: monthIndex * 0.1 }}
                      className="border-2 border-gray-200 rounded-xl p-4 hover:shadow-lg hover:border-green-300 transition-all duration-300 cursor-pointer transform hover:scale-105"
                      onClick={() => {
                        setViewDate(new Date(viewDate.getFullYear(), monthIndex));
                        setViewMode('monthly');
                      }}
                    >
                      <h3 className="font-bold text-center mb-3 text-gray-700 text-lg">
                        {monthNames[monthIndex]}
                      </h3>
                      <div className="grid grid-cols-7 gap-1 text-xs mb-3">
                        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, dayIndex) => (
                          <div key={`${monthIndex}-header-${dayIndex}`} className="text-center font-bold text-gray-600 p-1">
                            {day}
                          </div>
                        ))}
                        {monthDays.map((day, dayIndex) => (
                          <div
                            key={dayIndex}
                            className={`text-center p-1 text-xs rounded transition-colors ${
                              day.isCurrentMonth
                                ? day.isToday
                                  ? 'bg-blue-200 text-blue-800 font-bold'
                                  : day.isHoliday
                                  ? 'bg-red-100 text-red-600 font-semibold'
                                  : day.events.length > 0
                                  ? 'bg-green-100 text-green-600'
                                  : day.isWeekend
                                  ? 'text-gray-400'
                                  : 'text-gray-700 hover:bg-gray-100'
                                : 'text-gray-300'
                            }`}
                          >
                            {day.date.getDate()}
                          </div>
                        ))}
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="text-center p-2 bg-blue-50 rounded">
                          <div className="font-bold text-blue-600">{monthWorkingDays}</div>
                          <div className="text-blue-500">Working</div>
                        </div>
                        <div className="text-center p-2 bg-red-50 rounded">
                          <div className="font-bold text-red-600">{monthHolidays}</div>
                          <div className="text-red-500">Holidays</div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tooltip */}
        <AnimatePresence>
          {showTooltip.show && showTooltip.event && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="fixed z-50 bg-gray-800 text-white px-4 py-3 rounded-lg shadow-2xl pointer-events-none max-w-xs"
              style={{
                left: Math.min(showTooltip.x - 100, window.innerWidth - 250),
                top: showTooltip.y - 60,
              }}
            >
              <div className="flex items-center gap-2 mb-1">
                <span>{getEventIcon(showTooltip.event)}</span>
                <div className="font-semibold">{showTooltip.event.title}</div>
              </div>
              {showTooltip.event.description && (
                <div className="text-sm text-gray-300">{showTooltip.event.description}</div>
              )}
              <div className="absolute bottom-0 left-1/2 transform translate-y-1 -translate-x-1/2">
                <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-gray-800"></div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Event Modal */}
        <AnimatePresence>
          {selectedEvent && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
              onClick={() => setSelectedEvent(null)}
            >
              <motion.div
                initial={{ scale: 0.7, opacity: 0, y: 50 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.7, opacity: 0, y: 50 }}
                className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Event Image Header */}
                {selectedEvent.image && (
                  <div className="relative h-40 -m-6 mb-6 overflow-hidden">
                    <img 
                      src={getEventImage(selectedEvent)} 
                      alt={selectedEvent.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.parentElement!.style.display = 'none';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute top-4 right-4">
                      <button
                        onClick={() => setSelectedEvent(null)}
                        className="text-white hover:text-gray-300 text-2xl w-8 h-8 flex items-center justify-center rounded-full bg-black/20 hover:bg-black/40 backdrop-blur-sm transition-colors"
                      >
                        ×
                      </button>
                    </div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-3xl">{getEventIcon(selectedEvent)}</span>
                        <h3 className="text-xl font-bold">{selectedEvent.title}</h3>
                      </div>
                      <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium bg-white/20 backdrop-blur-sm border border-white/30`}>
                        <span>{getEventIcon(selectedEvent)}</span>
                        {selectedEvent.type.charAt(0).toUpperCase() + selectedEvent.type.slice(1)}
                      </div>
                    </div>
                  </div>
                )}

                {/* Fallback header when no image */}
                {!selectedEvent.image && (
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{getEventIcon(selectedEvent)}</span>
                      <h3 className="text-xl font-bold text-gray-800">{selectedEvent.title}</h3>
                    </div>
                    <button
                      onClick={() => setSelectedEvent(null)}
                      className="text-gray-400 hover:text-gray-600 text-2xl w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
                    >
                      ×
                    </button>
                  </div>
                )}

                {!selectedEvent.image && (
                  <div className={`inline-flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium mb-4 ${getEventTypeStyle(selectedEvent.type)}`}>
                    <span>{getEventIcon(selectedEvent)}</span>
                    {selectedEvent.type.charAt(0).toUpperCase() + selectedEvent.type.slice(1)}
                  </div>
                )}

                {selectedEvent.description && (
                  <p className="text-gray-600 leading-relaxed mb-4">{selectedEvent.description}</p>
                )}

                <div className="flex justify-end">
                  <button
                    onClick={() => setSelectedEvent(null)}
                    className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <br /><br /><br /><br />
      <Footer />
    </main>
  );
} 