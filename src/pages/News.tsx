import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function News() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">News</h1>
        <p className="text-muted-foreground">Latest chess news and updates.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Chess News</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Stay updated with the latest in chess.</p>
        </CardContent>
      </Card>
    </div>
  );
}