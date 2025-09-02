'use client';

import { useState, useEffect } from 'react';
import {
  ChartBarIcon,
  EyeIcon,
  UserGroupIcon,
  DocumentTextIcon,
  CalendarDaysIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
} from '@heroicons/react/24/outline';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

interface AnalyticsData {
  overview: {
    totalViews: number;
    totalVisitors: number;
    totalPosts: number;
    totalEvents: number;
    viewsChange: number;
    visitorsChange: number;
    postsChange: number;
    eventsChange: number;
  };
  pageViews: Array<{
    date: string;
    views: number;
    visitors: number;
  }>;
  topContent: Array<{
    title: string;
    type: 'post' | 'event' | 'news';
    views: number;
    engagement: number;
  }>;
  contentTypes: Array<{
    name: string;
    value: number;
    color: string;
  }>;
  recentActivity: Array<{
    id: number;
    action: string;
    content: string;
    timestamp: string;
    views: number;
  }>;
}

export default function AnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('7d');

  useEffect(() => {
    fetchAnalytics();
  }, [timeRange]);

  const fetchAnalytics = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock analytics data
      const mockData: AnalyticsData = {
        overview: {
          totalViews: 12543,
          totalVisitors: 3421,
          totalPosts: 45,
          totalEvents: 12,
          viewsChange: 12.5,
          visitorsChange: 8.3,
          postsChange: 15.2,
          eventsChange: -5.1,
        },
        pageViews: [
          { date: '2024-01-15', views: 1200, visitors: 320 },
          { date: '2024-01-16', views: 1350, visitors: 380 },
          { date: '2024-01-17', views: 1100, visitors: 290 },
          { date: '2024-01-18', views: 1450, visitors: 420 },
          { date: '2024-01-19', views: 1600, visitors: 480 },
          { date: '2024-01-20', views: 1800, visitors: 520 },
          { date: '2024-01-21', views: 1950, visitors: 580 },
        ],
        topContent: [
          {
            title: 'Annual Sports Day 2024',
            type: 'post',
            views: 2340,
            engagement: 85,
          },
          {
            title: 'New Library Books Available',
            type: 'post',
            views: 1890,
            engagement: 72,
          },
          {
            title: 'Parent-Teacher Meeting',
            type: 'event',
            views: 1650,
            engagement: 68,
          },
          {
            title: 'Science Fair Results',
            type: 'news',
            views: 1420,
            engagement: 91,
          },
          {
            title: 'Cultural Festival',
            type: 'event',
            views: 1280,
            engagement: 76,
          },
        ],
        contentTypes: [
          { name: 'Posts', value: 45, color: '#3B82F6' },
          { name: 'Events', value: 12, color: '#10B981' },
          { name: 'News', value: 8, color: '#8B5CF6' },
        ],
        recentActivity: [
          {
            id: 1,
            action: 'Published',
            content: 'Annual Sports Day 2024',
            timestamp: '2 hours ago',
            views: 234,
          },
          {
            id: 2,
            action: 'Updated',
            content: 'Parent-Teacher Meeting',
            timestamp: '4 hours ago',
            views: 156,
          },
          {
            id: 3,
            action: 'Created',
            content: 'Science Fair Results',
            timestamp: '1 day ago',
            views: 89,
          },
        ],
      };
      
      setAnalyticsData(mockData);
    } catch (error) {
      console.error('Failed to fetch analytics:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const getChangeIcon = (change: number) => {
    if (change > 0) {
      return <ArrowTrendingUpIcon className="h-4 w-4 text-green-500" />;
    } else if (change < 0) {
      return <ArrowTrendingDownIcon className="h-4 w-4 text-red-500" />;
    }
    return null;
  };

  const getChangeColor = (change: number) => {
    if (change > 0) return 'text-green-600';
    if (change < 0) return 'text-red-600';
    return 'text-gray-600';
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!analyticsData) {
    return (
      <div className="text-center py-12">
        <ChartBarIcon className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-sm font-medium text-gray-900">No analytics data available</h3>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
          <p className="text-gray-600">Track your content performance and engagement</p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <EyeIcon className="h-6 w-6 text-gray-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Total Views</dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900">
                      {formatNumber(analyticsData.overview.totalViews)}
                    </div>
                    <div className={`ml-2 flex items-baseline text-sm font-semibold ${getChangeColor(analyticsData.overview.viewsChange)}`}>
                      {getChangeIcon(analyticsData.overview.viewsChange)}
                      <span className="ml-1">
                        {Math.abs(analyticsData.overview.viewsChange)}%
                      </span>
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <UserGroupIcon className="h-6 w-6 text-gray-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Visitors</dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900">
                      {formatNumber(analyticsData.overview.totalVisitors)}
                    </div>
                    <div className={`ml-2 flex items-baseline text-sm font-semibold ${getChangeColor(analyticsData.overview.visitorsChange)}`}>
                      {getChangeIcon(analyticsData.overview.visitorsChange)}
                      <span className="ml-1">
                        {Math.abs(analyticsData.overview.visitorsChange)}%
                      </span>
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <DocumentTextIcon className="h-6 w-6 text-gray-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Total Posts</dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900">
                      {analyticsData.overview.totalPosts}
                    </div>
                    <div className={`ml-2 flex items-baseline text-sm font-semibold ${getChangeColor(analyticsData.overview.postsChange)}`}>
                      {getChangeIcon(analyticsData.overview.postsChange)}
                      <span className="ml-1">
                        {Math.abs(analyticsData.overview.postsChange)}%
                      </span>
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <CalendarDaysIcon className="h-6 w-6 text-gray-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Total Events</dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900">
                      {analyticsData.overview.totalEvents}
                    </div>
                    <div className={`ml-2 flex items-baseline text-sm font-semibold ${getChangeColor(analyticsData.overview.eventsChange)}`}>
                      {getChangeIcon(analyticsData.overview.eventsChange)}
                      <span className="ml-1">
                        {Math.abs(analyticsData.overview.eventsChange)}%
                      </span>
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Page Views Chart */}
        <div className="lg:col-span-2 bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Page Views Over Time</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analyticsData.pageViews}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="date" 
                  tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                />
                <YAxis />
                <Tooltip 
                  labelFormatter={(value) => new Date(value).toLocaleDateString()}
                  formatter={(value, name) => [value, name === 'views' ? 'Views' : 'Visitors']}
                />
                <Area 
                  type="monotone" 
                  dataKey="views" 
                  stackId="1" 
                  stroke="#3B82F6" 
                  fill="#3B82F6" 
                  fillOpacity={0.6}
                />
                <Area 
                  type="monotone" 
                  dataKey="visitors" 
                  stackId="2" 
                  stroke="#10B981" 
                  fill="#10B981" 
                  fillOpacity={0.6}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Content Distribution */}
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Content Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={analyticsData.contentTypes}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {analyticsData.contentTypes.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {analyticsData.contentTypes.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded-full mr-2"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-gray-700">{item.name}</span>
                </div>
                <span className="text-sm font-medium text-gray-900">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Content */}
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Top Performing Content</h3>
          <div className="space-y-4">
            {analyticsData.topContent.map((content, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium capitalize ${
                      content.type === 'post' ? 'bg-blue-100 text-blue-800' :
                      content.type === 'event' ? 'bg-green-100 text-green-800' :
                      'bg-purple-100 text-purple-800'
                    }`}>
                      {content.type}
                    </span>
                    <span className="ml-2 text-sm font-medium text-gray-900 truncate">
                      {content.title}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center text-xs text-gray-500">
                    <EyeIcon className="h-3 w-3 mr-1" />
                    {formatNumber(content.views)} views
                    <span className="ml-3">
                      {content.engagement}% engagement
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {analyticsData.recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">{activity.action}</span> {activity.content}
                  </p>
                  <p className="text-xs text-gray-500">{activity.timestamp}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{activity.views}</p>
                  <p className="text-xs text-gray-500">views</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
