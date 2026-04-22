const Review = require('../models/Review');
const User = require('../models/User');

const getSellerReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ sellerId: req.params.sellerId })
      .populate('reviewerId', 'name profilePicture')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createReview = async (req, res) => {
  try {
    const { sellerId, rating, comment } = req.body;

    if (!sellerId) {
      return res.status(400).json({ message: 'sellerId is required' });
    }

    if (req.user.id.toString() === sellerId.toString()) {
      return res.status(400).json({ message: 'You cannot review yourself' });
    }

    const review = await Review.create({
      reviewerId: req.user.id,
      sellerId,
      rating: Number(rating),
      comment
    });

    // Update seller's average rating
    const allReviews = await Review.find({ sellerId });
    const totalReviews = allReviews.length;
    const avgRating = allReviews.reduce((acc, curr) => acc + curr.rating, 0) / totalReviews;

    await User.findByIdAndUpdate(sellerId, {
      rating: Math.round(avgRating * 10) / 10,
      totalReviews
    });

    const populated = await Review.findById(review._id).populate('reviewerId', 'name profilePicture');
    res.status(201).json(populated);
  } catch (error) {
    console.error('createReview error:', error.message, error.stack);
    res.status(500).json({ message: error.message || 'Failed to create review' });
  }
};

module.exports = { getSellerReviews, createReview };
