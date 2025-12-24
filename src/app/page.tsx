import Link from 'next/link';
import {
  featuredArticles,
  latestArticles,
} from '@/lib/data';
import { Button } from '@/components/ui/button';
import ArticleCard from '@/components/article-card';
import FearGreedIndex from '@/components/widgets/fear-greed-index';
import TopMovers from '@/components/widgets/top-movers';
import SocialHub from '@/components/widgets/social-hub';
import Header from '@/components/layout/header';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const [featured, ...trending] = featuredArticles;

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="container mx-auto mt-20 flex flex-col gap-12 px-4 py-8 lg:flex-row">
        {/* Main Content */}
        <div className="w-full lg:w-2/3 xl:w-3/4">
          {/* Hero Section */}
          <section className="mb-12">
            <h2 className="mb-4 text-3xl font-bold font-headline tracking-tight">
              Featured News
            </h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-5">
              <div className="md:col-span-3">
                <ArticleCard article={featured} isFeatured={true} />
              </div>
              <div className="flex flex-col gap-4 md:col-span-2">
                <h3 className="text-xl font-semibold font-headline">Trending Articles</h3>
                {trending.map((article) => (
                  <ArticleCard key={article.id} article={article} isTrending={true} />
                ))}
              </div>
            </div>
          </section>

          {/* Main Feed */}
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-3xl font-bold font-headline tracking-tight">
                Latest Articles
              </h2>
              <Button variant="ghost">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {latestArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="w-full lg:w-1/3 xl:w-1/4">
          <div className="sticky top-24 flex flex-col gap-8">
            <FearGreedIndex />
            <TopMovers />
            <SocialHub />
          </div>
        </aside>
      </main>
    </div>
  );
}
