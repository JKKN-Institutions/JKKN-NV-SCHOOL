'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: string;
}

// Generate gallery images from the photos folder (1.png to 83.png) with categories
const generateGalleryImages = (): GalleryImage[] => {
  const images: GalleryImage[] = [];
  
  // Define categories with their related image ranges
  const categoryRanges = [
    { name: 'Campus Life', start: 1, end: 20, description: 'Daily campus activities and school environment' },
    { name: 'Academic Activities', start: 21, end: 40, description: 'Classroom learning and educational events' },
    { name: 'Sports & Recreation', start: 41, end: 60, description: 'Sports activities and physical education' },
    { name: 'Cultural Events', start: 61, end: 83, description: 'Cultural celebrations and special events' }
  ];
  
  for (let i = 1; i <= 83; i++) {
    // Find which category this image belongs to
    let category = 'General';
    let altText = `School Photo ${i}`;
    
    for (const catRange of categoryRanges) {
      if (i >= catRange.start && i <= catRange.end) {
        category = catRange.name;
        // Generate descriptive alt text based on category
        switch (category) {
          case 'Campus Life':
            altText = `Campus life and daily activities - Photo ${i}`;
            break;
          case 'Academic Activities':
            altText = `Academic activities and classroom learning - Photo ${i}`;
            break;
          case 'Sports & Recreation':
            altText = `Sports and recreational activities - Photo ${i}`;
            break;
          case 'Cultural Events':
            altText = `Cultural events and celebrations - Photo ${i}`;
            break;
          default:
            altText = `School activity - Photo ${i}`;
        }
        break;
      }
    }
    
    images.push({
      id: i,
      src: `/images/photos/${i}.png`,
      alt: altText,
      category: category
    });
  }
  
  return images;
};

const galleryImages: GalleryImage[] = generateGalleryImages();

// Get unique categories
const categories = [
  { name: 'All', icon: '📸', color: 'from-blue-500 to-cyan-500', count: galleryImages.length },
  ...Array.from(new Set(galleryImages.map(img => img.category))).map(cat => {
    const count = galleryImages.filter(img => img.category === cat).length;
    const iconMap: { [key: string]: string } = {
      'Campus Life': '🏫',
      'Academic Activities': '📚',
      'Sports & Recreation': '⚽',
      'Cultural Events': '🎭'
    };
    const colorMap: { [key: string]: string } = {
      'Campus Life': 'from-green-500 to-emerald-500',
      'Academic Activities': 'from-purple-500 to-pink-500',
      'Sports & Recreation': 'from-orange-500 to-red-500',
      'Cultural Events': 'from-indigo-500 to-blue-500'
    };
    return {
      name: cat,
      icon: iconMap[cat] || '📷',
      color: colorMap[cat] || 'from-gray-500 to-slate-500',
      count: count
    };
  })
];

export default function GalleryGrid() {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    // Simulate loading delay
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const getFilteredImages = () => {
    return selectedCategory === 'All'
      ? galleryImages
      : galleryImages.filter(image => image.category === selectedCategory);
  };

  const filteredImages = getFilteredImages();

  if (isLoading) {
    return (
      <div className="w-full py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="h-8 w-64 bg-gray-300 rounded mx-auto mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-64 bg-gray-300 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="text-center py-16 px-4">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
          Our Gallery
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Discover the vibrant life, achievements, and moments that make JKKN School special through our collection of memories.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-4 mb-8 px-4">
        {categories.map((category) => (
          <button
            key={category.name}
            onClick={() => setSelectedCategory(category.name)}
            className={`group relative px-6 py-3 rounded-full font-medium transition-all duration-300 ${
              selectedCategory === category.name
                ? `bg-gradient-to-r ${category.color} text-white shadow-lg shadow-blue-500/25`
                : 'bg-white text-gray-700 hover:text-gray-900 shadow-md hover:shadow-lg border border-gray-200 hover:border-gray-300'
            }`}
          >
            <span className="mr-2 text-lg">{category.icon}</span>
            {category.name}
            <span className="ml-2 text-xs opacity-80">({category.count})</span>
            {selectedCategory === category.name && (
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-white/20 to-transparent" />
            )}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="max-w-7xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredImages.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📷</div>
            <h3 className="text-2xl font-semibold text-gray-700 mb-2">No images found</h3>
            <p className="text-gray-500">Try selecting a different category or check back later.</p>
          </div>
        )}
      </div>
    </div>
  );
} 