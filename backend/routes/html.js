const express = require('express');
const router = express.Router();
const { getStore } = require('../models/store');

// Generate HTML catalog page (static HTML output)
router.get('/catalog', (req, res) => {
  const store = getStore();
  const products = store.products;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Bloomify Flower Catalog</title>
  <style>
    body { font-family: Arial, sans-serif; background: #fffafc; margin: 0; padding: 20px; }
    h1 { color: #e91e63; text-align: center; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 20px; max-width: 1200px; margin: 0 auto; }
    .card { background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
    .card img { width: 100%; height: 180px; object-fit: cover; }
    .card-body { padding: 16px; }
    .price { color: #e91e63; font-weight: bold; font-size: 18px; }
    .farmer { font-size: 13px; color: #666; }
  </style>
</head>
<body>
  <h1>🌸 Bloomify - Fresh Flower Catalog</h1>
  <p style="text-align:center; color:#666;">Generated HTML • ${new Date().toLocaleString()}</p>
  <div class="grid">
    ${products.map(p => `
      <div class="card">
        <img src="${p.image}" alt="${p.name}">
        <div class="card-body">
          <h3>${p.name}</h3>
          <p class="price">₹${p.price}</p>
          <p>${p.description || ''}</p>
          <p><strong>Stock:</strong> ${p.stock}</p>
          ${p.farmerName ? `<p class="farmer">From: ${p.farmerName} ${p.farmName ? '(' + p.farmName + ')' : ''}</p>` : ''}
        </div>
      </div>
    `).join('')}
  </div>
</body>
</html>`;

  res.setHeader('Content-Type', 'text/html');
  res.send(html);
});

module.exports = router;