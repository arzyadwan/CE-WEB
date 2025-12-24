'use client';

import { useState, useEffect } from 'react';
import { Flame } from 'lucide-react';

export default function GasTracker() {
  const [gasPrice, setGasPrice] = useState(25);

  useEffect(() => {
    const interval = setInterval(() => {
      setGasPrice(Math.floor(Math.random() * 20) + 15); // Random price between 15 and 35
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hidden items-center gap-2 text-sm md:flex">
      <Flame className="h-4 w-4 text-foreground/70" />
      <span className="font-semibold text-foreground/70">Gas (Gwei):</span>
      <span className="font-mono text-primary">{gasPrice}</span>
    </div>
  );
}
