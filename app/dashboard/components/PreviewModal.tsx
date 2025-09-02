'use client';

import { useState } from 'react';
import {
  XMarkIcon,
  ComputerDesktopIcon,
  DeviceTabletIcon,
  DevicePhoneMobileIcon,
} from '@heroicons/react/24/outline';

interface PreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  content: {
    title: string;
    content: string;
    excerpt?: string;
    featuredImage?: string;
    publishedAt?: string;
    author?: string;
    tags?: string[];
  };
  type: 'post' | 'event' | 'news';
}

export default function PreviewModal({ isOpen, onClose, content, type }: PreviewModalProps) {
  const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  if (!isOpen) return null;

  const getDeviceClasses = () => {
    switch (device) {
      case 'desktop':
        return 'w-full max-w-6xl';
      case 'tablet':
        return 'w-full max-w-2xl';
      case 'mobile':
        return 'w-full max-w-sm';
      default:
        return 'w-full max-w-6xl';
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-75 overflow-y-auto h-full w-full z-50">
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className={`relative bg-white rounded-lg shadow-xl ${getDeviceClasses()} transition-all duration-300`}>
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <div className="flex items-center space-x-4">
              <h3 className="text-lg font-medium text-gray-900">Preview</h3>
              
              {/* Device Toggle */}
              <div className="flex rounded-md shadow-sm">
                <button
                  onClick={() => setDevice('desktop')}
                  className={`px-3 py-2 text-sm font-medium rounded-l-md border ${
                    device === 'desktop'
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <ComputerDesktopIcon className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setDevice('tablet')}
                  className={`px-3 py-2 text-sm font-medium border-t border-b ${
                    device === 'tablet'
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <DeviceTabletIcon className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setDevice('mobile')}
                  className={`px-3 py-2 text-sm font-medium rounded-r-md border ${
                    device === 'mobile'
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <DevicePhoneMobileIcon className="h-4 w-4" />
                </button>
              </div>
            </div>

            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>

          {/* Preview Content */}
          <div className="p-6 max-h-96 overflow-y-auto">
            <article className="prose prose-sm sm:prose lg:prose-lg xl:prose-xl max-w-none">
              {/* Featured Image */}
              {content.featuredImage && (
                <div className="mb-6">
                  <img
                    src={content.featuredImage}
                    alt={content.title}
                    className="w-full h-48 sm:h-64 object-cover rounded-lg"
                  />
                </div>
              )}

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                {content.title}
              </h1>

              {/* Meta Information */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-6 pb-4 border-b border-gray-200">
                {content.publishedAt && (
                  <div className="flex items-center">
                    <span>Published on {formatDate(content.publishedAt)}</span>
                  </div>
                )}
                
                {content.author && (
                  <div className="flex items-center">
                    <span>By {content.author}</span>
                  </div>
                )}

                <div className="flex items-center">
                  <span className="capitalize">{type}</span>
                </div>
              </div>

              {/* Excerpt */}
              {content.excerpt && (
                <div className="bg-gray-50 border-l-4 border-blue-500 p-4 mb-6">
                  <p className="text-gray-700 italic">{content.excerpt}</p>
                </div>
              )}

              {/* Content */}
              <div 
                className="prose-content"
                dangerouslySetInnerHTML={{ __html: content.content }}
              />

              {/* Tags */}
              {content.tags && content.tags.length > 0 && (
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <div className="flex flex-wrap gap-2">
                    <span className="text-sm font-medium text-gray-700">Tags:</span>
                    {content.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </article>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between p-4 border-t border-gray-200 bg-gray-50 rounded-b-lg">
            <div className="text-sm text-gray-600">
              Preview Mode - This is how your content will appear on the website
            </div>
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Close Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
