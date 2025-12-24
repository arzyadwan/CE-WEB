import Header from '@/components/layout/header';
import ArticleForm from '@/components/admin/article-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="container mx-auto mt-20 flex-grow px-4 py-8">
        <h1 className="mb-8 text-4xl font-bold font-headline tracking-tight">
          Admin Dashboard
        </h1>
        <Card>
          <CardHeader>
            <CardTitle>Create New Article</CardTitle>
            <CardDescription>
              Fill out the form below to publish a new article. Markdown is supported.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ArticleForm />
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
