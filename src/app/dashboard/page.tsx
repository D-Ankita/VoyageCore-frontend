'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useTrips } from '@/hooks/useTrips';
import Link from 'next/link';
import { formatDate, formatCurrency, getStatusColor, daysBetween } from '@/lib/utils';

export default function DashboardPage() {
  const { data, isLoading, error } = useTrips({ limit: 5, sort: '-createdAt' });

  return (
    <DashboardLayout>
      <div>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's an overview of your trips.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-sm text-gray-600 mb-1">Total Trips</div>
            <div className="text-3xl font-bold text-gray-900">{data?.total || 0}</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-sm text-gray-600 mb-1">Completed</div>
            <div className="text-3xl font-bold text-green-600">
              {data?.trips.filter((t) => t.status.status === 'completed').length || 0}
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-sm text-gray-600 mb-1">In Progress</div>
            <div className="text-3xl font-bold text-blue-600">
              {data?.trips.filter((t) => t.status.status === 'processing').length || 0}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-900">Recent Trips</h2>
            <Link
              href="/trips/new"
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              New Trip
            </Link>
          </div>

          {isLoading && (
            <div className="p-8 text-center text-gray-500">Loading trips...</div>
          )}

          {error && (
            <div className="p-8 text-center text-red-600">
              Error loading trips. Please try again.
            </div>
          )}

          {data && data.trips.length === 0 && (
            <div className="p-8 text-center">
              <p className="text-gray-500 mb-4">No trips yet. Create your first trip!</p>
              <Link
                href="/trips/new"
                className="inline-block px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                Create Trip
              </Link>
            </div>
          )}

          {data && data.trips.length > 0 && (
            <div className="divide-y">
              {data.trips.map((trip) => (
                <Link
                  key={trip._id}
                  href={`/trips/${trip._id}`}
                  className="block p-6 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {trip.destination}
                      </h3>
                      <div className="flex gap-4 text-sm text-gray-600 mb-2">
                        <span>{formatDate(trip.startDate)}</span>
                        <span>→</span>
                        <span>{formatDate(trip.endDate)}</span>
                        <span>({daysBetween(trip.startDate, trip.endDate)} days)</span>
                      </div>
                      <div className="flex gap-4 text-sm text-gray-600">
                        <span>Budget: {formatCurrency(trip.budget)}</span>
                        {trip.totalCost && (
                          <span>Cost: {formatCurrency(trip.totalCost)}</span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                          trip.status.status
                        )}`}
                      >
                        {trip.status.status}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {data && data.total > 5 && (
            <div className="p-6 border-t text-center">
              <Link
                href="/trips"
                className="text-primary-600 hover:text-primary-700 font-semibold"
              >
                View All Trips →
              </Link>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

