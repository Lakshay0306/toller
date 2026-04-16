const mongoose = require('mongoose');

const LabelSchema = new mongoose.Schema({
  text: String,
  color: String,
});

const ChecklistItemSchema = new mongoose.Schema({
  text: String,
  completed: { type: Boolean, default: false },
});

const CardSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  listId: { type: mongoose.Schema.Types.ObjectId, ref: 'List', required: true },
  boardId: { type: mongoose.Schema.Types.ObjectId, ref: 'Board', required: true },
  position: { type: Number, required: true },
  labels: [LabelSchema],
  members: [String],
  dueDate: Date,
  checklist: [ChecklistItemSchema],
  archived: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Card', CardSchema);
