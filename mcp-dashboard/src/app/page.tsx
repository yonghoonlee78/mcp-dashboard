// app/page.tsx - 토큰 기능이 추가된 대시보드
'use client';

import { useState, useEffect } from 'react';

const MCP_SERVER_URL = process.env.NEXT_PUBLIC_MCP_SERVER_URL || 'http://localhost:3001';

interface ServerStatus {
  status: string;
  message: string;
  timestamp: string;
  blockchain?: {
    connected: boolean;
    network: string;
    latestBlock: number;
  };
  token?: {
    configured: boolean;
    address: string | null;
  };
}

interface NetworkInfo {
  name: string;
  chainId: number;
  latestBlock: number;
  timestamp: number;
  blockTime: string;
}

interface TokenInfo {
  contractAddress: string;
  name: string;
  symbol: string;
  decimals: number;
  totalSupply: {
    raw: string;
    formatted: string;
  };
  maxSupply: {
    raw: string;
    formatted: string;
  };
  paused: boolean;
  owner: string;
  network: string;
}

interface BalanceResult {
  success: boolean;
  data?: {
    address: string;
    balance: {
      wei: string;
      ether: string;
    };
  };
  error?: string;
}

interface TokenBalanceResult {
  success: boolean;
  data?: {
    address: string;
    balance: {
      raw: string;
      formatted: string;
    };
    symbol: string;
    decimals: number;
  };
  error?: string;
}

export default function Home() {
  const [serverStatus, setServerStatus] = useState<ServerStatus | null>(null);
  const [networkInfo, setNetworkInfo] = useState<NetworkInfo | null>(null);
  const [tokenInfo, setTokenInfo] = useState<TokenInfo | null>(null);
  const [balanceQuery, setBalanceQuery] = useState('');
  const [balanceResult, setBalanceResult] = useState<BalanceResult | null>(null);
  const [tokenBalanceQuery, setTokenBalanceQuery] = useState('');
  const [tokenBalanceResult, setTokenBalanceResult] = useState<TokenBalanceResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [tokenLoading, setTokenLoading] = useState(false);

  useEffect(() => {
    checkServerHealth();
    fetchNetworkInfo();
    fetchTokenInfo();
  }, []);

  const checkServerHealth = async () => {
    try {
      const response = await fetch(`${MCP_SERVER_URL}/health`);
      const data = await response.json();
      setServerStatus(data);
    } catch (error) {
      console.error('Health check failed:', error);
      setServerStatus({ 
        status: 'error', 
        message: 'Cannot connect to MCP Server',
        timestamp: new Date().toISOString()
      });
    }
  };

  const fetchNetworkInfo = async () => {
    try {
      const response = await fetch(`${MCP_SERVER_URL}/api/network`);
      const data = await response.json();
      if (data.success) {
        setNetworkInfo(data.data);
      }
    } catch (error) {
      console.error('Network info fetch failed:', error);
    }
  };

  const fetchTokenInfo = async () => {
    try {
      const response = await fetch(`${MCP_SERVER_URL}/api/token/info`);
      const data = await response.json();
      if (data.success) {
        setTokenInfo(data.data);
      }
    } catch (error) {
      console.error('Token info fetch failed:', error);
    }
  };

  const queryBalance = async () => {
    if (!balanceQuery.trim()) return;
    
    setLoading(true);
    try {
      const response = await fetch(`${MCP_SERVER_URL}/api/balance/${balanceQuery}`);
      const data = await response.json();
      setBalanceResult(data);
    } catch (error) {
      console.error('Balance query failed:', error);
      setBalanceResult({
        success: false,
        error: 'Failed to query balance'
      });
    } finally {
      setLoading(false);
    }
  };

  const queryTokenBalance = async () => {
    if (!tokenBalanceQuery.trim()) return;
    
    setTokenLoading(true);
    try {
      const response = await fetch(`${MCP_SERVER_URL}/api/token/balance/${tokenBalanceQuery}`);
      const data = await response.json();
      setTokenBalanceResult(data);
    } catch (error) {
      console.error('Token balance query failed:', error);
      setTokenBalanceResult({
        success: false,
        error: 'Failed to query token balance'
      });
    } finally {
      setTokenLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'text-green-600';
      case 'unhealthy': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-gray-900">
                  LLM Token MCP Dashboard
                </h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {serverStatus && (
                <div className={`flex items-center ${getStatusColor(serverStatus.status)}`}>
                  <div className="w-2 h-2 rounded-full bg-current mr-2"></div>
                  <span className="text-sm font-medium">
                    {serverStatus.status === 'healthy' ? 'Connected' : 'Disconnected'}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Server Status Card */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Server Status
            </h2>
            {serverStatus ? (
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className={`font-medium ${getStatusColor(serverStatus.status)}`}>
                    {serverStatus.status}
                  </span>
                </div>
                {serverStatus.blockchain && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Blockchain:</span>
                    <span className="text-gray-900">
                      {serverStatus.blockchain.connected ? 'Connected' : 'Disconnected'}
                    </span>
                  </div>
                )}
                {serverStatus.token && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Token:</span>
                    <span className="text-gray-900">
                      {serverStatus.token.configured ? 'Configured' : 'Not Configured'}
                    </span>
                  </div>
                )}
              </div>
            ) : (
              <div className="animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            )}
            <button
              onClick={checkServerHealth}
              className="mt-4 w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
            >
              Refresh Status
            </button>
          </div>

          {/* Network Info Card */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Network Information
            </h2>
            {networkInfo ? (
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Network:</span>
                  <span className="text-gray-900 font-medium">
                    {networkInfo.name} ({networkInfo.chainId})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Latest Block:</span>
                  <span className="text-gray-900 font-mono">#{networkInfo.latestBlock}</span>
                </div>
              </div>
            ) : (
              <div className="animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            )}
            <button
              onClick={fetchNetworkInfo}
              className="mt-4 w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors"
            >
              Refresh Network Info
            </button>
          </div>

          {/* Token Info Card */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Token Information
            </h2>
            {tokenInfo ? (
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Name:</span>
                  <span className="text-gray-900 font-medium">{tokenInfo.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Symbol:</span>
                  <span className="text-gray-900 font-mono">{tokenInfo.symbol}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Supply:</span>
                  <span className="text-gray-900">{parseFloat(tokenInfo.totalSupply.formatted).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Max Supply:</span>
                  <span className="text-gray-900">{parseFloat(tokenInfo.maxSupply.formatted).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className={`${tokenInfo.paused ? 'text-red-600' : 'text-green-600'}`}>
                    {tokenInfo.paused ? 'Paused' : 'Active'}
                  </span>
                </div>
              </div>
            ) : (
              <div className="animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              </div>
            )}
            <button
              onClick={fetchTokenInfo}
              className="mt-4 w-full bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700 transition-colors"
            >
              Refresh Token Info
            </button>
          </div>

          {/* ETH Balance Query Card */}
          <div className="bg-white rounded-lg shadow-md p-6 lg:col-span-2">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              ETH Balance Query
            </h2>
            <div className="flex space-x-4 mb-4">
              <input
                type="text"
                value={balanceQuery}
                onChange={(e) => setBalanceQuery(e.target.value)}
                placeholder="Enter Ethereum address (0x...)"
                className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={queryBalance}
                disabled={loading || !balanceQuery.trim()}
                className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? 'Querying...' : 'Query Balance'}
              </button>
            </div>

            {balanceResult && (
              <div className="border-t pt-4">
                {balanceResult.success ? (
                  <div className="bg-green-50 border border-green-200 rounded-md p-4">
                    <h3 className="font-medium text-green-900 mb-2">ETH Balance Retrieved</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-green-700">Address:</span>
                        <span className="font-mono text-green-900 break-all">
                          {balanceResult.data?.address}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-green-700">Balance:</span>
                        <span className="font-mono text-green-900">
                          {parseFloat(balanceResult.data?.balance.ether || '0').toFixed(6)} ETH
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-red-50 border border-red-200 rounded-md p-4">
                    <h3 className="font-medium text-red-900 mb-2">Query Failed</h3>
                    <p className="text-red-700">{balanceResult.error}</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Token Balance Query Card */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              LLM Token Balance
            </h2>
            <div className="space-y-4">
              <input
                type="text"
                value={tokenBalanceQuery}
                onChange={(e) => setTokenBalanceQuery(e.target.value)}
                placeholder="Enter address for token balance"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <button
                onClick={queryTokenBalance}
                disabled={tokenLoading || !tokenBalanceQuery.trim()}
                className="w-full bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                {tokenLoading ? 'Querying...' : 'Query Token Balance'}
              </button>

              {/* Quick Access to Owner Balance */}
              {tokenInfo && (
                <button
                  onClick={() => {
                    setTokenBalanceQuery(tokenInfo.owner);
                    queryTokenBalance();
                  }}
                  className="w-full text-sm bg-gray-100 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-200 transition-colors"
                >
                  Check Owner Balance
                </button>
              )}
            </div>

            {tokenBalanceResult && (
              <div className="mt-4 border-t pt-4">
                {tokenBalanceResult.success ? (
                  <div className="bg-purple-50 border border-purple-200 rounded-md p-4">
                    <h3 className="font-medium text-purple-900 mb-2">Token Balance</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-purple-700">Balance:</span>
                        <span className="font-mono text-purple-900">
                          {parseFloat(tokenBalanceResult.data?.balance.formatted || '0').toLocaleString()} {tokenBalanceResult.data?.symbol}
                        </span>
                      </div>
                      <div className="text-xs text-purple-600">
                        Address: {tokenBalanceResult.data?.address.slice(0, 8)}...{tokenBalanceResult.data?.address.slice(-6)}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-red-50 border border-red-200 rounded-md p-4">
                    <h3 className="font-medium text-red-900 mb-2">Query Failed</h3>
                    <p className="text-red-700 text-sm">{tokenBalanceResult.error}</p>
                  </div>
                )}
              </div>
            )}
          </div>

        </div>

        {/* Token Management Section (Coming Soon) */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Token Management (Coming Soon)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl mb-2">🏭</div>
              <h3 className="font-medium text-gray-900">Token Minting</h3>
              <p className="text-sm text-gray-600">Create new tokens</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl mb-2">💸</div>
              <h3 className="font-medium text-gray-900">Token Transfer</h3>
              <p className="text-sm text-gray-600">Send tokens to addresses</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl mb-2">🤖</div>
              <h3 className="font-medium text-gray-900">LLM Integration</h3>
              <p className="text-sm text-gray-600">AI-powered token management</p>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}