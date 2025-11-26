// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// User Types
export interface User {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
  preferences?: UserPreferences;
  createdAt: string;
  updatedAt: string;
}

export interface UserPreferences {
  food?: string[];
  nature?: boolean;
  nightlife?: boolean;
  culture?: boolean;
  adventure?: boolean;
  relaxation?: boolean;
  budget?: number;
}

// Auth Types
export interface RegisterDto {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

// Trip Types
export interface Activity {
  name: string;
  type: string;
  location: string;
  startTime: string;
  endTime: string;
  cost: number;
  description?: string;
}

export interface DayPlan {
  day: number;
  date: string;
  activities: Activity[];
  totalCost: number;
  notes?: string;
}

export interface TripStatus {
  status: 'pending' | 'processing' | 'completed' | 'failed';
  progress?: number;
  message?: string;
}

export interface Trip {
  _id: string;
  userId: string;
  destination: string;
  startDate: string;
  endDate: string;
  budget: number;
  preferences: {
    food?: string[];
    nature?: boolean;
    nightlife?: boolean;
    culture?: boolean;
    adventure?: boolean;
    relaxation?: boolean;
  };
  itinerary?: DayPlan[];
  status: TripStatus;
  totalCost?: number;
  passengers?: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTripDto {
  destination: string;
  startDate: string;
  endDate: string;
  budget: number;
  preferences: {
    food?: string[];
    nature?: boolean;
    nightlife?: boolean;
    culture?: boolean;
    adventure?: boolean;
    relaxation?: boolean;
  };
  passengers?: number;
}

export interface TripListResponse {
  trips: Trip[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

// Metrics Types
export interface MetricsSummary {
  counters: Record<string, number>;
  gauges: Record<string, number>;
  histograms: Record<string, {
    count: number;
    sum: number;
    avg: number;
    min: number;
    max: number;
  }>;
}

