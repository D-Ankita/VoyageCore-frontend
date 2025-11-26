import { z } from 'zod';

export const tripBasicInfoSchema = z.object({
  destination: z.string().min(2, 'Destination is required'),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required'),
}).refine((data) => {
  const start = new Date(data.startDate);
  const end = new Date(data.endDate);
  return end >= start;
}, {
  message: 'End date must be after start date',
  path: ['endDate'],
});

export const tripPreferencesSchema = z.object({
  travelStyle: z.enum(['budget', 'moderate', 'luxury']),
  pace: z.enum(['relaxed', 'moderate', 'packed']),
  interests: z.array(z.string()).min(1, 'Select at least one interest'),
  foodPreferences: z.array(z.string()),
  accommodationType: z.enum(['hostel', 'hotel', 'resort', 'apartment', 'mixed']),
  transportation: z.enum(['public', 'rental_car', 'mixed']),
});

export const tripBudgetSchema = z.object({
  total: z.number().min(1, 'Total budget is required'),
  currency: z.string().min(1, 'Currency is required'),
  breakdown: z.object({
    accommodation: z.number().min(0),
    transportation: z.number().min(0),
    food: z.number().min(0),
    activities: z.number().min(0),
    other: z.number().min(0),
  }),
});

export type TripBasicInfo = z.infer<typeof tripBasicInfoSchema>;
export type TripPreferences = z.infer<typeof tripPreferencesSchema>;
export type TripBudget = z.infer<typeof tripBudgetSchema>;

