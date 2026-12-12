const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const db = require('../config/db');

const router = express.Router();

const uploadDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM products ORDER BY id DESC');
    const formatted = rows.map((p) => ({
      id: p.id,
      name: p.name,
      category: p.category,
      price: Number(p.price),
      image: p.image,
      yarnType: p.yarn_type,
      tag: p.tag,
      rating: Number(p.rating),
      description: p.description,
      customizable: Boolean(p.customizable),
    }));
    res.json({ success: true, products: formatted });
  } catch (err) {
    console.error('GET PRODUCTS ERROR:', err);
    res.status(500).json({ success: false, message: 'Failed to load products.' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }
    const p = rows[0];
    res.json({
      success: true,
      product: {
        id: p.id,
        name: p.name,
        category: p.category,
        price: Number(p.price),
        image: p.image,
        yarnType: p.yarn_type,
        tag: p.tag,
        rating: Number(p.rating),
        description: p.description,
        customizable: Boolean(p.customizable),
      },
    });
  } catch (err) {
    console.error('GET SINGLE PRODUCT ERROR:', err);
    res.status(500).json({ success: false, message: 'Failed to load product.' });
  }
});

router.post('/', upload.single('imageFile'), async (req, res) => {
  try {
    const {
      name,
      category = 'bouquets',
      price,
      imageUrl = '',
      yarnType = '100% Soft Acrylic Wool',
      tag = '',
      description = '',
      customizable = 'true',
    } = req.body;

    let finalImage = imageUrl.trim();
    if (req.file) {
      const hostUrl = `${req.protocol}://${req.get('host')}`;
      finalImage = `${hostUrl}/uploads/${req.file.filename}`;
    }

    if (!finalImage) {
      return res.status(400).json({ success: false, message: 'Please upload an image or provide an image path.' });
    }

    const isCustom = customizable === 'true' || customizable === true ? 1 : 0;

    const [result] = await db.query(
      `INSERT INTO products (name, category, price, image, yarn_type, tag, description, customizable)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name.trim(),
        category,
        Number(price),
        finalImage,
        yarnType.trim(),
        tag.trim() || null,
        description.trim() || null,
        isCustom,
      ]
    );

    res.json({
      success: true,
      product: {
        id: result.insertId,
        name: name.trim(),
        category,
        price: Number(price),
        image: finalImage,
        yarnType: yarnType.trim(),
        tag: tag.trim() || null,
        rating: 4.9,
        description: description.trim() || '',
        customizable: Boolean(isCustom),
      },
    });
  } catch (err) {
    console.error('ADD PRODUCT ERROR:', err);
    res.status(500).json({
      success: false,
      message: err.sqlMessage || err.message || 'Failed to add product.',
    });
  }
});

router.put('/:id', upload.single('imageFile'), async (req, res) => {
  try {
    const [existingRows] = await db.query('SELECT * FROM products WHERE id = ?', [req.params.id]);
    if (existingRows.length === 0) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    const existing = existingRows[0];
    const name = (req.body.name || existing.name).trim();
    const category = req.body.category || existing.category;
    const price = req.body.price !== undefined ? Number(req.body.price) : Number(existing.price);
    const yarnType = (req.body.yarnType ?? existing.yarn_type).trim();
    const tag = req.body.tag !== undefined ? req.body.tag.trim() || null : existing.tag;
    const description =
      req.body.description !== undefined ? req.body.description.trim() || null : existing.description;
    const isCustom =
      req.body.customizable !== undefined
        ? req.body.customizable === 'true' || req.body.customizable === true
          ? 1
          : 0
        : existing.customizable;

    let finalImage = existing.image;
    if (req.file) {
      const hostUrl = `${req.protocol}://${req.get('host')}`;
      finalImage = `${hostUrl}/uploads/${req.file.filename}`;
    }

    await db.query(
      `UPDATE products 
       SET name = ?, category = ?, price = ?, image = ?, yarn_type = ?, tag = ?, description = ?, customizable = ?
       WHERE id = ?`,
      [name, category, price, finalImage, yarnType, tag, description, isCustom, req.params.id]
    );

    res.json({
      success: true,
      product: {
        id: Number(req.params.id),
        name,
        category,
        price,
        image: finalImage,
        yarnType,
        tag,
        rating: Number(existing.rating),
        description: description || '',
        customizable: Boolean(isCustom),
      },
    });
  } catch (err) {
    console.error('UPDATE PRODUCT ERROR:', err);
    res.status(500).json({
      success: false,
      message: err.sqlMessage || err.message || 'Failed to update product.',
    });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM products WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    console.error('DELETE PRODUCT ERROR:', err);
    res.status(500).json({ success: false, message: 'Failed to delete product.' });
  }
});

module.exports = router;