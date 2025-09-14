import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Cart() {
  const [cart, setCart] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load cart data from localStorage
  useEffect(() => {
    const loadCart = () => {
      try {
        const savedCart = localStorage.getItem('bricksCart');
        if (savedCart) {
          const parsedCart = JSON.parse(savedCart);
          setCart(parsedCart);
          console.log('Cart page: Loaded cart from localStorage:', parsedCart);
        } else {
          console.log('Cart page: No cart data found in localStorage');
          setCart([]);
        }
      } catch (error) {
        console.error('Cart page: Error parsing cart from localStorage:', error);
        localStorage.removeItem('bricksCart');
        setCart([]);
      }
      setIsLoading(false);
    };

    loadCart();
  }, []);

  // Save cart to localStorage whenever cart changes
  useEffect(() => {
    if (cart.length > 0) {
      localStorage.setItem('bricksCart', JSON.stringify(cart));
      console.log('Cart page: Saved cart to localStorage:', cart);
    }
  }, [cart]);

  // Remove item from cart
  const removeFromCart = (id) => {
    const newCart = cart.filter(item => item.id !== id);
    setCart(newCart);
    localStorage.setItem('bricksCart', JSON.stringify(newCart));
  };

  // Update quantity
  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 100) return; // Minimum quantity
    const newCart = cart.map(item => 
      item.id === id 
        ? { ...item, quantity: newQuantity, price: (item.basePrice * (item.price / item.quantity / item.basePrice)) * newQuantity }
        : item
    );
    setCart(newCart);
    localStorage.setItem('bricksCart', JSON.stringify(newCart));
  };

  // Calculate totals
  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const tax = subtotal * 0.18; // 18% GST
  const shipping = subtotal > 5000 ? 0 : 500; // Free shipping above ₹5000
  const total = subtotal + tax + shipping;

  // Clear cart
  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('bricksCart');
  };

  // Debug function to check localStorage
  const debugLocalStorage = () => {
    console.log('Current localStorage bricksCart:', localStorage.getItem('bricksCart'));
    console.log('Current cart state:', cart);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading your cart...</p>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-6">🛒</div>
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Your Cart is Empty</h1>
        <p className="text-slate-600 mb-8 max-w-md mx-auto">
          Looks like you haven't added any bricks to your cart yet. Start building your project by exploring our products.
        </p>
        
        {/* Debug section */}
        <div className="mb-8 p-4 bg-gray-100 rounded-lg max-w-md mx-auto">
          <h3 className="font-semibold text-slate-900 mb-2">Debug Info:</h3>
          <button 
            onClick={debugLocalStorage}
            className="text-sm text-blue-600 hover:text-blue-800 mb-2 block"
          >
            Check Console for Debug Info
          </button>
          <p className="text-xs text-slate-600">
            localStorage: {localStorage.getItem('bricksCart') ? 'Has data' : 'Empty'}<br/>
            Cart state: {cart.length} items
          </p>
        </div>
        
        <Link 
          to="/product" 
          className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Shopping Cart</h1>
        <p className="text-slate-600">
          Review your selected bricks and proceed to checkout
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-slate-900">
                  Cart Items ({cart.length})
                </h2>
                <button
                  onClick={clearCart}
                  className="text-red-600 hover:text-red-800 text-sm font-medium"
                >
                  Clear Cart
                </button>
              </div>
            </div>

            <div className="divide-y divide-gray-200">
              {cart.map((item) => (
                <div key={item.id} className="p-6">
                  <div className="flex items-start space-x-4">
                    {/* Item Image */}
                    <div className="flex-shrink-0">
                      <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
                        {typeof item.image === 'string' && (item.image.startsWith('http://') || item.image.startsWith('https://') || item.image.startsWith('data:image')) ? (
                          <img src={item.image} alt={item.type} className="h-12 w-12 object-contain" />
                        ) : (
                          <span className="text-3xl">{item.image}</span>
                        )}
                      </div>
                    </div>

                    {/* Item Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-lg font-semibold text-slate-900 mb-1">
                            {item.type}
                          </h3>
                          <p className="text-slate-600 text-sm mb-2">
                            Size: {item.size} - {item.dimensions}
                          </p>
                          <div className="flex items-center space-x-4 text-sm text-slate-500">
                            <span>Area: {item.area} m²</span>
                            <span>Weight: {item.weight} kg</span>
                          </div>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-500 hover:text-red-700 p-1"
                        >
                          ✕
                        </button>
                      </div>

                      {/* Quantity and Price */}
                      <div className="flex justify-between items-center mt-4">
                        <div className="flex items-center space-x-3">
                          <label className="text-sm font-medium text-slate-700">Quantity:</label>
                          <div className="flex items-center border border-gray-300 rounded-md">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 100)}
                              className="px-3 py-1 text-gray-600 hover:text-gray-800 hover:bg-gray-100"
                              disabled={item.quantity <= 100}
                            >
                              -
                            </button>
                            <input
                              type="number"
                              value={item.quantity}
                              onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 100)}
                              className="w-20 text-center border-0 focus:ring-0 text-sm"
                              min="100"
                              step="100"
                            />
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 100)}
                              className="px-3 py-1 text-gray-600 hover:text-gray-800 hover:bg-gray-100"
                            >
                              +
                            </button>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-slate-500">
                            ₹{item.basePrice} per piece
                          </p>
                          <p className="text-xl font-bold text-slate-900">
                            ₹{item.price.toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
            <h2 className="text-xl font-semibold text-slate-900 mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal ({cart.reduce((sum, item) => sum + item.quantity, 0).toLocaleString()} items)</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>GST (18%)</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Shipping</span>
                <span className={shipping === 0 ? 'text-green-600' : ''}>
                  {shipping === 0 ? 'Free' : `₹${shipping.toFixed(2)}`}
                </span>
              </div>
              
              {shipping > 0 && (
                <div className="text-sm text-green-600 bg-green-50 p-3 rounded-lg">
                  🚚 Add ₹{(5000 - subtotal).toFixed(2)} more for free shipping!
                </div>
              )}
            </div>

            <div className="border-t pt-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold text-slate-900">Total</span>
                <span className="text-2xl font-bold text-blue-600">₹{total.toFixed(2)}</span>
              </div>
            </div>

            <div className="space-y-3">
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              <Link to="/checkout" className="text-white" > 
               🚀 Proceed to Checkout
              </Link>
              </button>
              <Link 
                to="/product"
                className="block w-full text-center border-2 border-blue-600 text-blue-600 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
              >
                Continue Shopping
              </Link>
            </div>

            {/* Additional Info */}
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="font-semibold text-slate-900 mb-2">Order Benefits</h3>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>✅ Free delivery above ₹5000</li>
                <li>✅ Quality guarantee</li>
                <li>✅ 30-day return policy</li>
                <li>✅ Expert support</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products Suggestion */}
      <div className="bg-gray-50 rounded-lg p-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">
          You Might Also Like
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg p-4 text-center hover:shadow-md transition-shadow cursor-pointer">
            <div className="text-4xl mb-2">🔥</div>
            <h3 className="font-semibold text-slate-900 mb-1">Fire Bricks</h3>
            <p className="text-sm text-slate-600 mb-2">High-temperature resistance</p>
            <Link to="/product" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
              View Details →
            </Link>
          </div>
          <div className="bg-white rounded-lg p-4 text-center hover:shadow-md transition-shadow cursor-pointer">
            <div className="text-4xl mb-2">🌱</div>
            <h3 className="font-semibold text-slate-900 mb-1">Eco Bricks</h3>
            <p className="text-sm text-slate-600 mb-2">Sustainable building materials</p>
            <Link to="/product" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
              View Details →
            </Link>
          </div>
          <div className="bg-white rounded-lg p-4 text-center hover:shadow-md transition-shadow cursor-pointer">
            <div className="text-4xl mb-2">✨</div>
            <h3 className="font-semibold text-slate-900 mb-1">Facing Bricks</h3>
            <p className="text-sm text-slate-600 mb-2">Premium aesthetic quality</p>
            <Link to="/product" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
              View Details →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
