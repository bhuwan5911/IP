const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  images: [{
    type: String // We will store Cloudinary URLs here
  }],
  sellerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  category: {
    type: String,
    enum: ['books', 'gadgets', 'notes', 'other'],
    default: 'other'
  },
  condition: {
    type: String,
    enum: ['new', 'good', 'fair'],
    default: 'good'
  },
  location: {
    type: String
  },
  status: {
    type: String,
    enum: ['available', 'sold', 'pending'],
    default: 'available'
  }
}, { timestamps: true });

module.exports = mongoose.model('Listing', listingSchema);
