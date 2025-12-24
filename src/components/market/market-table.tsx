'use client';

import { useState } from 'react';
import type { Coin } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { ArrowDown, ArrowUp, ChevronsUpDown } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '@/components/ui/card';

type SortKey = keyof Coin;
type SortDirection = 'asc' | 'desc';

export default function MarketTable({ data }: { data: Coin[] }) {
  const [sortKey, setSortKey] = useState<SortKey>('marketCap');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

  const sortedData = [...data].sort((a, b) => {
    const aValue = a[sortKey];
    const bValue = b[sortKey];

    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
    }

    if (typeof aValue === 'string' && typeof bValue === 'string') {
      return sortDirection === 'asc'
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }
    
    return 0;
  });

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDirection('desc');
    }
  };
  
  const SortableHeader = ({ sortKey: key, children }: { sortKey: SortKey, children: React.ReactNode }) => (
      <TableHead className="cursor-pointer" onClick={() => handleSort(key)}>
          <div className="flex items-center gap-2">
            {children}
            {sortKey === key ? (
                sortDirection === 'asc' ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />
            ) : <ChevronsUpDown className="h-4 w-4 opacity-50" />}
          </div>
      </TableHead>
  )

  return (
    <Card>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[50px] text-center">#</TableHead>
            <SortableHeader sortKey="name">Name</SortableHeader>
            <SortableHeader sortKey="price">Price</SortableHeader>
            <SortableHeader sortKey="change24h">24h %</SortableHeader>
            <SortableHeader sortKey="marketCap">Market Cap</SortableHeader>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedData.map((coin, index) => (
            <TableRow key={coin.id}>
              <TableCell className="text-center text-muted-foreground">{index + 1}</TableCell>
              <TableCell className="font-medium">
                <div className="flex items-center gap-3">
                  <span className="font-bold">{coin.name}</span>
                  <span className="text-muted-foreground">{coin.symbol}</span>
                </div>
              </TableCell>
              <TableCell className="font-mono">${coin.price.toLocaleString('en-US')}</TableCell>
              <TableCell
                className={cn(
                  'font-mono',
                  coin.change24h >= 0 ? 'text-primary' : 'text-destructive'
                )}
              >
                {coin.change24h.toFixed(1)}%
              </TableCell>
              <TableCell className="font-mono">
                ${coin.marketCap.toLocaleString('en-US')}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}
