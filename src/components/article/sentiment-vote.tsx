'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ThumbsUp, ThumbsDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

export default function SentimentVote() {
  const [bullishVotes, setBullishVotes] = useState(134);
  const [bearishVotes, setBearishVotes] = useState(23);
  const [userVote, setUserVote] = useState<'bullish' | 'bearish' | null>(null);
  const { toast } = useToast();

  const totalVotes = bullishVotes + bearishVotes;
  const bullishPercentage = totalVotes > 0 ? (bullishVotes / totalVotes) * 100 : 50;

  const handleVote = (vote: 'bullish' | 'bearish') => {
    if (userVote === vote) {
      // User is retracting their vote
      if (vote === 'bullish') setBullishVotes(bullishVotes - 1);
      if (vote === 'bearish') setBearishVotes(bearishVotes - 1);
      setUserVote(null);
    } else {
      // User is changing their vote or voting for the first time
      if (userVote === 'bullish') setBullishVotes(bullishVotes - 1);
      if (userVote === 'bearish') setBearishVotes(bearishVotes - 1);
      
      if (vote === 'bullish') setBullishVotes(bullishVotes + (userVote ? 0 : 1));
      if (vote === 'bearish') setBearishVotes(bearishVotes + (userVote ? 0 : 1));
      
      setUserVote(vote);
    }
    toast({ title: 'Vote recorded!', description: 'Thanks for sharing your sentiment.' });
  };

  return (
    <div className="rounded-lg border bg-card p-6">
      <h3 className="mb-4 text-center text-lg font-semibold">Community Sentiment</h3>
      <div className="flex items-center gap-4">
        <Button
          variant={userVote === 'bullish' ? 'default' : 'outline'}
          className={cn(
            'w-full',
            userVote === 'bullish' && 'border-primary bg-primary/20 text-primary hover:bg-primary/30'
          )}
          onClick={() => handleVote('bullish')}
        >
          <ThumbsUp className="mr-2 h-5 w-5" />
          Bullish
        </Button>
        <Button
          variant={userVote === 'bearish' ? 'destructive' : 'outline'}
          className={cn(
            'w-full',
            userVote === 'bearish' && 'bg-destructive/20 text-destructive hover:bg-destructive/30'
          )}
          onClick={() => handleVote('bearish')}
        >
          <ThumbsDown className="mr-2 h-5 w-5" />
          Bearish
        </Button>
      </div>
      <div className="mt-4 flex w-full h-3 overflow-hidden rounded-full">
        <div
          className="bg-primary transition-all duration-300"
          style={{ width: `${bullishPercentage}%` }}
        />
        <div
          className="bg-destructive transition-all duration-300"
          style={{ width: `${100 - bullishPercentage}%` }}
        />
      </div>
      <div className="mt-2 flex justify-between text-sm font-medium">
        <span className="text-primary">{bullishPercentage.toFixed(1)}% Bullish</span>
        <span className="text-destructive">{(100 - bullishPercentage).toFixed(1)}% Bearish</span>
      </div>
    </div>
  );
}
