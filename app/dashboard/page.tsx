'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  DocumentTextIcon,
  CalendarDaysIcon,
  NewspaperIcon,
  PhotoIcon,
  PlusIcon,
  EyeIcon,
  ClockIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline';

interface DashboardStats {
  totalPosts: number;
  totalEvents: number;
  totalNews: number;
  totalMedia: number;
  draftPosts: number;
  scheduledPosts: number;
  publishedPosts: number;
}

interface RecentActivity {
  id: number;
  type: 'post' | 'event' | 'news';
  title: string;
  action: string;
  timestamp: string;
  author: string;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    totalPosts: 0,
    totalEvents: 0,
    totalNews: 0,
    totalMedia: 0,
    draftPosts: 0,
    scheduledPosts: 0,
    publishedPosts: 0,
  });

  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API calls - replace with actual API calls
    const fetchDashboardData = async () => {
      try {
        // Mock data - replace with actual API calls
        setStats({
          totalPosts: 45,
          totalEvents: 12,
          totalNews: 8,
          totalMedia: 156,
          draftPosts: 3,
          scheduledPosts: 2,
          publishedPosts: 40,
        });

        setRecentActivity([
          {
            id: 1,
            type: 'post',
            title: 'Annual Sports Day Announcement',
            action: 'Published',
            timestamp: '2 hours ago',
            author: 'John Doe',
          },
          {
            id: 2,
            type: 'event',
            title: 'Parent-Teacher Meeting',
            action: 'Created',
            timestamp: '4 hours ago',
            author: 'Jane Smith',
          },
          {
            id: 3,
            type: 'news',
            title: 'New Library Books Available',
            action: 'Updated',
            timestamp: '1 day ago',
            author: 'Mike Johnson',
          },
          {
            id: 4,
            type: 'post',
            title: 'Science Fair Results',
            action: 'Scheduled',
            timestamp: '2 days ago',
            author: 'Sarah Wilson',
          },
        ]);
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const statCards = [
    {
      name: 'Total Posts',
      value: stats.totalPosts,
      icon: DocumentTextIcon,
      color: 'bg-blue-500',
      href: '/dashboard/posts',
    },
    {
      name: 'Total Events',
      value: stats.totalEvents,
      icon: CalendarDaysIcon,
      color: 'bg-green-500',
      href: '/dashboard/events',
    },
    {
      name: 'Total News',
      value: stats.totalNews,
      icon: NewspaperIcon,
      color: 'bg-purple-500',
      href: '/dashboard/news',
    },
    {
      name: 'Media Files',
      value: stats.totalMedia,
      icon: PhotoIcon,
      color: 'bg-orange-500',
      href: '/dashboard/media',
    },
  ];

  const contentStats = [
    {
      name: 'Published',
      value: stats.publishedPosts,
      icon: CheckCircleIcon,
      color: 'text-green-600',
    },
    {
      name: 'Drafts',
      value: stats.draftPosts,
      icon: EyeIcon,
      color: 'text-yellow-600',
    },
    {
      name: 'Scheduled',
      value: stats.scheduledPosts,
      icon: ClockIcon,
      color: 'text-blue-600',
    },
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'post':
        return DocumentTextIcon;
      case 'event':
        return CalendarDaysIcon;
      case 'news':
        return NewspaperIcon;
      default:
        return DocumentTextIcon;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'post':
        return 'bg-blue-100 text-blue-600';
      case 'event':
        return 'bg-green-100 text-green-600';
      case 'news':
        return 'bg-purple-100 text-purple-600';
      default:
        return 'bg-gray-100 text-gray-600';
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
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's what's happening at your school.</p>
        </div>
        <div className="flex space-x-3">
          <Link
            href="/dashboard/posts/new"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <PlusIcon className="h-4 w-4 mr-2" />
            New Post
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card) => (
          <Link
            key={card.name}
            href={card.href}
            className="relative bg-white pt-5 px-4 pb-12 sm:pt-6 sm:px-6 shadow rounded-lg overflow-hidden hover:shadow-md transition-shadow"
          >
            <dt>
              <div className={`absolute rounded-md p-3 ${card.color}`}>
                <card.icon className="h-6 w-6 text-white" aria-hidden="true" />
              </div>
              <p className="ml-16 text-sm font-medium text-gray-500 truncate">{card.name}</p>
            </dt>
            <dd className="ml-16 pb-6 flex items-baseline sm:pb-7">
              <p className="text-2xl font-semibold text-gray-900">{card.value}</p>
            </dd>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Content Status */}
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Content Status</h3>
          <div className="space-y-4">
            {contentStats.map((stat) => (
              <div key={stat.name} className="flex items-center justify-between">
                <div className="flex items-center">
                  <stat.icon className={`h-5 w-5 ${stat.color} mr-3`} />
                  <span className="text-sm font-medium text-gray-900">{stat.name}</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">{stat.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white shadow rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">Recent Activity</h3>
            <Link
              href="/dashboard/activity"
              className="text-sm text-blue-600 hover:text-blue-500"
            >
              View all
            </Link>
          </div>
          <div className="flow-root">
            <ul className="-mb-8">
              {recentActivity.map((activity, activityIdx) => {
                const Icon = getActivityIcon(activity.type);
                return (
                  <li key={activity.id}>
                    <div className="relative pb-8">
                      {activityIdx !== recentActivity.length - 1 ? (
                        <span
                          className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200"
                          aria-hidden="true"
                        />
                      ) : null}
                      <div className="relative flex space-x-3">
                        <div>
                          <span
                            className={`h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-white ${getActivityColor(
                              activity.type
                            )}`}
                          >
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                        </div>
                        <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                          <div>
                            <p className="text-sm text-gray-500">
                              <span className="font-medium text-gray-900">{activity.author}</span>{' '}
                              {activity.action.toLowerCase()}{' '}
                              <span className="font-medium text-gray-900">{activity.title}</span>
                            </p>
                          </div>
                          <div className="text-right text-sm whitespace-nowrap text-gray-500">
                            {activity.timestamp}
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white shadow rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            href="/dashboard/posts/new"
            className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <DocumentTextIcon className="h-8 w-8 text-blue-600 mr-3" />
            <div>
              <p className="text-sm font-medium text-gray-900">Create Post</p>
              <p className="text-xs text-gray-500">Write a new blog post</p>
            </div>
          </Link>
          <Link
            href="/dashboard/events/new"
            className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <CalendarDaysIcon className="h-8 w-8 text-green-600 mr-3" />
            <div>
              <p className="text-sm font-medium text-gray-900">Add Event</p>
              <p className="text-xs text-gray-500">Schedule a new event</p>
            </div>
          </Link>
          <Link
            href="/dashboard/news/new"
            className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <NewspaperIcon className="h-8 w-8 text-purple-600 mr-3" />
            <div>
              <p className="text-sm font-medium text-gray-900">Add News</p>
              <p className="text-xs text-gray-500">Publish school news</p>
            </div>
          </Link>
          <Link
            href="/dashboard/media"
            className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <PhotoIcon className="h-8 w-8 text-orange-600 mr-3" />
            <div>
              <p className="text-sm font-medium text-gray-900">Upload Media</p>
              <p className="text-xs text-gray-500">Add images or files</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
