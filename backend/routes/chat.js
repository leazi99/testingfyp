const express = require('express');
const router = express.Router();
const Conversation = require('../models/Conversation');
const Message = require('../models/Message');

// Get all conversations for a user
router.get('/conversations/:userId', async (req, res) => {
  try {
    const conversations = await Conversation.find({
      participants: { $in: [req.params.userId] }
    }).populate('participants', 'name email');
    res.json(conversations);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Get messages for a specific conversation
router.get('/messages/:conversationId', async (req, res) => {
  try {
    const messages = await Message.find({
      conversationId: req.params.conversationId
    });
    res.json(messages);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Create a new message
router.post('/message', async (req, res) => {
  const newMessage = new Message(req.body);
  try {
    const savedMessage = await newMessage.save();
    
    // Update conversation with last message
    await Conversation.findByIdAndUpdate(req.body.conversationId, {
        lastMessage: req.body.content,
        updatedAt: Date.now()
    });

    res.status(200).json(savedMessage);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Start a new conversation
router.post('/conversation', async (req, res) => {
  const { senderId, receiverId } = req.body;
  try {
    const existingConversation = await Conversation.findOne({
      participants: { $all: [senderId, receiverId] }
    });

    if (existingConversation) return res.status(200).json(existingConversation);

    const newConversation = new Conversation({
      participants: [senderId, receiverId]
    });

    const savedConversation = await newConversation.save();
    res.status(200).json(savedConversation);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;
