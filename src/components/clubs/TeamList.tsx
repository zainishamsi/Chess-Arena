import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface Club {
  id: string;
  name: string;
  country: string;
  members: number;
  points: number;
}

interface TeamListProps {
  clubs: Club[];
  onJoinClub: (clubId: string) => void;
}

export function TeamList({ clubs, onJoinClub }: TeamListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Available Clubs</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {clubs.map((club) => (
            <div key={club.id} className="flex items-center justify-between p-4 border rounded">
              <div>
                <h3 className="font-semibold">{club.name}</h3>
                <p className="text-sm text-muted-foreground">Country: {club.country}</p>
                <div className="flex gap-2 mt-2">
                  <Badge variant="secondary">Members: {club.members}</Badge>
                  <Badge variant="outline">Points: {club.points}</Badge>
                </div>
              </div>
              <Button onClick={() => onJoinClub(club.id)}>
                Join Club
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}