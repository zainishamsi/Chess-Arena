const express = require('express');
const Game = require('../models/Game');
const auth = require('../middleware/auth');

const router = express.Router();

// Get user's game history
router.get('/', auth, async (req, res) => {
  try {
    const games = await Game.find({
      'players.user': req.user.id,
      status: 'finished'
    }).populate('players.user', 'name').sort({ createdAt: -1 });

    const history = games.map(game => ({
      id: game._id,
      winner: game.winner ? game.players.find(p => p.user._id.toString() === game.winner.toString())?.user.name : 'Draw',
      moves: game.moves.length,
      timeControl: game.timeControl,
      date: game.createdAt,
    }));

    res.json(history);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;