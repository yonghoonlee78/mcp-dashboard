// ==================== 인증 관련 ====================
export interface LoginRequest {
  address: string;
  email?: string;
}

export interface LoginResponse {
  token: string;
  user: {
    address: string;
    email?: string;
    createdAt: string;
  };
}

// ==================== 유저 정보 ====================
export interface UserInfoResponse {
  address: string;
  email?: string;
  safeAddress?: string;
  createdAt: string;
}

// ==================== Safe 관련 ====================
export interface CreateSafeRequest {
  email: string;
  userAddress: string;
}

export interface CreateSafeResponse {
  safeAddress: string;
  taskId?: string;
}

export interface SafeStatus {
  deployed: boolean;
  guardSet: boolean;
  registered: boolean;
}

export interface SafeInfo {
  address: string;
  threshold: number;
  owners: string[];
  createdAt: string;
}

export interface SafeListResponse {
  safes: SafeInfo[];
}

// ==================== Transaction 관련 ====================
export interface RelayRequest {
  safe: string;
  to: string;
  amountWei: string;
  userSignature: string;
}

export interface RelayResponse {
  taskId: string;
}

export interface TaskStatusResponse {
  taskId: string;
  status: 'pending' | 'relayed' | 'executed' | 'failed' | 'cancelled';
  txHash?: string;
  error?: string;
}

// ==================== Limits 관련 ====================
export interface LimitsResponse {
  eth: {
    dailyLimit: string;
    remaining: string;
    resetTime: string;
  };
}

// ==================== Safe Transaction Service ====================
export interface TokenBalance {
  tokenAddress: string | null;
  token: {
    name: string;
    symbol: string;
    decimals: number;
    logoUri: string;
  } | null;
  balance: string;
  fiatBalance?: string;
  fiatConversion?: string;
}