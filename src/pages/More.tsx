import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function More() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">More</h1>
        <p className="text-muted-foreground">Additional features and tools.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Tools</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Chess analysis tools and more.</p>
        </CardContent>
      </Card>
    </div>
  );
}