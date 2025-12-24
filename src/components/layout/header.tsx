'use client';

import Link from 'next/link';
import { Logo } from '@/components/icons';
import { MainNav } from './main-nav';
import CryptoTicker from '@/components/crypto-ticker';
import GasTracker from '@/components/gas-tracker';
import ConnectWalletButton from '@/components/connect-wallet-button';

export default function Header() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Logo className="h-8 w-8" />
            <span className="hidden text-xl font-bold sm:inline-block font-headline">
              Crypto Exist
            </span>
          </Link>
          <MainNav />
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="flex items-center gap-4">
            <CryptoTicker />
            <GasTracker />
          </div>
          <nav className="flex items-center">
            <ConnectWalletButton />
          </nav>
        </div>
      </div>
    </header>
  );
}
