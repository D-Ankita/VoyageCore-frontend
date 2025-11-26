'use client';

import { useParams, useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useTrip, useOptimizeTrip } from '@/hooks/useTrips';
import { formatDate, formatCurrency, getStatusColor, daysBetween } from '@/lib/utils';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

export default function TripDetailPage() {
  const params = useParams();
  const router = useRouter();
  const tripId = params.id as string;

  // Poll every 5 seconds if trip is pending or processing
  const { data: trip, isLoading } = useTrip(tripId, {
    refetchInterval: (data) => {
      if (data?.status.status === 'pending' || data?.status.status === 'processing') {
        return 5000; // Poll every 5 seconds
      }
      return false; // Don't poll if completed or failed
    },
  });

  const optimizeTrip = useOptimizeTrip();

  const handleOptimize = () => {
    if (confirm('Re-optimize this trip? This will queue a new optimization job.')) {
      optimizeTrip.mutate(tripId);
    }
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">Loading trip details...</div>
      </DashboardLayout>
    );
  }

  if (!trip) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">Trip not found</p>
          <button
            onClick={() => router.push('/trips')}
            className="px-6 py-3 bg-primary-600 text-white rounded-lg"
          >
            Back to Trips
          </button>
        </div>
      </DashboardLayout>
    );
  }

  // Prepare chart data
  const dailyCostData =
    trip.itinerary?.map((day) => ({
      day: `Day ${day.day}`,
      cost: day.totalCost,
    })) || [];

  const activityTypeData =
    trip.itinerary?.reduce((acc, day) => {
      day.activities.forEach((activity) => {
        acc[activity.type] = (acc[activity.type] || 0) + 1;
      });
      return acc;
    }, {} as Record<string, number>) || {};

  const activityChartData = Object.entries(activityTypeData).map(([type, count]) => ({
    type,
    count,
  }));

  return (
    <DashboardLayout>
      <div>
        <div className="mb-6 flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{trip.destination}</h1>
            <div className="flex gap-4 text-gray-600">
              <span>{formatDate(trip.startDate)}</span>
              <span>→</span>
              <span>{formatDate(trip.endDate)}</span>
              <span>({daysBetween(trip.startDate, trip.endDate)} days)</span>
            </div>
          </div>
          <div className="flex gap-3">
            <span
              className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(
                trip.status.status
              )}`}
            >
              {trip.status.status}
            </span>
            <button
              onClick={handleOptimize}
              disabled={optimizeTrip.isPending}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50"
            >
              {optimizeTrip.isPending ? 'Optimizing...' : 'Re-optimize'}
            </button>
          </div>
        </div>

        {/* Status Progress */}
        {trip.status.status === 'processing' && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
              <div>
                <p className="font-semibold text-blue-900">Processing your trip...</p>
                <p className="text-sm text-blue-700">
                  {trip.status.message || 'Our AI agents are planning your perfect trip'}
                </p>
                {trip.status.progress && (
                  <div className="mt-2 w-full bg-blue-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${trip.status.progress}%` }}
                    ></div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Budget Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-sm text-gray-600 mb-1">Budget</div>
            <div className="text-2xl font-bold text-gray-900">{formatCurrency(trip.budget)}</div>
          </div>
          {trip.totalCost && (
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-sm text-gray-600 mb-1">Estimated Cost</div>
              <div className="text-2xl font-bold text-gray-900">{formatCurrency(trip.totalCost)}</div>
            </div>
          )}
          {trip.totalCost && (
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-sm text-gray-600 mb-1">Remaining</div>
              <div
                className={`text-2xl font-bold ${
                  trip.budget - trip.totalCost >= 0 ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {formatCurrency(trip.budget - trip.totalCost)}
              </div>
            </div>
          )}
        </div>

        {/* Itinerary */}
        {trip.itinerary && trip.itinerary.length > 0 && (
          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <h2 className="text-xl font-semibold mb-6">Itinerary</h2>
            <div className="space-y-6">
              {trip.itinerary.map((day) => (
                <div key={day.day} className="border-l-4 border-primary-500 pl-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-semibold text-lg">Day {day.day}</h3>
                      <p className="text-sm text-gray-600">{formatDate(day.date)}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-600">Total Cost</div>
                      <div className="font-semibold">{formatCurrency(day.totalCost)}</div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {day.activities.map((activity, idx) => (
                      <div key={idx} className="bg-gray-50 rounded-lg p-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-semibold">{activity.name}</h4>
                            <p className="text-sm text-gray-600">{activity.type}</p>
                            <p className="text-sm text-gray-500">{activity.location}</p>
                            {activity.description && (
                              <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                            )}
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-gray-600">
                              {activity.startTime} - {activity.endTime}
                            </div>
                            <div className="font-semibold">{formatCurrency(activity.cost)}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  {day.notes && (
                    <p className="mt-3 text-sm text-gray-600 italic">{day.notes}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Charts */}
        {trip.itinerary && trip.itinerary.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold mb-4">Daily Costs</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={dailyCostData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                  <Line type="monotone" dataKey="cost" stroke="#667eea" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold mb-4">Activity Types</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={activityChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="type" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#764ba2" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {!trip.itinerary && trip.status.status !== 'completed' && (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <p className="text-gray-500">
              {trip.status.status === 'pending' || trip.status.status === 'processing'
                ? 'Your trip is being planned. Check back soon!'
                : 'Trip planning failed. Please try creating a new trip.'}
            </p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

