'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import EventEditor from '../components/EventEditor';

export default function NewEventPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = async (eventData: any, action: 'draft' | 'publish') => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/events', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`,
        },
        body: JSON.stringify({
          ...eventData,
          status: action === 'draft' ? 'draft' : 'published',
        }),
      });

      if (response.ok) {
        const result = await response.json();
        router.push('/dashboard/events');
      } else {
        throw new Error('Failed to create event');
      }
    } catch (error) {
      console.error('Error creating event:', error);
      alert('Failed to create event. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Create New Event</h1>
          <p className="text-gray-600">Schedule and manage a new school event</p>
        </div>
      </div>

      <EventEditor
        onSave={handleSave}
        isLoading={isLoading}
        mode="create"
      />
    </div>
  );
}
