import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Watch() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Watch</h1>
        <p className="text-muted-foreground">Watch live games and tournaments.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Live Games</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Watch ongoing chess matches.</p>
        </CardContent>
      </Card>
    </div>
  );
}