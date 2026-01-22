const express = require('express');
const router = express.Router();
const Leaderboard = require('./LeaderboardModel');

// Get top N players
router.get('/top/:limit', async (req, res) => { 
  const limit = parseInt(req.params.limit) || 10;
  try {
    const topPlayers = await Leaderboard.find()
      .sort({ score: -1 })
      .limit(limit);
    res.json(topPlayers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Submit or update score
router.post('/submit', async (req, res) => {
  const { username, score, level } = req.body;
  try {
    let player = await Leaderboard.findOne({ username });

    if (player) {
      // Update only if new score is higher
      if (score > player.score) {
        player.score = score;
        player.level = level || player.level;
        await player.save();
      }
    } else {
      player = new Leaderboard({ username, score, level });
      await player.save();
    }

    res.json(player);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

// POST /api/leaderboard/submit
// {
//   "username": "PlayerOne",
//   "score": 15000,
//   "level": 20
// }

// GET /api/leaderboard/top/5