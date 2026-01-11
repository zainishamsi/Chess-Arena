import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Flame } from 'lucide-react';

export function StreakCard() {
  const streak = parseInt(localStorage.getItem('winStreak') || '0');

  return (
    <Card className="bg-gradient-to-br from-orange-100 to-red-100 border-orange-200">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center gap-2 text-orange-800">
          <Flame className="w-5 h-5" />
          Win Streak
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold text-orange-600">{streak}</div>
        <p className="text-sm text-orange-700 mt-1">Keep it going!</p>
      </CardContent>
    </Card>
  );
}