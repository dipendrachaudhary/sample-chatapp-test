const express = require('express');
const { body, validationResult } = require('express-validator');
const pool = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Send a message
router.post('/', [
  authenticateToken,
  body('chatId').isInt({ min: 1 }),
  body('content').isString().trim().isLength({ min: 1, max: 1000 })
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { chatId, content } = req.body;
    const senderId = req.user.id;

    // Verify user is part of this chat
    const chatResult = await pool.query(
      'SELECT user1_id, user2_id FROM chats WHERE id = $1',
      [chatId]
    );

    if (chatResult.rows.length === 0) {
      return res.status(404).json({ error: 'Chat not found' });
    }

    const chat = chatResult.rows[0];
    if (chat.user1_id !== senderId && chat.user2_id !== senderId) {
      return res.status(403).json({ error: 'Access denied to this chat' });
    }

    // Insert message
    const messageResult = await pool.query(`
      INSERT INTO messages (chat_id, sender_id, content)
      VALUES ($1, $2, $3)
      RETURNING id, chat_id, sender_id, content, created_at
    `, [chatId, senderId, content]);

    const message = messageResult.rows[0];

    res.status(201).json({
      message: {
        ...message,
        sender_email: req.user.email
      }
    });
  } catch (error) {
    console.error('Send message error:', error);
    res.status(500).json({ error: 'Failed to send message' });
  }
});

module.exports = router;