import Header from '@/components/layout/header';
import MarketTable from '@/components/market/market-table';
import { marketData } from '@/lib/data';

export const revalidate = 300; // Revalidate every 5 minutes

export default function MarketPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="container mx-auto mt-20 flex-grow px-4 py-8">
        <h1 className="mb-6 text-4xl font-bold font-headline tracking-tight">
          Market Overview
        </h1>
        <p className="mb-8 text-muted-foreground">
          Top cryptocurrencies by market capitalization.
        </p>
        <MarketTable data={marketData} />
      </main>
    </div>
  );
}
