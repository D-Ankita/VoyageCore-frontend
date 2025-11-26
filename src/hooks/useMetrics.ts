import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/apiClient';
import { ApiResponse, MetricsSummary } from '@/types';

/**
 * Hook to fetch metrics summary
 */
export function useMetrics() {
  return useQuery({
    queryKey: ['metrics'],
    queryFn: async () => {
      const response = await apiClient.get<ApiResponse<MetricsSummary>>('/metrics/summary');
      if (response.success && response.data) {
        return response.data;
      }
      throw new Error(response.error || 'Failed to fetch metrics');
    },
    refetchInterval: 30000, // Refresh every 30 seconds
  });
}

