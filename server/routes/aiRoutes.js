const express = require('express');
const router = express.Router();
const { chatWithAI, getChatHistory } = require('../controllers/aiController');

router.post('/chat', chatWithAI);
router.get('/history/:childId', getChatHistory);

module.exports = router;
