'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCreateTrip } from '@/lib/hooks/useTrips';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { 
  tripBasicInfoSchema, 
  tripPreferencesSchema, 
  tripBudgetSchema,
  TripBasicInfo,
  TripPreferences,
  TripBudget
} from '@/lib/validations/trip';
import { ChevronRight, ChevronLeft, Check, MapPin, Settings, Wallet } from 'lucide-react';

export default function NewTripPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [basicInfo, setBasicInfo] = useState<TripBasicInfo | null>(null);
  const [preferences, setPreferences] = useState<TripPreferences | null>(null);
  const createTripMutation = useCreateTrip();

  const steps = [
    { number: 1, title: 'Basic Info', icon: MapPin },
    { number: 2, title: 'Preferences', icon: Settings },
    { number: 3, title: 'Budget', icon: Wallet },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Create New Trip</h1>
          <p className="text-gray-600 mt-2">
            Let's plan your next adventure together
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((s, idx) => {
              const Icon = s.icon;
              const isActive = step === s.number;
              const isCompleted = step > s.number;
              
              return (
                <div key={s.number} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div
                      className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all ${
                        isCompleted
                          ? 'bg-primary-600 border-primary-600 text-white'
                          : isActive
                          ? 'border-primary-600 text-primary-600 bg-white'
                          : 'border-gray-300 text-gray-400 bg-white'
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="h-6 w-6" />
                      ) : (
                        <Icon className="h-6 w-6" />
                      )}
                    </div>
                    <span
                      className={`text-sm mt-2 font-medium ${
                        isActive ? 'text-primary-600' : 'text-gray-600'
                      }`}
                    >
                      {s.title}
                    </span>
                  </div>
                  {idx < steps.length - 1 && (
                    <div
                      className={`h-0.5 flex-1 mx-2 ${
                        step > s.number ? 'bg-primary-600' : 'bg-gray-300'
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Step Content */}
        <Card padding="lg">
          {step === 1 && (
            <Step1BasicInfo
              onNext={(data) => {
                setBasicInfo(data);
                setStep(2);
              }}
              defaultValues={basicInfo || undefined}
            />
          )}
          {step === 2 && (
            <Step2Preferences
              onNext={(data) => {
                setPreferences(data);
                setStep(3);
              }}
              onBack={() => setStep(1)}
              defaultValues={preferences || undefined}
            />
          )}
          {step === 3 && (
            <Step3Budget
              onBack={() => setStep(2)}
              onSubmit={async (budgetData) => {
                if (!basicInfo || !preferences) return;

                try {
                  const tripData = {
                    destination: basicInfo.destination,
                    startDate: basicInfo.startDate,
                    endDate: basicInfo.endDate,
                    preferences: {
                      ...preferences,
                    },
                    budget: {
                      ...budgetData,
                      spent: 0,
                    },
                    status: 'planning' as const,
                  };

                  const newTrip = await createTripMutation.mutateAsync(tripData);
                  router.push(`/trips/${newTrip.id}`);
                } catch (error) {
                  console.error('Failed to create trip:', error);
                }
              }}
              loading={createTripMutation.isPending}
            />
          )}
        </Card>
      </div>
    </div>
  );
}

// Step 1: Basic Info
function Step1BasicInfo({
  onNext,
  defaultValues,
}: {
  onNext: (data: TripBasicInfo) => void;
  defaultValues?: TripBasicInfo;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TripBasicInfo>({
    resolver: zodResolver(tripBasicInfoSchema),
    defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-6">
      <CardHeader>
        <CardTitle>Where are you going?</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <Input
            label="Destination"
            placeholder="e.g., Paris, France"
            error={errors.destination?.message}
            {...register('destination')}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Start Date"
              type="date"
              error={errors.startDate?.message}
              {...register('startDate')}
            />
            <Input
              label="End Date"
              type="date"
              error={errors.endDate?.message}
              {...register('endDate')}
            />
          </div>
        </div>

        <div className="flex justify-end mt-6">
          <Button type="submit" variant="primary" size="lg">
            Next
            <ChevronRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </CardContent>
    </form>
  );
}

// Step 2: Preferences
function Step2Preferences({
  onNext,
  onBack,
  defaultValues,
}: {
  onNext: (data: TripPreferences) => void;
  onBack: () => void;
  defaultValues?: TripPreferences;
}) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<TripPreferences>({
    resolver: zodResolver(tripPreferencesSchema),
    defaultValues: defaultValues || {
      interests: [],
      foodPreferences: [],
    },
  });

  const interests = watch('interests') || [];
  
  const interestOptions = [
    'Culture & History',
    'Adventure',
    'Food & Dining',
    'Nature',
    'Shopping',
    'Nightlife',
    'Photography',
    'Relaxation',
  ];

  const toggleInterest = (interest: string) => {
    if (interests.includes(interest)) {
      setValue('interests', interests.filter(i => i !== interest));
    } else {
      setValue('interests', [...interests, interest]);
    }
  };

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-6">
      <CardHeader>
        <CardTitle>Tell us your preferences</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Travel Style
            </label>
            <div className="grid grid-cols-3 gap-4">
              {(['budget', 'moderate', 'luxury'] as const).map((style) => (
                <label
                  key={style}
                  className="relative flex items-center justify-center p-4 border-2 rounded-lg cursor-pointer hover:border-primary-300 transition-colors"
                >
                  <input
                    type="radio"
                    value={style}
                    {...register('travelStyle')}
                    className="sr-only"
                  />
                  <span className="capitalize font-medium">{style}</span>
                </label>
              ))}
            </div>
            {errors.travelStyle && (
              <p className="mt-1 text-sm text-red-600">{errors.travelStyle.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Travel Pace
            </label>
            <div className="grid grid-cols-3 gap-4">
              {(['relaxed', 'moderate', 'packed'] as const).map((pace) => (
                <label
                  key={pace}
                  className="relative flex items-center justify-center p-4 border-2 rounded-lg cursor-pointer hover:border-primary-300 transition-colors"
                >
                  <input
                    type="radio"
                    value={pace}
                    {...register('pace')}
                    className="sr-only"
                  />
                  <span className="capitalize font-medium">{pace}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Interests <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {interestOptions.map((interest) => (
                <button
                  key={interest}
                  type="button"
                  onClick={() => toggleInterest(interest)}
                  className={`px-4 py-2 rounded-lg border-2 transition-colors ${
                    interests.includes(interest)
                      ? 'border-primary-600 bg-primary-50 text-primary-700'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  {interest}
                </button>
              ))}
            </div>
            {errors.interests && (
              <p className="mt-1 text-sm text-red-600">{errors.interests.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Accommodation Type
            </label>
            <select
              {...register('accommodationType')}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="hostel">Hostel</option>
              <option value="hotel">Hotel</option>
              <option value="resort">Resort</option>
              <option value="apartment">Apartment</option>
              <option value="mixed">Mixed</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Transportation
            </label>
            <select
              {...register('transportation')}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="public">Public Transport</option>
              <option value="rental_car">Rental Car</option>
              <option value="mixed">Mixed</option>
            </select>
          </div>
        </div>

        <div className="flex justify-between mt-6">
          <Button type="button" onClick={onBack} variant="outline" size="lg">
            <ChevronLeft className="mr-2 h-5 w-5" />
            Back
          </Button>
          <Button type="submit" variant="primary" size="lg">
            Next
            <ChevronRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </CardContent>
    </form>
  );
}

// Step 3: Budget
function Step3Budget({
  onBack,
  onSubmit,
  loading,
}: {
  onBack: () => void;
  onSubmit: (data: TripBudget) => void;
  loading?: boolean;
}) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<TripBudget>({
    resolver: zodResolver(tripBudgetSchema),
    defaultValues: {
      currency: 'USD',
      breakdown: {
        accommodation: 0,
        transportation: 0,
        food: 0,
        activities: 0,
        other: 0,
      },
    },
  });

  const breakdown = watch('breakdown');
  const suggestedTotal = Object.values(breakdown).reduce((sum, val) => sum + val, 0);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <CardHeader>
        <CardTitle>Set your budget</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Total Budget"
              type="number"
              placeholder="5000"
              error={errors.total?.message}
              {...register('total', { valueAsNumber: true })}
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Currency
              </label>
              <select
                {...register('currency')}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
                <option value="JPY">JPY (¥)</option>
                <option value="AUD">AUD ($)</option>
                <option value="CAD">CAD ($)</option>
                <option value="INR">INR (₹)</option>
              </select>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 mb-4">Budget Breakdown (Optional)</h4>
            <div className="space-y-3">
              <Input
                label="Accommodation"
                type="number"
                placeholder="0"
                {...register('breakdown.accommodation', { valueAsNumber: true })}
              />
              <Input
                label="Transportation"
                type="number"
                placeholder="0"
                {...register('breakdown.transportation', { valueAsNumber: true })}
              />
              <Input
                label="Food & Dining"
                type="number"
                placeholder="0"
                {...register('breakdown.food', { valueAsNumber: true })}
              />
              <Input
                label="Activities"
                type="number"
                placeholder="0"
                {...register('breakdown.activities', { valueAsNumber: true })}
              />
              <Input
                label="Other"
                type="number"
                placeholder="0"
                {...register('breakdown.other', { valueAsNumber: true })}
              />
            </div>
            {suggestedTotal > 0 && (
              <div className="mt-4 p-4 bg-primary-50 rounded-lg">
                <p className="text-sm text-gray-700">
                  Breakdown total: <span className="font-semibold">${suggestedTotal}</span>
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-between mt-6">
          <Button type="button" onClick={onBack} variant="outline" size="lg">
            <ChevronLeft className="mr-2 h-5 w-5" />
            Back
          </Button>
          <Button type="submit" variant="primary" size="lg" loading={loading}>
            <Check className="mr-2 h-5 w-5" />
            Create Trip
          </Button>
        </div>
      </CardContent>
    </form>
  );
}

