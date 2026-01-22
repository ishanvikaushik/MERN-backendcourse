const mongoose = require('mongoose');

const leaderboardSchema = new mongoose.Schema({
  username: { type: String, required: true },
  score: { type: Number, required: true },//required field used to ensure which fields must be there in the schema
  level: { type: Number, default: 1 },
  timestamp:Date,
  country:String

}, {
  timestamps: true // adds createdAt and updatedAt
});

module.exports = mongoose.model('Leaderboard', leaderboardSchema);//allows to export the model to a name called Leaderboard
//it is like #include in C
//so we can use this Leaderboard schema in leaderboard.js by "const Leaderboard=require('./Leaderboard');" 
//but now I think new way is "import Leaderboard from './Leaderboard' "