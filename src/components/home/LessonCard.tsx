import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { GraduationCap, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function LessonCard() {
  // TODO: Get from backend
  const progress = parseInt(localStorage.getItem('lessonProgress') || '0');

  return (
    <Card className="bg-gradient-to-br from-green-100 to-emerald-100 border-green-200">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center gap-2 text-green-800">
          <GraduationCap className="w-5 h-5" />
          Lessons
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-3">
          <div className="flex justify-between text-sm text-green-700 mb-1">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full bg-green-200 rounded-full h-2">
            <div
              className="bg-green-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
        <Link to="/learn">
          <Button size="sm" variant="outline" className="text-green-700 border-green-300">
            Continue <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}