const express = require('express');
const { body, param, validationResult } = require('express-validator');
const pool = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Create or get existing chat between two users
router.post('/', [
  authenticateToken,
  body('otherUserId').isInt({ min: 1 })
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { otherUserId } = req.body;
    const currentUserId = req.user.id;

    if (currentUserId === otherUserId) {
      return res.status(400).json({ error: 'Cannot create chat with yourself' });
    }

    // Verify other user exists
    const otherUserResult = await pool.query('SELECT id, email FROM users WHERE id = $1', [otherUserId]);
    if (otherUserResult.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Ensure consistent ordering (smaller ID first)
    const user1Id = Math.min(currentUserId, otherUserId);
    const user2Id = Math.max(currentUserId, otherUserId);

    // Try to find existing chat
    let chatResult = await pool.query(
      'SELECT id FROM chats WHERE user1_id = $1 AND user2_id = $2',
      [user1Id, user2Id]
    );

    let chatId;
    if (chatResult.rows.length === 0) {
      // Create new chat
      const newChatResult = await pool.query(
        'INSERT INTO chats (user1_id, user2_id) VALUES ($1, $2) RETURNING id',
        [user1Id, user2Id]
      );
      chatId = newChatResult.rows[0].id;
    } else {
      chatId = chatResult.rows[0].id;
    }

    res.json({
      chatId,
      otherUser: otherUserResult.rows[0]
    });
  } catch (error) {
    console.error('Create/get chat error:', error);
    res.status(500).json({ error: 'Failed to create or get chat' });
  }
});

// Get messages for a chat
router.get('/:chatId/messages', [
  authenticateToken,
  param('chatId').isInt({ min: 1 })
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { chatId } = req.params;
    const currentUserId = req.user.id;

    // Verify user is part of this chat
    const chatResult = await pool.query(
      'SELECT user1_id, user2_id FROM chats WHERE id = $1',
      [chatId]
    );

    if (chatResult.rows.length === 0) {
      return res.status(404).json({ error: 'Chat not found' });
    }

    const chat = chatResult.rows[0];
    if (chat.user1_id !== currentUserId && chat.user2_id !== currentUserId) {
      return res.status(403).json({ error: 'Access denied to this chat' });
    }

    // Get messages
    const messagesResult = await pool.query(`
      SELECT 
        m.id,
        m.content,
        m.created_at,
        m.sender_id,
        u.email as sender_email
      FROM messages m
      JOIN users u ON m.sender_id = u.id
      WHERE m.chat_id = $1
      ORDER BY m.created_at ASC
    `, [chatId]);

    res.json({
      chatId: parseInt(chatId),
      messages: messagesResult.rows
    });
  } catch (error) {
    console.error('Get messages error:', error);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

module.exports = router;