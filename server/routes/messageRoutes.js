const express = require('express');
const router = express.Router();
const { getMessages, createMessage, deleteMessage, deleteChat } = require('../controllers/messageController');
const { protect } = require('../middleware/authMiddleware');

router.route('/:chatId').get(protect, getMessages);
router.route('/').post(protect, createMessage);
router.route('/:id').delete(protect, deleteMessage);
router.route('/chat/:room').delete(protect, deleteChat);

module.exports = router;
