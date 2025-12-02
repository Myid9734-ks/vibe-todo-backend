const express = require('express');
const router = express.Router();
const Todo = require('../models/Todo');

// 모든 할일 조회
router.get('/', async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: todos.length,
      data: todos
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '할일 목록을 불러오는데 실패했습니다',
      error: error.message
    });
  }
});

// 특정 할일 조회
router.get('/:id', async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: '할일을 찾을 수 없습니다'
      });
    }

    res.json({
      success: true,
      data: todo
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '할일을 불러오는데 실패했습니다',
      error: error.message
    });
  }
});

// 새 할일 생성
router.post('/', async (req, res) => {
  try {
    const todo = await Todo.create(req.body);

    res.status(201).json({
      success: true,
      message: '할일이 성공적으로 생성되었습니다',
      data: todo
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: '입력값이 올바르지 않습니다',
        error: error.message
      });
    }

    res.status(500).json({
      success: false,
      message: '할일 생성에 실패했습니다',
      error: error.message
    });
  }
});

// 할일 수정
router.put('/:id', async (req, res) => {
  try {
    const todo = await Todo.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: '할일을 찾을 수 없습니다'
      });
    }

    res.json({
      success: true,
      message: '할일이 성공적으로 수정되었습니다',
      data: todo
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: '입력값이 올바르지 않습니다',
        error: error.message
      });
    }

    res.status(500).json({
      success: false,
      message: '할일 수정에 실패했습니다',
      error: error.message
    });
  }
});

// 할일 삭제
router.delete('/:id', async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: '할일을 찾을 수 없습니다'
      });
    }

    res.json({
      success: true,
      message: '할일이 성공적으로 삭제되었습니다',
      data: todo
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '할일 삭제에 실패했습니다',
      error: error.message
    });
  }
});

module.exports = router;
