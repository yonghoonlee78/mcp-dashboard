'use client';

import { useState, useEffect, useCallback } from 'react';
import { getUserInfo } from '@/lib/api/safe';

export function useSafeAccount() {
  const [safeAddress, setSafeAddress] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSafe = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const userInfo = await getUserInfo();
      
      if (userInfo.safeAddress) {
        setSafeAddress(userInfo.safeAddress);
      } else {
        setSafeAddress(null);
      }
    } catch (err) {
      console.error('Fetch safe error:', err);
      setError('Safe 정보를 가져올 수 없습니다.');
      setSafeAddress(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSafe();
  }, [fetchSafe]);

  return {
    safeAddress,
    hasSafe: !!safeAddress,
    isLoading,
    error,
    refetch: fetchSafe,
  };
}