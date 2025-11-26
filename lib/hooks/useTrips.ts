import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api/client';
import { Trip, ApiResponse, PaginatedResponse } from '@/types';

export function useTrips(status?: Trip['status']) {
  return useQuery({
    queryKey: ['trips', status],
    queryFn: async () => {
      const params = status ? `?status=${status}` : '';
      return apiClient.get<PaginatedResponse<Trip>>(`/trips${params}`);
    },
  });
}

export function useTrip(tripId: string) {
  return useQuery({
    queryKey: ['trip', tripId],
    queryFn: async () => {
      return apiClient.get<Trip>(`/trips/${tripId}`);
    },
    enabled: !!tripId,
  });
}

export function useCreateTrip() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (tripData: Partial<Trip>) => {
      return apiClient.post<Trip>('/trips', tripData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trips'] });
    },
  });
}

export function useUpdateTrip() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<Trip> }) => {
      return apiClient.patch<Trip>(`/trips/${id}`, data);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['trips'] });
      queryClient.invalidateQueries({ queryKey: ['trip', variables.id] });
    },
  });
}

export function useDeleteTrip() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (tripId: string) => {
      return apiClient.delete<ApiResponse<void>>(`/trips/${tripId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trips'] });
    },
  });
}

