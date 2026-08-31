const express = require('express');
const router = express.Router();
const { getRhymes, searchRhymes, getRhymeById } = require('../controllers/rhymeController');

router.get('/', getRhymes);
router.get('/search', searchRhymes);
router.get('/:id', getRhymeById);

module.exports = router;
