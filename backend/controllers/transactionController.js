const Transaction = require('../models/Transaction');
const Listing = require('../models/Listing');
const User = require('../models/User');

// POST /api/transactions — mark a listing as sold and create receipt
const createTransaction = async (req, res) => {
  try {
    const { listingId, buyerEmail } = req.body;
    const sellerId = req.user.id;

    const listing = await Listing.findById(listingId);
    if (!listing) return res.status(404).json({ message: 'Listing not found' });
    if (listing.sellerId.toString() !== sellerId) {
      return res.status(401).json({ message: 'Not authorized' });
    }
    if (listing.status === 'sold') {
      return res.status(400).json({ message: 'Listing is already sold' });
    }

    // Find buyer by email
    const buyer = await User.findOne({ email: buyerEmail.toLowerCase() });
    if (!buyer) return res.status(404).json({ message: 'Buyer not found. Make sure their email is correct.' });
    if (buyer._id.toString() === sellerId) {
      return res.status(400).json({ message: 'You cannot sell to yourself' });
    }

    // Create the transaction receipt
    const transaction = await Transaction.create({
      listingId,
      sellerId,
      buyerId: buyer._id,
      price: listing.price
    });

    // Lock the listing as sold
    listing.status = 'sold';
    await listing.save();

    const populated = await Transaction.findById(transaction._id)
      .populate('listingId', 'title images price')
      .populate('sellerId', 'name profilePicture')
      .populate('buyerId', 'name profilePicture');

    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/transactions — get all transactions for current user (buyer or seller)
const getMyTransactions = async (req, res) => {
  try {
    const userId = req.user.id;
    const transactions = await Transaction.find({
      $or: [{ sellerId: userId }, { buyerId: userId }]
    })
      .populate('listingId', 'title images price category')
      .populate('sellerId', 'name profilePicture')
      .populate('buyerId', 'name profilePicture')
      .sort({ createdAt: -1 });

    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createTransaction, getMyTransactions };
