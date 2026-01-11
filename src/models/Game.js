const mongoose = require('mongoose');

const gameSchema = new mongoose.Schema({
  roomId: {
    type: String,
    required: true,
    unique: true,
  },
  players: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    color: { type: String, enum: ['white', 'black'] },
  }],
  status: {
    type: String,
    enum: ['waiting', 'playing', 'finished'],
    default: 'waiting',
  },
  winner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  moves: [{
    from: String,
    to: String,
    piece: String,
    timestamp: { type: Date, default: Date.now },
  }],
  timeControl: {
    type: String,
    default: 'blitz',
  },
  startTime: {
    type: Date,
  },
  endTime: {
    type: Date,
  },
  chat: [{
    from: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    message: String,
    timestamp: { type: Date, default: Date.now },
  }],
}, {
  timestamps: true,
});

module.exports = mongoose.model('Game', gameSchema);