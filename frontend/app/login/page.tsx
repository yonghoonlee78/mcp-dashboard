'use client';

import { LoginButton } from '@/components/auth/LoginButton';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function LoginPage() {
  const { isConnected, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // 이미 연결되어 있으면 onboarding으로
    if (isConnected && !isLoading) {
      router.push('/onboarding');
    }
  }, [isConnected, isLoading, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">초기화 중...</p>
        </div>
      </div>
    );
  }

  // 이미 연결되어 있으면 아무것도 표시하지 않음
  if (isConnected) {
    return null;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow-lg">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">Safe Custody</h1>
          <p className="mt-2 text-sm text-gray-600">
            Web3Auth로 간편하게 로그인하세요
          </p>
        </div>
        <LoginButton />
      </div>
    </div>
  );
}