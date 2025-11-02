'use client';

import { useAuth } from '@/hooks/useAuth';
import { useSafeAccount } from '@/hooks/useSafeAccount';
import { SafeCreation } from '@/components/safe/SafeCreation';
import { AddressDisplay } from '@/components/common/AddressDisplay';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useBalance } from 'wagmi';

export default function OnboardingPage() {
  const router = useRouter();
  const { 
    address, 
    email, 
    disconnect, 
    isLoading: authLoading, 
    isAuthenticated 
  } = useAuth();
  
  const { 
    safeAddress, 
    hasSafe, 
    isLoading: safeLoading, 
    refetch: refetchSafe 
  } = useSafeAccount();
  
  const { data: balance, isLoading: balanceLoading } = useBalance({
    address: address as `0x${string}` | undefined,
  });

  // Safe가 이미 있으면 대시보드로 리다이렉트
  useEffect(() => {
    if (!safeLoading && hasSafe) {
      router.push('/dashboard');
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

  const handleSafeCreated = (newSafeAddress: string) => {
    console.log('✅ Safe created:', newSafeAddress);
    
    // Safe 정보 다시 가져오기
    refetchSafe();
    
    // 잠시 후 대시보드로 이동
    setTimeout(() => {
      router.push('/dashboard');
    }, 1000);
  };

  // 로딩 중
  if (authLoading || safeLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner message="로딩 중..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-8 px-4">
      <div className="max-w-2xl w-full space-y-8 p-8 bg-white rounded-lg shadow-lg">
        {/* 제목 */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">Safe 지갑 생성</h1>
          <p className="mt-2 text-sm text-gray-600">
            안전한 멀티시그 지갑을 생성합니다
          </p>
        </div>

        {/* 사용자 정보 카드 */}
        {address && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-3">
            <div>
              <p className="text-sm font-medium text-blue-900">이메일</p>
              <p className="text-sm text-blue-800">{email || '없음'}</p>
            </div>
            
            <div>
              <p className="text-sm font-medium text-blue-900 mb-2">연결된 주소 (EOA)</p>
              <AddressDisplay address={address} showCopy={true} />
            </div>
            
            <div>
              <p className="text-sm font-medium text-blue-900">잔액</p>
              <p className="text-lg font-semibold text-blue-900">
                {balanceLoading 
                  ? '로딩 중...' 
                  : balance 
                  ? `${parseFloat(balance.formatted).toFixed(4)} ${balance.symbol}`
                  : '0 ETH'
                }
              </p>
            </div>
          </div>
        )}

        {/* 백엔드 인증 상태 */}
        <div className={`p-4 rounded-lg border ${
          isAuthenticated 
            ? 'bg-green-50 border-green-200' 
            : 'bg-yellow-50 border-yellow-200'
        }`}>
          <p className={`text-sm font-medium ${
            isAuthenticated ? 'text-green-800' : 'text-yellow-800'
          }`}>
            {isAuthenticated 
              ? '✅ 백엔드 인증 완료' 
              : '⚠️ 백엔드 인증 대기 중'}
          </p>
        </div>

        {/* Safe 생성 정보 */}
        {!hasSafe && isAuthenticated && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-900 mb-2">
              무엇이 생성되나요?
            </h3>
            <ul className="space-y-2 text-sm text-blue-800">
              <li>• Threshold 2 Safe 지갑</li>
              <li>• 2개의 소유자 (당신 + 릴레이어)</li>
              <li>• 정책 가드 보호</li>
            </ul>
          </div>
        )}

        {/* Safe 생성 컴포넌트 */}
        {isAuthenticated && email && address && !hasSafe && (
          <SafeCreation
            email={email}
            userAddress={address}
            onSuccess={handleSafeCreated}
          />
        )}

        {/* 백엔드 미인증 안내 */}
        {!isAuthenticated && (
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-md">
            <p className="text-sm text-yellow-800">
              백엔드 서버 연결을 기다리고 있습니다...
            </p>
          </div>
        )}

        {/* 로그아웃 버튼 */}
        <button
          onClick={handleLogout}
          className="w-full py-3 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
        >
          로그아웃
        </button>

        {/* 안내 메시지 */}
        <p className="text-center text-sm text-gray-500">
          Safe 지갑이 생성되면 자동으로 대시보드로 이동합니다
        </p>
      </div>
    </div>
  );
}