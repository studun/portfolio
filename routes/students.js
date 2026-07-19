// routes/students.js
const express = require('express');
const router = express.Router();

// مؤقت
router.get('/', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

module.exports = router;