import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function CheckOut() {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [orderLoading, setOrderLoading] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState('');
  const [orderError, setOrderError] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    district: '',
    pincode: ''
  });

  // Check authentication on component mount
  useEffect(() => {
    const userEmail = localStorage.getItem('userEmail');
    const userData = localStorage.getItem('userData');
    
    if (!userEmail || !userData) {
      // User is not logged in, redirect to login
      navigate('/login', { 
        state: { 
          message: 'Please login to proceed with checkout',
          redirectTo: '/checkout'
        }
      });
      return;
    }
    
    setIsAuthenticated(true);
  }, [navigate]);

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('bricksCart');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        setCart(parsedCart);
      } catch (error) {
        console.error('Error parsing cart from localStorage:', error);
        setCart([]);
      }
    }
  }, []);

  // Fetch user data and auto-fill form (only when authenticated)
  useEffect(() => {
    if (!isAuthenticated) return;
    
    const fetchUserData = async () => {
      const userEmail = localStorage.getItem('userEmail');
      
      if (userEmail) {
        setLoading(true);
        try {
          const response = await axios.get(`http://localhost:8080/api/user/current?email=${userEmail}`);
          const user = response.data.user;
          setUserData(user);
          
          // Auto-fill form with user data
          setFormData(prev => ({
            ...prev,
            fullName: user.name || '',
            phone: user.phone || '',
            // For company users, you might want to use company location as default address
            address: user.accountType === 'company' ? user.companyLocation || '' : '',
            city: user.accountType === 'company' ? user.companyLocation || '' : ''
          }));
          
          console.log('User data loaded:', user);
        } catch (error) {
          console.error('Error fetching user data:', error);
          // Don't show error to user, just continue with empty form
        } finally {
          setLoading(false);
        }
      }
    };

    fetchUserData();
  }, [isAuthenticated]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const calculateTotal = () => {
    return cart.reduce((sum, item) => sum + item.price, 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setOrderLoading(true);
    setOrderError('');
    setOrderSuccess('');

    try {
      // Prepare order data
      const orderData = {
        // User information
        userId: userData?.id || null,
        userEmail: userData?.email || localStorage.getItem('userEmail') || null,
        
        // Shipping address
        fullName: formData.fullName,
        phone: formData.phone,
        address: formData.address,
        city: formData.city,
        state: 'Karnataka',
        district: formData.district,
        pincode: formData.pincode,
        
        // Order items
        items: cart,
        
        // Order summary
        totalAmount: calculateTotal(),
        totalItems: cart.length,
        totalWeight: cart.reduce((sum, item) => sum + item.weight, 0),
        totalArea: cart.reduce((sum, item) => sum + item.area, 0),
        
        // Order status
        status: 'pending',
        paymentStatus: 'pending',
        paymentMethod: 'cash_on_delivery',
        estimatedDelivery: '3-5 business days'
      };

      console.log('Submitting order:', orderData);

      // Create order via API
      const response = await axios.post('http://localhost:8080/api/user/createOrder', orderData);
      
      setOrderSuccess('Order placed successfully! Thank you for choosing Bhoodevi');
      console.log('Order created:', response.data);
      
      // Clear cart after successful order
      localStorage.removeItem('bricksCart');
      setCart([]);
      
      // Redirect to orders page after 3 seconds
      setTimeout(() => {
        window.location.href = '/my-orders';
      }, 3000);
      
    } catch (error) {
      console.error('Error creating order:', error);
      setOrderError('Failed to place order. Please try again.');
    } finally {
      setOrderLoading(false);
    }
  };

  // Show loading while checking authentication
  if (!isAuthenticated) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Verifying authentication...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <section className="text-center">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Checkout</h1>
        <p className="text-xl text-slate-700 max-w-3xl mx-auto">
          Complete your order and we'll deliver quality bricks to your construction site.
        </p>
      </section>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Order Summary */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Order Summary</h2>
          
          {cart.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500 mb-4">Your cart is empty</p>
              <Link 
                to="/product"
                className="text-blue-600 hover:text-blue-800 font-medium"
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
                      <div>
                        <h3 className="font-semibold text-slate-900">{item.type}</h3>
                        <p className="text-sm text-slate-600">
                          {item.size} - {item.dimensions}
                        </p>
                      </div>
                      <span className="font-semibold text-blue-600">₹{item.price.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm text-slate-600">
                      <span>Quantity: {item.quantity.toLocaleString()}</span>
                      <span>Weight: {item.weight} kg</span>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="border-t pt-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-semibold text-slate-900">Total:</span>
                  <span className="text-2xl font-bold text-blue-600">₹{calculateTotal().toFixed(2)}</span>
                </div>
                <div className="text-sm text-slate-600">
                  <p>• Free delivery within Karnataka</p>
                  <p>• Estimated delivery: 3-5 business days</p>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Shipping Address Form */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-slate-900">Shipping Address</h2>
            {userData && (
              <div className="flex items-center text-sm text-green-600">
                <span className="mr-1">✓</span>
                <span>Auto-filled from your account</span>
              </div>
            )}
          </div>
          
          {loading && (
            <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
              <div className="flex items-center text-blue-700">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
                <span className="text-sm">Loading your information...</span>
              </div>
            </div>
          )}

          {/* Order Success Message */}
          {orderSuccess && (
            <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded-md">
              <div className="flex items-center">
                <span className="mr-2">✅</span>
                <span>{orderSuccess}</span>
              </div>
            </div>
          )}

          {/* Order Error Message */}
          {orderError && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md">
              <div className="flex items-center">
                <span className="mr-2">❌</span>
                <span>{orderError}</span>
              </div>
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-4">
                {/* Full Name */}
                <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                  <input
                    type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                    placeholder="Enter your full name"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
    
                {/* Phone */}
                <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                    placeholder="Enter phone number"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
    
                {/* Street Address */}
                <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Street Address</label>
                  <textarea
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                    placeholder="House No, Street, Area"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows="3"
                    required
                  />
                </div>
    
                {/* City */}
                <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">City</label>
                  <input
                    type="text"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                    placeholder="Enter city"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
    
                {/* State - Fixed Karnataka */}
                <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">State</label>
                  <input
                    type="text"
                    value="Karnataka"
                    readOnly
                className="w-full border border-gray-300 rounded-md px-3 py-2 bg-gray-100 cursor-not-allowed"
                  />
                </div>
    
                {/* District Dropdown */}
                <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">District</label>
                  <select
                name="district"
                value={formData.district}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    <option value="">Select District</option>
                    <option value="Bangalore Urban">Bangalore Urban</option>
                    <option value="Bangalore Rural">Bangalore Rural</option>
                    <option value="Mysuru">Mysuru</option>
                    <option value="Mangaluru">Mangaluru</option>
                    <option value="Hubballi-Dharwad">Hubballi-Dharwad</option>
                    <option value="Belagavi">Belagavi</option>
                    <option value="Shivamogga">Shivamogga</option>
                    <option value="Ballari">Ballari</option>
                    <option value="Davangere">Davangere</option>
                    <option value="Tumakuru">Tumakuru</option>
                <option value="Udupi">Udupi</option>
                <option value="Dakshina Kannada">Dakshina Kannada</option>
                <option value="Uttara Kannada">Uttara Kannada</option>
                <option value="Chikkamagaluru">Chikkamagaluru</option>
                <option value="Hassan">Hassan</option>
                <option value="Mandya">Mandya</option>
                <option value="Chamarajanagar">Chamarajanagar</option>
                <option value="Kodagu">Kodagu</option>
                <option value="Kolar">Kolar</option>
                <option value="Chikkaballapur">Chikkaballapur</option>
                <option value="Ramanagara">Ramanagara</option>
                <option value="Chitradurga">Chitradurga</option>
                <option value="Koppal">Koppal</option>
                <option value="Raichur">Raichur</option>
                <option value="Yadgir">Yadgir</option>
                <option value="Kalaburagi">Kalaburagi</option>
                <option value="Bidar">Bidar</option>
                <option value="Vijayapura">Vijayapura</option>
                <option value="Bagalkot">Bagalkot</option>
                <option value="Gadag">Gadag</option>
                <option value="Haveri">Haveri</option>
                <option value="Dharwad">Dharwad</option>
                <option value="Vijayanagara">Vijayanagara</option>
                  </select>
                </div>
    
                {/* Pincode */}
                <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Pincode</label>
                  <input
                    type="number"
                name="pincode"
                value={formData.pincode}
                onChange={handleInputChange}
                    placeholder="Enter pincode"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
    
            {/* Submit Button */}
                <button
                  type="submit"
              disabled={cart.length === 0 || orderLoading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {orderLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  <span>Placing Order...</span>
                </div>
              ) : cart.length === 0 ? (
                'Cart is Empty'
              ) : (
                `Place Order - ₹${calculateTotal().toFixed(2)}`
              )}
                </button>
              </form>
        </div>
      </div>

      {/* Delivery Information */}
      <section className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Delivery Information</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🚚</span>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Free Delivery</h3>
            <p className="text-slate-600 text-sm">Free delivery across Karnataka for orders above ₹5,000</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">⏰</span>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Quick Delivery</h3>
            <p className="text-slate-600 text-sm">Standard delivery within 3-5 business days</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🛡️</span>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Quality Guarantee</h3>
            <p className="text-slate-600 text-sm">100% quality assured bricks with damage protection</p>
          </div>
        </div>
      </section>
        </div>
      );
}

export default CheckOut;


