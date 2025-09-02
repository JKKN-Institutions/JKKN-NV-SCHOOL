'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  PlusIcon,
  MagnifyingGlassIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  NewspaperIcon,
  StarIcon,
  ClockIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline';

interface NewsItem {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  status: 'draft' | 'published';
  priority: 'low' | 'medium' | 'high';
  featured: boolean;
  author: string;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
  tags: string[];
}

export default function NewsPage() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [selectedNews, setSelectedNews] = useState<number[]>([]);

  useEffect(() => {
    // Mock data - replace with actual API call
    const fetchNews = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const mockNews: NewsItem[] = [
          {
            id: 1,
            title: 'School Wins State Science Competition',
            excerpt: 'Our students have achieved first place in the state-level science competition with their innovative project.',
            content: '<p>We are proud to announce that our school has won the state science competition...</p>',
            status: 'published',
            priority: 'high',
            featured: true,
            author: 'John Doe',
            publishedAt: '2024-01-20T10:00:00Z',
            createdAt: '2024-01-19T15:30:00Z',
            updatedAt: '2024-01-20T10:00:00Z',
            tags: ['achievement', 'science', 'competition'],
          },
          {
            id: 2,
            title: 'New Computer Lab Inauguration',
            excerpt: 'State-of-the-art computer laboratory with latest technology has been inaugurated for students.',
            content: '<p>The new computer lab features the latest hardware and software...</p>',
            status: 'published',
            priority: 'medium',
            featured: false,
            author: 'Jane Smith',
            publishedAt: '2024-01-18T09:00:00Z',
            createdAt: '2024-01-17T14:20:00Z',
            updatedAt: '2024-01-18T09:00:00Z',
            tags: ['infrastructure', 'technology', 'education'],
          },
          {
            id: 3,
            title: 'Scholarship Program Announcement',
            excerpt: 'New merit-based scholarship program for outstanding students has been announced.',
            content: '<p>We are pleased to announce a new scholarship program...</p>',
            status: 'draft',
            priority: 'high',
            featured: false,
            author: 'Mike Johnson',
            publishedAt: null,
            createdAt: '2024-01-21T11:45:00Z',
            updatedAt: '2024-01-21T11:45:00Z',
            tags: ['scholarship', 'students', 'financial-aid'],
          },
          {
            id: 4,
            title: 'Teacher Training Workshop',
            excerpt: 'Professional development workshop for teachers on modern teaching methodologies.',
            content: '<p>Our faculty participated in a comprehensive training workshop...</p>',
            status: 'published',
            priority: 'low',
            featured: false,
            author: 'Sarah Wilson',
            publishedAt: '2024-01-16T08:30:00Z',
            createdAt: '2024-01-15T13:15:00Z',
            updatedAt: '2024-01-16T08:30:00Z',
            tags: ['teachers', 'training', 'professional-development'],
          },
        ];
        
        setNews(mockNews);
      } catch (error) {
        console.error('Failed to fetch news:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchNews();
  }, []);

  const filteredNews = news.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || item.priority === priorityFilter;
    
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const handleSelectNews = (newsId: number) => {
    setSelectedNews(prev => 
      prev.includes(newsId) 
        ? prev.filter(id => id !== newsId)
        : [...prev, newsId]
    );
  };

  const handleSelectAll = () => {
    if (selectedNews.length === filteredNews.length) {
      setSelectedNews([]);
    } else {
      setSelectedNews(filteredNews.map(item => item.id));
    }
  };

  const handleBulkAction = async (action: string) => {
    if (selectedNews.length === 0) return;
    
    console.log(`Bulk ${action} for news:`, selectedNews);
    setSelectedNews([]);
  };

  const getStatusBadge = (status: string) => {
    const baseClasses = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium";
    switch (status) {
      case 'published':
        return `${baseClasses} bg-green-100 text-green-800`;
      case 'draft':
        return `${baseClasses} bg-gray-100 text-gray-800`;
      default:
        return `${baseClasses} bg-gray-100 text-gray-800`;
    }
  };

  const getPriorityBadge = (priority: string) => {
    const baseClasses = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium";
    switch (priority) {
      case 'high':
        return `${baseClasses} bg-red-100 text-red-800`;
      case 'medium':
        return `${baseClasses} bg-yellow-100 text-yellow-800`;
      case 'low':
        return `${baseClasses} bg-blue-100 text-blue-800`;
      default:
        return `${baseClasses} bg-gray-100 text-gray-800`;
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">News</h1>
          <p className="text-gray-600">Manage school news and announcements</p>
        </div>
        <Link
          href="/dashboard/news/new"
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <PlusIcon className="h-4 w-4 mr-2" />
          New News
        </Link>
      </div>

      {/* Filters and Search */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0 sm:space-x-4">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search news..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
          </div>

          {/* Filters */}
          <div className="flex items-center space-x-4">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
            >
              <option value="all">All Status</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>

            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
            >
              <option value="all">All Priority</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>

        {/* Bulk Actions */}
        {selectedNews.length > 0 && (
          <div className="mt-4 flex items-center justify-between p-4 bg-blue-50 rounded-lg">
            <span className="text-sm text-blue-700">
              {selectedNews.length} news item{selectedNews.length > 1 ? 's' : ''} selected
            </span>
            <div className="flex space-x-2">
              <button
                onClick={() => handleBulkAction('publish')}
                className="px-3 py-1 text-sm bg-green-600 text-white rounded hover:bg-green-700"
              >
                Publish
              </button>
              <button
                onClick={() => handleBulkAction('feature')}
                className="px-3 py-1 text-sm bg-yellow-600 text-white rounded hover:bg-yellow-700"
              >
                Feature
              </button>
              <button
                onClick={() => handleBulkAction('delete')}
                className="px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        )}
      </div>

      {/* News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredNews.map((item) => (
          <div key={item.id} className="bg-white shadow rounded-lg overflow-hidden hover:shadow-md transition-shadow">
            {/* Header */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={selectedNews.includes(item.id)}
                    onChange={() => handleSelectNews(item.id)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <NewspaperIcon className="h-5 w-5 text-blue-500" />
                </div>
                <div className="flex items-center space-x-2">
                  {item.featured && (
                    <StarIcon className="h-4 w-4 text-yellow-500 fill-current" />
                  )}
                  <span className={getStatusBadge(item.status)}>
                    {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                  </span>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-medium text-gray-900 line-clamp-2">
                  {item.title}
                </h3>
                <span className={getPriorityBadge(item.priority)}>
                  {item.priority.charAt(0).toUpperCase() + item.priority.slice(1)}
                </span>
              </div>
              
              <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                {item.excerpt}
              </p>

              <div className="flex flex-wrap gap-1 mb-4">
                {item.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800"
                  >
                    {tag}
                  </span>
                ))}
                {item.tags.length > 3 && (
                  <span className="text-xs text-gray-500">
                    +{item.tags.length - 3} more
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                <div className="flex items-center">
                  <ClockIcon className="h-3 w-3 mr-1" />
                  {item.publishedAt 
                    ? new Date(item.publishedAt).toLocaleDateString()
                    : 'Not published'
                  }
                </div>
                <div>By {item.author}</div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="flex items-center space-x-2">
                  <button className="text-blue-600 hover:text-blue-900">
                    <EyeIcon className="h-4 w-4" />
                  </button>
                  <Link
                    href={`/dashboard/news/${item.id}/edit`}
                    className="text-indigo-600 hover:text-indigo-900"
                  >
                    <PencilIcon className="h-4 w-4" />
                  </Link>
                  <button className="text-red-600 hover:text-red-900">
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </div>
                
                <div className="flex items-center space-x-1">
                  {item.status === 'published' ? (
                    <CheckCircleIcon className="h-4 w-4 text-green-500" />
                  ) : (
                    <ClockIcon className="h-4 w-4 text-gray-400" />
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredNews.length === 0 && (
        <div className="text-center py-12">
          <NewspaperIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No news found</h3>
          <p className="mt-1 text-sm text-gray-500">
            {searchTerm || statusFilter !== 'all' || priorityFilter !== 'all'
              ? 'Try adjusting your search or filters.'
              : 'Get started by creating a news item.'
            }
          </p>
          {!searchTerm && statusFilter === 'all' && priorityFilter === 'all' && (
            <div className="mt-6">
              <Link
                href="/dashboard/news/new"
                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <PlusIcon className="h-4 w-4 mr-2" />
                New News
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
