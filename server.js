// server.js
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// middlewares
app.use(cors());
app.use(express.json()); // body parser for JSON
app.use(express.urlencoded({ extended: true }));

// serve uploaded images statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// basic route
app.get('/', (req, res) => {
  res.json({ message: 'Student Management API is running' });
});

// TODO: mount routes (بعد ما تنشئها)
app.use('/api/auth', require('./routes/auth'));
app.use('/api/students', require('./routes/students'));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});