'use client';

import { use } from 'react';
import { useRouter } from 'next/navigation';
import { useTrip } from '@/lib/hooks/useTrips';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Skeleton';
import { Timeline, TimelineItem } from '@/components/ui/Timeline';
import { 
  Calendar, 
  MapPin, 
  Wallet, 
  Download, 
  Share2, 
  Edit,
  Cloud,
  Navigation,
  Clock,
  DollarSign,
  Utensils,
  Hotel,
  Activity as ActivityIcon
} from 'lucide-react';
import { format, differenceInDays } from 'date-fns';
import Link from 'next/link';

interface TripDetailPageProps {
  params: Promise<{ id: string }>;
}

export default function TripDetailPage({ params }: TripDetailPageProps) {
  const resolvedParams = use(params);
  const router = useRouter();
  const { data: trip, isLoading, error } = useTrip(resolvedParams.id);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Skeleton height={200} className="mb-6" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Skeleton height={400} />
            </div>
            <div>
              <Skeleton height={400} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !trip) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card padding="lg">
            <div className="text-center py-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Trip not found</h2>
              <p className="text-gray-600 mb-6">
                The trip you're looking for doesn't exist or has been deleted.
              </p>
              <Button onClick={() => router.push('/dashboard')}>
                Back to Dashboard
              </Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  const startDate = new Date(trip.startDate);
  const endDate = new Date(trip.endDate);
  const duration = differenceInDays(endDate, startDate) + 1;

  const statusVariants: Record<typeof trip.status, 'default' | 'primary' | 'success' | 'warning' | 'danger'> = {
    draft: 'default',
    planning: 'warning',
    confirmed: 'primary',
    in_progress: 'success',
    completed: 'default',
    cancelled: 'danger',
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Card variant="elevated" padding="lg" className="mb-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-gray-900">{trip.destination}</h1>
                <Badge variant={statusVariants[trip.status]}>
                  {trip.status.replace('_', ' ')}
                </Badge>
              </div>
              <div className="flex flex-wrap gap-4 text-gray-600">
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2" />
                  <span>
                    {format(startDate, 'MMM d')} - {format(endDate, 'MMM d, yyyy')}
                  </span>
                </div>
                <div className="flex items-center">
                  <Clock className="h-5 w-5 mr-2" />
                  <span>{duration} days</span>
                </div>
                <div className="flex items-center">
                  <Wallet className="h-5 w-5 mr-2" />
                  <span>
                    {trip.budget.currency} {trip.budget.total.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Link href={`/trips/${trip.id}/edit`}>
                <Button variant="primary" size="sm">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
              </Link>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Itinerary */}
            <Card padding="lg">
              <CardHeader>
                <CardTitle>Itinerary</CardTitle>
                {trip.itinerary ? (
                  <CardDescription>
                    Generated on {format(new Date(trip.itinerary.generatedAt), 'MMM d, yyyy')}
                  </CardDescription>
                ) : (
                  <CardDescription>
                    Your itinerary is being generated...
                  </CardDescription>
                )}
              </CardHeader>
              <CardContent>
                {trip.itinerary ? (
                  <div className="space-y-6">
                    {trip.itinerary.days.map((day, idx) => (
                      <div key={day.day} className="border-b border-gray-200 last:border-0 pb-6 last:pb-0">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900">
                              Day {day.day}
                            </h3>
                            <p className="text-sm text-gray-600">
                              {format(new Date(day.date), 'EEEE, MMMM d')}
                            </p>
                          </div>
                          {day.weather && (
                            <div className="flex items-center text-sm text-gray-600">
                              <Cloud className="h-4 w-4 mr-2" />
                              <span>
                                {day.weather.temp.min}°-{day.weather.temp.max}°
                                {day.weather.temp.unit}
                              </span>
                            </div>
                          )}
                        </div>

                        <Timeline>
                          {day.activities.map((activity, activityIdx) => (
                            <TimelineItem
                              key={activity.id}
                              time={activity.time}
                              title={activity.title}
                              description={activity.description}
                              icon={<ActivityIcon className="h-5 w-5" />}
                              isLast={activityIdx === day.activities.length - 1 && day.meals.length === 0}
                            />
                          ))}
                          {day.meals.map((meal, mealIdx) => (
                            <TimelineItem
                              key={meal.id}
                              time={meal.time}
                              title={`${meal.type.charAt(0).toUpperCase() + meal.type.slice(1)}`}
                              description={meal.restaurant || meal.location.name}
                              icon={<Utensils className="h-5 w-5" />}
                              isLast={mealIdx === day.meals.length - 1}
                            />
                          ))}
                        </Timeline>

                        {day.accommodation && (
                          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                            <div className="flex items-center text-sm">
                              <Hotel className="h-4 w-4 mr-2 text-gray-600" />
                              <span className="font-medium">{day.accommodation.name}</span>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-100 mb-4">
                      <MapPin className="h-8 w-8 text-primary-600 animate-pulse" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Creating your itinerary
                    </h3>
                    <p className="text-gray-600">
                      Our AI is planning the perfect trip for you. This usually takes 1-2 minutes.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Map Placeholder */}
            <Card padding="none">
              <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600">Map view coming soon</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Budget Overview */}
            <Card padding="lg">
              <CardHeader>
                <CardTitle>Budget</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600">Total Budget</span>
                      <span className="font-semibold text-lg">
                        {trip.budget.currency} {trip.budget.total.toLocaleString()}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-primary-600 h-2 rounded-full"
                        style={{
                          width: `${Math.min((trip.budget.spent / trip.budget.total) * 100, 100)}%`,
                        }}
                      />
                    </div>
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-xs text-gray-500">
                        Spent: {trip.budget.currency} {trip.budget.spent.toLocaleString()}
                      </span>
                      <span className="text-xs text-gray-500">
                        {Math.round((trip.budget.spent / trip.budget.total) * 100)}%
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-4 space-y-2">
                    {Object.entries(trip.budget.breakdown).map(([category, amount]) => (
                      <div key={category} className="flex justify-between text-sm">
                        <span className="text-gray-600 capitalize">{category}</span>
                        <span className="font-medium">
                          {trip.budget.currency} {amount.toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Link href={`/trips/${trip.id}/budget`}>
                    <Button variant="outline" size="sm" fullWidth>
                      <DollarSign className="h-4 w-4 mr-2" />
                      Manage Budget
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Preferences */}
            <Card padding="lg">
              <CardHeader>
                <CardTitle>Travel Preferences</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Style</p>
                    <Badge variant="primary">{trip.preferences.travelStyle}</Badge>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Pace</p>
                    <Badge variant="info">{trip.preferences.pace}</Badge>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Interests</p>
                    <div className="flex flex-wrap gap-1">
                      {trip.preferences.interests.map((interest, idx) => (
                        <Badge key={idx} size="sm">
                          {interest}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Accommodation</p>
                    <Badge>{trip.preferences.accommodationType}</Badge>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Transportation</p>
                    <Badge>{trip.preferences.transportation}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card padding="lg">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" fullWidth>
                    <Navigation className="h-4 w-4 mr-2" />
                    Open in Maps
                  </Button>
                  <Button variant="outline" size="sm" fullWidth>
                    <Cloud className="h-4 w-4 mr-2" />
                    Weather Forecast
                  </Button>
                  <Link href={`/trips/${trip.id}/notes`}>
                    <Button variant="outline" size="sm" fullWidth>
                      Add Notes
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

