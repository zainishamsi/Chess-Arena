const express = require('express');
const Club = require('../models/Club');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// Create club
router.post('/', auth, async (req, res) => {
  const { name, country } = req.body;

  try {
    const club = new Club({
      name,
      country,
      createdBy: req.user.id,
      members: [req.user.id],
    });

    await club.save();

    const user = await User.findById(req.user.id);
    user.club = club._id;
    await user.save();

    res.json(club);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Join club
router.post('/join/:clubId', auth, async (req, res) => {
  try {
    const club = await Club.findById(req.params.clubId);
    if (!club) return res.status(404).json({ message: 'Club not found' });

    if (club.members.includes(req.user.id)) {
      return res.status(400).json({ message: 'Already a member' });
    }

    club.members.push(req.user.id);
    await club.save();

    const user = await User.findById(req.user.id);
    user.club = club._id;
    await user.save();

    res.json({ message: 'Joined club' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all clubs
router.get('/', async (req, res) => {
  try {
    const clubs = await Club.find().populate('members', 'name').populate('createdBy', 'name');
    res.json(clubs);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;