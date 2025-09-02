'use client';

import { useState, useEffect } from 'react';
import { XMarkIcon, PhotoIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';

interface MediaItem {
  id: number;
  filename: string;
  url: string;
  type: 'image' | 'video' | 'document';
  size: number;
  uploadedAt: string;
  alt?: string;
}

interface MediaSelectorProps {
  onSelect: (media: MediaItem) => void;
  onClose: () => void;
  allowedTypes?: ('image' | 'video' | 'document')[];
}

export default function MediaSelector({ 
  onSelect, 
  onClose, 
  allowedTypes = ['image', 'video', 'document'] 
}: MediaSelectorProps) {
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);

  useEffect(() => {
    // Mock data - replace with actual API call
    const fetchMedia = async () => {
      try {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const mockMedia: MediaItem[] = [
          {
            id: 1,
            filename: 'school-building.jpg',
            url: '/images/photos/1.jpeg',
            type: 'image',
            size: 2048576,
            uploadedAt: '2024-01-15T10:00:00Z',
            alt: 'School building exterior',
          },
          {
            id: 2,
            filename: 'students-classroom.jpg',
            url: '/images/photos/2.png',
            type: 'image',
            size: 1536000,
            uploadedAt: '2024-01-14T15:30:00Z',
            alt: 'Students in classroom',
          },
          {
            id: 3,
            filename: 'sports-day.jpg',
            url: '/images/photos/3.png',
            type: 'image',
            size: 3072000,
            uploadedAt: '2024-01-13T09:20:00Z',
            alt: 'Annual sports day event',
          },
          {
            id: 4,
            filename: 'library.jpg',
            url: '/images/library.png',
            type: 'image',
            size: 2560000,
            uploadedAt: '2024-01-12T14:45:00Z',
            alt: 'School library interior',
          },
          {
            id: 5,
            filename: 'science-lab.jpg',
            url: '/images/photos/4.png',
            type: 'image',
            size: 1920000,
            uploadedAt: '2024-01-11T11:30:00Z',
            alt: 'Science laboratory',
          },
        ];
        
        setMediaItems(mockMedia);
      } catch (error) {
        console.error('Failed to fetch media:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMedia();
  }, []);

  const filteredMedia = mediaItems.filter(item => {
    const matchesSearch = item.filename.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (item.alt && item.alt.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesType = selectedType === 'all' || item.type === selectedType;
    const isAllowedType = allowedTypes.includes(item.type);
    
    return matchesSearch && matchesType && isAllowedType;
  });

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleSelect = () => {
    if (selectedMedia) {
      onSelect(selectedMedia);
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-4 mx-auto p-0 border w-full max-w-4xl shadow-lg rounded-lg bg-white mb-4">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Select Media</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        {/* Filters */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0 sm:space-x-4">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search media..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
            </div>

            {/* Type Filter */}
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="block w-full sm:w-auto pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
            >
              <option value="all">All Types</option>
              {allowedTypes.includes('image') && <option value="image">Images</option>}
              {allowedTypes.includes('video') && <option value="video">Videos</option>}
              {allowedTypes.includes('document') && <option value="document">Documents</option>}
            </select>
          </div>
        </div>

        {/* Media Grid */}
        <div className="p-6 max-h-96 overflow-y-auto">
          {isLoading ? (
            <div className="flex items-center justify-center h-32">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : filteredMedia.length === 0 ? (
            <div className="text-center py-12">
              <PhotoIcon className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No media found</h3>
              <p className="mt-1 text-sm text-gray-500">
                {searchTerm ? 'Try adjusting your search.' : 'Upload some media files to get started.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {filteredMedia.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedMedia(item)}
                  className={`relative cursor-pointer rounded-lg border-2 p-2 hover:border-blue-300 transition-colors ${
                    selectedMedia?.id === item.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                  }`}
                >
                  <div className="aspect-square relative overflow-hidden rounded-md bg-gray-100">
                    {item.type === 'image' ? (
                      <img
                        src={item.url}
                        alt={item.alt || item.filename}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <PhotoIcon className="h-8 w-8 text-gray-400" />
                      </div>
                    )}
                  </div>
                  <div className="mt-2">
                    <p className="text-xs font-medium text-gray-900 truncate">
                      {item.filename}
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatFileSize(item.size)}
                    </p>
                  </div>
                  {selectedMedia?.id === item.id && (
                    <div className="absolute top-1 right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200">
          <div className="text-sm text-gray-500">
            {selectedMedia && (
              <span>
                Selected: {selectedMedia.filename} ({formatFileSize(selectedMedia.size)})
              </span>
            )}
          </div>
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md"
            >
              Cancel
            </button>
            <button
              onClick={handleSelect}
              disabled={!selectedMedia}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Select Media
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
