import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { 
  User, 
  Trophy, 
  Target, 
  TrendingUp, 
  Calendar,
  Edit2,
  Save,
  X,
  Gamepad2,
  Medal,
  Minus
} from 'lucide-react';

export default function Profile() {
  const { profile, user, updateProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [displayName, setDisplayName] = useState(profile?.display_name || '');
  const [bio, setBio] = useState(profile?.bio || '');
  const [country, setCountry] = useState(profile?.country || '');
  const [saving, setSaving] = useState(false);

  if (!user || !profile) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6 text-center">
            <User className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-xl font-semibold mb-2">Sign in to view your profile</h2>
            <p className="text-muted-foreground">Create an account to track your progress and stats.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleSave = async () => {
    setSaving(true);
    const { error } = await updateProfile({
      display_name: displayName || null,
      bio: bio || null,
      country: country || null,
    });
    
    if (error) {
      toast.error('Failed to update profile');
    } else {
      toast.success('Profile updated!');
      setEditing(false);
    }
    setSaving(false);
  };

  const winRate = profile.games_played > 0 
    ? Math.round((profile.games_won / profile.games_played) * 100) 
    : 0;

  const stats = [
    { label: 'Rating', value: profile.elo_rating, icon: Trophy, color: 'text-yellow-500' },
    { label: 'Games Played', value: profile.games_played, icon: Gamepad2, color: 'text-blue-500' },
    { label: 'Wins', value: profile.games_won, icon: Medal, color: 'text-green-500' },
    { label: 'Losses', value: profile.games_lost, icon: Target, color: 'text-red-500' },
    { label: 'Draws', value: profile.games_drawn, icon: Minus, color: 'text-gray-500' },
    { label: 'Win Rate', value: `${winRate}%`, icon: TrendingUp, color: 'text-primary' },
  ];

  return (
    <div className="py-8 px-4 max-w-4xl mx-auto">
      <div className="grid gap-6 md:grid-cols-3">
        {/* Profile Card */}
        <Card className="md:col-span-1">
          <CardHeader className="text-center">
            <Avatar className="w-24 h-24 mx-auto mb-4">
              <AvatarImage src={profile.avatar_url || undefined} />
              <AvatarFallback className="bg-primary text-primary-foreground text-3xl">
                {profile.username.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <CardTitle>{profile.display_name || profile.username}</CardTitle>
            <CardDescription>@{profile.username}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {profile.bio && (
              <p className="text-sm text-muted-foreground text-center">{profile.bio}</p>
            )}
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <Calendar className="w-4 h-4" />
              Joined {new Date(profile.created_at).toLocaleDateString()}
            </div>
            {profile.country && (
              <div className="text-center text-sm text-muted-foreground">
                📍 {profile.country}
              </div>
            )}
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">{profile.xp_points}</div>
              <div className="text-xs text-muted-foreground">XP Points</div>
            </div>
          </CardContent>
        </Card>

        {/* Stats and Edit */}
        <div className="md:col-span-2 space-y-6">
          {/* Stats Grid */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="w-5 h-5" />
                Statistics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {stats.map(({ label, value, icon: Icon, color }) => (
                  <div key={label} className="text-center p-4 rounded-lg bg-muted/50">
                    <Icon className={`w-6 h-6 mx-auto mb-2 ${color}`} />
                    <div className="text-2xl font-bold">{value}</div>
                    <div className="text-xs text-muted-foreground">{label}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Edit Profile */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Profile Details
                </CardTitle>
                {!editing && (
                  <Button variant="outline" size="sm" onClick={() => setEditing(true)}>
                    <Edit2 className="w-4 h-4 mr-2" />
                    Edit
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {editing ? (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="displayName">Display Name</Label>
                    <Input
                      id="displayName"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="Your display name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="country">Country</Label>
                    <Input
                      id="country"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      placeholder="Your country"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                      id="bio"
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      placeholder="Tell others about yourself..."
                      rows={3}
                    />
                  </div>
                  <Separator />
                  <div className="flex gap-2 justify-end">
                    <Button variant="ghost" onClick={() => setEditing(false)}>
                      <X className="w-4 h-4 mr-2" />
                      Cancel
                    </Button>
                    <Button onClick={handleSave} disabled={saving}>
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <Label className="text-muted-foreground">Display Name</Label>
                      <p className="font-medium">{profile.display_name || '-'}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Country</Label>
                      <p className="font-medium">{profile.country || '-'}</p>
                    </div>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Bio</Label>
                    <p className="font-medium">{profile.bio || 'No bio yet'}</p>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
