'use client';

import { useState, useEffect } from 'react';
import type { TickerData } from '@/lib/types';
import { cn } from '@/lib/utils';
import { ArrowUp, ArrowDown } from 'lucide-react';

const initialData: TickerData[] = [
  { name: 'BTC', price: 68123.45, change: 2.5 },
  { name: 'ETH', price: 3567.89, change: 4.1 },
  { name: 'SOL', price: 172.5, change: -1.2 },
];

export default function CryptoTicker() {
  const [data, setData] = useState<TickerData[]>(initialData);

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prevData) =>
        prevData.map((coin) => {
          const change = (Math.random() - 0.5) * 0.1;
          const newPrice = coin.price * (1 + change);
          const newOverallChange = coin.change + change * 100;
          return {
            ...coin,
            price: newPrice,
            change: newOverallChange,
          };
        })
      );
    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hidden items-center gap-6 text-sm lg:flex">
      {data.map((coin) => (
        <div key={coin.name} className="flex items-center gap-2">
          <span className="font-semibold text-foreground/70">{coin.name}</span>
          <span
            className={cn(
              'font-mono',
              coin.change >= 0 ? 'text-primary' : 'text-destructive'
            )}
          >
            ${coin.price.toFixed(2)}
          </span>
          <span
            className={cn(
              'flex items-center text-xs',
              coin.change >= 0 ? 'text-primary' : 'text-destructive'
            )}
          >
            {coin.change >= 0 ? (
              <ArrowUp className="h-3 w-3" />
            ) : (
              <ArrowDown className="h-3 w-3" />
            )}
            {Math.abs(coin.change).toFixed(2)}%
          </span>
        </div>
      ))}
    </div>
  );
}
