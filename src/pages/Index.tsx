import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StreakCard } from '../components/home/StreakCard';
import { GameReviewCard } from '../components/home/GameReviewCard';
import { LessonCard } from '../components/home/LessonCard';

const Index = () => {
  const rating = parseInt(localStorage.getItem('rating') || '1200');
  const puzzlesSolved = parseInt(localStorage.getItem('puzzlesSolved') || '0');

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-2">Welcome to Chess Arena</h1>
        <p className="text-muted-foreground text-lg">Your ultimate chess platform.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-purple-100 to-blue-100 border-purple-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg text-purple-800">Rating</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-purple-600">{rating}</p>
          </CardContent>
        </Card>
        <StreakCard />
        <Card className="bg-gradient-to-br from-pink-100 to-rose-100 border-pink-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg text-pink-800">Puzzles Solved</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-pink-600">{puzzlesSolved}</p>
          </CardContent>
        </Card>
        <LessonCard />
      </div>

      <GameReviewCard />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/play">
          <Button className="w-full h-20 text-xl font-semibold bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg">
            🎮 Play Chess
          </Button>
        </Link>
        <Link to="/learn">
          <Button variant="outline" className="w-full h-20 text-xl font-semibold border-2 border-green-500 text-green-700 hover:bg-green-50 shadow-lg">
            🎓 Learn & Train
          </Button>
        </Link>
        <Link to="/clubs">
          <Button variant="outline" className="w-full h-20 text-xl font-semibold border-2 border-yellow-500 text-yellow-700 hover:bg-yellow-50 shadow-lg">
            🏆 Join Clubs
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default Index;
