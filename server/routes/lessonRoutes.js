const express = require('express');
const router = express.Router();
const { getLessons, getLessonById, completeLesson } = require('../controllers/lessonController');

router.get('/', getLessons);
router.get('/:id', getLessonById);
router.post('/:id/complete', completeLesson);

module.exports = router;
