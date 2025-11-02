'use client';

import { useState } from 'react';

interface AddressDisplayProps {
  address: string;
  label?: string;
  showCopy?: boolean;
}

export function AddressDisplay({ 
  address, 
  label,
  showCopy = true 
}: AddressDisplayProps) {
  const [copied, setCopied] = useState(false);

  const shortenAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Copy failed:', err);
    }
  };

  return (
    <div className="flex items-center space-x-2">
      {label && (
        <span className="text-sm text-gray-600">{label}:</span>
      )}
      <code className="font-mono text-sm">{shortenAddress(address)}</code>
      {showCopy && (
        <button
          onClick={handleCopy}
          className="text-blue-600 hover:text-blue-800 text-sm"
        >
          {copied ? '✓' : '복사'}
        </button>
      )}
    </div>
  );
}