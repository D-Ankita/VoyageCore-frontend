import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/apiClient';
import { ApiResponse, AuthResponse, RegisterDto, LoginDto, User } from '@/types';
import { useRouter } from 'next/navigation';

/**
 * Hook for user authentication
 */
export function useAuth() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const loginMutation = useMutation({
    mutationFn: async (data: LoginDto) => {
      const response = await apiClient.post<ApiResponse<AuthResponse>>('/user/login', data);
      if (response.success && response.data) {
        apiClient.setAuthToken(response.data.token);
        return response.data;
      }
      throw new Error(response.error || 'Login failed');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
      router.push('/dashboard');
    },
  });

  const registerMutation = useMutation({
    mutationFn: async (data: RegisterDto) => {
      const response = await apiClient.post<ApiResponse<AuthResponse>>('/user/register', data);
      if (response.success && response.data) {
        apiClient.setAuthToken(response.data.token);
        return response.data;
      }
      throw new Error(response.error || 'Registration failed');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
      router.push('/dashboard');
    },
  });

  const logout = () => {
    apiClient.clearAuthToken();
    queryClient.clear();
    router.push('/auth/login');
  };

  const isAuthenticated = apiClient.isAuthenticated();

  return {
    login: loginMutation.mutate,
    register: registerMutation.mutate,
    logout,
    isAuthenticated,
    isLoading: loginMutation.isPending || registerMutation.isPending,
    error: loginMutation.error || registerMutation.error,
  };
}

