const Message = require('../models/Message');

module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`);

    // User joins their personal room to receive new chat notifications and messages
    socket.on('setup', (userData) => {
      socket.join(userData._id);
      socket.emit('connected');
    });

    // User joins a specific chat room
    socket.on('join_chat', (chatId) => {
      socket.join(chatId);
      console.log(`User ${socket.id} joined Chat: ${chatId}`);
    });

    // Handle incoming messages
    socket.on('new_message', (newMessageReceived) => {
      var chat = newMessageReceived.chatId;

      if (!chat.users) return console.log('chat.users not defined');

      chat.users.forEach((user) => {
        // If message originates from the user, don't ping them
        if (user._id == newMessageReceived.senderId._id) return;

        // Send message to the other users in the chat room (their personal room)
        socket.in(user._id).emit('message_received', newMessageReceived);
      });
    });

    // Handle typing indicator
    socket.on('typing', (data) => {
      // data: { chatId, user }
      socket.in(data.chatId).emit('typing', data.user);
    });
    
    socket.on('stop_typing', (data) => {
      socket.in(data.chatId).emit('stop_typing', data.user);
    });

    socket.off('setup', () => {
      console.log('USER DISCONNECTED');
      socket.leave(userData._id);
    });
  });
};
