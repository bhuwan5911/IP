const mongoose = require('mongoose');
require('dotenv').config();

async function clearChats() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await mongoose.connection.collection('chats').drop();
    console.log('Chats collection dropped.');
  } catch (err) {
    if (err.code === 26) {
      console.log('Chats collection does not exist.');
    } else {
      console.error(err);
    }
  } finally {
    mongoose.disconnect();
  }
}

clearChats();
