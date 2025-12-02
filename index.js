const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('MongoDB 연결 성공');
  })
  .catch((error) => {
    console.error('MongoDB 연결 실패:', error);
    console.error('MONGODB_URI:', process.env.MONGODB_URI ? '설정됨' : '설정되지 않음');
  });

// Routes
const todoRoutes = require('./routes/todos');
app.use('/api/todos', todoRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Todo Backend API is running' });
});

app.listen(PORT, () => {
  console.log(`서버가 포트 ${PORT}번에서 실행 중입니다`);
});
