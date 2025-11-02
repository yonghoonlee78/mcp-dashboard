import { apiClient } from './client';
import type { CreateSafeRequest, CreateSafeResponse, UserInfoResponse } from '@/types/api';

/**
 * Safe 생성 요청
 * 백엔드가 Safe 배포를 처리합니다
 */
export async function createSafe(
  email: string,
  userAddress: string
): Promise<CreateSafeResponse> {
  return apiClient.post<CreateSafeResponse>(
    '/api/v1/safe/create-safe',
    { email, userAddress } as CreateSafeRequest
  );
}

/**
 * 유저 정보 조회 (Safe 주소 포함)
 */
export async function getUserInfo(): Promise<UserInfoResponse> {
  return apiClient.get<UserInfoResponse>('/api/v1/user/get-user-info');
}