import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Rss, Twitter, Send } from 'lucide-react';
import Link from 'next/link';

const socialLinks = [
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'Telegram', icon: Send, href: '#' },
  { name: 'Blog', icon: Rss, href: '#' },
];

export default function SocialHub() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Join the Community</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        {socialLinks.map((link) => (
          <Button key={link.name} variant="outline" asChild className="justify-start">
            <Link href={link.href}>
              <link.icon className="mr-2 h-4 w-4" />
              {link.name}
            </Link>
          </Button>
        ))}
      </CardContent>
    </Card>
  );
}
