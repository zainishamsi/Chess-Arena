import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TeamList } from '../components/clubs/TeamList';

interface Club {
  id: string;
  name: string;
  country: string;
  members: number;
  points: number;
}

const mockClubs: Club[] = [
  { id: '1', name: 'USA Eagles', country: 'USA', members: 150, points: 2500 },
  { id: '2', name: 'Japan Samurai', country: 'Japan', members: 120, points: 2200 },
  { id: '3', name: 'Germany Knights', country: 'Germany', members: 100, points: 2000 },
];

export default function Clubs() {
  const [clubs, setClubs] = useState<Club[]>(mockClubs);
  const [selectedCountry, setSelectedCountry] = useState<string>('');

  const handleCreateClub = () => {
    if (selectedCountry) {
      const newClub: Club = {
        id: Date.now().toString(),
        name: `${selectedCountry} Club`,
        country: selectedCountry,
        members: 1,
        points: 0,
      };
      setClubs([...clubs, newClub]);
      setSelectedCountry('');
    }
  };

  const handleJoinClub = (clubId: string) => {
    setClubs(clubs.map(club =>
      club.id === clubId ? { ...club, members: club.members + 1 } : club
    ));
  };

  const topClub = clubs.reduce((prev, current) => (prev.points > current.points) ? prev : current);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Clubs</h1>
        <p className="text-muted-foreground">Join or create country-based clubs and compete monthly.</p>
      </div>

      {topClub && (
        <Card className="bg-yellow-100 border-yellow-300">
          <CardHeader>
            <CardTitle className="text-yellow-800">🏆 Monthly Winner: {topClub.name}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-yellow-700">Congratulations! This club gets free AI coaching for the next month.</p>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Create New Club</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Select value={selectedCountry} onValueChange={setSelectedCountry}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select Country" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="USA">USA</SelectItem>
                <SelectItem value="Japan">Japan</SelectItem>
                <SelectItem value="Germany">Germany</SelectItem>
                <SelectItem value="France">France</SelectItem>
                <SelectItem value="UK">UK</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={handleCreateClub} disabled={!selectedCountry}>
              Create Club
            </Button>
          </div>
        </CardContent>
      </Card>

      <TeamList clubs={clubs} onJoinClub={handleJoinClub} />
    </div>
  );
}