const mongoose = require('mongoose');

const BoardSchema = new mongoose.Schema({
  title: { type: String, required: true },
  background: { type: String, default: '#0079bf' },
}, { timestamps: true });

module.exports = mongoose.model('Board', BoardSchema);
