import { apiClient, setToken } from './client';
import type { LoginRequest, LoginResponse } from '@/types/api';

export async function login(address: string, email?: string): Promise<LoginResponse> {
  const response = await apiClient.post<LoginResponse>(
    '/api/v1/auth/web3auth-login',  // 실제 엔드포인트
    { address, email } as LoginRequest,
    false // 인증 필요 없음
  );
  
  // JWT 토큰 저장
  setToken(response.token);
  
  return response;
}

export async function logout(): Promise<void> {
  const { clearToken } = await import('./client');
  clearToken();
}