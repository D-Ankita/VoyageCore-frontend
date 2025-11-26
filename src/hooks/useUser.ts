import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/apiClient';
import { ApiResponse, User } from '@/types';
import { useEffect, useState } from 'react';

/**
 * Hook to get current user ID from token
 * In production, decode JWT token to get user ID
 */
export function useUserId(): string | null {
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    // In production, decode JWT token to extract userId
    // For now, we'll need to fetch user info or decode token
    // This is a simplified version - you should decode the JWT token
    const token = apiClient.getAuthToken();
    if (token) {
      // Decode JWT token to get userId
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setUserId(payload.userId);
      } catch (error) {
        console.error('Failed to decode token:', error);
      }
    }
  }, []);

  return userId;
}

