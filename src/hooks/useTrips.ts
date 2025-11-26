import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/apiClient';
import { ApiResponse, Trip, CreateTripDto, TripListResponse } from '@/types';

interface TripListParams {
  page?: number;
  limit?: number;
  sort?: string;
  status?: string;
  destination?: string;
  minBudget?: number;
  maxBudget?: number;
}

/**
 * Hook to fetch trips list with pagination and filtering
 */
export function useTrips(params: TripListParams = {}) {
  return useQuery({
    queryKey: ['trips', params],
    queryFn: async () => {
      const queryParams = new URLSearchParams();
      if (params.page) queryParams.append('page', params.page.toString());
      if (params.limit) queryParams.append('limit', params.limit.toString());
      if (params.sort) queryParams.append('sort', params.sort);
      if (params.status) queryParams.append('status', params.status);
      if (params.destination) queryParams.append('destination', params.destination);
      if (params.minBudget) queryParams.append('minBudget', params.minBudget.toString());
      if (params.maxBudget) queryParams.append('maxBudget', params.maxBudget.toString());

      const response = await apiClient.get<ApiResponse<TripListResponse>>(
        `/trip?${queryParams.toString()}`
      );
      if (response.success && response.data) {
        return response.data;
      }
      throw new Error(response.error || 'Failed to fetch trips');
    },
  });
}

/**
 * Hook to fetch a single trip by ID
 */
export function useTrip(id: string, options?: { enabled?: boolean; refetchInterval?: number }) {
  return useQuery({
    queryKey: ['trip', id],
    queryFn: async () => {
      const response = await apiClient.get<ApiResponse<Trip>>(`/trip/${id}`);
      if (response.success && response.data) {
        return response.data;
      }
      throw new Error(response.error || 'Failed to fetch trip');
    },
    enabled: options?.enabled !== false && !!id,
    refetchInterval: options?.refetchInterval, // For polling
  });
}

/**
 * Hook to create a new trip
 */
export function useCreateTrip() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateTripDto) => {
      const response = await apiClient.post<ApiResponse<Trip>>('/trip/create', data);
      if (response.success && response.data) {
        return response.data;
      }
      throw new Error(response.error || 'Failed to create trip');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trips'] });
    },
  });
}

/**
 * Hook to optimize a trip
 */
export function useOptimizeTrip() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (tripId: string) => {
      const response = await apiClient.post<ApiResponse<Trip>>(`/trip/${tripId}/optimize`);
      if (response.success && response.data) {
        return response.data;
      }
      throw new Error(response.error || 'Failed to optimize trip');
    },
    onSuccess: (_, tripId) => {
      queryClient.invalidateQueries({ queryKey: ['trip', tripId] });
      queryClient.invalidateQueries({ queryKey: ['trips'] });
    },
  });
}

/**
 * Hook to delete a trip
 */
export function useDeleteTrip() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (tripId: string) => {
      const response = await apiClient.delete<ApiResponse<null>>(`/trip/${tripId}`);
      if (response.success) {
        return tripId;
      }
      throw new Error(response.error || 'Failed to delete trip');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trips'] });
    },
  });
}

