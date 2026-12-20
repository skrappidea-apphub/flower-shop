const express = require('express');
const router = express.Router();
const { getStore } = require('../models/store');

router.get('/sitemap.xml', (req, res) => {
  const store = getStore();
  const baseUrl = process.env.FRONTEND_URL || 'https://bloomify.example.com';

  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${baseUrl}/</loc><priority>1.0</priority></url>
  <url><loc>${baseUrl}/products</loc><priority>0.9</priority></url>
  <url><loc>${baseUrl}/login</loc><priority>0.5</priority></url>
`;

  store.products.forEach(p => {
    xml += `  <url><loc>${baseUrl}/product/${p.id}</loc><priority>0.8</priority></url>\n`;
  });

  xml += `</urlset>`;

  res.header('Content-Type', 'application/xml');
  res.send(xml);
});

module.exports = router;