const express = require('express');
const router = express.Router();
const Chat = require('../models/Chat');
const { protect } = require('../middleware/authMiddleware');

// Get all chats for the logged in user
router.get('/', protect, async (req, res) => {
  try {
    const chats = await Chat.find({
      $or: [{ buyerId: req.user.id }, { sellerId: req.user.id }]
    }).sort('-updatedAt');
    
    res.json(chats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get or Create chat
router.post('/', protect, async (req, res) => {
  const { listingId, sellerId } = req.body;
  const buyerId = req.user.id; // The user asking to chat is always the buyer

  try {
    let chat = await Chat.findOne({ listingId, buyerId, sellerId });

    if (!chat) {
      chat = await Chat.create({
        listingId,
        buyerId,
        sellerId,
        messages: []
      });
    }

    res.json(chat);
  } catch (error) {
    console.error('Chat post error:', error);
    res.status(500).json({ message: error.message });
  }
});

// Get a single chat by its ID (used by receiver when chat not yet in local state)
router.get('/:chatId', protect, async (req, res) => {
  try {
    const chat = await Chat.findOne({
      _id: req.params.chatId,
      $or: [{ buyerId: req.user.id }, { sellerId: req.user.id }]
    });
    if (!chat) return res.status(404).json({ message: 'Chat not found' });
    res.json(chat);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
