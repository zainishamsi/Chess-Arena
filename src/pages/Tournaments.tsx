import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Trophy, Users, Plus } from 'lucide-react';

interface Tournament {
  id: string;
  name: string;
  type: 'knockout' | 'round-robin';
  maxPlayers: number;
  participants: string[];
  status: 'waiting' | 'ongoing' | 'completed';
  createdAt: number;
}

export default function Tournaments() {
  const [tournaments, setTournaments] = useState<Tournament[]>([]);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newTournament, setNewTournament] = useState({
    name: '',
    type: 'knockout' as 'knockout' | 'round-robin',
    maxPlayers: 8,
  });

  // Load tournaments from localStorage
  useEffect(() => {
    const savedTournaments = localStorage.getItem('tournaments');
    if (savedTournaments) {
      setTournaments(JSON.parse(savedTournaments));
    }
  }, []);

  // Save tournaments to localStorage
  useEffect(() => {
    localStorage.setItem('tournaments', JSON.stringify(tournaments));
  }, [tournaments]);

  const createTournament = () => {
    if (newTournament.name.trim()) {
      const tournament: Tournament = {
        id: Date.now().toString(),
        name: newTournament.name.trim(),
        type: newTournament.type,
        maxPlayers: newTournament.maxPlayers,
        participants: ['You'], // Creator joins automatically
        status: 'waiting',
        createdAt: Date.now(),
      };
      setTournaments([...tournaments, tournament]);
      setNewTournament({ name: '', type: 'knockout', maxPlayers: 8 });
      setIsCreateDialogOpen(false);
    }
  };

  const joinTournament = (tournamentId: string) => {
    setTournaments(tournaments.map(t => {
      if (t.id === tournamentId && t.participants.length < t.maxPlayers && !t.participants.includes('You')) {
        const updated = { ...t, participants: [...t.participants, 'You'] };
        // Auto-pairing placeholder: if enough players, start tournament
        if (updated.participants.length >= 2 && updated.status === 'waiting') {
          updated.status = 'ongoing';
        }
        return updated;
      }
      return t;
    }));
  };

  const leaveTournament = (tournamentId: string) => {
    setTournaments(tournaments.map(t => {
      if (t.id === tournamentId) {
        return {
          ...t,
          participants: t.participants.filter(p => p !== 'You'),
          status: t.participants.length <= 2 ? 'waiting' : t.status,
        };
      }
      return t;
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Tournaments</h1>
          <p className="text-muted-foreground">Join or create tournaments.</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Create Tournament
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Tournament</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Tournament Name</Label>
                <Input
                  id="name"
                  value={newTournament.name}
                  onChange={(e) => setNewTournament({ ...newTournament, name: e.target.value })}
                  placeholder="Enter tournament name"
                />
              </div>
              <div>
                <Label htmlFor="type">Tournament Type</Label>
                <Select
                  value={newTournament.type}
                  onValueChange={(value: 'knockout' | 'round-robin') =>
                    setNewTournament({ ...newTournament, type: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="knockout">Knockout</SelectItem>
                    <SelectItem value="round-robin">Round Robin</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="maxPlayers">Max Players</Label>
                <Select
                  value={newTournament.maxPlayers.toString()}
                  onValueChange={(value) =>
                    setNewTournament({ ...newTournament, maxPlayers: parseInt(value) })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="4">4 Players</SelectItem>
                    <SelectItem value="8">8 Players</SelectItem>
                    <SelectItem value="16">16 Players</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={createTournament} className="w-full">
                Create Tournament
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tournaments.length === 0 ? (
          <Card className="col-span-full">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Trophy className="w-12 h-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Tournaments Yet</h3>
              <p className="text-muted-foreground text-center mb-4">
                Create your first tournament to get started!
              </p>
            </CardContent>
          </Card>
        ) : (
          tournaments.map((tournament) => (
            <Card key={tournament.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{tournament.name}</CardTitle>
                  <Badge variant={
                    tournament.status === 'completed' ? 'default' :
                    tournament.status === 'ongoing' ? 'secondary' : 'outline'
                  }>
                    {tournament.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="w-4 h-4" />
                    <span>{tournament.participants.length}/{tournament.maxPlayers} players</span>
                  </div>
                  <div className="text-sm">
                    <span className="font-medium">Type:</span> {tournament.type === 'knockout' ? 'Knockout' : 'Round Robin'}
                  </div>
                  <div className="text-sm">
                    <span className="font-medium">Participants:</span>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {tournament.participants.map((participant, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {participant}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {tournament.participants.includes('You') ? (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => leaveTournament(tournament.id)}
                      >
                        Leave
                      </Button>
                    ) : (
                      tournament.participants.length < tournament.maxPlayers && (
                        <Button
                          size="sm"
                          onClick={() => joinTournament(tournament.id)}
                        >
                          Join
                        </Button>
                      )
                    )}
                  </div>
                  {tournament.status === 'ongoing' && (
                    <div className="text-sm text-muted-foreground">
                      Tournament in progress - auto-pairing active
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}