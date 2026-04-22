const express = require('express');
const router = express.Router();
const { createTransaction, getMyTransactions } = require('../controllers/transactionController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getMyTransactions)
  .post(protect, createTransaction);

module.exports = router;
