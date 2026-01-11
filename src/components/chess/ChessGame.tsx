import { ChessOverlay } from './ChessOverlay';
import { HintCoach } from './HintCoach';
import { useState, useCallback, useEffect, useMemo } from 'react';
import { ChessBoard } from './ChessBoard';
import { ChessTimer, TimeControl } from './ChessTimer';
import { MoveHistory } from './MoveHistory';
import { GameControls, GameMode } from './GameControls';
import { GameStatusDisplay } from './GameStatus';
import { CapturedPieces } from './CapturedPieces';
import { EvaluationBar } from './EvaluationBar';
import { BoardControls } from './BoardControls';
import { SaveLoadDialog } from './SaveLoadDialog';
import { OpeningDisplay } from './OpeningDisplay';
import { KeyboardShortcutsHelp } from './KeyboardShortcutsHelp';
import {
  GameState,
  PieceColor,
  createInitialGameState,
  makeMove,
} from '@/lib/chess-engine';
import { getAIMove, AIDifficulty } from '@/lib/chess-ai';
import { chessSounds } from '@/lib/chess-sounds';
import { autoSaveGame, clearAutoSave, loadAutoSave } from '@/lib/chess-pgn';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import { toast } from 'sonner';

export function ChessGame() {
  const [gameState, setGameState] = useState<GameState>(() => {
    // Try to load auto-saved game
    const autoSaved = loadAutoSave();
    if (autoSaved && autoSaved.moveHistory.length > 0) {
      return autoSaved;
    }
    return createInitialGameState();
  });
  const [gameMode, setGameMode] = useState<GameMode>('ai');
  const [timeControl, setTimeControl] = useState<TimeControl>('blitz');
  const [aiDifficulty, setAIDifficulty] = useState<AIDifficulty>('medium');
  const [resetTrigger, setResetTrigger] = useState(0);
  const [flipBoard, setFlipBoard] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showShortcutsHelp, setShowShortcutsHelp] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [hintMessage, setHintMessage] = useState('');
  const [showWinScreen, setShowWinScreen] = useState(false);
  const [boardTheme, setBoardTheme] = useState<'classic' | 'blue' | 'brown'>(() => (localStorage.getItem('boardTheme') as 'classic' | 'blue' | 'brown') || 'classic');
  const [playerName, setPlayerName] = useState(() => localStorage.getItem('playerName') || 'Guest');
  
  // For move navigation
  const [fullMoveHistory, setFullMoveHistory] = useState<GameState[]>([]);
  const [viewingMoveIndex, setViewingMoveIndex] = useState<number | null>(null);
  
  const isGameOver = gameState.status === 'checkmate' || 
                     gameState.status === 'stalemate' || 
                     gameState.status === 'draw';
  
  const isGameActive = gameState.moveHistory.length > 0 && !isGameOver;
  
  // Displayed state (current or historical)
  const displayedState = useMemo(() => {
    if (viewingMoveIndex !== null && fullMoveHistory[viewingMoveIndex]) {
      return fullMoveHistory[viewingMoveIndex];
    }
    return gameState;
  }, [viewingMoveIndex, fullMoveHistory, gameState]);
  
  const isViewingHistory = viewingMoveIndex !== null && viewingMoveIndex < gameState.moveHistory.length - 1;

  // Update sound enabled state
  useEffect(() => {
    chessSounds.setEnabled(soundEnabled);
  }, [soundEnabled]);

  // Save theme
  useEffect(() => {
    localStorage.setItem('boardTheme', boardTheme);
  }, [boardTheme]);

  // Auto-save game
  useEffect(() => {
    autoSaveGame(gameState);
  }, [gameState]);

  // Show win screen when game ends
  useEffect(() => {
    if (isGameOver) {
      setShowWinScreen(true);
      // Save to history
      const history = JSON.parse(localStorage.getItem('gameHistory') || '[]');
      const gameRecord = {
        id: Date.now().toString(),
        winner: gameState.winner || 'Draw',
        moves: gameState.moveHistory.length,
        timeControl,
        date: new Date().toISOString(),
      };
      history.push(gameRecord);
      localStorage.setItem('gameHistory', JSON.stringify(history));
    }
  }, [isGameOver, gameState, timeControl]);

  // Track full move history for navigation
  useEffect(() => {
    if (gameState.moveHistory.length > 0) {
      setFullMoveHistory(prev => {
        const newHistory = [...prev];
        newHistory[gameState.moveHistory.length - 1] = gameState;
        return newHistory;
      });
      setViewingMoveIndex(null);
    }
  }, [gameState]);

  // AI Move Handler
  useEffect(() => {
    if (gameMode === 'ai' && gameState.currentTurn === 'black' && !isGameOver && !isViewingHistory) {
      const timer = setTimeout(() => {
        const aiMove = getAIMove(gameState, aiDifficulty);
        if (aiMove) {
          const newState = makeMove(gameState, aiMove.from, aiMove.to);
          if (newState) {
            // Play appropriate sound
            const lastMove = newState.moveHistory[newState.moveHistory.length - 1];
            if (lastMove.isCastling) {
              chessSounds.playCastle();
            } else if (lastMove.captured) {
              chessSounds.playCapture();
            } else {
              chessSounds.playMove();
            }
            
            if (newState.status === 'check') {
              chessSounds.playCheck();
            } else if (newState.status === 'checkmate') {
              chessSounds.playCheckmate();
            }
            
            setGameState(newState);
          }
        }
      }, 500);
      
      return () => clearTimeout(timer);
    }
  }, [gameState, gameMode, aiDifficulty, isGameOver, isViewingHistory]);

  const handleMove = useCallback((newState: GameState) => {
    setGameState(newState);
    
    // Play sounds
    const lastMove = newState.moveHistory[newState.moveHistory.length - 1];
    if (lastMove.promotion) {
      chessSounds.playPromotion();
    } else if (lastMove.isCastling) {
      chessSounds.playCastle();
    } else if (lastMove.captured) {
      chessSounds.playCapture();
    } else {
      chessSounds.playMove();
    }
    
    // Status sounds
    if (newState.status === 'checkmate') {
      chessSounds.playCheckmate();
      toast.success(`Checkmate! ${newState.winner === 'white' ? 'White' : 'Black'} wins!`);
    } else if (newState.status === 'stalemate') {
      chessSounds.playDraw();
      toast.info('Stalemate! Game is a draw.');
    } else if (newState.status === 'draw') {
      chessSounds.playDraw();
      toast.info('Game drawn!');
    } else if (newState.status === 'check') {
      chessSounds.playCheck();
      toast.warning('Check!');
    }
  }, []);

  const handleNewGame = useCallback(() => {
    setGameState(createInitialGameState());
    setFullMoveHistory([]);
    setViewingMoveIndex(null);
    setResetTrigger(t => t + 1);
    clearAutoSave();
    chessSounds.playGameStart();
    toast.success('New game started!');
  }, []);

  const handleResign = useCallback(() => {
    const winner: PieceColor = gameState.currentTurn === 'white' ? 'black' : 'white';
    setGameState({
      ...gameState,
      status: 'checkmate',
      winner,
    });
    chessSounds.playCheckmate();
    toast.info(`${gameState.currentTurn === 'white' ? 'White' : 'Black'} resigned. ${winner === 'white' ? 'White' : 'Black'} wins!`);
  }, [gameState]);

  const handleOfferDraw = useCallback(() => {
    setGameState({
      ...gameState,
      status: 'draw',
    });
    chessSounds.playDraw();
    toast.info('Draw agreed!');
  }, [gameState]);

  const handleTimeOut = useCallback((color: PieceColor) => {
    const winner: PieceColor = color === 'white' ? 'black' : 'white';
    setGameState(prev => ({
      ...prev,
      status: 'checkmate',
      winner,
    }));
    chessSounds.playCheckmate();
    toast.error(`Time out! ${winner === 'white' ? 'White' : 'Black'} wins on time!`);
  }, []);

  const handleLoadGame = useCallback((state: GameState) => {
    setGameState(state);
    setFullMoveHistory([]);
    setViewingMoveIndex(null);
    setResetTrigger(t => t + 1);
  }, []);

  const handleHint = useCallback(() => {
    const aiMove = getAIMove(gameState, aiDifficulty);
    if (aiMove) {
      // const fromSquare = String.fromCharCode(97 + (aiMove.from % 8)) + (8 - Math.floor(aiMove.from / 8));
      // const toSquare = String.fromCharCode(97 + (aiMove.to % 8)) + (8 - Math.floor(aiMove.to / 8));
      const cols = ['a','b','c','d','e','f','g','h'];

const fromSquare =
  cols[aiMove.from.col] + (8 - aiMove.from.row);

const toSquare =
  cols[aiMove.to.col] + (8 - aiMove.to.row);

      setHintMessage(`Try this move: ${fromSquare} to ${toSquare}`);
      setShowHint(true);
    } else {
      setHintMessage('No good moves available.');
      setShowHint(true);
    }
  }, [gameState, aiDifficulty]);

  // Board controls
  const handleFlipBoard = useCallback(() => {
    setFlipBoard(f => !f);
  }, []);

  const handleUndo = useCallback(() => {
    if (gameState.moveHistory.length === 0) return;
    
    // In AI mode, undo two moves (player + AI)
    const movesToUndo = gameMode === 'ai' && gameState.moveHistory.length >= 2 ? 2 : 1;
    const targetIndex = gameState.moveHistory.length - movesToUndo - 1;
    
    if (targetIndex < 0) {
      setGameState(createInitialGameState());
      setFullMoveHistory([]);
    } else if (fullMoveHistory[targetIndex]) {
      setGameState(fullMoveHistory[targetIndex]);
    }
    setViewingMoveIndex(null);
  }, [gameState, gameMode, fullMoveHistory]);

  const handleGoToStart = useCallback(() => {
    setViewingMoveIndex(-1);
  }, []);

  const handleGoBack = useCallback(() => {
    setViewingMoveIndex(prev => {
      if (prev === null) return gameState.moveHistory.length - 2;
      return Math.max(-1, prev - 1);
    });
  }, [gameState.moveHistory.length]);

  const handleGoForward = useCallback(() => {
    setViewingMoveIndex(prev => {
      if (prev === null) return null;
      const next = prev + 1;
      if (next >= gameState.moveHistory.length - 1) return null;
      return next;
    });
  }, [gameState.moveHistory.length]);

  const handleGoToEnd = useCallback(() => {
    setViewingMoveIndex(null);
  }, []);

  const handleMoveClick = useCallback((index: number) => {
    if (index === gameState.moveHistory.length - 1) {
      setViewingMoveIndex(null);
    } else {
      setViewingMoveIndex(index);
    }
  }, [gameState.moveHistory.length]);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled(s => !s);
  }, []);

  const playerColor: PieceColor = flipBoard ? 'black' : 'white';
  const isBoardDisabled = isGameOver || isViewingHistory || (gameMode === 'ai' && gameState.currentTurn === 'black');

  return (
    <div className="min-h-screen bg-background py-4 px-4 sm:py-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
            ♟️ Chess Arena
          </h1>
          <p className="text-muted-foreground">
            Play chess against AI or a friend
          </p>
        </div>

        {/* Game Layout */}
        <div className="flex flex-col lg:flex-row gap-6 items-start justify-center">
          {/* Left Sidebar */}
          <div className="hidden md:flex flex-col gap-4 w-full lg:w-64 order-1 lg:order-1">
            <ChessTimer
              currentTurn={displayedState.currentTurn}
              isGameActive={isGameActive && !isViewingHistory}
              timeControl={timeControl}
              onTimeOut={handleTimeOut}
              onReset={resetTrigger}
            />
            <EvaluationBar gameState={displayedState} />
            <CapturedPieces moves={displayedState.moveHistory} />
            <MoveHistory 
              moves={gameState.moveHistory} 
              currentMoveIndex={viewingMoveIndex ?? undefined}
              onMoveClick={handleMoveClick}
            />
          </div>

          {/* Chess Board */}
          <div className="flex-shrink-0 w-full max-w-[min(100vw-2rem,500px)] lg:max-w-[500px] order-2">
            <GameStatusDisplay
              status={displayedState.status}
              currentTurn={displayedState.currentTurn}
              winner={displayedState.winner}
            />
            
            {isViewingHistory && (
              <div className="mt-2 px-3 py-2 bg-muted rounded-lg text-center text-sm text-muted-foreground">
                Viewing move {(viewingMoveIndex ?? 0) + 1} of {gameState.moveHistory.length}
              </div>
            )}
            
            <div className="mt-4">
              <ChessBoard
                gameState={displayedState}
                onMove={handleMove}
                disabled={isBoardDisabled}
                playerColor={playerColor}
                theme={boardTheme}
              />
            </div>
            
            {/* Board Controls */}
            <div className="mt-4">
              <BoardControls
                canUndo={gameState.moveHistory.length > 0 && !isGameOver}
                canGoBack={viewingMoveIndex === null ? gameState.moveHistory.length > 0 : viewingMoveIndex > -1}
                canGoForward={viewingMoveIndex !== null}
                isAtStart={viewingMoveIndex === -1}
                isAtEnd={viewingMoveIndex === null}
                soundEnabled={soundEnabled}
                onFlipBoard={handleFlipBoard}
                onUndo={handleUndo}
                onGoToStart={handleGoToStart}
                onGoBack={handleGoBack}
                onGoForward={handleGoForward}
                onGoToEnd={handleGoToEnd}
                onToggleSound={handleToggleSound}
              />
            </div>

            {/* Theme Switcher */}
            <div className="mt-4 flex justify-center gap-2">
              <button
                onClick={() => setBoardTheme('classic')}
                className={`px-3 py-1 rounded ${boardTheme === 'classic' ? 'bg-green-500 text-white' : 'bg-gray-200'}`}
              >
                Classic
              </button>
              <button
                onClick={() => setBoardTheme('blue')}
                className={`px-3 py-1 rounded ${boardTheme === 'blue' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
              >
                Blue
              </button>
              <button
                onClick={() => setBoardTheme('brown')}
                className={`px-3 py-1 rounded ${boardTheme === 'brown' ? 'bg-yellow-700 text-white' : 'bg-gray-200'}`}
              >
                Brown
              </button>
            </div>
            
            {/* Mobile Timer */}
            <div className="md:hidden mt-4">
              <ChessTimer
                currentTurn={displayedState.currentTurn}
                isGameActive={isGameActive && !isViewingHistory}
                timeControl={timeControl}
                onTimeOut={handleTimeOut}
                onReset={resetTrigger}
              />
            </div>
          </div>

          {/* Right Sidebar - Controls */}
          <div className="w-full lg:w-64 order-3 space-y-4">
            <div className="bg-gray-50 rounded-lg border border-gray-200 p-4 shadow-sm">
              <GameControls
                gameMode={gameMode}
                timeControl={timeControl}
                aiDifficulty={aiDifficulty}
                onGameModeChange={setGameMode}
                onTimeControlChange={setTimeControl}
                onAIDifficultyChange={setAIDifficulty}
                onNewGame={handleNewGame}
                onResign={handleResign}
                onOfferDraw={handleOfferDraw}
                onHint={handleHint}
                isGameActive={isGameActive}
              />
              
              <div className="mt-4 pt-4 border-t border-gray-200">
                <SaveLoadDialog
                  gameState={gameState}
                  onLoadGame={handleLoadGame}
                />
              </div>
            </div>
            
            {/* Mobile panels */}
            <div className="md:hidden space-y-4">
              <CapturedPieces moves={displayedState.moveHistory} />
              <MoveHistory 
                moves={gameState.moveHistory}
                currentMoveIndex={viewingMoveIndex ?? undefined}
                onMoveClick={handleMoveClick}
              />
            </div>
          </div>
        </div>
        <HintCoach
          isOpen={showHint}
          onClose={() => setShowHint(false)}
          message={hintMessage}
          color={gameState.currentTurn}
        />

        {/* Win Screen Overlay */}
        {showWinScreen && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-lg text-center max-w-md relative">
              <button
                onClick={() => setShowWinScreen(false)}
                className="absolute top-2 right-2 text-black hover:text-gray-600 text-xl"
              >
                ×
              </button>
              <h2 className="text-2xl font-bold mb-4 text-black">
                {gameState.winner === 'white' ? 'White Wins!' : gameState.winner === 'black' ? 'Black Wins!' : 'Draw!'}
              </h2>
              <div className="mb-4 text-center">
                {gameState.winner === 'white' ? (
                  <div className="text-black">
                    <div className="animate-bounce text-6xl mb-2">🥷</div>
                    <p className="text-xl font-bold mb-2">Gojo Satoru Wins!</p>
                    <p className="text-lg">Domain Expansion: Infinite Void!</p>
                    <div className="animate-spin text-4xl mt-2">🔵</div>
                  </div>
                ) : gameState.winner === 'black' ? (
                  <div className="text-black">
                    <div className="animate-bounce text-6xl mb-2">👹</div>
                    <p className="text-xl font-bold mb-2">Sukuna Wins!</p>
                    <p className="text-lg">King of Curses prevails!</p>
                    <div className="animate-pulse text-4xl mt-2">🔴</div>
                  </div>
                ) : (
                  <div className="text-black">
                    <p className="text-2xl font-bold mb-2">🤝 It's a Draw!</p>
                    <p className="text-lg">A worthy battle!</p>
                  </div>
                )}
              </div>
              <button
                onClick={() => {
                  setShowWinScreen(false);
                  handleNewGame();
                }}
                className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
              >
                Rematch
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
