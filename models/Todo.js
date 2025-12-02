const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema({
  text: {
    type: String,
    required: [true, '할일 내용은 필수입니다'],
    trim: true,
    maxlength: [500, '할일 내용은 500자를 초과할 수 없습니다']
  },
  completed: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Todo', todoSchema);
