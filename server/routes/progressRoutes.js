const express = require('express');
const router = express.Router();
const { getChildProgress, getAnalytics } = require('../controllers/progressController');

router.get('/:childId', getChildProgress);
router.get('/:childId/analytics', getAnalytics);

module.exports = router;
