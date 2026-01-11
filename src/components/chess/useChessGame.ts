import { useState, useEffect, useCallback } from "react";
import { GameState, initialGameState, makeMove, getBotMove, Move } from "../components/chess/chess-openings";
import { socketService } from "../services/socket";

export function useChessGame() {
  const [gameState, setGameState] = useState<GameState>(initialGameState);
  const [mode, setMode] = useState<"local" | "bot" | "online">("local");
  const [botDifficulty, setBotDifficulty] = useState("easy");
  const [playerColor, setPlayerColor] = useState<"white" | "black">("white");
  const [timers, setTimers] = useState({ white: 600, black: 600 }); // 10 mins
  const [chatMessages, setChatMessages] = useState<{ sender: string; text: string }[]>([]);

  // Timer Logic
  useEffect(() => {
    if (gameState.status !== "playing") return;
    const interval = setInterval(() => {
      setTimers((prev) => ({
        ...prev,
        [gameState.turn]: Math.max(0, prev[gameState.turn] - 1),
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, [gameState.turn, gameState.status]);

  // Bot Logic
  useEffect(() => {
    if (mode === "bot" && gameState.turn !== playerColor && gameState.status === "playing") {
      const timeout = setTimeout(() => {
        const move = getBotMove(gameState, botDifficulty);
        if (move) handleMove(move.from, move.to);
      }, 1000);
      return () => clearTimeout(timeout);
    }
  }, [gameState, mode, playerColor]);

  // Socket Logic
  useEffect(() => {
    const s = socketService.socket;
    s.on("move", (move: Move) => {
      const newState = makeMove(gameState, move.from, move.to);
      if (newState) setGameState(newState);
    });
    s.on("chat", (msg) => setChatMessages((prev) => [...prev, msg]));
    s.on("game_state", (state) => setGameState(state));
    
    return () => {
      s.off("move");
      s.off("chat");
      s.off("game_state");
    };
  }, [gameState]);

  const handleMove = useCallback((from: { row: number; col: number }, to: { row: number; col: number }) => {
    const newState = makeMove(gameState, from, to);
    if (newState) {
      setGameState(newState);
      if (mode === "online") {
        socketService.socket.emit("make_move", { from, to });
      }
    }
  }, [gameState, mode]);

  const joinOnlineGame = (roomId: string) => {
    setMode("online");
    socketService.connect();
    socketService.socket.emit("join_game", roomId);
  };

  const sendChat = (text: string) => {
    const msg = { sender: "You", text };
    setChatMessages((prev) => [...prev, msg]);
    if (mode === "online") socketService.socket.emit("chat", text);
  };

  return {
    gameState,
    handleMove,
    mode,
    setMode,
    timers,
    chatMessages,
    sendChat,
    joinOnlineGame,
    setBotDifficulty,
    playerColor,
    setPlayerColor
  };
}