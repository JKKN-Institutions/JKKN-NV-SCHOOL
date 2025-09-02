'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import PostEditor from '../components/PostEditor';

export default function NewPostPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = async (postData: any, action: 'draft' | 'publish' | 'schedule') => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`,
        },
        body: JSON.stringify({
          ...postData,
          status: action === 'draft' ? 'draft' : action === 'schedule' ? 'scheduled' : 'published',
        }),
      });

      if (response.ok) {
        const result = await response.json();
        router.push('/dashboard/posts');
      } else {
        throw new Error('Failed to create post');
      }
    } catch (error) {
      console.error('Error creating post:', error);
      alert('Failed to create post. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Create New Post</h1>
          <p className="text-gray-600">Write and publish a new blog post</p>
        </div>
      </div>

      <PostEditor
        onSave={handleSave}
        isLoading={isLoading}
        mode="create"
      />
    </div>
  );
}
