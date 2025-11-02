'use client';

import { Web3AuthProvider } from '@web3auth/modal/react';
import { WagmiProvider } from '@web3auth/modal/react/wagmi';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import web3AuthContextConfig from '@/lib/web3/web3auth-config';
import { useState } from 'react';

export function Web3AuthProviders({ children }: { children: React.ReactNode }) {
  // QueryClient는 컴포넌트 내부에서 생성 (SSR 대응)
  const [queryClient] = useState(() => new QueryClient());

  return (
    <Web3AuthProvider config={web3AuthContextConfig}>
      <QueryClientProvider client={queryClient}>
        <WagmiProvider>
          {children}
        </WagmiProvider>
      </QueryClientProvider>
    </Web3AuthProvider>
  );
}