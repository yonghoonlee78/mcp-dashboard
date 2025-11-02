'use client';

import { useState } from 'react';
import { createSafe } from '@/lib/api/safe';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';

interface SafeCreationProps {
  email: string;
  userAddress: string;
  onSuccess: (safeAddress: string) => void;
}

export function SafeCreation({ email, userAddress, onSuccess }: SafeCreationProps) {
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<string>('');

  const handleCreate = async () => {
    setIsCreating(true);
    setError(null);
    
    try {
      setStatus('Safe 생성 요청 중...');
      
      // 백엔드에 Safe 생성 요청
      const response = await createSafe(email, userAddress);
      
      setStatus('Safe 배포 완료!');
      
      // taskId가 있으면 표시 (선택사항)
      if (response.taskId) {
        console.log('Task ID:', response.taskId);
      }
      
      // 성공 콜백 호출
      onSuccess(response.safeAddress);
      
    } catch (err) {
      console.error('Safe creation error:', err);
      setError(
        err instanceof Error 
          ? err.message 
          : 'Safe 생성에 실패했습니다. 다시 시도해주세요.'
      );
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="space-y-6">
      {!isCreating ? (
        <>
          <button
            onClick={handleCreate}
            className="w-full py-3 px-4 bg-green-600 text-white rounded-md hover:bg-green-700 font-medium transition-colors"
          >
            Safe 지갑 생성하기
          </button>
          
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-md">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}
        </>
      ) : (
        <div className="text-center">
          <LoadingSpinner />
          <p className="mt-4 text-gray-600">{status}</p>
          <p className="mt-2 text-sm text-gray-500">
            잠시만 기다려주세요...
          </p>
        </div>
      )}
    </div>
  );
}