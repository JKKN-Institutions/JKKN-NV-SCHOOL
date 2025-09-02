'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import NewsEditor from '../components/NewsEditor';

export default function NewNewsPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = async (newsData: any, action: 'draft' | 'publish') => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/news', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`,
        },
        body: JSON.stringify({
          ...newsData,
          status: action === 'draft' ? 'draft' : 'published',
        }),
      });

      if (response.ok) {
        const result = await response.json();
        router.push('/dashboard/news');
      } else {
        throw new Error('Failed to create news');
      }
    } catch (error) {
      console.error('Error creating news:', error);
      alert('Failed to create news. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Create News</h1>
          <p className="text-gray-600">Create and publish school news and announcements</p>
        </div>
      </div>

      <NewsEditor
        onSave={handleSave}
        isLoading={isLoading}
        mode="create"
      />
    </div>
  );
}
