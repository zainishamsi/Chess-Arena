import { io, Socket } from "socket.io-client";

// Replace with your actual backend URL
const SOCKET_URL = "http://localhost:3001";

interface MoveData {
  from: number;
  to: number;
  promotion?: string;
}

interface ChatMessage {
  message: string;
  player: string;
}

class SocketService {
  public socket: Socket;

  constructor() {
    this.socket = io(SOCKET_URL, { autoConnect: false });
  }

  connect() {
    this.socket.connect();
  }

  disconnect() {
    this.socket.disconnect();
  }

  // Game events
  joinGame(roomId: string, playerName: string) {
    this.socket.emit('join_game', { roomId, playerName });
  }

  makeMove(move: MoveData) {
    this.socket.emit('make_move', move);
  }

  resign() {
    this.socket.emit('resign');
  }

  offerDraw() {
    this.socket.emit('offer_draw');
  }

  acceptTakeback() {
    this.socket.emit('accept_decline_takeback', { accept: true });
  }

  declineTakeback() {
    this.socket.emit('accept_decline_takeback', { accept: false });
  }

  sendChat(message: string) {
    this.socket.emit('chat_message', message);
  }

  // Event listeners
  onOpponentMove(callback: (move: MoveData) => void) {
    this.socket.on('opponent_move', callback);
  }

  onPlayerResigned(callback: () => void) {
    this.socket.on('opponent_resigned', callback);
  }

  onDrawOffered(callback: () => void) {
    this.socket.on('draw_offered', callback);
  }

  onDrawAccepted(callback: () => void) {
    this.socket.on('draw_accepted', callback);
  }

  onTakebackRequested(callback: () => void) {
    this.socket.on('takeback_requested', callback);
  }

  onTakebackAccepted(callback: () => void) {
    this.socket.on('takeback_accepted', callback);
  }

  onChatMessage(callback: (message: ChatMessage) => void) {
    this.socket.on('chat_message', callback);
  }

  onGameStart(callback: (data: { opponent: string; color: 'white' | 'black' }) => void) {
    this.socket.on('game_start', callback);
  }

  onGameEnd(callback: (data: { winner: string; reason: string }) => void) {
    this.socket.on('game_end', callback);
  }

  // Remove listeners
  removeAllListeners() {
    this.socket.removeAllListeners();
  }
}

export const socketService = new SocketService();