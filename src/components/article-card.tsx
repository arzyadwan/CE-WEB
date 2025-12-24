import Link from 'next/link';
import Image from 'next/image';
import type { Article } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Clock, Eye } from 'lucide-react';
import { format, parseISO } from 'date-fns';

type ArticleCardProps = {
  article: Article;
  isFeatured?: boolean;
  isTrending?: boolean;
};

export default function ArticleCard({ article, isFeatured = false, isTrending = false }: ArticleCardProps) {
  const placeholder = PlaceHolderImages.find((p) => p.id === article.id);

  if (isTrending) {
    return (
      <Link href={`/artikel/${article.slug}`} className="group block">
        <Card className="flex h-full items-center overflow-hidden border-border bg-card transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
          <div className="relative h-full w-24 shrink-0">
             {placeholder && (
              <Image
                src={placeholder.imageUrl}
                alt={article.title}
                fill
                className="object-cover"
                data-ai-hint={placeholder.imageHint}
              />
            )}
          </div>
          <CardHeader className="p-3">
            <CardTitle className="text-sm font-medium leading-tight group-hover:text-primary">
              {article.title}
            </CardTitle>
          </CardHeader>
        </Card>
      </Link>
    );
  }

  return (
    <Link href={`/artikel/${article.slug}`} className="group block h-full">
      <Card className={cn(
        "flex h-full flex-col overflow-hidden border-border bg-card transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10",
        isFeatured ? "min-h-[480px]" : ""
      )}>
        {placeholder && (
          <div className={cn(
            "relative w-full",
            isFeatured ? "aspect-[2/1]" : "aspect-video"
          )}>
            <Image
              src={placeholder.imageUrl}
              alt={article.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={placeholder.imageHint}
            />
          </div>
        )}
        <CardHeader>
          <Badge variant="secondary" className="mb-2 w-fit bg-primary/10 text-primary hover:bg-primary/20">
            {article.category}
          </Badge>
          <CardTitle className={cn(
            "leading-tight group-hover:text-primary",
            isFeatured ? "text-3xl" : "text-xl"
          )}>
            {article.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-grow pb-4 text-muted-foreground">
          <p className={isFeatured ? "text-base" : "text-sm"}>{article.excerpt}</p>
        </CardContent>
        <CardFooter className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Avatar className="h-6 w-6">
              <AvatarImage src={article.author.avatarUrl} alt={article.author.name} />
              <AvatarFallback>{article.author.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span>{article.author.name}</span>
          </div>
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span>{format(parseISO(article.publishedAt), 'MMM d, yyyy')}</span>
            </div>
            <div className="flex items-center gap-1">
              <Eye className="h-3 w-3" />
              <span>{(article.viewCount / 1000).toFixed(1)}k</span>
            </div>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
