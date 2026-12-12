const express = require('express');
const db = require('../config/db');

const router = express.Router();

router.get('/:customerId', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM cart_items WHERE customer_id = ? ORDER BY id ASC',
      [req.params.customerId]
    );

    const items = rows.map((row) => ({
      id: row.item_key,
      productId: row.product_id,
      name: row.product_name,
      price: Number(row.price),
      image: row.image,
      quantity: row.quantity,
      customization: row.yarn_color
        ? {
            yarnColor: row.yarn_color,
            wrapStyle: row.wrap_style,
            giftNote: row.gift_note,
          }
        : null,
    }));

    res.json({ success: true, items });
  } catch (err) {
    console.error('GET CART ERROR:', err);
    res.status(500).json({ success: false, message: 'Failed to load cart.' });
  }
});

router.put('/:customerId', async (req, res) => {
  const connection = await db.getConnection();
  try {
    const customerId = req.params.customerId;
    const { items } = req.body;

    await connection.beginTransaction();
    await connection.query('DELETE FROM cart_items WHERE customer_id = ?', [customerId]);

    for (const item of items) {
      await connection.query(
        `INSERT INTO cart_items 
        (customer_id, item_key, product_id, product_name, price, image, quantity, yarn_color, wrap_style, gift_note) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          customerId,
          String(item.id),
          String(item.productId || item.id),
          item.name,
          item.price,
          item.image,
          item.quantity,
          item.customization?.yarnColor || null,
          item.customization?.wrapStyle || null,
          item.customization?.giftNote || null,
        ]
      );
    }

    await connection.commit();
    res.json({ success: true });
  } catch (err) {
    await connection.rollback();
    console.error('SYNC CART ERROR:', err);
    res.status(500).json({ success: false, message: 'Failed to sync cart.' });
  } finally {
    connection.release();
  }
});

router.delete('/:customerId', async (req, res) => {
  try {
    await db.query('DELETE FROM cart_items WHERE customer_id = ?', [req.params.customerId]);
    res.json({ success: true });
  } catch (err) {
    console.error('CLEAR CART ERROR:', err);
    res.status(500).json({ success: false, message: 'Failed to clear cart.' });
  }
});

module.exports = router;