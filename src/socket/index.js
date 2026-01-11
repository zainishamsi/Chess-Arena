const Game = require('../models/Game');
const User = require('../models/User');

module.exports = (io) => {
  const games = new Map(); // roomId -> game data

  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    // Join game room
    socket.on('join_game', async (data) => {
      const { roomId, userId } = data;
      socket.join(roomId);

      let game = games.get(roomId);
      if (!game) {
        game = await Game.findOne({ roomId });
        if (!game) {
          socket.emit('error', 'Game not found');
          return;
        }
        games.set(roomId, game);
      }

      socket.emit('game_joined', game);
    });

    // Make move
    socket.on('make_move', async (data) => {
      const { roomId, move } = data;
      const game = games.get(roomId);
      if (game) {
        game.moves.push(move);
        await Game.findOneAndUpdate({ roomId }, { moves: game.moves });
        socket.to(roomId).emit('opponent_move', move);
      }
    });

    // Resign
    socket.on('resign', async (data) => {
      const { roomId, userId } = data;
      const game = await Game.findOneAndUpdate(
        { roomId },
        { status: 'finished', winner: userId === game.players[0].user ? game.players[1].user : game.players[0].user },
        { new: true }
      );
      io.to(roomId).emit('game_over', { winner: game.winner });
    });

    // Offer draw
    socket.on('offer_draw', (data) => {
      const { roomId } = data;
      socket.to(roomId).emit('draw_offered');
    });

    socket.on('draw_accepted', async (data) => {
      const { roomId } = data;
      await Game.findOneAndUpdate({ roomId }, { status: 'finished' });
      io.to(roomId).emit('game_over', { draw: true });
    });

    // Takeback
    socket.on('request_takeback', (data) => {
      const { roomId } = data;
      socket.to(roomId).emit('takeback_requested');
    });

    socket.on('accept_takeback', async (data) => {
      const { roomId } = data;
      const game = games.get(roomId);
      if (game && game.moves.length > 0) {
        game.moves.pop();
        await Game.findOneAndUpdate({ roomId }, { moves: game.moves });
        io.to(roomId).emit('takeback_accepted', game.moves);
      }
    });

    // Chat
    socket.on('chat_message', async (data) => {
      const { roomId, message, userId } = data;
      const game = await Game.findOne({ roomId });
      if (game) {
        game.chat.push({ from: userId, message });
        if (game.chat.length > 100) game.chat.shift(); // Keep last 100
        await game.save();
        socket.to(roomId).emit('chat_message', { from: userId, message });
      }
    });

    // Invite game
    socket.on('invite_game', (data) => {
      const { friendId } = data;
      socket.to(friendId).emit('game_invited', { from: socket.id });
    });

    socket.on('accept_invite', (data) => {
      const { from } = data;
      socket.to(from).emit('invite_accepted');
    });

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  });
};