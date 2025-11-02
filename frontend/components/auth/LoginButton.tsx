'use client';

import { useAuth } from '@/hooks/useAuth';
import { useState } from 'react';

export function LoginButton() {
  const { connect, isLoading } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);

  const handleLogin = async () => {
    setIsConnecting(true);
    setError(null);

    try {
      await connect();
    } catch (err: any) {
      setError('로그인에 실패했습니다.');
      console.error(err);
    } finally {
      setIsConnecting(false);
    }
  };

  return (
    <div className="space-y-4">
      <button
        onClick={handleLogin}
        disabled={isLoading || isConnecting}
        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50"
      >
        {isConnecting ? '연결 중...' : 'Web3Auth로 로그인'}
      </button>

      {error && <p className="text-sm text-red-600 text-center">{error}</p>}
    </div>
  );
}