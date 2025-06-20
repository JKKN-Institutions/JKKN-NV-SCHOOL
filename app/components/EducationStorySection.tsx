'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, ChevronLeft, ChevronRight, User, GraduationCap, BookOpen, Award, Users, Microscope, ChevronDown } from 'lucide-react';

interface Story {
  id: number;
  title: string;
  image: string;
  icon: React.ElementType;
  gradient: string;
  content: {
    type: 'image' | 'video';
    media: string;
    text: string;
    overlayText?: string;
  }[];
}

const EducationStorySection = () => {
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [progress, setProgress] = useState(0);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showShareMenu, setShowShareMenu] = useState(false);

  const stories: Story[] = [
    {
      id: 1,
      title: "Smileathon 2025 @ JKKNV",
      image: "/images/educationstrory/smilethon.jpeg",
      icon: Users,
      gradient: "from-pink-500 to-rose-500",
      content: [
        {
          type: 'image',
          media: "/images/educationstrory/smilethon.jpeg",
          text: "Smileathon 2025 @ JKKNV - A celebration of joy and learning at our school",
          overlayText: "🎉 Smileathon 2025 @ JKKNV"
        }
      ]
    },
    {
      id: 2,
      title: "Science Lab",
      image: "https://picsum.photos/120/120?random=201",
      icon: Microscope,
      gradient: "from-blue-500 to-cyan-500",
      content: [
        {
          type: 'image',
          media: "https://picsum.photos/400/600?random=202",
          text: "Students conducting chemistry experiments",
          overlayText: "🧪 Hands-on learning"
        },
        {
          type: 'image',
          media: "https://picsum.photos/400/600?random=203",
          text: "Advanced biology research projects",
          overlayText: "🔬 Future scientists"
        },
        {
          type: 'image',
          media: "https://picsum.photos/400/600?random=204",
          text: "Physics demonstrations in action",
          overlayText: "⚡ Understanding the world"
        }
      ]
    },
    {
      id: 3,
      title: "Arts & Culture",
      image: "https://picsum.photos/120/120?random=301",
      icon: BookOpen,
      gradient: "from-purple-500 to-violet-500",
      content: [
        {
          type: 'image',
          media: "https://picsum.photos/400/600?random=302",
          text: "Annual cultural festival performances",
          overlayText: "🎭 Celebrating creativity"
        },
        {
          type: 'image',
          media: "https://picsum.photos/400/600?random=303",
          text: "Art exhibition showcasing student work",
          overlayText: "🎨 Young artists shine"
        },
        {
          type: 'image',
          media: "https://picsum.photos/400/600?random=304",
          text: "Music ensemble practice sessions",
          overlayText: "🎵 Harmony in learning"
        }
      ]
    },
    {
      id: 4,
      title: "Achievements",
      image: "https://picsum.photos/120/120?random=401",
      icon: Award,
      gradient: "from-amber-500 to-orange-500",
      content: [
        {
          type: 'image',
          media: "https://picsum.photos/400/600?random=402",
          text: "National science fair winners",
          overlayText: "🏆 Excellence recognized"
        },
        {
          type: 'image',
          media: "https://picsum.photos/400/600?random=403",
          text: "Inter-school debate competition victory",
          overlayText: "🗣️ Eloquent voices"
        },
        {
          type: 'image',
          media: "https://picsum.photos/400/600?random=404",
          text: "Sports championship celebration",
          overlayText: "🥇 Champions in action"
        }
      ]
    },
    {
      id: 5,
      title: "Graduation",
      image: "https://picsum.photos/120/120?random=501",
      icon: GraduationCap,
      gradient: "from-emerald-500 to-teal-500",
      content: [
        {
          type: 'image',
          media: "https://picsum.photos/400/600?random=502",
          text: "Graduation ceremony highlights",
          overlayText: "🎓 Dreams taking flight"
        },
        {
          type: 'image',
          media: "https://picsum.photos/400/600?random=503",
          text: "Valedictorian's inspiring speech",
          overlayText: "💭 Words of wisdom"
        },
        {
          type: 'image',
          media: "https://picsum.photos/400/600?random=504",
          text: "Alumni success stories",
          overlayText: "⭐ Future leaders"
        }
      ]
    }
  ];

  useEffect(() => {
    if (selectedStory && isPlaying) {
      const handleProgress = () => {
        setProgress((prev) => {
          if (prev >= 100) {
            if (selectedStory && currentSlide < selectedStory.content.length - 1) {
              setCurrentSlide(currentSlide + 1);
              setProgress(0);
            } else {
              // For single-slide stories, keep showing for a bit longer before auto-closing
              setTimeout(() => {
                handleCloseStory();
              }, 1000);
            }
            return 100; // Keep at 100% for single slide stories
          }
          return prev + 1;
        });
      };

      // Adjust interval speed for better viewing experience
      const interval = selectedStory.content.length === 1 ? 100 : 50; // Slower for single slides
      progressRef.current = setInterval(handleProgress, interval);
    }
    return () => {
      if (progressRef.current) {
        clearInterval(progressRef.current);
      }
    };
  }, [selectedStory, currentSlide, isPlaying]);

  // Close share menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (showShareMenu) {
        const target = event.target as Element;
        if (!target.closest('.share-menu-container')) {
          setShowShareMenu(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showShareMenu]);

  const handleStoryClick = (story: Story) => {
    try {
      setSelectedStory(story);
      setCurrentSlide(0);
      setProgress(0);
      setIsPlaying(true);
    } catch (error) {
      console.error('Error in handleStoryClick:', error);
      if (error && typeof error === 'object' && 'type' in error) {
        console.error('Caught Event object in handleStoryClick');
        return;
      }
    }
  };

  const handleCloseStory = () => {
    try {
      setSelectedStory(null);
      setCurrentSlide(0);
      setProgress(0);
      setIsPlaying(false);
    } catch (error) {
      console.error('Error in handleCloseStory:', error);
      if (error && typeof error === 'object' && 'type' in error) {
        console.error('Caught Event object in handleCloseStory');
        return;
      }
    }
  };

  const handleNextSlide = () => {
    try {
      if (selectedStory && currentSlide < selectedStory.content.length - 1) {
        setCurrentSlide(currentSlide + 1);
        setProgress(0);
      } else {
        handleCloseStory();
      }
    } catch (error) {
      console.error('Error in handleNextSlide:', error);
      if (error && typeof error === 'object' && 'type' in error) {
        console.error('Caught Event object in handleNextSlide');
        return;
      }
    }
  };

  const handlePrevSlide = () => {
    try {
      if (currentSlide > 0) {
        setCurrentSlide(currentSlide - 1);
        setProgress(0);
      }
    } catch (error) {
      console.error('Error in handlePrevSlide:', error);
      if (error && typeof error === 'object' && 'type' in error) {
        console.error('Caught Event object in handlePrevSlide');
        return;
      }
    }
  };

  const togglePlayPause = () => {
    try {
      setIsPlaying(!isPlaying);
    } catch (error) {
      console.error('Error in togglePlayPause:', error);
      if (error && typeof error === 'object' && 'type' in error) {
        console.error('Caught Event object in togglePlayPause');
        return;
      }
    }
  };

  const handleSocialShare = (platform: string, story: Story, currentSlideIndex: number) => {
    try {
      const currentContent = story.content[currentSlideIndex];
      const shareText = `Check out this amazing story from JKKN NV School: ${story.title} - ${currentContent.overlayText || currentContent.text}`;
      
      // Create story-specific URL with parameters
      const baseUrl = window.location.origin + window.location.pathname;
      const shareUrl = `${baseUrl}?story=${story.id}&slide=${currentSlideIndex}`;
      
      let socialUrl = '';
      
      switch (platform) {
        case 'whatsapp':
          socialUrl = `https://wa.me/?text=${encodeURIComponent(shareText + '\n\nWatch the story: ' + shareUrl)}`;
          break;
        case 'facebook':
          socialUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`;
          break;
        case 'twitter':
          socialUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
          break;
        case 'linkedin':
          socialUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(story.title)}&summary=${encodeURIComponent(shareText)}`;
          break;
        case 'telegram':
          socialUrl = `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`;
          break;
        case 'copy':
          navigator.clipboard.writeText(shareUrl).then(() => {
            alert('Story link copied to clipboard!');
          });
          setShowShareMenu(false);
          return;
        default:
          // Native share API fallback
          if (navigator.share) {
            navigator.share({
              title: story.title,
              text: shareText,
              url: shareUrl,
            });
            setShowShareMenu(false);
            return;
          }
      }
      
      if (socialUrl) {
        window.open(socialUrl, '_blank', 'width=600,height=400');
        setShowShareMenu(false);
      }
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  // Check for shared story on component mount
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const storyId = urlParams.get('story');
    const slideIndex = urlParams.get('slide');
    
    if (storyId) {
      const sharedStory = stories.find(story => story.id === parseInt(storyId));
      if (sharedStory) {
        setSelectedStory(sharedStory);
        setCurrentSlide(slideIndex ? parseInt(slideIndex) : 0);
        setProgress(0);
        setIsPlaying(true);
        
        // Clean up URL parameters after opening the story
        const newUrl = window.location.origin + window.location.pathname;
        window.history.replaceState({}, document.title, newUrl);
      }
    }
  }, [stories]);

  // Custom Share Icon Component
  const CustomShareIcon = ({ className }: { className?: string }) => (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M7 11L12 6L17 11M12 18V7" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        transform="rotate(45 12 12)"
      />
      <path 
        d="M21 12C21 13.1 20.9 14.2 20.7 15.3C20.1 19.4 16.9 22 12.4 22C7.9 22 4.7 19.4 4.1 15.3C3.9 14.2 3.9 13.1 4.1 12" 
        stroke="currentColor" 
        strokeWidth="2.5" 
        strokeLinecap="round"
      />
    </svg>
  );

  // WhatsApp Icon Component
  const WhatsAppIcon = ({ className }: { className?: string }) => (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="currentColor" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.525 3.488"/>
    </svg>
  );

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 via-white to-gray-100 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Our Education
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Stories</span>
          </h2>
          <p className="text-base text-gray-600 max-w-3xl mx-auto">
            Discover the vibrant moments that make our school special through these immersive stories
          </p>
        </motion.div>

        {/* Stories Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center items-start"
        >
          <div className="flex space-x-8 md:space-x-12 overflow-x-auto pb-6 scrollbar-hide">
            {stories.map((story, index) => (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleStoryClick(story)}
                className="cursor-pointer flex-shrink-0"
              >
                <div className="flex flex-col items-center">
                  {/* Story Ring */}
                  <div className={`w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 rounded-full bg-gradient-to-br ${story.gradient} p-1 mb-3`}>
                    <div className="w-full h-full rounded-full bg-white p-1">
                      <div className="w-full h-full rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                        {story.id === 1 ? (
                          <img 
                            src="/images/educationstrory/smilethon.jpeg" 
                            alt={story.title}
                            className="w-full h-full object-cover rounded-full"
                          />
                        ) : (
                          <story.icon className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 text-gray-600" />
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {/* Story Label */}
                  <div className="text-center max-w-[80px] md:max-w-[100px]">
                    <h3 className="font-semibold text-gray-900 text-xs md:text-sm leading-tight">{story.title}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Story Modal */}
      <AnimatePresence>
        {selectedStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-50 flex items-center justify-center"
            onClick={handleCloseStory}
          >
            <div className="relative w-full max-w-sm mx-auto h-full">
              {/* Progress Bars */}
              <div className="absolute top-4 left-4 right-4 z-20 flex space-x-1.5">
                {selectedStory.content.map((_, index) => (
                  <div key={index} className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-white rounded-full"
                      initial={{ width: '0%' }}
                      animate={{
                        width: index === currentSlide ? `${progress}%` : index < currentSlide ? '100%' : '0%'
                      }}
                      transition={{ duration: 0.1 }}
                    />
                  </div>
                ))}
              </div>

              {/* Close Button */}
              <button
                onClick={handleCloseStory}
                className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-black/50 flex items-center justify-center"
              >
                <X className="w-5 h-5 text-white" />
              </button>

              {/* Story Content */}
              <div
                className="w-full h-full relative overflow-hidden rounded-lg"
                onClick={(e) => e.stopPropagation()}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    className="absolute inset-0"
                  >
                    {/* Background Image */}
                    <div
                      className="w-full h-full bg-cover bg-center"
                      style={{ backgroundImage: `url(${selectedStory.content[currentSlide].media})` }}
                    />
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60" />
                    
                    {/* Content Overlay */}
                    <div className="absolute bottom-16 left-4 right-4 text-white text-center">
                      <div className="bg-black/40 backdrop-blur-sm rounded-xl px-4 py-3">
                        <h3 className="text-lg font-bold mb-2">{selectedStory.content[currentSlide].overlayText}</h3>
                        <p className="text-sm opacity-90">{selectedStory.content[currentSlide].text}</p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Navigation Areas */}
                <div className="absolute inset-0 flex">
                  <div className="flex-1" onClick={handlePrevSlide} />
                  <div className="flex-1" onClick={handleNextSlide} />
                </div>

                {/* Story Actions */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="relative share-menu-container">
                    <button 
                      onClick={(e) => { e.stopPropagation(); setShowShareMenu(!showShareMenu); }}
                      className="flex items-center space-x-2 text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-4 py-2 rounded-full transition-all duration-300 shadow-lg"
                    >
                      <CustomShareIcon className="w-5 h-5" />
                      <span className="text-sm font-medium">Share</span>
                      <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showShareMenu ? 'rotate-180' : ''}`} />
                    </button>
                    
                    {/* Share Dropdown Menu */}
                    {showShareMenu && (
                      <div className="absolute bottom-full mb-2 left-0 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden min-w-[200px]">
                        <button 
                          onClick={(e) => { e.stopPropagation(); handleSocialShare('whatsapp', selectedStory, currentSlide); }}
                          className="w-full px-4 py-3 text-left text-gray-700 hover:bg-gray-50 flex items-center space-x-3 border-b border-gray-100"
                        >
                          <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center p-1">
                            <WhatsAppIcon className="w-full h-full text-white" />
                          </div>
                          <span className="text-sm">WhatsApp</span>
                        </button>
                        <button 
                          onClick={(e) => { e.stopPropagation(); handleSocialShare('facebook', selectedStory, currentSlide); }}
                          className="w-full px-4 py-3 text-left text-gray-700 hover:bg-gray-50 flex items-center space-x-3 border-b border-gray-100"
                        >
                          <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs font-bold">f</span>
                          </div>
                          <span className="text-sm">Facebook</span>
                        </button>
                        <button 
                          onClick={(e) => { e.stopPropagation(); handleSocialShare('twitter', selectedStory, currentSlide); }}
                          className="w-full px-4 py-3 text-left text-gray-700 hover:bg-gray-50 flex items-center space-x-3 border-b border-gray-100"
                        >
                          <div className="w-5 h-5 bg-sky-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs font-bold">𝕏</span>
                          </div>
                          <span className="text-sm">Twitter</span>
                        </button>
                        <button 
                          onClick={(e) => { e.stopPropagation(); handleSocialShare('linkedin', selectedStory, currentSlide); }}
                          className="w-full px-4 py-3 text-left text-gray-700 hover:bg-gray-50 flex items-center space-x-3 border-b border-gray-100"
                        >
                          <div className="w-5 h-5 bg-blue-700 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs font-bold">in</span>
                          </div>
                          <span className="text-sm">LinkedIn</span>
                        </button>
                        <button 
                          onClick={(e) => { e.stopPropagation(); handleSocialShare('telegram', selectedStory, currentSlide); }}
                          className="w-full px-4 py-3 text-left text-gray-700 hover:bg-gray-50 flex items-center space-x-3 border-b border-gray-100"
                        >
                          <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs font-bold">T</span>
                          </div>
                          <span className="text-sm">Telegram</span>
                        </button>
                        <button 
                          onClick={(e) => { e.stopPropagation(); handleSocialShare('copy', selectedStory, currentSlide); }}
                          className="w-full px-4 py-3 text-left text-gray-700 hover:bg-gray-50 flex items-center space-x-3"
                        >
                          <div className="w-5 h-5 bg-gray-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs font-bold">📋</span>
                          </div>
                          <span className="text-sm">Copy Link</span>
                        </button>
                      </div>
                    )}
                  </div>
                  
                  <button onClick={(e) => { e.stopPropagation(); togglePlayPause(); }} className="text-white">
                    {isPlaying ? (
                      <div className="w-6 h-6 flex items-center justify-center">
                        <div className="w-1 h-4 bg-white mr-1"></div>
                        <div className="w-1 h-4 bg-white"></div>
                      </div>
                    ) : (
                      <Play className="w-6 h-6" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default EducationStorySection; 