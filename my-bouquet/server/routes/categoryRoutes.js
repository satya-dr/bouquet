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
    const uniqueName = `cat-${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM categories ORDER BY id ASC');
    res.json({ success: true, categories: rows });
  } catch (err) {
    console.error('GET CATEGORIES ERROR:', err);
    res.status(500).json({ success: false, message: 'Failed to load categories.' });
  }
});

router.post('/', upload.single('imageFile'), async (req, res) => {
  try {
    const { title, slug } = req.body;

    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please upload a category image.' });
    }

    const cleanSlug = (slug || title)
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const hostUrl = `${req.protocol}://${req.get('host')}`;
    const finalImage = `${hostUrl}/uploads/${req.file.filename}`;

    const [result] = await db.query(
      'INSERT INTO categories (title, slug, image) VALUES (?, ?, ?)',
      [title.trim(), cleanSlug, finalImage]
    );

    res.json({
      success: true,
      category: {
        id: result.insertId,
        title: title.trim(),
        slug: cleanSlug,
        image: finalImage,
      },
    });
  } catch (err) {
    console.error('ADD CATEGORY ERROR:', err);
    res.status(500).json({
      success: false,
      message: err.sqlMessage || err.message || 'Failed to add category.',
    });
  }
});

router.delete('/:id', async (req, res) => {
  try {const express = require('express');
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
    const uniqueName = `cat-${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM categories ORDER BY id ASC');
    res.json({ success: true, categories: rows });
  } catch (err) {
    console.error('GET CATEGORIES ERROR:', err);
    res.status(500).json({ success: false, message: 'Failed to load categories.' });
  }
});

router.post('/', upload.single('imageFile'), async (req, res) => {
  try {
    const { title, slug } = req.body;

    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please upload a category image.' });
    }

    const cleanSlug = (slug || title)
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const hostUrl = `${req.protocol}://${req.get('host')}`;
    const finalImage = `${hostUrl}/uploads/${req.file.filename}`;

    const [result] = await db.query(
      'INSERT INTO categories (title, slug, image) VALUES (?, ?, ?)',
      [title.trim(), cleanSlug, finalImage]
    );

    res.json({
      success: true,
      category: {
        id: result.insertId,
        title: title.trim(),
        slug: cleanSlug,
        image: finalImage,
      },
    });
  } catch (err) {
    console.error('ADD CATEGORY ERROR:', err);
    res.status(500).json({
      success: false,
      message: err.sqlMessage || err.message || 'Failed to add category.',
    });
  }
});

router.put('/:id', upload.single('imageFile'), async (req, res) => {
  try {
    const [existingRows] = await db.query('SELECT * FROM categories WHERE id = ?', [req.params.id]);
    if (existingRows.length === 0) {
      return res.status(404).json({ success: false, message: 'Category not found.' });
    }

    const existing = existingRows[0];
    const title = (req.body.title || existing.title).trim();
    const cleanSlug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    let finalImage = existing.image;
    if (req.file) {
      const hostUrl = `${req.protocol}://${req.get('host')}`;
      finalImage = `${hostUrl}/uploads/${req.file.filename}`;
    }

    await db.query(
      'UPDATE categories SET title = ?, slug = ?, image = ? WHERE id = ?',
      [title, cleanSlug, finalImage, req.params.id]
    );

    if (existing.slug !== cleanSlug) {
      await db.query('UPDATE products SET category = ? WHERE category = ?', [
        cleanSlug,
        existing.slug,
      ]);
    }

    res.json({
      success: true,
      category: {
        id: Number(req.params.id),
        title,
        slug: cleanSlug,
        image: finalImage,
      },
    });
  } catch (err) {
    console.error('UPDATE CATEGORY ERROR:', err);
    res.status(500).json({
      success: false,
      message: err.sqlMessage || err.message || 'Failed to update category.',
    });
  }
});

router.delete('/:id', async (req, res) => {
  try {const express = require('express');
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
    const uniqueName = `cat-${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM categories ORDER BY id ASC');
    res.json({ success: true, categories: rows });
  } catch (err) {
    console.error('GET CATEGORIES ERROR:', err);
    res.status(500).json({ success: false, message: 'Failed to load categories.' });
  }
});

router.post('/', upload.single('imageFile'), async (req, res) => {
  try {
    const { title, slug } = req.body;

    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please upload a category image.' });
    }

    const cleanSlug = (slug || title)
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const hostUrl = `${req.protocol}://${req.get('host')}`;
    const finalImage = `${hostUrl}/uploads/${req.file.filename}`;

    const [result] = await db.query(
      'INSERT INTO categories (title, slug, image) VALUES (?, ?, ?)',
      [title.trim(), cleanSlug, finalImage]
    );

    res.json({
      success: true,
      category: {
        id: result.insertId,
        title: title.trim(),
        slug: cleanSlug,
        image: finalImage,
      },
    });
  } catch (err) {
    console.error('ADD CATEGORY ERROR:', err);
    res.status(500).json({
      success: false,
      message: err.sqlMessage || err.message || 'Failed to add category.',
    });
  }
});

router.put('/:id', upload.single('imageFile'), async (req, res) => {
  try {
    const [existingRows] = await db.query('SELECT * FROM categories WHERE id = ?', [req.params.id]);
    if (existingRows.length === 0) {
      return res.status(404).json({ success: false, message: 'Category not found.' });
    }

    const existing = existingRows[0];
    const title = (req.body.title || existing.title).trim();
    const cleanSlug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    let finalImage = existing.image;
    if (req.file) {
      const hostUrl = `${req.protocol}://${req.get('host')}`;
      finalImage = `${hostUrl}/uploads/${req.file.filename}`;
    }

    await db.query(
      'UPDATE categories SET title = ?, slug = ?, image = ? WHERE id = ?',
      [title, cleanSlug, finalImage, req.params.id]
    );

    if (existing.slug !== cleanSlug) {
      await db.query('UPDATE products SET category = ? WHERE category = ?', [
        cleanSlug,
        existing.slug,
      ]);
    }

    res.json({
      success: true,
      category: {
        id: Number(req.params.id),
        title,
        slug: cleanSlug,
        image: finalImage,
      },
    });
  } catch (err) {
    console.error('UPDATE CATEGORY ERROR:', err);
    res.status(500).json({
      success: false,
      message: err.sqlMessage || err.message || 'Failed to update category.',
    });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM categories WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    console.error('DELETE CATEGORY ERROR:', err);
    res.status(500).json({ success: false, message: 'Failed to delete category.' });
  }
});

module.exports = router;
    await db.query('DELETE FROM categories WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    console.error('DELETE CATEGORY ERROR:', err);
    res.status(500).json({ success: false, message: 'Failed to delete category.' });
  }
});

module.exports = router;
    await db.query('DELETE FROM categories WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    console.error('DELETE CATEGORY ERROR:', err);
    res.status(500).json({ success: false, message: 'Failed to delete category.' });
  }
});

module.exports = router;