'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

export default function FearGreedIndex() {
  const [index, setIndex] = useState(72);
  const [sentiment, setSentiment] = useState('Greed');

  useEffect(() => {
    const interval = setInterval(() => {
      const newIndex = Math.floor(Math.random() * 100);
      setIndex(newIndex);
      if (newIndex > 75) setSentiment('Extreme Greed');
      else if (newIndex > 55) setSentiment('Greed');
      else if (newIndex > 45) setSentiment('Neutral');
      else if (newIndex > 25) setSentiment('Fear');
      else setSentiment('Extreme Fear');
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  const getProgressColor = () => {
    if (index > 75) return 'bg-primary'; // Extreme Greed
    if (index > 55) return 'bg-green-500'; // Greed
    if (index > 45) return 'bg-yellow-500'; // Neutral
    if (index > 25) return 'bg-orange-500'; // Fear
    return 'bg-destructive'; // Extreme Fear
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Fear & Greed Index</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center">
        <div className="mb-2 text-4xl font-bold">{index}</div>
        <div className="mb-4 font-semibold" style={{ color: `hsl(var(--${index > 50 ? 'primary' : 'destructive'}))` }}>{sentiment}</div>
        <div className="w-full">
            <Progress value={index} className="h-3 [&gt;div]:bg-gradient-to-r [&gt;div]:from-destructive [&gt;div]:via-yellow-500 [&gt;div]:to-primary" />
            <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                <span>Fear</span>
                <span>Neutral</span>
                <span>Greed</span>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
