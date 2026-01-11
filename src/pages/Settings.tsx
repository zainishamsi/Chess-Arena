import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { 
  Settings as SettingsIcon, 
  Palette, 
  Volume2, 
  Eye,
  Loader2
} from 'lucide-react';

interface UserPreferences {
  theme: string;
  board_theme: string;
  piece_set: string;
  sound_enabled: boolean;
  move_animation: boolean;
  auto_queen: boolean;
  show_legal_moves: boolean;
}

export default function Settings() {
  const { profile, user } = useAuth();
  const [preferences, setPreferences] = useState<UserPreferences | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (profile) {
      fetchPreferences();
    } else {
      setLoading(false);
    }
  }, [profile]);

  const fetchPreferences = async () => {
    if (!profile) return;
    
    try {
      const { data, error } = await supabase
        .from('user_preferences')
        .select('*')
        .eq('user_id', profile.id)
        .maybeSingle();

      if (error) throw error;
      if (data) {
        setPreferences(data);
      }
    } catch (error) {
      console.error('Error fetching preferences:', error);
    } finally {
      setLoading(false);
    }
  };

  const updatePreference = async <K extends keyof UserPreferences>(
    key: K,
    value: UserPreferences[K]
  ) => {
    if (!profile || !preferences) return;

    const newPreferences = { ...preferences, [key]: value };
    setPreferences(newPreferences);
    setSaving(true);

    try {
      const { error } = await supabase
        .from('user_preferences')
        .update({ [key]: value })
        .eq('user_id', profile.id);

      if (error) throw error;
      toast.success('Settings saved');
    } catch (error) {
      console.error('Error updating preferences:', error);
      toast.error('Failed to save settings');
      setPreferences(preferences); // Revert on error
    } finally {
      setSaving(false);
    }
  };

  if (!user || !profile) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6 text-center">
            <SettingsIcon className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-xl font-semibold mb-2">Sign in to access settings</h2>
            <p className="text-muted-foreground">Create an account to customize your experience.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="py-8 px-4 max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Customize your Chess Arena experience</p>
      </div>

      <div className="space-y-6">
        {/* Appearance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="w-5 h-5" />
              Appearance
            </CardTitle>
            <CardDescription>Customize how Chess Arena looks</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="theme">Theme</Label>
                <p className="text-sm text-muted-foreground">Choose your preferred color scheme</p>
              </div>
              <Select
                value={preferences?.theme || 'dark'}
                onValueChange={(value) => updatePreference('theme', value)}
              >
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="dark">Dark</SelectItem>
                  <SelectItem value="system">System</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <Separator />
            
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="boardTheme">Board Theme</Label>
                <p className="text-sm text-muted-foreground">Choose your chess board style</p>
              </div>
              <Select
                value={preferences?.board_theme || 'classic'}
                onValueChange={(value) => updatePreference('board_theme', value)}
              >
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="classic">Classic</SelectItem>
                  <SelectItem value="wood">Wood</SelectItem>
                  <SelectItem value="blue">Blue</SelectItem>
                  <SelectItem value="green">Green</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <Separator />
            
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="pieceSet">Piece Set</Label>
                <p className="text-sm text-muted-foreground">Choose your chess piece style</p>
              </div>
              <Select
                value={preferences?.piece_set || 'standard'}
                onValueChange={(value) => updatePreference('piece_set', value)}
              >
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="standard">Standard</SelectItem>
                  <SelectItem value="neo">Neo</SelectItem>
                  <SelectItem value="classic">Classic</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Sound */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Volume2 className="w-5 h-5" />
              Sound
            </CardTitle>
            <CardDescription>Audio settings for the game</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="soundEnabled">Sound Effects</Label>
                <p className="text-sm text-muted-foreground">Play sounds for moves and events</p>
              </div>
              <Switch
                id="soundEnabled"
                checked={preferences?.sound_enabled ?? true}
                onCheckedChange={(checked) => updatePreference('sound_enabled', checked)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Gameplay */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Eye className="w-5 h-5" />
              Gameplay
            </CardTitle>
            <CardDescription>Customize your playing experience</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="showLegalMoves">Show Legal Moves</Label>
                <p className="text-sm text-muted-foreground">Highlight available moves when selecting a piece</p>
              </div>
              <Switch
                id="showLegalMoves"
                checked={preferences?.show_legal_moves ?? true}
                onCheckedChange={(checked) => updatePreference('show_legal_moves', checked)}
              />
            </div>
            
            <Separator />
            
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="moveAnimation">Move Animation</Label>
                <p className="text-sm text-muted-foreground">Animate piece movements</p>
              </div>
              <Switch
                id="moveAnimation"
                checked={preferences?.move_animation ?? true}
                onCheckedChange={(checked) => updatePreference('move_animation', checked)}
              />
            </div>
            
            <Separator />
            
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="autoQueen">Auto-Queen</Label>
                <p className="text-sm text-muted-foreground">Automatically promote pawns to queen</p>
              </div>
              <Switch
                id="autoQueen"
                checked={preferences?.auto_queen ?? false}
                onCheckedChange={(checked) => updatePreference('auto_queen', checked)}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {saving && (
        <div className="fixed bottom-4 right-4 bg-card border rounded-lg px-4 py-2 flex items-center gap-2 shadow-lg">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span className="text-sm">Saving...</span>
        </div>
      )}
    </div>
  );
}
