const Message = require('../models/Message');
const Chat = require('../models/Chat');
const User = require('../models/User');

// @desc    Get messages for a chat
// @route   GET /api/messages/:chatId
// @access  Private
const getMessages = async (req, res) => {
  try {
    const messages = await Message.find({ chatId: req.params.chatId })
      .populate('senderId', 'username email')
      .populate('chatId')
      .sort({ createdAt: 1 }); // Oldest first

    res.status(200).json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Post a new message
// @route   POST /api/messages
// @access  Private
const createMessage = async (req, res) => {
  try {
    const { chatId, content } = req.body;

    if (!chatId || !content) {
      return res.status(400).json({ message: 'ChatId and content are required' });
    }

    let message = await Message.create({
      senderId: req.user._id,
      senderName: req.user.username,
      chatId,
      content,
    });

    message = await message.populate('senderId', 'username email');
    message = await message.populate('chatId');
    message = await User.populate(message, {
      path: 'chatId.users',
      select: 'username email',
    });

    await Chat.findByIdAndUpdate(chatId, { latestMessage: message });

    res.status(201).json(message);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a single message
// @route   DELETE /api/messages/:id
// @access  Private
const deleteMessage = async (req, res) => {
  try {
    const message = await Message.findById(req.params.id);
    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }

    if (message.senderId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'User not authorized to delete this message' });
    }

    await Message.findByIdAndDelete(req.params.id);
    return res.status(200).json({ message: 'Message deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// @desc    Delete entire chat messages
// @route   DELETE /api/messages/chat/:room
// @access  Private
const deleteChat = async (req, res) => {
  try {
    const chat = await Chat.findById(req.params.room);
    if (!chat) {
      return res.status(404).json({ message: 'Chat not found' });
    }

    // Verify user is part of the chat
    const isMember = chat.users.some(
      (user) => user.toString() === req.user._id.toString()
    );

    if (!isMember) {
      return res.status(403).json({ message: 'User not authorized to delete this chat' });
    }

    await Message.deleteMany({ chatId: req.params.room });
    
    // Optionally: Update latestMessage on Chat to null
    await Chat.findByIdAndUpdate(req.params.room, { latestMessage: null });

    return res.status(200).json({ message: 'Chat deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getMessages,
  createMessage,
  deleteMessage,
  deleteChat
};
