const express = require('express');
const router = express.Router();
const { getChildren, createChild, getChildById, updateChild, deleteChild } = require('../controllers/childController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.route('/')
  .get(getChildren)
  .post(createChild);

router.route('/:id')
  .get(getChildById)
  .put(updateChild)
  .delete(deleteChild);

module.exports = router;
