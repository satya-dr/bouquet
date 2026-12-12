const fs = require('fs');
const path = require('path');
const vm = require('vm');
const db = require('./config/db');

const seed = async () => {
  try {
    const dataFilePath = path.join(__dirname, '..', 'src', 'data', 'bouquetsData.js');
    let code = fs.readFileSync(dataFilePath, 'utf-8');

    code = code.replace(/export\s+default\s+bouquetsData\s*;?/g, '');
    code = code.replace(/const\s+bouquetsData\s*=/g, 'globalThis.bouquetsData =');

    vm.runInThisContext(code);
    const items = globalThis.bouquetsData || [];

    if (items.length === 0) {
      console.log('No products found in bouquetsData.js');
      process.exit(0);
    }

    for (const item of items) {
      const [existing] = await db.query('SELECT id FROM products WHERE name = ?', [item.name]);
      if (existing.length === 0) {
        await db.query(
          `INSERT INTO products (name, category, price, image, yarn_type, tag, rating, description, customizable)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            item.name,
            item.category || 'bouquets',
            Number(item.price),
            item.image,
            item.yarnType || '100% Soft Acrylic Wool',
            item.tag || null,
            item.rating || 4.9,
            item.description || '',
            item.customizable ? 1 : 0,
          ]
        );
        console.log(`Inserted: ${item.name}`);
      } else {
        console.log(`Skipped (already exists): ${item.name}`);
      }
    }

    console.log('All products from bouquetsData.js migrated to MySQL!');
    process.exit(0);
  } catch (err) {
    console.error('SEED ERROR:', err.message);
    process.exit(1);
  }
};

seed();