import { ethers } from 'ethers';

export function shortenAddress(address: string, chars = 4): string {
  return `${address.substring(0, chars + 2)}...${address.substring(42 - chars)}`;
}

export function formatEther(wei: string): string {
  return parseFloat(ethers.formatEther(wei)).toFixed(4);
}

export function parseEther(eth: string): string {
  return ethers.parseEther(eth).toString();
}

export function isValidAddress(address: string): boolean {
  return ethers.isAddress(address);
}