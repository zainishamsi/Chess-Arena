import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface GameHistory {
  id: string;
  winner: string;
  moves: number;
  timeControl: string;
  date: string;
}

export default function History() {
  const [history, setHistory] = useState<GameHistory[]>([]);

  useEffect(() => {
    const savedHistory = localStorage.getItem('gameHistory');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">History</h1>
        <p className="text-muted-foreground">Review your past games.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Game History</CardTitle>
        </CardHeader>
        <CardContent>
          {history.length === 0 ? (
            <p>No games played yet.</p>
          ) : (
            <div className="space-y-2">
              {history.map((game) => (
                <div key={game.id} className="flex justify-between items-center p-2 border rounded">
                  <div>
                    <p className="font-medium">Winner: {game.winner}</p>
                    <p className="text-sm text-muted-foreground">
                      Moves: {game.moves} | Time: {game.timeControl} | Date: {new Date(game.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}