'use client';

import { 
  useWeb3Auth, 
  useWeb3AuthConnect, 
  useWeb3AuthDisconnect,
  useWeb3AuthUser
} from '@web3auth/modal/react';
import { useAccount } from 'wagmi';  // Wagmi hook 추가
import { useEffect, useState } from 'react';
import { login as apiLogin, logout as apiLogout } from '@/lib/api/auth';

export function useAuth() {
  const { provider, isConnected } = useWeb3Auth();
  const { connect, loading } = useWeb3AuthConnect();
  const { disconnect } = useWeb3AuthDisconnect();
  const { userInfo } = useWeb3AuthUser();  // Web3Auth 사용자 정보
  const { address } = useAccount();  // Wagmi로 주소 가져오기
  
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // 페이지 로드 시 JWT 토큰 확인
  useEffect(() => {
    const token = localStorage.getItem('jwt_token');
    setIsAuthenticated(!!token);
  }, []);

  // 연결 후 백엔드 인증
  useEffect(() => {
    if (isConnected && address) {
      const authenticateWithBackend = async () => {
        try {
          const email = userInfo?.email;  // Web3Auth에서 email 가져오기
          await apiLogin(address, email);
          setIsAuthenticated(true);
          console.log('✅ Backend authentication successful');
          console.log('📧 Email:', email);
          console.log('📍 Address:', address);
        } catch (error) {
          console.error('❌ Backend authentication failed:', error);
        }
      };
      authenticateWithBackend();
    } else {
      setIsAuthenticated(false);
    }
  }, [isConnected, address, userInfo]);

  const handleDisconnect = async () => {
    try {
      console.log('Disconnecting...');
      await disconnect();
      await apiLogout();
      setIsAuthenticated(false);
      console.log('Disconnected successfully');
    } catch (error) {
      console.error('Disconnect error:', error);
      throw error;
    }
  };

  return {
    connect,
    disconnect: handleDisconnect,
    isConnected,
    isAuthenticated,
    isLoading: loading,
    address: address || null,
    email: userInfo?.email,
    userInfo,
    provider,
  };
}