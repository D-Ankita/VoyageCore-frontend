import Link from 'next/link';
import { Trip } from '@/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Calendar, MapPin, Wallet, ArrowRight } from 'lucide-react';
import { format, differenceInDays } from 'date-fns';

interface TripCardProps {
  trip: Trip;
}

export function TripCard({ trip }: TripCardProps) {
  const startDate = new Date(trip.startDate);
  const endDate = new Date(trip.endDate);
  const duration = differenceInDays(endDate, startDate) + 1;
  
  const statusVariants: Record<Trip['status'], 'default' | 'primary' | 'success' | 'warning' | 'danger'> = {
    draft: 'default',
    planning: 'warning',
    confirmed: 'primary',
    in_progress: 'success',
    completed: 'default',
    cancelled: 'danger',
  };

  const statusLabels: Record<Trip['status'], string> = {
    draft: 'Draft',
    planning: 'Planning',
    confirmed: 'Confirmed',
    in_progress: 'In Progress',
    completed: 'Completed',
    cancelled: 'Cancelled',
  };

  return (
    <Card variant="elevated" className="hover:shadow-xl transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle>{trip.destination}</CardTitle>
            <CardDescription className="mt-2 flex items-center text-gray-500">
              <Calendar className="h-4 w-4 mr-1" />
              {format(startDate, 'MMM d, yyyy')} - {format(endDate, 'MMM d, yyyy')}
            </CardDescription>
          </div>
          <Badge variant={statusVariants[trip.status]}>
            {statusLabels[trip.status]}
          </Badge>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="h-4 w-4 mr-2 text-primary-600" />
            <span>{duration} {duration === 1 ? 'day' : 'days'}</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-600">
            <Wallet className="h-4 w-4 mr-2 text-primary-600" />
            <span>
              {trip.budget.currency} {trip.budget.total.toLocaleString()}
              {trip.budget.spent > 0 && (
                <span className="ml-1 text-gray-400">
                  ({Math.round((trip.budget.spent / trip.budget.total) * 100)}% spent)
                </span>
              )}
            </span>
          </div>

          {trip.preferences && (
            <div className="flex flex-wrap gap-1 mt-2">
              <Badge size="sm" variant="info">
                {trip.preferences.travelStyle}
              </Badge>
              <Badge size="sm" variant="info">
                {trip.preferences.pace} pace
              </Badge>
              {trip.preferences.interests.slice(0, 2).map((interest, idx) => (
                <Badge key={idx} size="sm">
                  {interest}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter>
        <Link href={`/trips/${trip.id}`} className="w-full">
          <Button variant="primary" fullWidth>
            View Details
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}

