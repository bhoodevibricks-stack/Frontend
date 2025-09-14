import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Product() {
  const [selectedBrickType, setSelectedBrickType] = useState('clay');
  const [apiBricks, setApiBricks] = useState([]);
  const [loadingBricks, setLoadingBricks] = useState(false);
  const [selectedSize, setSelectedSize] = useState('standard');
  const [quantity, setQuantity] = useState(1000);
  const [customLength, setCustomLength] = useState(23);
  const [customWidth, setCustomWidth] = useState(11);
  const [customHeight, setCustomHeight] = useState(7);
  const [customUnit, setCustomUnit] = useState('cm');
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  // Load cart from localStorage on component mount
  useEffect(() => {
    const savedCart = localStorage.getItem('bricksCart');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        setCart(parsedCart);
        console.log('Loaded cart from localStorage:', parsedCart);
      } catch (error) {
        console.error('Error parsing cart from localStorage:', error);
        localStorage.removeItem('bricksCart');
        setCart([]);
      }
    }
  }, []);

  // Save cart to localStorage whenever cart changes
  useEffect(() => {
    if (cart.length > 0) {
      localStorage.setItem('bricksCart', JSON.stringify(cart));
      console.log('Saved cart to localStorage:', cart);
    }
  }, [cart]);

  // Default product data (fallback if API not available)
  const brickTypes = {
    clay: {
      name: 'Clay Bricks',
      basePrice: 8.50,
      description: 'Traditional clay bricks with excellent thermal properties and durability',
      colors: ['Red', 'Brown', 'Yellow', 'Dark Red'],
      image: '🧱'
    },
    concrete: {
      name: 'Concrete Bricks',
      basePrice: 7.20,
      description: 'High-strength concrete bricks for load-bearing applications',
      colors: ['Gray', 'Light Gray', 'White'],
      image: '🏗️'
    },
    engineering: {
      name: 'Engineering Bricks',
      basePrice: 12.80,
      description: 'Premium bricks for demanding structural applications',
      colors: ['Blue', 'Dark Blue', 'Black'],
      image: '⭐'
    },
    fire: {
      name: 'Fire Bricks',
      basePrice: 15.50,
      description: 'Refractory bricks for high-temperature applications',
      colors: ['Orange', 'Red', 'Brown'],
      image: '🔥'
    },
    eco: {
      name: 'Eco-Friendly Bricks',
      basePrice: 9.80,
      description: 'Sustainable bricks made from recycled materials',
      colors: ['Green', 'Brown', 'Mixed'],
      image: '🌱'
    },
    facing: {
      name: 'Facing Bricks',
      basePrice: 11.20,
      description: 'Premium aesthetic bricks for visible surfaces',
      colors: ['Red', 'Brown', 'Yellow', 'Gray', 'White'],
      image: '✨'
    },
    ceiling: {
      name: 'Ceiling Bricks',
      basePrice: 13.50,
      description: 'Premium aesthetic bricks for visible surfaces',
      colors: ['Red', 'Brown', 'Yellow', 'Gray', 'White'],
      image: '🪨'
    }
  };

  // Fetch bricks from API and build a map similar to default brickTypes
  useEffect(() => {
    const loadBricks = async () => {
      try {
        setLoadingBricks(true);
        const res = await fetch('http://localhost:8080/api/bricks');
        if (!res.ok) throw new Error('Failed to fetch bricks');
        const data = await res.json();
        setApiBricks(Array.isArray(data) ? data : []);
        // Auto-select first brick from API if present
        if (Array.isArray(data) && data.length > 0) {
          const firstKey = (data[0].name || 'brick').toLowerCase().replace(/\s+/g, '_');
          setSelectedBrickType(firstKey);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoadingBricks(false);
      }
    };
    loadBricks();
  }, []);

  // Prefer API bricks if available
  const brickTypesFromApi = apiBricks.reduce((acc, b) => {
    const key = (b.name || 'brick').toLowerCase().replace(/\s+/g, '_');
    acc[key] = {
      name: b.name,
      basePrice: b.basePrice,
      description: b.description || '',
      colors: Array.isArray(b.colors) ? b.colors : [],
      image: b.image || '🧱'
    };
    return acc;
  }, {});

  const effectiveBrickTypes = Object.keys(brickTypesFromApi).length > 0 ? brickTypesFromApi : brickTypes;

  const isRenderableImage = (val) => {
    if (!val || typeof val !== 'string') return false;
    const v = val.trim();
    return v.startsWith('http://') || v.startsWith('https://') || v.startsWith('data:image');
  };

  // Convert custom dimensions to mm for calculations
  const getCustomDimensionsInMm = () => {
    let multiplier = 1;
    if (customUnit === 'cm') multiplier = 10;
    if (customUnit === 'in') multiplier = 25.4;
    
    return {
      length: customLength * multiplier,
      width: customWidth * multiplier,
      height: customHeight * multiplier
    };
  };

  const brickSizes = {
    standard: { name: 'Standard', length: 230, width: 110, height: 70, multiplier: 1.0 },
    modular: { name: 'Modular', length: 200, width: 100, height: 65, multiplier: 0.9 },
    jumbo: { name: 'Jumbo', length: 290, width: 140, height: 90, multiplier: 1.4 },
    custom: { 
      name: 'Custom', 
      length: getCustomDimensionsInMm().length, 
      width: getCustomDimensionsInMm().width, 
      height: getCustomDimensionsInMm().height, 
      multiplier: 1.2 
    }
  };

  // Calculate price
  const calculatePrice = () => {
    const basePrice = effectiveBrickTypes[selectedBrickType].basePrice;
    const sizeMultiplier = brickSizes[selectedSize].multiplier;
    const totalPrice = basePrice * sizeMultiplier * quantity;
    return totalPrice.toFixed(2);
  };

  // Calculate area coverage
  const calculateArea = () => {
    const brick = brickSizes[selectedSize];
    const brickArea = (brick.length * brick.width) / 1000000; // Convert to m²
    const totalArea = brickArea * quantity;
    return totalArea.toFixed(2);
  };

  // Calculate weight
  const calculateWeight = () => {
    const brick = brickSizes[selectedSize];
    const brickVolume = (brick.length * brick.width * brick.height) / 1000000000; // Convert to m³
    const brickWeight = brickVolume * 1800; // Assuming 1800 kg/m³ density
    const totalWeight = brickWeight * quantity;
    return totalWeight.toFixed(1);
  };

  // Add to cart function
  const addToCart = () => {
    const cartItem = {
      id: Date.now(),
      type: effectiveBrickTypes[selectedBrickType].name,
      size: brickSizes[selectedSize].name,
      dimensions: `${brickSizes[selectedSize].length}×${brickSizes[selectedSize].width}×${brickSizes[selectedSize].height} mm`,
      quantity: quantity,
      price: parseFloat(calculatePrice()),
      area: parseFloat(calculateArea()),
      weight: parseFloat(calculateWeight()),
      image: effectiveBrickTypes[selectedBrickType].image,
      basePrice: effectiveBrickTypes[selectedBrickType].basePrice
    };
    
    const newCart = [...cart, cartItem];
    setCart(newCart);
    
    // Force save to localStorage immediately
    localStorage.setItem('bricksCart', JSON.stringify(newCart));
    
    console.log('Added item to cart:', cartItem);
    console.log('New cart state:', newCart);
    console.log('localStorage after adding:', localStorage.getItem('bricksCart'));
    
    // Show success message
    const successMessage = document.createElement('div');
    successMessage.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
    successMessage.innerHTML = `
      <div class="flex items-center space-x-2">
        <span>✅</span>
        <span>Item added to cart!</span>
        <button onclick="this.parentElement.parentElement.remove()" class="ml-2 text-white hover:text-gray-200">✕</button>
      </div>
    `;
    document.body.appendChild(successMessage);
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
      if (successMessage.parentElement) {
        successMessage.remove();
      }
    }, 3000);
  };

  // Remove from cart
  const removeFromCart = (id) => {
    const newCart = cart.filter(item => item.id !== id);
    setCart(newCart);
    localStorage.setItem('bricksCart', JSON.stringify(newCart));
  };

  // Calculate cart total
  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="space-y-12">
      {/* Cart Icon */}
      <div className="fixed top-20 right-4 z-50">
        <button
          onClick={() => setShowCart(!showCart)}
          className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-colors"
        >
          🛒 <span className="ml-1 bg-red-500 text-white text-xs rounded-full px-2 py-1">{cart.length}</span>
        </button>
      </div>

      {/* Cart Sidebar */}
      {showCart && (
        <div className="fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-40 overflow-y-auto">
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-slate-900">Shopping Cart</h3>
              <button
                onClick={() => setShowCart(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            
            {cart.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500 mb-4">Your cart is empty</p>
                <Link 
                  to="/product"
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                >
                  Browse Products
                </Link>
              </div>
            ) : (
              <>
                <div className="space-y-4 mb-6">
                  {cart.map((item) => (
                    <div key={item.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-slate-900">{item.type}</h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-500 hover:text-red-700 text-sm"
                        >
                          ✕
                        </button>
                      </div>
                      <p className="text-sm text-slate-600 mb-2">
                        {item.size} - {item.dimensions}
                      </p>
                      <div className="flex justify-between text-sm">
                        <span>Qty: {item.quantity.toLocaleString()}</span>
                        <span className="font-semibold">₹{item.price.toFixed(2)}</span>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="border-t pt-4">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-lg font-semibold">Total:</span>
                    <span className="text-xl font-bold text-blue-600">₹{cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="space-y-2">
                    <Link 
                      to="/cart"
                      className="block w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-center"
                    >
                      View Full Cart
                    </Link>
                    <button 
                      onClick={() => setShowCart(false)}
                      className="w-full border-2 border-blue-600 text-blue-600 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
                    >
                      Continue Shopping
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="text-center">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Our Brick Products</h1>
        <p className="text-xl text-slate-700 max-w-3xl mx-auto">
          Explore our comprehensive range of high-quality bricks. From traditional clay to innovative eco-friendly options, 
          we have the perfect bricks for your project.
        </p>
      </section>

      {/* Product Selection */}
      <section className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Product Configuration</h2>
        
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Brick Type Selection */}
          <div>
            <h3 className="text-xl font-semibold text-slate-900 mb-4">Select Brick Type</h3>
            <div className="grid grid-cols-2 gap-4">
              {Object.entries(effectiveBrickTypes).map(([key, brick]) => (
                <div
                  key={key}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    selectedBrickType === key
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedBrickType(key)}
                >
                  <div className="text-center">
                    <div className="text-3xl mb-2">
                      {isRenderableImage(brick.image) ? (
                        <img src={brick.image} alt={brick.name} className="inline-block h-8 w-8 object-contain" />
                      ) : (
                        brick.image
                      )}
                    </div>
                    <h4 className="font-semibold text-slate-900">{brick.name}</h4>
                    <p className="text-sm text-slate-600 mt-1">₹{brick.basePrice}/piece</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Size and Quantity Selection */}
          <div>
            <h3 className="text-xl font-semibold text-slate-900 mb-4">Size & Quantity</h3>
            
            {/* Size Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-2">Brick Size</label>
              <div className="grid grid-cols-2 gap-3">
                {Object.entries(brickSizes).map(([key, size]) => (
                  <div
                    key={key}
                    className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedSize === key
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedSize(key)}
                  >
                    <div className="text-center">
                      <h4 className="font-semibold text-slate-900">{size.name}</h4>
                      <p className="text-xs text-slate-600">
                        {size.length}×{size.width}×{size.height} mm
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Custom Dimensions */}
            {selectedSize === 'custom' && (
              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-slate-900 mb-3">Custom Dimensions</h4>
                
                {/* Unit Selection */}
                <div className="mb-4">
                  <label className="block text-sm text-slate-600 mb-2">Unit:</label>
                  <div className="flex space-x-4">
                    {['cm', 'in', 'mm'].map((unit) => (
                      <label key={unit} className="flex items-center">
                        <input
                          type="radio"
                          name="unit"
                          value={unit}
                          checked={customUnit === unit}
                          onChange={(e) => setCustomUnit(e.target.value)}
                          className="mr-2"
                        />
                        <span className="text-sm">{unit.toUpperCase()}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Dimension Inputs */}
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs text-slate-600 mb-1">Length</label>
                    <input
                      type="number"
                      value={customLength}
                      onChange={(e) => setCustomLength(Number(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                      min="1"
                      max="50"
                      step="0.1"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-600 mb-1">Width</label>
                    <input
                      type="number"
                      value={customWidth}
                      onChange={(e) => setCustomWidth(Number(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                      min="0.5"
                      max="20"
                      step="0.1"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-600 mb-1">Height</label>
                    <input
                      type="number"
                      value={customHeight}
                      onChange={(e) => setCustomHeight(Number(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                      min="0.4"
                      max="15"
                      step="0.1"
                    />
                  </div>
                </div>

                {/* Converted Dimensions Display */}
                <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <strong>Converted to mm:</strong> {getCustomDimensionsInMm().length.toFixed(1)} × {getCustomDimensionsInMm().width.toFixed(1)} × {getCustomDimensionsInMm().height.toFixed(1)} mm
                  </p>
                </div>
              </div>
            )}

            {/* Quantity Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Quantity (pieces)
              </label>
              <div className="flex items-center space-x-4">
                <input
                  type="range"
                  min="100"
                  max="10000"
                  step="100"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="flex-1"
                />
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-24 px-3 py-2 border border-gray-300 rounded-md text-center"
                  min="100"
                  max="10000"
                />
              </div>
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>100</span>
                <span>1,000</span>
                <span>5,000</span>
                <span>10,000</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Details */}
      <section className="bg-gray-50 rounded-lg p-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Product Details</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Selected Product Info */}
          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="text-center mb-6">
              <div className="text-6xl mb-4">
                {isRenderableImage(effectiveBrickTypes[selectedBrickType].image) ? (
                  <img src={effectiveBrickTypes[selectedBrickType].image} alt={effectiveBrickTypes[selectedBrickType].name} className="inline-block h-16 w-16 object-contain" />
                ) : (
                  effectiveBrickTypes[selectedBrickType].image
                )}
              </div>
              <h3 className="text-3xl font-bold text-slate-900 mb-2">
                {effectiveBrickTypes[selectedBrickType].name}
              </h3>
              <p className="text-slate-600 mb-4">
                {effectiveBrickTypes[selectedBrickType].description}
              </p>
              <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-semibold">
                ₹{effectiveBrickTypes[selectedBrickType].basePrice} per piece
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-semibold text-slate-900">Available Colors:</h4>
              <div className="flex flex-wrap gap-2">
                {effectiveBrickTypes[selectedBrickType].colors.map((color, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                  >
                    {color}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Calculations */}
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Project Summary</h3>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                <span className="font-medium text-slate-700">Total Price:</span>
                <span className="text-2xl font-bold text-blue-600">₹{calculatePrice()}</span>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-slate-900">{quantity.toLocaleString()}</div>
                  <div className="text-sm text-slate-600">Total Bricks</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-slate-900">{calculateArea()}</div>
                  <div className="text-sm text-slate-600">Area (m²)</div>
                </div>
              </div>
              
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-slate-900">{calculateWeight()}</div>
                <div className="text-sm text-slate-600">Total Weight (kg)</div>
              </div>
              
              <div className="p-3 bg-green-50 rounded-lg">
                <h4 className="font-semibold text-green-800 mb-2">Selected Specifications:</h4>
                <div className="text-sm text-green-700 space-y-1">
                  <div>• Type: {effectiveBrickTypes[selectedBrickType].name}</div>
                  <div>• Size: {brickSizes[selectedSize].name} ({brickSizes[selectedSize].length}×{brickSizes[selectedSize].width}×{brickSizes[selectedSize].height} mm)</div>
                  <div>• Quantity: {quantity.toLocaleString()} pieces</div>
                  <div>• Price per piece: ₹{effectiveBrickTypes[selectedBrickType].basePrice}</div>
                </div>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={addToCart}
                className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors text-lg"
              >
                🛒 Add to Cart - ₹{calculatePrice()}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg p-8">
        <h2 className="text-3xl font-bold mb-4">Ready to Order?</h2>
        <p className="text-xl mb-6 opacity-90">
          Get in touch with us to place your order or request a custom quote.
        </p>
        <div className="space-x-4">
          <Link 
            to="/cart"
            className="inline-block bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            View Cart ({cart.length} items)
          </Link>
          <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
            Request Quote
          </button>
        </div>
      </section>
    </div>
  );
}

export default Product;


