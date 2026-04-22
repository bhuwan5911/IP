const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const { Server } = require('socket.io');

const authRoutes = require('./routes/authRoutes');
const listingRoutes = require('./routes/listingRoutes');
const chatRoutes = require('./routes/chatRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const transactionRoutes = require('./routes/transactionRoutes');
const Chat = require('./models/Chat');

dotenv.config();

const app = express();
const server = http.createServer(app);

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('MongoDB Connected'))
.catch(err => console.error('MongoDB Connection Error:', err));

// Socket.io Setup
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

// Track online users: userId -> socketId
const onlineUsers = new Map();

io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  socket.on('userOnline', (userId) => {
    // If there's a previous socket for this user, remove it from the personal room
    const prevSocketId = onlineUsers.get(userId);
    if (prevSocketId && prevSocketId !== socket.id) {
      const prevSocket = io.sockets.sockets.get(prevSocketId);
      if (prevSocket) prevSocket.leave(`user_${userId}`);
    }

    onlineUsers.set(userId, socket.id);
    socket.userId = userId;
    socket.join(`user_${userId}`);
    socket.broadcast.emit('userOnline', userId);
    socket.emit('onlineUsers', [...onlineUsers.keys()]);
  });

  socket.on('typing', ({ chatId, userId, recipientId }) => {
    io.to(`user_${recipientId}`).emit('typing', { chatId, userId });
  });

  socket.on('stopTyping', ({ chatId, userId, recipientId }) => {
    io.to(`user_${recipientId}`).emit('stopTyping', { chatId, userId });
  });

  socket.on('sendMessage', async (data) => {
    const { chatId, senderId, text } = data;
    
    try {
      const chat = await Chat.findById(chatId);
      if (!chat) return;

      const timestamp = new Date();
      const msgData = { senderId, text, timestamp, chatId };
      chat.messages.push({ senderId, text, timestamp });
      await chat.save();
      
      // Emit DIRECTLY to the recipient's latest socket (not a room broadcast)
      // This prevents double delivery when a user has multiple sockets connected
      const buyerIdStr = chat.buyerId.toString();
      const sellerIdStr = chat.sellerId.toString();

      // Recipient is whoever did NOT send this message
      const recipientId = senderId === buyerIdStr ? sellerIdStr : buyerIdStr;
      const recipientSocketId = onlineUsers.get(recipientId);

      if (recipientSocketId) {
        io.to(recipientSocketId).emit('receiveMessage', msgData);
      }
      // Note: sender already has the message via optimistic update on the frontend
    } catch (error) {
      console.error('Socket DB Save Error:', error);
    }
  });

  socket.on('userOffline', () => {
    if (socket.userId) {
      onlineUsers.delete(socket.userId);
      socket.broadcast.emit('userOffline', socket.userId);
    }
  });

  socket.on('disconnect', () => {
    if (socket.userId) {
      onlineUsers.delete(socket.userId);
      socket.broadcast.emit('userOffline', socket.userId);
    }
    console.log(`User disconnected: ${socket.id}`);
  });
});

// Import Routes
app.use('/api/auth', authRoutes);
app.use('/api/listings', listingRoutes);
app.use('/api/chats', chatRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/transactions', transactionRoutes);

// Basic Route
app.get('/', (req, res) => {
  res.send('LocalMart / Campus Connect Backend is running...');
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
