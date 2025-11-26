// User & Auth Types
export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

// Trip Types
export interface Trip {
  id: string;
  userId: string;
  destination: string;
  startDate: string;
  endDate: string;
  status: 'draft' | 'planning' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
  preferences: TripPreferences;
  budget: Budget;
  itinerary: Itinerary | null;
  createdAt: string;
  updatedAt: string;
}

export interface TripPreferences {
  travelStyle: 'budget' | 'moderate' | 'luxury';
  pace: 'relaxed' | 'moderate' | 'packed';
  interests: string[];
  foodPreferences: string[];
  accommodationType: 'hostel' | 'hotel' | 'resort' | 'apartment' | 'mixed';
  transportation: 'public' | 'rental_car' | 'mixed';
}

export interface Budget {
  total: number;
  currency: string;
  breakdown: {
    accommodation: number;
    transportation: number;
    food: number;
    activities: number;
    other: number;
  };
  spent: number;
}

// Itinerary Types
export interface Itinerary {
  id: string;
  tripId: string;
  days: DayPlan[];
  generatedAt: string;
  lastModified: string;
}

export interface DayPlan {
  day: number;
  date: string;
  activities: Activity[];
  meals: Meal[];
  accommodation: Accommodation | null;
  weather: WeatherData | null;
  notes: string;
}

export interface Activity {
  id: string;
  time: string;
  duration: number; // minutes
  title: string;
  description: string;
  location: Location;
  category: 'sightseeing' | 'adventure' | 'culture' | 'relaxation' | 'shopping' | 'other';
  cost: number;
  currency: string;
  bookingUrl?: string;
  bookingRequired: boolean;
  status: 'planned' | 'booked' | 'completed' | 'cancelled';
}

export interface Meal {
  id: string;
  time: string;
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  restaurant?: string;
  location: Location;
  estimatedCost: number;
  currency: string;
  notes?: string;
}

export interface Accommodation {
  id: string;
  name: string;
  type: 'hotel' | 'hostel' | 'apartment' | 'resort';
  location: Location;
  checkIn: string;
  checkOut: string;
  pricePerNight: number;
  totalPrice: number;
  currency: string;
  bookingUrl?: string;
  bookingReference?: string;
  amenities: string[];
  rating?: number;
  status: 'planned' | 'booked' | 'completed';
}

export interface Location {
  name: string;
  address: string;
  lat: number;
  lng: number;
  placeId?: string;
}

// Weather Types
export interface WeatherData {
  date: string;
  temp: {
    min: number;
    max: number;
    unit: 'C' | 'F';
  };
  condition: string;
  icon: string;
  humidity: number;
  precipitation: number;
}

// Flight & Hotel Suggestions
export interface FlightSuggestion {
  id: string;
  airline: string;
  flightNumber: string;
  departure: {
    airport: string;
    time: string;
    terminal?: string;
  };
  arrival: {
    airport: string;
    time: string;
    terminal?: string;
  };
  duration: number; // minutes
  stops: number;
  price: number;
  currency: string;
  bookingUrl: string;
  cabinClass: 'economy' | 'premium_economy' | 'business' | 'first';
}

export interface HotelSuggestion {
  id: string;
  name: string;
  location: Location;
  rating: number;
  reviewCount: number;
  pricePerNight: number;
  currency: string;
  images: string[];
  amenities: string[];
  bookingUrl: string;
  distance: number; // km from city center
}

// Checklist Types
export interface Checklist {
  id: string;
  tripId: string;
  items: ChecklistItem[];
}

export interface ChecklistItem {
  id: string;
  text: string;
  completed: boolean;
  category: 'documents' | 'packing' | 'bookings' | 'pre_trip' | 'other';
  priority: 'low' | 'medium' | 'high';
}

// Notes Types
export interface TravelNote {
  id: string;
  tripId: string;
  content: string;
  type: 'text' | 'reminder' | 'tip';
  createdAt: string;
  updatedAt: string;
}

// WhatsApp Integration
export interface WhatsAppConnection {
  id: string;
  userId: string;
  phoneNumber: string;
  connected: boolean;
  connectedAt?: string;
  qrCode?: string;
  status: 'pending' | 'connected' | 'disconnected';
}

export interface WhatsAppMessage {
  id: string;
  from: string;
  to: string;
  content: string;
  timestamp: string;
  type: 'sent' | 'received';
  relatedTripId?: string;
}

// Metrics & Analytics
export interface TravelMetrics {
  totalTrips: number;
  totalCountries: number;
  totalCities: number;
  totalSpent: number;
  currency: string;
  averageTripDuration: number;
  favoriteDestinations: string[];
  travelStyle: TripPreferences['travelStyle'];
  upcomingTrips: number;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  limit: number;
  total: number;
  hasMore: boolean;
}

