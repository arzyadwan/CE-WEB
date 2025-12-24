import { notFound } from 'next/navigation';
import Image from 'next/image';
import type { Metadata } from 'next';
import { allArticles } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import Header from '@/components/layout/header';
import { Clock, Eye } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import ReadingProgressBar from '@/components/article/reading-progress-bar';
import SentimentVote from '@/components/article/sentiment-vote';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

type Props = {
  params: { slug: string };
};

export const revalidate = 600; // Revalidate every 10 minutes

export async function generateStaticParams() {
  return allArticles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = allArticles.find((p) => p.slug === params.slug);

  if (!article) {
    return {
      title: 'Not Found',
      description: 'The page you are looking for does not exist.',
    };
  }

  const placeholder = PlaceHolderImages.find((p) => p.id === article.id);

  return {
    title: `${article.title} | Crypto Exist`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: 'article',
      url: `https://crypto-exist.example.com/artikel/${article.slug}`,
      images: [
        {
          url: placeholder?.imageUrl || '',
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.excerpt,
      images: [placeholder?.imageUrl || ''],
    },
  };
}

export default function ArticlePage({ params }: Props) {
  const article = allArticles.find((p) => p.slug === params.slug);

  if (!article) {
    notFound();
  }

  const placeholder = PlaceHolderImages.find((p) => p.id === article.id);

  return (
    <>
      <Header />
      <ReadingProgressBar />
      <main className="container mx-auto mt-20 max-w-4xl px-4 py-8">
        <article>
          <header className="mb-8">
            <div className="mb-4 flex items-center gap-4 text-sm text-muted-foreground">
                <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">{article.category}</Badge>
                <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{format(parseISO(article.publishedAt), 'MMMM d, yyyy')}</span>
                </div>
                <div className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    <span>{(article.viewCount / 1000).toFixed(1)}k views</span>
                </div>
            </div>
            <h1 className="mb-4 text-4xl font-extrabold tracking-tight font-headline lg:text-5xl">
              {article.title}
            </h1>
            <div className="flex items-center space-x-4">
              <Avatar>
                <AvatarImage src={article.author.avatarUrl} alt={article.author.name} />
                <AvatarFallback>{article.author.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">{article.author.name}</p>
                <p className="text-sm text-muted-foreground">Crypto Journalist</p>
              </div>
            </div>
          </header>

          {placeholder && (
            <div className="relative mb-8 w-full aspect-video overflow-hidden rounded-lg">
              <Image
                src={placeholder.imageUrl}
                alt={article.title}
                fill
                className="object-cover"
                data-ai-hint={placeholder.imageHint}
                priority
              />
            </div>
          )}
          
          <div className="prose prose-invert prose-lg max-w-none prose-headings:font-headline prose-headings:tracking-tight prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-blockquote:border-primary prose-blockquote:text-muted-foreground prose-strong:text-foreground">
             <div dangerouslySetInnerHTML={{ __html: article.content }} />
          </div>

          <Separator className="my-12" />

          <footer className="space-y-8">
            <SentimentVote />
            
            <Card>
                <CardHeader>
                    <CardTitle>Community Comments</CardTitle>
                    <CardDescription>Share your thoughts. Connect your wallet to comment.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Textarea placeholder="Write your comment here... (Wallet connection required)" />
                    <Button>Submit Comment</Button>
                </CardContent>
            </Card>
          </footer>
        </article>
      </main>
    </>
  );
}
