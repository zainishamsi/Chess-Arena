import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Leaderboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Leaderboard</h1>
        <p className="text-muted-foreground">See the top players.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Global Rankings</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Top 100 players worldwide.</p>
        </CardContent>
      </Card>
    </div>
  );
}