'use client';

import { useAuth } from '@/hooks/useAuth';
import { useSafeAccount } from '@/hooks/useSafeAccount';
import { AddressDisplay } from '@/components/common/AddressDisplay';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function DashboardPage() {
  const router = useRouter();
  const { address, disconnect, isLoading: authLoading } = useAuth();
  const { safeAddress, hasSafe, isLoading: safeLoading } = useSafeAccount();

  // Safe가 없으면 onboarding으로 리다이렉트
  useEffect(() => {
    if (!safeLoading && !hasSafe) {
      router.push('/onboarding');
    }
  }, [hasSafe, safeLoading, router]);

  const handleLogout = async () => {
    try {
      await disconnect();
      router.push('/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  if (authLoading || safeLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner message="로딩 중..." />
      </div>
    );
  }

  if (!safeAddress) {
    return null; // 리다이렉트 중
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">대시보드</h1>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm font-medium"
            >
              로그아웃
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-4">계정 정보</h2>
          
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-600 mb-2">로그인 계정 (EOA)</p>
              <AddressDisplay address={address!} showCopy={true} />
            </div>
            
            <div>
              <p className="text-sm text-gray-600 mb-2">Safe 금고</p>
              <AddressDisplay address={safeAddress} showCopy={true} />
            </div>
          </div>
        </div>

        {/* Day 4-5에서 추가할 카드들 */}
        <p className="mt-6 text-center text-sm text-gray-500">
          잔액 조회 및 입출금 기능은 Day 4-5에 구현됩니다
        </p>
      </main>
    </div>
  );
}