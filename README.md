# 👟 SneakerStore - Site E-commerce de Chaussures

Site e-commerce moderne et complet pour la vente de chaussures en ligne.

## 🏗️ Architecture

- **Frontend**: React 18 + Vite + Tailwind CSS
- **Backend**: Node.js + Express
- **Base de données**: SQLite (better-sqlite3)
- **API REST**: Communication entre frontend et backend

## ✨ Fonctionnalités

### Catalogue de Produits
- Affichage grille responsive des produits
- Filtrage par catégorie (Running, Lifestyle, Basketball, Skate)
- Filtrage par marque (Nike, Adidas, Jordan, Converse, etc.)
- Recherche par nom ou description
- Cartes produits avec image, prix et stock

### Détails Produit
- Page détaillée pour chaque produit
- Sélection de taille
- Choix de quantité
- Affichage du stock en temps réel
- Ajout au panier avec confirmation

### Panier d'Achat
- Gestion du panier avec Context API
- Modification des quantités
- Suppression d'articles
- Calcul automatique du sous-total
- Compteur d'articles dans la navigation

### Système de Commande
- Formulaire de checkout complet
- Validation des informations client
- Création de commande dans la base de données
- Mise à jour automatique du stock
- Confirmation de commande

### Interface Utilisateur
- Design moderne et professionnel
- Navigation sticky avec compteur panier
- Responsive design (mobile, tablette, desktop)
- Animations et transitions fluides
- Palette de couleurs cohérente

## 📦 Base de Données

### Tables
- **products**: Informations sur les chaussures
- **orders**: Commandes clients
- **order_items**: Articles de chaque commande

### Produits de Démonstration
8 produits préchargés avec:
- Nike Air Max 270
- Reebok Classic Leather
- Adidas Ultraboost 22
- Converse Chuck Taylor
- Jordan Retro High
- ASICS Gel-Kayano 29
- Vans Old Skool
- New Balance 574 Classic

## 🚀 Installation et Lancement

### Prérequis
- Node.js (version 14 ou supérieure)
- npm ou yarn

### Étape 1: Installer les dépendances Backend

Ouvrez un terminal et naviguez vers le dossier backend:

```bash
cd shoe-store/backend
npm install
```

### Étape 2: Installer les dépendances Frontend

Ouvrez un **nouveau terminal** et naviguez vers le dossier frontend:

```bash
cd shoe-store/frontend
npm install
```

### Étape 3: Lancer le Backend

Dans le terminal backend:

```bash
npm start
```

Le backend démarrera sur `http://localhost:3001`

### Étape 4: Lancer le Frontend

Dans le terminal frontend:

```bash
npm run dev
```

Le frontend sera accessible sur `http://localhost:3000`

## 📁 Structure du Projet

```
shoe-store/
├── backend/
│   ├── src/
│   │   ├── database.js       # Configuration SQLite + données démo
│   │   └── server.js         # API Express complète
│   ├── data/                 # Base de données SQLite (créée automatiquement)
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Home.jsx              # Page d'accueil avec catalogue
│   │   │   ├── ProductDetail.jsx     # Détails produit
│   │   │   ├── Cart.jsx              # Panier
│   │   │   └── Checkout.jsx          # Formulaire commande
│   │   ├── App.jsx                   # Navigation + Routing
│   │   ├── CartContext.jsx           # Context API pour le panier
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
└── README.md
```

## 🔌 API Endpoints

### Produits
- `GET /api/products` - Liste des produits (avec filtres: category, brand, search)
- `GET /api/products/:id` - Détails d'un produit
- `GET /api/categories` - Liste des catégories
- `GET /api/brands` - Liste des marques

### Commandes
- `POST /api/orders` - Créer une commande
- `GET /api/orders` - Liste de toutes les commandes
- `GET /api/orders/:id` - Détails d'une commande
- `PUT /api/orders/:id/status` - Mettre à jour le statut

## 🎨 Design

L'interface utilise Tailwind CSS avec une palette de couleurs personnalisée:
- **Primary**: Noir (#1a1a1a) - Navigation et footer
- **Accent**: Rouge (#e63946) - Boutons et éléments d'action
- **Secondary**: Blanc cassé (#f1faee) - Arrière-plan

## 🛒 Guide d'Utilisation

1. **Accueil**: Parcourez le catalogue de chaussures
2. **Filtrage**: Utilisez les filtres par catégorie, marque ou recherche
3. **Détails**: Cliquez sur un produit pour voir les détails
4. **Panier**: Sélectionnez taille et quantité, ajoutez au panier
5. **Commande**: Accédez au panier et finalisez votre commande
6. **Confirmation**: Recevez une confirmation après validation

## 🔒 Sécurité

- Validation des entrées côté serveur
- Gestion des erreurs appropriée
- Protection contre les injections SQL (prepared statements)

## 📝 Notes

- La base de données SQLite est créée automatiquement au premier lancement
- Les produits de démonstration sont insérés automatiquement
- Le stock est mis à jour automatiquement après chaque commande
- Les images proviennent d'Unsplash (placeholders de haute qualité)

## 🚀 Développement

Pour le développement avec rechargement automatique:

Backend:
```bash
npm run dev
```

Frontend:
```bash
npm run dev
```

## 📦 Technologies Utilisées

- **React 18**: Bibliothèque UI
- **Vite**: Build tool rapide
- **Tailwind CSS**: Framework CSS utility-first
- **Express**: Framework web Node.js
- **better-sqlite3**: Base de données SQLite synchrone
- **React Router**: Routage client
- **Axios**: Client HTTP
- **Context API**: Gestion d'état du panier

## 🤝 Extensions Possibles

Ce site peut être étendu avec:
- Authentification utilisateur
- Paiement en ligne (Stripe, PayPal)
- Gestion des commandes admin
- Système d'avis clients
- Wishlist / Favoris
- Comparaison de produits
- Newsletter
- Intégration avec un CRM
- Analytics et tracking

## 📄 Licence

Projet éducatif - Usage personnel uniquement.
