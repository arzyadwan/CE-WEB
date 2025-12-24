'use client';

import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Wallet } from 'lucide-react';

export default function ConnectWalletButton() {
  const { toast } = useToast();

  const handleConnect = () => {
    toast({
      title: 'Connecting Wallet...',
      description: 'Please check your wallet extension to connect.',
    });
    // Placeholder for actual wallet connection logic (e.g., using viem/ethers)
    setTimeout(() => {
        toast({
            title: "Wallet Connected (Simulated)",
            description: "Your wallet has been successfully connected.",
        });
    }, 2000);
  };

  return (
    <Button onClick={handleConnect}>
      <Wallet className="mr-2 h-4 w-4" />
      Connect Wallet
    </Button>
  );
}
