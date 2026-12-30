const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// === ROUTES PRODUITS ===

// Récupérer tous les produits
app.get('/api/products', (req, res) => {
  try {
    const { category, brand, search } = req.query;
    let query = 'SELECT * FROM products WHERE 1=1';
    const params = [];

    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }

    if (brand) {
      query += ' AND brand = ?';
      params.push(brand);
    }

    if (search) {
      query += ' AND (name LIKE ? OR description LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    const products = db.prepare(query).all(...params);
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Récupérer un produit par ID
app.get('/api/products/:id', (req, res) => {
  try {
    const product = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Produit non trouvé' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Récupérer les catégories
app.get('/api/categories', (req, res) => {
  try {
    const categories = db.prepare('SELECT DISTINCT category FROM products').all();
    res.json(categories.map(c => c.category));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Récupérer les marques
app.get('/api/brands', (req, res) => {
  try {
    const brands = db.prepare('SELECT DISTINCT brand FROM products').all();
    res.json(brands.map(b => b.brand));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// === ROUTES COMMANDES ===

// Créer une commande
app.post('/api/orders', (req, res) => {
  try {
    const { customer_name, customer_email, customer_address, items, total_amount } = req.body;

    if (!customer_name || !customer_email || !customer_address || !items || items.length === 0) {
      return res.status(400).json({ error: 'Données de commande incomplètes' });
    }

    // Créer la commande
    const orderStmt = db.prepare(`
      INSERT INTO orders (customer_name, customer_email, customer_address, total_amount)
      VALUES (?, ?, ?, ?)
    `);
    const result = orderStmt.run(customer_name, customer_email, customer_address, total_amount);

    // Ajouter les articles de la commande
    const itemStmt = db.prepare(`
      INSERT INTO order_items (order_id, product_id, quantity, price, size)
      VALUES (?, ?, ?, ?, ?)
    `);

    items.forEach(item => {
      itemStmt.run(result.lastInsertRowid, item.product_id, item.quantity, item.price, item.size);
    });

    // Mettre à jour le stock
    const updateStockStmt = db.prepare('UPDATE products SET stock = stock - ? WHERE id = ?');
    items.forEach(item => {
      updateStockStmt.run(item.quantity, item.product_id);
    });

    res.json({
      success: true,
      order_id: result.lastInsertRowid,
      message: 'Commande créée avec succès'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Récupérer toutes les commandes
app.get('/api/orders', (req, res) => {
  try {
    const orders = db.prepare('SELECT * FROM orders ORDER BY created_at DESC').all();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Récupérer les détails d'une commande
app.get('/api/orders/:id', (req, res) => {
  try {
    const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(req.params.id);
    if (!order) {
      return res.status(404).json({ error: 'Commande non trouvée' });
    }

    const items = db.prepare(`
      SELECT oi.*, p.name, p.brand, p.image_url
      FROM order_items oi
      JOIN products p ON oi.product_id = p.id
      WHERE oi.order_id = ?
    `).all(req.params.id);

    res.json({ ...order, items });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Mettre à jour le statut d'une commande
app.put('/api/orders/:id/status', (req, res) => {
  try {
    const { status } = req.body;
    const stmt = db.prepare('UPDATE orders SET status = ? WHERE id = ?');
    stmt.run(status, req.params.id);
    res.json({ success: true, message: 'Statut mis à jour' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`🚀 Serveur backend démarré sur http://localhost:${PORT}`);
  console.log(`📦 API Produits: http://localhost:${PORT}/api/products`);
  console.log(`🛒 API Commandes: http://localhost:${PORT}/api/orders`);
});
