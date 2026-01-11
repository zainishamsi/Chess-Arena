import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Save, FolderOpen, Download, Upload, Trash2 } from 'lucide-react';
import { GameState } from '@/lib/chess-engine';
import {
  generatePGN,
  parsePGN,
  replayPGNMoves,
  saveGameToStorage,
  getSavedGames,
  loadGameFromStorage,
  deleteGameFromStorage,
} from '@/lib/chess-pgn';
import { toast } from 'sonner';

interface SaveLoadDialogProps {
  gameState: GameState;
  onLoadGame: (state: GameState) => void;
}

export function SaveLoadDialog({ gameState, onLoadGame }: SaveLoadDialogProps) {
  const [open, setOpen] = useState(false);
  const [saveName, setSaveName] = useState('');
  const [pgnInput, setPgnInput] = useState('');
  const [savedGames, setSavedGames] = useState(getSavedGames);

  const handleSave = () => {
    if (!saveName.trim()) {
      toast.error('Please enter a name for the game');
      return;
    }
    saveGameToStorage(gameState, saveName.trim());
    setSavedGames(getSavedGames());
    setSaveName('');
    toast.success('Game saved!');
  };

  const handleLoad = (name: string) => {
    const state = loadGameFromStorage(name);
    if (state) {
      onLoadGame(state);
      setOpen(false);
      toast.success('Game loaded!');
    } else {
      toast.error('Failed to load game');
    }
  };

  const handleDelete = (name: string) => {
    deleteGameFromStorage(name);
    setSavedGames(getSavedGames());
    toast.success('Game deleted');
  };

  const handleExportPGN = () => {
    const pgn = generatePGN(gameState);
    const blob = new Blob([pgn], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chess-game-${new Date().toISOString().split('T')[0]}.pgn`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('PGN exported!');
  };

  const handleImportPGN = () => {
    const parsed = parsePGN(pgnInput);
    if (!parsed) {
      toast.error('Invalid PGN format');
      return;
    }
    const state = replayPGNMoves(parsed.moves);
    if (state) {
      onLoadGame(state);
      setPgnInput('');
      setOpen(false);
      toast.success('Game imported!');
    } else {
      toast.error('Failed to replay PGN moves');
    }
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      setPgnInput(content);
    };
    reader.readAsText(file);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="w-full">
          <Save className="w-4 h-4 mr-2" />
          Save / Load
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Save & Load Games</DialogTitle>
        </DialogHeader>
        
        <Tabs defaultValue="save" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="save">Save</TabsTrigger>
            <TabsTrigger value="load">Load</TabsTrigger>
            <TabsTrigger value="pgn">PGN</TabsTrigger>
          </TabsList>
          
          <TabsContent value="save" className="space-y-4">
            <div className="flex gap-2">
              <Input
                placeholder="Enter game name..."
                value={saveName}
                onChange={(e) => setSaveName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSave()}
              />
              <Button onClick={handleSave}>
                <Save className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              {gameState.moveHistory.length} moves in current game
            </p>
          </TabsContent>
          
          <TabsContent value="load" className="space-y-4">
            <ScrollArea className="h-48">
              {Object.keys(savedGames).length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">
                  No saved games yet
                </p>
              ) : (
                <div className="space-y-2">
                  {Object.entries(savedGames)
                    .sort(([, a], [, b]) => b.timestamp - a.timestamp)
                    .map(([name, game]) => (
                      <div
                        key={name}
                        className="flex items-center justify-between p-2 rounded-lg bg-secondary"
                      >
                        <div>
                          <p className="font-medium text-sm">{name}</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(game.timestamp).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleLoad(name)}
                          >
                            <FolderOpen className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDelete(name)}
                          >
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </ScrollArea>
          </TabsContent>
          
          <TabsContent value="pgn" className="space-y-4">
            <div className="flex gap-2">
              <Button onClick={handleExportPGN} className="flex-1">
                <Download className="w-4 h-4 mr-2" />
                Export PGN
              </Button>
              <label className="flex-1">
                <Button variant="outline" className="w-full" asChild>
                  <span>
                    <Upload className="w-4 h-4 mr-2" />
                    Import File
                  </span>
                </Button>
                <input
                  type="file"
                  accept=".pgn,.txt"
                  className="hidden"
                  onChange={handleFileImport}
                />
              </label>
            </div>
            
            <Textarea
              placeholder="Paste PGN here to import..."
              value={pgnInput}
              onChange={(e) => setPgnInput(e.target.value)}
              rows={6}
              className="font-mono text-xs"
            />
            
            {pgnInput && (
              <Button onClick={handleImportPGN} className="w-full">
                Import PGN
              </Button>
            )}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
