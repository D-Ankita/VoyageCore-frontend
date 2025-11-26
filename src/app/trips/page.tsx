'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useTrips } from '@/hooks/useTrips';
import { useDeleteTrip } from '@/hooks/useTrips';
import Link from 'next/link';
import { formatDate, formatCurrency, getStatusColor, daysBetween } from '@/lib/utils';

export default function TripsPage() {
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState('-createdAt');
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [destinationFilter, setDestinationFilter] = useState('');

  const { data, isLoading, error } = useTrips({
    page,
    limit: 10,
    sort,
    status: statusFilter || undefined,
    destination: destinationFilter || undefined,
  });

  const deleteTrip = useDeleteTrip();

  const handleDelete = async (tripId: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this trip?')) {
      deleteTrip.mutate(tripId);
    }
  };

  return (
    <DashboardLayout>
      <div>
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">My Trips</h1>
            <p className="text-gray-600">Manage and view all your trip plans</p>
          </div>
          <Link
            href="/trips/new"
            className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            + New Trip
          </Link>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              >
                <option value="-createdAt">Newest First</option>
                <option value="createdAt">Oldest First</option>
                <option value="-budget">Budget: High to Low</option>
                <option value="budget">Budget: Low to High</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              >
                <option value="">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="completed">Completed</option>
                <option value="failed">Failed</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Destination</label>
              <input
                type="text"
                value={destinationFilter}
                onChange={(e) => setDestinationFilter(e.target.value)}
                placeholder="Search destination..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={() => {
                  setStatusFilter('');
                  setDestinationFilter('');
                }}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {/* Trips List */}
        <div className="bg-white rounded-lg shadow">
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
              <p className="text-gray-500 mb-4">No trips found.</p>
              <Link
                href="/trips/new"
                className="inline-block px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
              >
                Create Your First Trip
              </Link>
            </div>
          )}

          {data && data.trips.length > 0 && (
            <>
              <div className="divide-y">
                {data.trips.map((trip) => (
                  <div key={trip._id} className="p-6 hover:bg-gray-50">
                    <div className="flex justify-between items-start">
                      <Link href={`/trips/${trip._id}`} className="flex-1">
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
                      </Link>
                      <div className="flex items-center gap-3">
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                            trip.status.status
                          )}`}
                        >
                          {trip.status.status}
                        </span>
                        <button
                          onClick={(e) => handleDelete(trip._id, e)}
                          className="text-red-600 hover:text-red-700 px-2"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {data.totalPages > 1 && (
                <div className="p-6 border-t flex justify-between items-center">
                  <div className="text-sm text-gray-600">
                    Showing {((page - 1) * 10) + 1} to {Math.min(page * 10, data.total)} of {data.total} trips
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={!data.hasPrev}
                      className="px-4 py-2 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                    >
                      Previous
                    </button>
                    <button
                      onClick={() => setPage((p) => p + 1)}
                      disabled={!data.hasNext}
                      className="px-4 py-2 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

