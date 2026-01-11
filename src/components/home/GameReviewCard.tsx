import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Eye, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function GameReviewCard() {
  // TODO: Get last game from backend
  const lastGame = JSON.parse(localStorage.getItem('lastGame') || 'null');

  return (
    <Card className="bg-gradient-to-br from-blue-100 to-indigo-100 border-blue-200">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center gap-2 text-blue-800">
          <Eye className="w-5 h-5" />
          Game Review
        </CardTitle>
      </CardHeader>
      <CardContent>
        {lastGame ? (
          <div>
            <p className="text-sm text-blue-700 mb-2">
              Last game: {lastGame.result} • {lastGame.moves} moves
            </p>
            <Link to="/history">
              <Button size="sm" variant="outline" className="text-blue-700 border-blue-300">
                Review <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        ) : (
          <p className="text-sm text-blue-700">No recent games to review</p>
        )}
      </CardContent>
    </Card>
  );
}