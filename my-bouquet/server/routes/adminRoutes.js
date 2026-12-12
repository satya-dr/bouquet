const express = require('express');
const db = require('../config/db');
require('dotenv').config();

const router = express.Router();

router.post('/login', (req, res) => {
  const { password } = req.body;
  if (password === process.env.ADMIN_PASSWORD) {
    return res.json({ success: true });
  }
  res.status(401).json({ success: false, message: 'Invalid admin password.' });
});

router.get('/dashboard-data', async (req, res) => {
  try {
    const [orders] = await db.query('SELECT * FROM orders ORDER BY created_at DESC');
    const [bulkInquiries] = await db.query('SELECT * FROM bulk_inquiries ORDER BY created_at DESC');

    const formattedOrders = await Promise.all(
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
          items: items.map((i) => ({
            id: i.product_id,
            name: i.product_name,
            quantity: i.quantity,
            customization: i.yarn_color ? { yarnColor: i.yarn_color } : null,
          })),
        };
      })
    );

    const formattedBulk = bulkInquiries.map((b) => ({
      id: b.ref_code,
      name: b.name,
      phone: b.phone,
      occasion: b.occasion,
      itemType: b.item_type,
      quantity: b.quantity,
      deliveryDate: new Date(b.delivery_date).toLocaleDateString('en-IN'),
      notes: b.notes,
    }));

    res.json({ success: true, orders: formattedOrders, bulkInquiries: formattedBulk });
  } catch (err) {
    console.error('ADMIN DASHBOARD ERROR:', err);
    res.status(500).json({
      success: false,
      message: err.sqlMessage || err.message || 'Failed to load dashboard data.',
    });
  }
});

router.patch('/orders/:orderCode/status', async (req, res) => {
  try {
    const { status } = req.body;
    await db.query('UPDATE orders SET status = ? WHERE order_code = ?', [
      status,
      req.params.orderCode,
    ]);
    res.json({ success: true });
  } catch (err) {
    console.error('STATUS UPDATE ERROR:', err);
    res.status(500).json({
      success: false,
      message: err.sqlMessage || err.message || 'Failed to update status.',
    });
  }
});

module.exports = router;