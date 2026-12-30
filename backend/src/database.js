const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'data', 'shoes.db');
const db = new Database(dbPath);

// Initialisation de la base de données
db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    brand TEXT NOT NULL,
    category TEXT NOT NULL,
    price REAL NOT NULL,
    description TEXT,
    image_url TEXT,
    sizes TEXT,
    stock INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_name TEXT NOT NULL,
    customer_email TEXT NOT NULL,
    customer_address TEXT NOT NULL,
    total_amount REAL NOT NULL,
    status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    price REAL NOT NULL,
    size TEXT,
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
  );
`);

// Insérer des produits de démonstration si la table est vide
const productCount = db.prepare('SELECT COUNT(*) as count FROM products').get().count;
if (productCount === 0) {
  const sampleProducts = [
    {
      name: 'Air Max 270',
      brand: 'Nike',
      category: 'Running',
      price: 149.99,
      description: 'Chaussure de running légère avec amorti maximal',
      image_url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
      sizes: '39,40,41,42,43,44,45',
      stock: 50
    },
    {
      name: 'Classic Leather',
      brand: 'Reebok',
      category: 'Lifestyle',
      price: 89.99,
      description: 'Style intemporel pour tous les jours',
      image_url: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500',
      sizes: '38,39,40,41,42,43',
      stock: 30
    },
    {
      name: 'Ultraboost 22',
      brand: 'Adidas',
      category: 'Running',
      price: 179.99,
      description: 'Technologie Boost pour un retour d\'énergie exceptionnel',
      image_url: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500',
      sizes: '40,41,42,43,44,45',
      stock: 25
    },
    {
      name: 'Chuck Taylor All Star',
      brand: 'Converse',
      category: 'Lifestyle',
      price: 65.99,
      description: 'La chaussure iconique depuis 1917',
      image_url: 'https://images.unsplash.com/photo-1607522370275-f14206b527aa?w=500',
      sizes: '36,37,38,39,40,41,42,43,44,45',
      stock: 100
    },
    {
      name: 'Retro High',
      brand: 'Jordan',
      category: 'Basketball',
      price: 199.99,
      description: 'La légende du basketball revisitée',
      image_url: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=500',
      sizes: '40,41,42,43,44,45,46',
      stock: 15
    },
    {
      name: 'Gel-Kayano 29',
      brand: 'ASICS',
      category: 'Running',
      price: 159.99,
      description: 'Stabilité et confort pour les longues distances',
      image_url: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500',
      sizes: '39,40,41,42,43,44',
      stock: 20
    },
    {
      name: 'Old Skool',
      brand: 'Vans',
      category: 'Skate',
      price: 75.99,
      description: 'Le style skate classique',
      image_url: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500',
      sizes: '38,39,40,41,42,43,44',
      stock: 40
    },
    {
      name: '574 Classic',
      brand: 'New Balance',
      category: 'Lifestyle',
      price: 99.99,
      description: 'Confort et style au quotidien',
      image_url: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=500',
      sizes: '40,41,42,43,44,45',
      stock: 35
    }
  ];

  const insertStmt = db.prepare(`
    INSERT INTO products (name, brand, category, price, description, image_url, sizes, stock)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  sampleProducts.forEach(product => {
    insertStmt.run(
      product.name,
      product.brand,
      product.category,
      product.price,
      product.description,
      product.image_url,
      product.sizes,
      product.stock
    );
  });

  console.log('✓ Produits de démonstration insérés');
}

module.exports = db;
