const express = require('express');
const bcrypt = require('bcryptjs');
const db = require('../config/db');

const router = express.Router();

router.post('/register', async (req, res) => {
  try {
    const { name, phone, email, password, city = '', pincode = '' } = req.body;
    const [existing] = await db.query('SELECT id FROM customers WHERE phone = ?', [phone.trim()]);
    if (existing.length > 0) {
      return res.status(400).json({ success: false, message: 'Phone number already registered.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const [result] = await db.query(
      'INSERT INTO customers (name, phone, email, password_hash, city, pincode) VALUES (?, ?, ?, ?, ?, ?)',
      [name.trim(), phone.trim(), email ? email.trim() : null, passwordHash, city.trim(), pincode.trim()]
    );

    res.json({
      success: true,
      customer: {
        id: result.insertId,
        name: name.trim(),
        phone: phone.trim(),
        email: email ? email.trim() : '',
        address: '',
        city: city.trim(),
        pincode: pincode.trim(),
      },
    });
  } catch (err) {
    console.error('REGISTER ERROR:', err);
    res.status(500).json({
      success: false,
      message: err.sqlMessage || err.message || 'Server error during registration.',
    });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { phone, password } = req.body;
    const [rows] = await db.query('SELECT * FROM customers WHERE phone = ?', [phone.trim()]);
    if (rows.length === 0) {
      return res.status(401).json({ success: false, message: 'Invalid phone number or password.' });
    }

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid phone number or password.' });
    }

    res.json({
      success: true,
      customer: {
        id: user.id,
        name: user.name,
        phone: user.phone,
        email: user.email || '',
        address: user.address || '',
        city: user.city || '',
        pincode: user.pincode || '',
      },
    });
  } catch (err) {
    console.error('LOGIN ERROR:', err);
    res.status(500).json({
      success: false,
      message: err.sqlMessage || err.message || 'Server error during login.',
    });
  }
});

router.post('/reset-password', async (req, res) => {
  try {
    const { phone, name, newPassword } = req.body;
    const [rows] = await db.query('SELECT * FROM customers WHERE phone = ?', [phone.trim()]);

    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'No account found with this phone number.' });
    }

    const user = rows[0];
    if (user.name.trim().toLowerCase() !== name.trim().toLowerCase()) {
      return res.status(401).json({
        success: false,
        message: 'Registered Full Name does not match this phone number.',
      });
    }

    const newHash = await bcrypt.hash(newPassword, 10);
    await db.query('UPDATE customers SET password_hash = ? WHERE id = ?', [newHash, user.id]);

    res.json({ success: true, message: 'Password updated successfully! Please login now.' });
  } catch (err) {
    console.error('RESET PASSWORD ERROR:', err);
    res.status(500).json({
      success: false,
      message: err.sqlMessage || err.message || 'Failed to reset password.',
    });
  }
});

router.put('/address/:id', async (req, res) => {
  try {
    const { address, city, pincode } = req.body;
    await db.query(
      'UPDATE customers SET address = ?, city = ?, pincode = ? WHERE id = ?',
      [address, city, pincode, req.params.id]
    );
    res.json({ success: true });
  } catch (err) {
    console.error('ADDRESS UPDATE ERROR:', err);
    res.status(500).json({
      success: false,
      message: err.sqlMessage || err.message || 'Failed to update address.',
    });
  }
});

module.exports = router;