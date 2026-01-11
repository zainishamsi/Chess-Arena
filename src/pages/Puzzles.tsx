import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Puzzles() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Puzzles</h1>
        <p className="text-muted-foreground">Sharpen your chess skills with tactical puzzles.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Daily Puzzles</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Solve puzzles to improve your rating.</p>
        </CardContent>
      </Card>
    </div>
  );
}