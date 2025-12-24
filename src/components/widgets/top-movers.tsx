import { topGainers, topLosers } from '@/lib/data';
import type { Mover } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowDown, ArrowUp } from 'lucide-react';

const MoverRow = ({ mover }: { mover: Mover }) => (
  <div className="grid grid-cols-3 items-center gap-2 py-2">
    <div className="flex items-center gap-2">
      <span className="font-semibold">{mover.symbol}</span>
      <span className="truncate text-muted-foreground">{mover.name}</span>
    </div>
    <span className="font-mono text-right">${mover.price.toFixed(mover.price < 0.1 ? 6 : 2)}</span>
    <span
      className={cn(
        'flex items-center justify-end gap-1 font-mono text-right',
        mover.change >= 0 ? 'text-primary' : 'text-destructive'
      )}
    >
      {mover.change >= 0 ? (
        <ArrowUp className="h-3 w-3" />
      ) : (
        <ArrowDown className="h-3 w-3" />
      )}
      {mover.change.toFixed(1)}%
    </span>
  </div>
);

export default function TopMovers() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Top Movers</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="gainers" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="gainers">Gainers</TabsTrigger>
            <TabsTrigger value="losers">Losers</TabsTrigger>
          </TabsList>
          <TabsContent value="gainers">
            <div className="flex flex-col divide-y divide-border">
              {topGainers.map((mover) => (
                <MoverRow key={mover.symbol} mover={mover} />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="losers">
            <div className="flex flex-col divide-y divide-border">
              {topLosers.map((mover) => (
                <MoverRow key={mover.symbol} mover={mover} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
