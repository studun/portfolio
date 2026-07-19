// routes/auth.js
const express = require('express');
const router = express.Router();

// مؤقت - سنملأ الدوال في الخطوات القادمة
router.post('/register', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

router.post('/login', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

module.exports = router;