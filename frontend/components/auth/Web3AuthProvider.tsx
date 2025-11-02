'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { Web3Auth } from '@web3auth/modal';
import { CHAIN_NAMESPACES, WEB3AUTH_NETWORK } from '@web3auth/base';
import { EthereumPrivateKeyProvider } from '@web3auth/ethereum-provider';
import { ethers } from 'ethers';

interface Web3AuthContextType {
  web3auth: Web3Auth | null;
  provider: any | null;
  address: string | null;
  isConnected: boolean;
  isLoading: boolean;
  connect: () => Promise<void>;
  disconnect: () => Promise<void>;
}

const Web3AuthContext = createContext<Web3AuthContextType | undefined>(undefined);

export function Web3AuthProvider({ children }: { children: ReactNode }) {
  const [web3auth, setWeb3auth] = useState<Web3Auth | null>(null);
  const [provider, setProvider] = useState<any>(null);
  const [address, setAddress] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  // Hydration 방지
  useEffect(() => {
    setMounted(true);
  }, []);

  // Web3Auth 초기화 (한 번만)
  useEffect(() => {
    if (!mounted) return;

    const init = async () => {
      try {
        const chainConfig = {
          chainNamespace: CHAIN_NAMESPACES.EIP155,
          chainId: '0xaa36a7',
          rpcTarget: process.env.NEXT_PUBLIC_RPC_URL || 'https://rpc.sepolia.org',
          displayName: 'Sepolia Testnet',
          blockExplorerUrl: 'https://sepolia.etherscan.io',
          ticker: 'ETH',
          tickerName: 'Ethereum',
        };

        const privateKeyProvider = new EthereumPrivateKeyProvider({
          config: { chainConfig },
        });

        const web3authInstance = new Web3Auth({
          clientId: process.env.NEXT_PUBLIC_WEB3AUTH_CLIENT_ID!,
          web3AuthNetwork: WEB3AUTH_NETWORK.SAPPHIRE_DEVNET,
          privateKeyProvider,
        });

        await web3authInstance.init();
        setWeb3auth(web3authInstance);

        // 이미 연결되어 있는지 확인
        if (web3authInstance.connected && web3authInstance.provider) {
          const ethersProvider = new ethers.BrowserProvider(web3authInstance.provider);
          const signer = await ethersProvider.getSigner();
          const addr = await signer.getAddress();

          setProvider(web3authInstance.provider);
          setAddress(addr);
        }
      } catch (error) {
        console.error('Init error:', error);
      } finally {
        setIsLoading(false);
      }
    };

    init();
  }, [mounted]);

  const connect = async () => {
    if (!web3auth) {
      throw new Error('Web3Auth not initialized');
    }

    try {
      const web3authProvider = await web3auth.connect();

      if (web3authProvider) {
        const ethersProvider = new ethers.BrowserProvider(web3authProvider);
        const signer = await ethersProvider.getSigner();
        const addr = await signer.getAddress();

        setProvider(web3authProvider);
        setAddress(addr);
      }
    } catch (error) {
      console.error('Connect error:', error);
      throw error;
    }
  };

  const disconnect = async () => {
    if (!web3auth) return;

    try {
      await web3auth.logout();
      setProvider(null);
      setAddress(null);
      localStorage.removeItem('jwt_token');
    } catch (error) {
      console.error('Disconnect error:', error);
    }
  };

  if (!mounted) {
    return null;
  }

  return (
    <Web3AuthContext.Provider
      value={{
        web3auth,
        provider,
        address,
        isConnected: !!address,
        isLoading,
        connect,
        disconnect,
      }}
    >
      {children}
    </Web3AuthContext.Provider>
  );
}

export function useWeb3Auth() {
  const context = useContext(Web3AuthContext);
  if (context === undefined) {
    throw new Error('useWeb3Auth must be used within Web3AuthProvider');
  }
  return context;
}