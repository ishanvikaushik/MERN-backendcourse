const express = require('express');
const mongoose = require('mongoose');
const leaderboardRoutes = require('./leaderboard');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/summer_school', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("MongoDB Connected"))
  .catch(err => console.error(err));

// Routes
app.use('/api/leaderboard', leaderboardRoutes);//routing different modules
app.use('/api/')

// Start Server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));