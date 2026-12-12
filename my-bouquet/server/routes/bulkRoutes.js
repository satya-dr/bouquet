const express = require('express');
const db = require('../config/db');

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { name, phone, occasion, itemType, quantity, deliveryDate, notes } = req.body;
    const refCode = `BLK-${Math.floor(1000 + Math.random() * 9000)}`;

    await db.query(
      `INSERT INTO bulk_inquiries 
      (ref_code, name, phone, occasion, item_type, quantity, delivery_date, notes) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [refCode, name, phone, occasion, itemType, quantity, deliveryDate, notes || null]
    );

    res.json({ success: true, refCode });
  } catch (err) {
    console.error('BULK INQUIRY ERROR:', err);
    res.status(500).json({
      success: false,
      message: err.sqlMessage || err.message || 'Failed to submit bulk inquiry.',
    });
  }
});

module.exports = router;