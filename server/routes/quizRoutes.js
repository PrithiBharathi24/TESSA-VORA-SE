const express = require('express');
const router = express.Router();
const { getQuizzes, getQuizById, submitQuizAttempt } = require('../controllers/quizController');

router.get('/', getQuizzes);
router.get('/:id', getQuizById);
router.post('/:id/submit', submitQuizAttempt);

module.exports = router;
