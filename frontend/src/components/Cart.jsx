import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../CartContext';

function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Votre Panier</h1>
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <p className="text-gray-500 text-lg mb-6">Votre panier est vide</p>
          <Link
            to="/"
            className="bg-accent text-white px-6 py-3 rounded-lg hover:bg-red-700 transition inline-block"
          >
            Découvrir nos produits
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Votre Panier</h1>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {/* Cart Items */}
        <div className="divide-y divide-gray-200">
          {cart.map((item, index) => (
            <div key={`${item.product_id}-${item.size}`} className="p-6">
              <div className="flex items-center space-x-4">
                {/* Image */}
                <img
                  src={item.image_url}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-lg"
                />

                {/* Details */}
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
                  <p className="text-sm text-gray-500">{item.brand}</p>
                  <p className="text-sm text-gray-600">Taille: {item.size}</p>
                  <p className="text-lg font-bold text-accent mt-2">{item.price.toFixed(2)}€</p>
                </div>

                {/* Quantity */}
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => updateQuantity(item.product_id, item.size, item.quantity - 1)}
                    className="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300 transition font-bold"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-semibold">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.product_id, item.size, item.quantity + 1)}
                    className="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300 transition font-bold"
                  >
                    +
                  </button>
                </div>

                {/* Remove */}
                <button
                  onClick={() => removeFromCart(item.product_id, item.size)}
                  className="text-red-500 hover:text-red-700 transition"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>

              {/* Item Total */}
              <div className="mt-4 text-right">
                <p className="text-lg font-semibold text-gray-800">
                  Sous-total: {(item.price * item.quantity).toFixed(2)}€
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Cart Summary */}
        <div className="bg-gray-50 p-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg text-gray-600">Sous-total</span>
            <span className="text-2xl font-bold text-gray-800">{cartTotal.toFixed(2)}€</span>
          </div>
          <p className="text-sm text-gray-500 mb-6">Livraison et taxes calculées à l'étape suivante</p>
          <Link
            to="/checkout"
            className="block w-full bg-accent text-white py-3 px-6 rounded-lg hover:bg-red-700 transition font-semibold text-center"
          >
            Passer la commande
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Cart;
