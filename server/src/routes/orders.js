const express = require('express');
const router = express.Router();
const pool = require('../models/database');
const { authenticateToken, authorizeAdmin } = require('../middleware/auth');

// Get user orders
router.get('/', authenticateToken, async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [orders] = await connection.query('SELECT * FROM orders WHERE user_id = ?', [req.user.id]);
    connection.release();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get order by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [orders] = await connection.query(
      'SELECT * FROM orders WHERE id = ? AND user_id = ?',
      [req.params.id, req.user.id]
    );
    connection.release();

    if (orders.length === 0) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json(orders[0]);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create order
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { items, total } = req.body;
    const connection = await pool.getConnection();

    const [result] = await connection.query(
      'INSERT INTO orders (user_id, total_amount, status) VALUES (?, ?, ?)',
      [req.user.id, total, 'pending']
    );

    connection.release();
    res.status(201).json({ id: result.insertId, user_id: req.user.id, total_amount: total, status: 'pending' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update order status (Admin only)
router.put('/:id/status', authenticateToken, authorizeAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    const connection = await pool.getConnection();

    await connection.query('UPDATE orders SET status = ? WHERE id = ?', [status, req.params.id]);
    connection.release();
    res.json({ message: 'Order status updated' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
