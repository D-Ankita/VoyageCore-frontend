'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useCreateTrip } from '@/hooks/useTrips';

const createTripSchema = z.object({
  destination: z.string().min(1, 'Destination is required'),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required'),
  budget: z.number().min(1, 'Budget must be greater than 0'),
  passengers: z.number().min(1).max(10).optional(),
  preferences: z.object({
    food: z.array(z.string()).optional(),
    nature: z.boolean().optional(),
    nightlife: z.boolean().optional(),
    culture: z.boolean().optional(),
    adventure: z.boolean().optional(),
    relaxation: z.boolean().optional(),
  }).optional(),
}).refine((data) => new Date(data.endDate) > new Date(data.startDate), {
  message: 'End date must be after start date',
  path: ['endDate'],
});

type CreateTripFormData = z.infer<typeof createTripSchema>;

export default function NewTripPage() {
  const router = useRouter();
  const createTrip = useCreateTrip();
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<CreateTripFormData>({
    resolver: zodResolver(createTripSchema),
    defaultValues: {
      passengers: 1,
      preferences: {},
    },
  });

  const onSubmit = async (data: CreateTripFormData) => {
    try {
      const trip = await createTrip.mutateAsync(data);
      router.push(`/trips/${trip._id}`);
    } catch (error) {
      console.error('Failed to create trip:', error);
    }
  };

  const startDate = watch('startDate');

  return (
    <DashboardLayout>
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Create New Trip</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-lg shadow p-8 space-y-6">
          <div>
            <label htmlFor="destination" className="block text-sm font-medium text-gray-700 mb-2">
              Destination *
            </label>
            <input
              {...register('destination')}
              type="text"
              id="destination"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              placeholder="e.g., Paris, Tokyo, New York"
            />
            {errors.destination && (
              <p className="mt-1 text-sm text-red-600">{errors.destination.message}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-2">
                Start Date *
              </label>
              <input
                {...register('startDate')}
                type="date"
                id="startDate"
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              />
              {errors.startDate && (
                <p className="mt-1 text-sm text-red-600">{errors.startDate.message}</p>
              )}
            </div>
            <div>
              <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 mb-2">
                End Date *
              </label>
              <input
                {...register('endDate')}
                type="date"
                id="endDate"
                min={startDate || new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              />
              {errors.endDate && (
                <p className="mt-1 text-sm text-red-600">{errors.endDate.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-2">
                Budget (USD) *
              </label>
              <input
                {...register('budget', { valueAsNumber: true })}
                type="number"
                id="budget"
                min="1"
                step="0.01"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              />
              {errors.budget && (
                <p className="mt-1 text-sm text-red-600">{errors.budget.message}</p>
              )}
            </div>
            <div>
              <label htmlFor="passengers" className="block text-sm font-medium text-gray-700 mb-2">
                Passengers
              </label>
              <input
                {...register('passengers', { valueAsNumber: true })}
                type="number"
                id="passengers"
                min="1"
                max="10"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Preferences</label>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  {...register('preferences.nature')}
                  type="checkbox"
                  className="mr-2"
                />
                <span>Nature & Outdoors</span>
              </label>
              <label className="flex items-center">
                <input
                  {...register('preferences.culture')}
                  type="checkbox"
                  className="mr-2"
                />
                <span>Culture & History</span>
              </label>
              <label className="flex items-center">
                <input
                  {...register('preferences.nightlife')}
                  type="checkbox"
                  className="mr-2"
                />
                <span>Nightlife</span>
              </label>
              <label className="flex items-center">
                <input
                  {...register('preferences.adventure')}
                  type="checkbox"
                  className="mr-2"
                />
                <span>Adventure</span>
              </label>
              <label className="flex items-center">
                <input
                  {...register('preferences.relaxation')}
                  type="checkbox"
                  className="mr-2"
                />
                <span>Relaxation</span>
              </label>
            </div>
          </div>

          {createTrip.error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {createTrip.error instanceof Error
                ? createTrip.error.message
                : 'Failed to create trip'}
            </div>
          )}

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={createTrip.isPending}
              className="flex-1 bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 disabled:opacity-50"
            >
              {createTrip.isPending ? 'Creating...' : 'Create Trip'}
            </button>
            <button
              type="button"
              onClick={() => router.back()}
              className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}

