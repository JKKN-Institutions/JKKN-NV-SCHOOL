'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Masonry from 'react-masonry-css';

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: string;
}

const galleryImages: GalleryImage[] = [
  {
    id: 1,
    src: 'https://picsum.photos/seed/school1/800/600',
    alt: 'Modern classroom with interactive learning',
    category: 'Infrastructure'
  },
  {
    id: 2,
    src: 'https://picsum.photos/seed/school2/800/600',
    alt: 'Science laboratory with modern equipment',
    category: 'Infrastructure'
  },
  {
    id: 3,
    src: 'https://picsum.photos/seed/school3/800/600',
    alt: 'Students participating in sports activities',
    category: 'Activities'
  },
  {
    id: 4,
    src: 'https://picsum.photos/seed/school4/800/600',
    alt: 'Cultural program performance',
    category: 'Activities'
  },
  {
    id: 5,
    src: 'https://picsum.photos/seed/school5/800/600',
    alt: 'Well-stocked school library',
    category: 'Infrastructure'
  },
  {
    id: 6,
    src: 'https://picsum.photos/seed/school6/800/600',
    alt: 'Annual day celebration',
    category: 'Events'
  },
  {
    id: 7,
    src: 'https://picsum.photos/seed/school7/800/600',
    alt: 'Computer lab with latest technology',
    category: 'Infrastructure'
  },
  {
    id: 8,
    src: 'https://picsum.photos/seed/school8/800/600',
    alt: 'Art and craft workshop',
    category: 'Activities'
  },
  {
    id: 9,
    src: 'https://picsum.photos/seed/school9/800/600',
    alt: 'Sports day celebration',
    category: 'Events'
  }
];

const categories = ['All', 'Infrastructure', 'Activities', 'Events'];

export default function GalleryGrid() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading delay for fade-in effect
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const filteredImages = selectedCategory === 'All'
    ? galleryImages
    : galleryImages.filter(image => image.category === selectedCategory);

  const breakpointColumns = {
    default: 4,
    1280: 3,
    1024: 2,
    640: 1
  };

  return (
    <div className="space-y-8">
      {/* Category Filter */}
      <div className="sticky top-20 z-40 bg-white/80 backdrop-blur-md py-4 border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white shadow-md scale-105'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700 hover:scale-105'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Image Grid */}
      <div className={`transition-opacity duration-500 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
        <Masonry
          breakpointCols={breakpointColumns}
          className="flex -ml-4 w-auto"
          columnClassName="pl-4 bg-clip-padding"
        >
          {filteredImages.map((image) => (
            <div
              key={image.id}
              className="mb-4 group cursor-pointer"
              onClick={() => setSelectedImage(image)}
            >
              <div className="relative overflow-hidden rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl">
                <div className="aspect-w-4 aspect-h-3">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-sm font-medium">{image.alt}</p>
                    <p className="text-xs mt-1 text-gray-200">{image.category}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Masonry>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl w-full transform scale-95 opacity-0 animate-modal-in">
            <button
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="relative aspect-w-16 aspect-h-9 rounded-lg overflow-hidden">
              <Image
                src={selectedImage.src}
                alt={selectedImage.alt}
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 1024px"
              />
            </div>
            <div className="bg-white/10 backdrop-blur-md p-6 mt-4 rounded-lg text-white">
              <h3 className="text-xl font-semibold">{selectedImage.alt}</h3>
              <p className="text-gray-300 mt-2">{selectedImage.category}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 