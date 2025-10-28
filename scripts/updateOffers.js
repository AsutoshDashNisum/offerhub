// Script to update discounts for all offers in a given category and rewrite src/offersData.js
// Usage: node scripts/updateOffers.js <categoryId> <discountPercent>

import fs from 'fs/promises';
import path from 'path';

const args = process.argv.slice(2);
if (args.length < 2) {
  console.error('Usage: node scripts/updateOffers.js <categoryId> <discountPercent>');
  process.exit(1);
}
const categoryId = Number(args[0]);
const discountPercent = Number(args[1]);
if (isNaN(categoryId) || isNaN(discountPercent)) {
  console.error('Invalid arguments. categoryId and discountPercent must be numbers.');
  process.exit(1);
}

const offersFile = path.resolve(process.cwd(), 'src', 'offersData.js');

try {
  // Import the current offersData module to get current structured data
  const offersModulePath = `file://${path.resolve(process.cwd(), 'src', 'offersData.js')}`;
  const mod = await import(offersModulePath + '?t=' + Date.now());
  const currentOffers = mod.offersData || [];

  // Build updated raw offers (minimal fields) by mapping current offers
  const updatedRaw = currentOffers.map((o, idx) => ({
    id: o.productCategoryId ?? (idx + 1),
    category_id: o.categoryId ?? o.category_id ?? null,
    sku: o.sku,
    price: o.price,
    discount: (o.categoryId === categoryId) ? discountPercent : (o.discount ?? 0),
  }));

  // Generate file content for src/offersData.js
  const fileLines = [];
  fileLines.push("import { productSkuMap } from './productSkuMap';\n");
  fileLines.push('const rawOffers = [');
  for (const r of updatedRaw) {
    const line = `  { id: ${r.id}, category_id: ${r.category_id}, sku: '${r.sku}', price: ${r.price}, discount: ${r.discount} },`;
    fileLines.push(line);
  }
  fileLines.push('];\n');

  fileLines.push(`export const offersData = rawOffers.map((o) => {
  const skuInfo = productSkuMap[o.sku] || {};
  const discountedPrice = Number((o.price * (1 - (o.discount || 0) / 100)).toFixed(2));
  return {
    productCategoryId: o.id,
    sku: o.sku,
    categoryId: o.category_id,
    price: o.price,
    discount: o.discount,
    discountedPrice,
    productName: skuInfo.name || '',
    productImage: skuInfo.productImage || '',
  };
});\n`);

  const newContent = fileLines.join('\n');
  await fs.writeFile(offersFile, newContent, 'utf8');
  console.log(`Updated src/offersData.js — set discount ${discountPercent}% for category ${categoryId}`);
} catch (err) {
  console.error('Failed to update offersData.js:', err);
  process.exit(1);
}

