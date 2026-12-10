const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const { askAI } = require('../services/aiService');
const aiClient = require('../utils/aiClient');

const rateLimit = require('express-rate-limit');

// neg hereglegch 1 minutad 5 asuult asuuj bolno
const aiLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 5,
  keyGenerator: (req) => String(req.user.sub),
  message: { message: 'Хэт олон хүсэлт. 1 минутын дараа дахин оролдоно уу' },
});

const router = express.Router();

router.post('/ask', authenticateToken, aiLimiter, async (req, res) => {
  const { question } = req.body || {};

  if (typeof question !== 'string' || !question.trim()) {
    return res.status(400).json({ message: 'Асуултаа оруулна уу' });
  }
  if (question.length > 2000) {
    return res.status(400).json({ message: 'Асуулт хэт урт байна' });
  }

  try {
    const answer = await askAI(aiClient, question);
    res.json({ answer });
  } catch (error) {
    console.error('AI request failed:', error.message);
    res.status(500).json({ message: 'AI үйлчилгээнд алдаа гарлаа' });
  }
});

module.exports = router;