import type { Metadata } from 'next';
import './globals.css';
import { Web3AuthProviders } from '@/components/providers/Web3AuthProviders';

export const metadata: Metadata = {
  title: 'Safe Custody MVP',
  description: 'Safe Custody Wallet powered by Web3Auth',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>
        <Web3AuthProviders>
          {children}
        </Web3AuthProviders>
      </body>
    </html>
  );
}