const express = require('express');
const router = express.Router();
const { getSellerReviews, createReview } = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, createReview);

router.route('/:sellerId')
  .get(getSellerReviews);

module.exports = router;
