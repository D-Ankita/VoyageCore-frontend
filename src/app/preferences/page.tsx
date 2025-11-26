'use client';

import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { usePreferences, useUpdatePreferences } from '@/hooks/usePreferences';
import { useUserId } from '@/hooks/useUser';

export default function PreferencesPage() {
  const userId = useUserId();
  const { data: preferences, isLoading } = usePreferences(userId || '');
  const updatePreferences = useUpdatePreferences(userId);

  const [formData, setFormData] = useState({
    food: [] as string[],
    nature: false,
    nightlife: false,
    culture: false,
    adventure: false,
    relaxation: false,
    budget: 0,
  });

  useEffect(() => {
    // In production, get userId from JWT token or user context
    // For now, we'll need to extract it from the API response
    // This is a simplified version
    if (preferences) {
      setFormData({
        food: preferences.food || [],
        nature: preferences.nature || false,
        nightlife: preferences.nightlife || false,
        culture: preferences.culture || false,
        adventure: preferences.adventure || false,
        relaxation: preferences.relaxation || false,
        budget: preferences.budget || 0,
      });
    }
  }, [preferences]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (userId) {
      updatePreferences.mutate(formData, {
        onSuccess: () => {
          // Show success message
        },
      });
    }
  };

  const toggleFood = (item: string) => {
    setFormData((prev) => ({
      ...prev,
      food: prev.food.includes(item)
        ? prev.food.filter((f) => f !== item)
        : [...prev.food, item],
    }));
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">Loading preferences...</div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Travel Preferences</h1>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-8 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Budget (USD)
            </label>
            <input
              type="number"
              value={formData.budget}
              onChange={(e) => setFormData({ ...formData, budget: Number(e.target.value) })}
              min="0"
              step="0.01"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Preferred Cuisines
            </label>
            <div className="flex flex-wrap gap-2">
              {['Italian', 'French', 'Japanese', 'Mexican', 'Thai', 'Indian', 'Chinese'].map(
                (cuisine) => (
                  <button
                    key={cuisine}
                    type="button"
                    onClick={() => toggleFood(cuisine)}
                    className={`px-4 py-2 rounded-lg border transition-colors ${
                      formData.food.includes(cuisine)
                        ? 'bg-primary-600 text-white border-primary-600'
                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {cuisine}
                  </button>
                )
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Travel Interests
            </label>
            <div className="space-y-2">
              {[
                { key: 'nature', label: '🌲 Nature & Outdoors' },
                { key: 'culture', label: '🏛️ Culture & History' },
                { key: 'nightlife', label: '🍸 Nightlife' },
                { key: 'adventure', label: '⛰️ Adventure' },
                { key: 'relaxation', label: '🏖️ Relaxation' },
              ].map(({ key, label }) => (
                <label key={key} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData[key as keyof typeof formData] as boolean}
                    onChange={(e) =>
                      setFormData({ ...formData, [key]: e.target.checked })
                    }
                    className="mr-3 w-5 h-5"
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </div>

          {updatePreferences.isError && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              Failed to update preferences
            </div>
          )}

          {updatePreferences.isSuccess && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
              Preferences updated successfully!
            </div>
          )}

          <button
            type="submit"
            disabled={updatePreferences.isPending || !userId}
            className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 disabled:opacity-50"
          >
            {updatePreferences.isPending ? 'Saving...' : 'Save Preferences'}
          </button>
        </form>

        {!userId && (
          <div className="mt-4 bg-yellow-50 border border-yellow-200 text-yellow-700 px-4 py-3 rounded-lg">
            Please log in to manage your preferences.
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

