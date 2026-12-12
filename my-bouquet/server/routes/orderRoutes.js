const express = require('express');
const db = require('../config/db');

const router = express.Router();

router.post('/', async (req, res) => {
  const connection = await db.getConnection();
  try {
    const { orderId, customer, items, total, utrId } = req.body;
    await connection.beginTransaction();

    const [orderResult] = await connection.query(
      `INSERT INTO orders 
      (order_code, customer_name, phone, address, city, pincode, payment_method, utr_id, total_amount, status) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        orderId,
        customer.fullName,
        customer.phone,
        customer.address,
        customer.city,
        customer.pincode,
        customer.paymentMethod,
        utrId || null,
        total,
        'Order Placed',
      ]
    );

    const dbOrderId = orderResult.insertId;

    for (const item of items) {
      await connection.query(
        `INSERT INTO order_items 
        (order_id, product_id, product_name, price, quantity, yarn_color, wrap_style, gift_note) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          dbOrderId,
          String(item.id),
          item.name,
          item.price,
          item.quantity,
          item.customization?.yarnColor || null,
          item.customization?.wrapStyle || null,
          item.customization?.giftNote || null,
        ]
      );
    }

    await connection.commit();
    res.json({ success: true, orderId });
  } catch (err) {
    await connection.rollback();
    console.error('ORDER PLACE ERROR:', err);
    res.status(500).json({
      success: false,
      message: err.sqlMessage || err.message || 'Failed to place order.',
    });
  } finally {
    connection.release();
  }
});

router.get('/user/:phone', async (req, res) => {
  try {
    const [orders] = await db.query(
      'SELECT * FROM orders WHERE phone = ? ORDER BY created_at DESC',
      [req.params.phone.trim()]
    );

    const formatted = await Promise.all(
      orders.map(async (o) => {
        const [items] = await db.query('SELECT * FROM order_items WHERE order_id = ?', [o.id]);
        return {
          orderId: o.order_code,
          customer: {
            fullName: o.customer_name,
            phone: o.phone,
            address: o.address,
            city: o.city,
            pincode: o.pincode,
            paymentMethod: o.payment_method,
          },
          utrId: o.utr_id,
          total: Number(o.total_amount),
          status: o.status,
          date: new Date(o.created_at).toLocaleDateString('en-IN'),
          items: items.map((i) => ({
            id: i.product_id,
            name: i.product_name,
            price: Number(i.price),
            quantity: i.quantity,
            customization: i.yarn_color
              ? { yarnColor: i.yarn_color, wrapStyle: i.wrap_style, giftNote: i.gift_note }
              : null,
          })),
        };
      })
    );

    res.json({ success: true, orders: formatted });
  } catch (err) {
    console.error('FETCH USER ORDERS ERROR:', err);
    res.status(500).json({
      success: false,
      message: err.sqlMessage || err.message || 'Error fetching orders.',
    });
  }
});

router.get('/track', async (req, res) => {
  try {
    const { orderId, phone } = req.query;
    const [orders] = await db.query(
      'SELECT * FROM orders WHERE LOWER(order_code) = LOWER(?) AND phone = ?',
      [orderId.trim(), phone.trim()]
    );

    if (orders.length === 0) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }

    const o = orders[0];
    res.json({
      success: true,
      order: {
        orderId: o.order_code,
        customer: {
          fullName: o.customer_name,
          phone: o.phone,
          city: o.city,
          pincode: o.pincode,
        },
        total: Number(o.total_amount),
        status: o.status,
      },
    });
  } catch (err) {
    console.error('TRACK ORDER ERROR:', err);
    res.status(500).json({
      success: false,
      message: err.sqlMessage || err.message || 'Tracking lookup failed.',
    });
  }
});

module.exports = router;