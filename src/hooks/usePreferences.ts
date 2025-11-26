import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/apiClient';
import { ApiResponse, UserPreferences } from '@/types';

/**
 * Hook to fetch user preferences
 */
export function usePreferences(userId: string) {
  return useQuery({
    queryKey: ['preferences', userId],
    queryFn: async () => {
      const response = await apiClient.get<ApiResponse<UserPreferences>>(
        `/user/${userId}/preferences`
      );
      if (response.success && response.data) {
        return response.data;
      }
      throw new Error(response.error || 'Failed to fetch preferences');
    },
    enabled: !!userId,
  });
}

/**
 * Hook to update user preferences
 */
export function useUpdatePreferences(userId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: UserPreferences) => {
      const response = await apiClient.put<ApiResponse<UserPreferences>>(
        `/user/${userId}/preferences`,
        data
      );
      if (response.success && response.data) {
        return response.data;
      }
      throw new Error(response.error || 'Failed to update preferences');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['preferences', userId] });
    },
  });
}

