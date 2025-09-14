import React, { useState, useEffect } from "react";
// Redirect to /admin-login if not logged in as admin
import { useNavigate } from "react-router-dom";
import axios from "axios";




function Admin() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [bricks, setBricks] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [loadingBricks, setLoadingBricks] = useState(false);
  const [error, setError] = useState('');
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalUsers: 0,
    totalRevenue: 0
  });
  const navigate = useNavigate();
  useAdminAuth();
  function useAdminAuth() {
    const navigate = useNavigate();
    useEffect(() => {
      const isAdmin = localStorage.getItem("isAdmin");
      if (isAdmin !== "true") {
        navigate("/admin-login", { replace: true });
      }
    }, [navigate]);
  }
  // Fetch real data from backend
  const fetchOrders = async () => {
    setLoadingOrders(true);
    setError('');
    try {
      const response = await axios.get('http://localhost:8080/api/user/getAllOrders');
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setError('Failed to fetch orders');
    } finally {
      setLoadingOrders(false);
    }
  };

  const fetchUsers = async () => {
    setLoadingUsers(true);
    setError('');
    try {
      const response = await axios.get('http://localhost:8080/api/user/fetch');
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
      setError('Failed to fetch users');
    } finally {
      setLoadingUsers(false);
    }
  };

  const fetchBricks = async () => {
    setLoadingBricks(true);
    setError('');
    try {
      const response = await axios.get('http://localhost:8080/api/bricks');
      setBricks(response.data);
    } catch (error) {
      console.error('Error fetching bricks:', error);
      setError('Failed to fetch bricks');
    } finally {
      setLoadingBricks(false);
    }
  };

  const [brickForm, setBrickForm] = useState({
    _id: null,
    name: '',
    basePrice: '',
    description: '',
    colorsInput: '',
    image: '🧱',
    isActive: true,
  });

  const resetBrickForm = () => {
    setBrickForm({ _id: null, name: '', basePrice: '', description: '', colorsInput: '', image: '🧱', isActive: true });
  };

  const submitBrick = async (e) => {
    e?.preventDefault?.();
    const payload = {
      name: brickForm.name,
      basePrice: Number(brickForm.basePrice),
      description: brickForm.description,
      colors: brickForm.colorsInput
        ? brickForm.colorsInput.split(',').map((c) => c.trim()).filter(Boolean)
        : [],
      image: brickForm.image || '🧱',
      isActive: Boolean(brickForm.isActive),
    };
    try {
      if (brickForm._id) {
        await axios.put(`http://localhost:8080/api/bricks/${brickForm._id}`, payload);
      } else {
        await axios.post('http://localhost:8080/api/bricks', payload);
      }
      resetBrickForm();
      fetchBricks();
    } catch (error) {
      console.error('Error saving brick:', error);
      setError('Failed to save brick');
    }
  };

  const editBrick = (b) => {
    setBrickForm({
      _id: b._id,
      name: b.name || '',
      basePrice: b.basePrice || '',
      description: b.description || '',
      colorsInput: Array.isArray(b.colors) ? b.colors.join(', ') : '',
      image: b.image || '🧱',
      isActive: b.isActive ?? true,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteBrick = async (id) => {
    if (!window.confirm('Delete this brick?')) return;
    try {
      await axios.delete(`http://localhost:8080/api/bricks/${id}`);
      fetchBricks();
    } catch (error) {
      console.error('Error deleting brick:', error);
      setError('Failed to delete brick');
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      await axios.put(`http://localhost:8080/api/user/updateUserOrderStatus/${orderId}`, {
        status: newStatus
      });
      // Refresh orders after update
      fetchOrders();
    } catch (error) {
      console.error('Error updating order status:', error);
      setError('Failed to update order status');
    }
  };

  const calculateStats = () => {
    const totalOrders = orders.length;
    const totalUsers = users.length;
    const totalRevenue = orders.reduce((sum, order) => sum + (order.totalAmount || 0), 0);
    
    setStats({
      totalOrders,
      totalUsers,
      totalRevenue
    });
  };

  useEffect(() => {
    if (activeTab === "orders") {
      fetchOrders();
    }
    if (activeTab === "users") {
      fetchUsers();
    }
    if (activeTab === "bricks") {
      fetchBricks();
    }
    if (activeTab === "dashboard") {
      // Fetch both orders and users for dashboard stats
      fetchOrders();
      fetchUsers();
    }
  }, [activeTab]);

  // Update stats when orders or users change
  useEffect(() => {
    calculateStats();
  }, [orders, users]);

  // Function to delete a user by id

  const deleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      await axios.delete(`http://localhost:8080/api/user/delete/${id}`);
      // Remove the deleted user from the users state
      setUsers((prevUsers) => prevUsers.filter((user) => user._id !== id));
    } catch (error) {
      console.error('Error deleting user:', error);
      setError('Failed to delete user');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Header - Fixed at top */}
      <header className="bg-blue-700 text-white px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between sticky top-0 z-50">
        <h1 className="text-lg sm:text-2xl font-bold">Admin Panel</h1>
        <span className="text-xs sm:text-sm hidden sm:block">Bhoodevi</span>
        <button 
          className="bg-blue-600 text-white px-3 py-1.5 sm:py-2 rounded-md font-semibold hover:bg-blue-700 transition text-sm sm:text-base" 
          onClick={() => {
            localStorage.removeItem("isAdmin");
            navigate("/admin-login", { replace: true });
          }}
        >
          Logout
        </button>
      </header>
      
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar - Responsive */}
        <aside className="w-48 sm:w-56 lg:w-64 bg-white border-r p-4 sm:p-6 space-y-2 sm:space-y-4 flex-shrink-0">
          <button
            className={`block w-full text-left px-3 py-2 rounded-md font-medium text-sm sm:text-base transition-colors ${
              activeTab === "dashboard"
                ? "bg-blue-100 text-blue-700"
                : "hover:bg-slate-100"
            }`}
            onClick={() => setActiveTab("dashboard")}
          >
            📊 Dashboard
          </button>
          <button
            className={`block w-full text-left px-3 py-2 rounded-md font-medium text-sm sm:text-base transition-colors ${
              activeTab === "orders"
                ? "bg-blue-100 text-blue-700"
                : "hover:bg-slate-100"
            }`}
            onClick={() => setActiveTab("orders")}
          >
            📦 Orders
          </button>
          <button
            className={`block w-full text-left px-3 py-2 rounded-md font-medium text-sm sm:text-base transition-colors ${
              activeTab === "users"
                ? "bg-blue-100 text-blue-700"
                : "hover:bg-slate-100"
            }`}
            onClick={() => setActiveTab("users")}
          >
            👥 Users
          </button>
          <button
            className={`block w-full text-left px-3 py-2 rounded-md font-medium text-sm sm:text-base transition-colors ${
              activeTab === "bricks"
                ? "bg-blue-100 text-blue-700"
                : "hover:bg-slate-100"
            }`}
            onClick={() => setActiveTab("bricks")}
          >
            🧱 Bricks
          </button>
        </aside>
        
        {/* Main Content - Scrollable */}
        <main className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
          {activeTab === "dashboard" && (
            <div className="h-full">
              <h2 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">Dashboard Overview</h2>
              {error && (
                <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md text-sm">
                  {error}
                </div>
              )}
              
              {/* Stats Grid - Responsive */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
                <div className="bg-white rounded-lg shadow p-4 sm:p-6">
                  <div className="text-2xl sm:text-3xl font-bold text-blue-700">{stats.totalOrders}</div>
                  <div className="text-slate-600 mt-1 sm:mt-2 text-sm sm:text-base">Total Orders</div>
                </div>
                <div className="bg-white rounded-lg shadow p-4 sm:p-6">
                  <div className="text-2xl sm:text-3xl font-bold text-blue-700">{stats.totalUsers}</div>
                  <div className="text-slate-600 mt-1 sm:mt-2 text-sm sm:text-base">Total Users</div>
                </div>
                <div className="bg-white rounded-lg shadow p-4 sm:p-6 sm:col-span-2 lg:col-span-1">
                  <div className="text-2xl sm:text-3xl font-bold text-blue-700">₹{stats.totalRevenue.toLocaleString()}</div>
                  <div className="text-slate-600 mt-1 sm:mt-2 text-sm sm:text-base">Total Revenue</div>
                </div>
              </div>
              
              {/* Recent Orders Summary - Responsive */}
              <div className="bg-white rounded-lg shadow p-4 sm:p-6">
                <h3 className="text-base sm:text-lg font-semibold mb-4">Recent Orders</h3>
                {orders.length > 0 ? (
                  <div className="space-y-2 sm:space-y-3">
                    {orders.slice(0, 5).map((order) => (
                      <div key={order._id} className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 sm:gap-0">
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-sm sm:text-base truncate">
                              Order #{order._id.slice(-8).toUpperCase()}
                            </div>
                            <div className="text-gray-600 text-xs sm:text-sm truncate">
                              {order.fullName}
                            </div>
                            <div className="text-xs text-gray-500 mt-1">
                              📍 {order.city}, {order.district}
                            </div>
                          </div>
                          <div className="flex justify-between sm:block sm:text-right">
                            <div className="font-semibold text-sm sm:text-base">₹{order.totalAmount.toFixed(2)}</div>
                            <div className={`text-xs sm:text-sm px-2 py-1 rounded-full ${
                              order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                              order.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                              order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {order.status}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm sm:text-base">No orders yet</p>
                )}
              </div>
            </div>
          )}
          {activeTab === "orders" && (
            <div className="h-full">
              <h2 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">Orders</h2>
              {error && (
                <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md text-sm">
                  {error}
                </div>
              )}
              {loadingOrders ? (
                <div className="flex justify-center items-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                  <span className="ml-2 text-sm sm:text-base">Loading orders...</span>
                </div>
              ) : (
                <div className="bg-white rounded-lg shadow overflow-hidden h-full">
                  {/* Mobile Card View */}
                  <div className="block sm:hidden">
                    {orders.length > 0 ? (
                      <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
                        {orders.map((order) => (
                          <div key={order._id} className="p-4">
                            <div className="flex justify-between items-start mb-2">
                              <div className="flex-1 min-w-0">
                                <div className="text-sm font-medium text-gray-900 truncate">
                                  Order #{order._id.slice(-8).toUpperCase()}
                                </div>
                                <div className="text-xs text-gray-500 truncate">{order.fullName}</div>
                                <div className="text-xs text-gray-500 truncate">{order.userEmail}</div>
                              </div>
                              <div className="text-right ml-2">
                                <div className="text-sm font-semibold text-gray-900">₹{order.totalAmount.toFixed(2)}</div>
                                <div className="text-xs text-gray-500">{order.totalItems} items</div>
                              </div>
                            </div>
                            
                            {/* Delivery Address */}
                            <div className="mb-2 p-2 bg-gray-50 rounded-md">
                              <div className="text-xs font-medium text-gray-700 mb-1">Delivery Address:</div>
                              <div className="text-xs text-gray-600">
                                <div>{order.address}</div>
                                <div>{order.city}, {order.district}</div>
                                <div>{order.state} - {order.pincode}</div>
                              </div>
                            </div>
                            {/* Order Items */}
                            {Array.isArray(order.items) && order.items.length > 0 && (
                              <div className="mb-2 p-2 bg-gray-50 rounded-md">
                                <div className="text-xs font-medium text-gray-700 mb-1">Order Items:</div>
                                <div className="space-y-1">
                                  {order.items.map((it, idx) => (
                                    <div key={idx} className="text-xs text-gray-700">
                                      <span className="font-medium">{it.type}</span>{' '}
                                      <span className="text-gray-500">— {it.size} - {it.dimensions}</span>{' '}
                                      <span className="text-gray-600">Qty: {Number(it.quantity).toLocaleString()}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                            <div className="flex justify-between items-center mt-2">
                              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                order.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                                order.status === 'processing' ? 'bg-purple-100 text-purple-800' :
                                order.status === 'shipped' ? 'bg-indigo-100 text-indigo-800' :
                                order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                                order.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                                'bg-gray-100 text-gray-800'
                              }`}>
                                {order.status}
                              </span>
                              <div className="text-xs text-gray-500">
                                {new Date(order.createdAt).toLocaleDateString()}
                              </div>
                            </div>
                            <div className="mt-2">
                              <select
                                value={order.status}
                                onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                                className="w-full border border-gray-300 rounded-md px-2 py-1 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                              >
                                <option value="pending">Pending</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="processing">Processing</option>
                                <option value="shipped">Shipped</option>
                                <option value="delivered">Delivered</option>
                                <option value="cancelled">Cancelled</option>
                              </select>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-8 text-center text-gray-500">
                        <p className="text-sm">No orders found</p>
                      </div>
                    )}
                  </div>

                  {/* Desktop Table View */}
                  <div className="hidden sm:block overflow-x-auto h-full">
                    <table className="min-w-full">
                      <thead className="bg-gray-50 sticky top-0">
                        <tr>
                          <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                          <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                          <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Delivery Address</th>
                          <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Items</th>
                          <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                          <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                          <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                          <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {orders.length > 0 ? (
                          orders.map((order) => (
                            <tr key={order._id} className="hover:bg-gray-50">
                              <td className="px-3 lg:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                #{order._id.slice(-8).toUpperCase()}
                              </td>
                              <td className="px-3 lg:px-6 py-4 whitespace-nowrap">
                                <div className="text-sm font-medium text-gray-900">{order.fullName}</div>
                                <div className="text-sm text-gray-500">{order.phone}</div>
                                <div className="text-sm text-gray-500">{order.userEmail}</div>
                              </td>
                              <td className="px-3 lg:px-6 py-4 whitespace-nowrap">
                                <div className="text-sm text-gray-900 max-w-xs">
                                  <div className="font-medium">{order.address}</div>
                                  <div className="text-gray-500">{order.city}, {order.district}</div>
                                  <div className="text-gray-500">{order.state} - {order.pincode}</div>
                                </div>
                              </td>
                              <td className="px-3 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                {Array.isArray(order.items) && order.items.length > 0 ? (
                                  <ul className="list-disc pl-5 space-y-1 max-w-xs">
                                    {order.items.map((it, idx) => (
                                      <li key={idx} className="">
                                        <li className="font-medium">{it.type}</li>{' '}
                                        <li className="text-gray-500">— {it.size} - {it.dimensions}</li>{' '}
                                        <li className="text-gray-600">Qty: {Number(it.quantity).toLocaleString()}</li>
                                      </li>
                                    ))}
                                  </ul>
                                ) : (
                                  <span>{order.totalItems} items</span>
                                )}
                              </td>
                              <td className="px-3 lg:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                ₹{order.totalAmount.toFixed(2)}
                              </td>
                              <td className="px-3 lg:px-6 py-4 whitespace-nowrap">
                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                  order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                  order.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                                  order.status === 'processing' ? 'bg-purple-100 text-purple-800' :
                                  order.status === 'shipped' ? 'bg-indigo-100 text-indigo-800' :
                                  order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                                  order.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                                  'bg-gray-100 text-gray-800'
                                }`}>
                                  {order.status}
                                </span>
                              </td>
                              <td className="px-3 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {new Date(order.createdAt).toLocaleDateString()}
                              </td>
                              <td className="px-3 lg:px-6 py-4 whitespace-nowrap text-sm font-medium">
                                <select
                                  value={order.status}
                                  onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                                  className="border border-gray-300 rounded-md px-2 py-1 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                  <option value="pending">Pending</option>
                                  <option value="confirmed">Confirmed</option>
                                  <option value="processing">Processing</option>
                                  <option value="shipped">Shipped</option>
                                  <option value="delivered">Delivered</option>
                                  <option value="cancelled">Cancelled</option>
                                </select>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="8" className="px-6 py-8 text-center text-gray-500">
                              No orders found
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}
          {activeTab === "users" && (
            <div className="h-full">
              <h2 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">Users</h2>
              {error && (
                <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md text-sm">
                  {error}
                </div>
              )}
              {loadingUsers ? (
                <div className="flex justify-center items-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                  <span className="ml-2 text-sm sm:text-base">Loading users...</span>
                </div>
              ) : (
                <div className="bg-white rounded-lg shadow overflow-hidden h-full">
                  {/* Mobile Card View */}
                  <div className="block sm:hidden">
                    {users.length > 0 ? (
                      <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
                        {users.map((user) => (
                          <div key={user._id} className="p-4">
                            <div className="flex justify-between items-start mb-2">
                              <div className="flex-1 min-w-0">
                                <div className="text-sm font-medium text-gray-900 truncate">
                                  {user.name}
                                </div>
                                <div className="text-xs text-gray-500 truncate">{user.email}</div>
                                <div className="text-xs text-gray-500">{user.phone || 'N/A'}</div>
                              </div>
                              <div className="text-right ml-2">
                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                  user.accountType === 'individual' ? 'bg-blue-100 text-blue-800' :
                                  user.accountType === 'company' ? 'bg-green-100 text-green-800' :
                                  'bg-gray-100 text-gray-800'
                                }`}>
                                  {user.accountType}
                                </span>
                              </div>
                            </div>
                            {user.accountType === 'company' && (
                              <div className="mb-2">
                                <div className="text-xs font-medium text-gray-700">{user.companyName}</div>
                                <div className="text-xs text-gray-500">{user.companyLocation}</div>
                              </div>
                            )}
                            <div className="flex justify-between items-center mt-2">
                              <div className="text-xs text-gray-500">
                                Joined: {new Date(user.createdAt).toLocaleDateString()}
                              </div>
                              <button 
                                onClick={() => deleteUser(user._id)} 
                                className="text-red-500 hover:text-red-700 text-xs px-2 py-1 rounded border border-red-300 hover:bg-red-50"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-8 text-center text-gray-500">
                        <p className="text-sm">No users found</p>
                      </div>
                    )}
                  </div>

                  {/* Desktop Table View */}
                  <div className="hidden sm:block overflow-x-auto h-full">
                    <table className="min-w-full">
                      <thead className="bg-gray-50 sticky top-0">
                        <tr>
                          <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User ID</th>
                          <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                          <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                          <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
                          <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Account Type</th>
                          <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Company</th>
                          <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Joined</th>
                          <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {users.length > 0 ? (
                          users.map((user) => (
                            <tr key={user._id} className="hover:bg-gray-50">
                              <td className="px-3 lg:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                #{user._id.slice(-8).toUpperCase()}
                              </td>
                              <td className="px-3 lg:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                {user.name}
                              </td>
                              <td className="px-3 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                {user.email}
                              </td>
                              <td className="px-3 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {user.phone || 'N/A'}
                              </td>
                              <td className="px-3 lg:px-6 py-4 whitespace-nowrap">
                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                  user.accountType === 'individual' ? 'bg-blue-100 text-blue-800' :
                                  user.accountType === 'company' ? 'bg-green-100 text-green-800' :
                                  'bg-gray-100 text-gray-800'
                                }`}>
                                  {user.accountType}
                                </span>
                              </td>
                              <td className="px-3 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {user.accountType === 'company' ? (
                                  <div>
                                    <div className="font-medium">{user.companyName}</div>
                                    <div className="text-xs">{user.companyLocation}</div>
                                  </div>
                                ) : (
                                  'N/A'
                                )}
                              </td>
                              <td className="px-3 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {new Date(user.createdAt).toLocaleDateString()}
                              </td>
                              <td className="px-3 lg:px-6 py-4 whitespace-nowrap text-sm font-medium">
                                <button 
                                  onClick={() => deleteUser(user._id)} 
                                  className="text-red-500 hover:text-red-700 text-xs px-2 py-1 rounded border border-red-300 hover:bg-red-50"
                                >
                                  Delete
                                </button>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="8" className="px-6 py-8 text-center text-gray-500">
                              No users found
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}
          {activeTab === "bricks" && (
            <div className="h-full">
              <h2 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">Bricks</h2>
              {error && (
                <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md text-sm">
                  {error}
                </div>
              )}

              {/* Brick Form */}
              <form onSubmit={submitBrick} className="bg-white rounded-lg shadow p-4 sm:p-6 mb-6">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                    <input
                      type="text"
                      value={brickForm.name}
                      onChange={(e) => setBrickForm({ ...brickForm, name: e.target.value })}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Base Price (₹)</label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={brickForm.basePrice}
                      onChange={(e) => setBrickForm({ ...brickForm, basePrice: e.target.value })}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Image (emoji or URL)</label>
                    <input
                      type="text"
                      value={brickForm.image}
                      onChange={(e) => setBrickForm({ ...brickForm, image: e.target.value })}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                      placeholder="🧱 or https://..."
                    />
                  </div>
                  <div className="sm:col-span-2 lg:col-span-3">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                    <textarea
                      value={brickForm.description}
                      onChange={(e) => setBrickForm({ ...brickForm, description: e.target.value })}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                      rows="2"
                    />
                  </div>
                  <div className="sm:col-span-2 lg:col-span-3">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Colors (comma separated)</label>
                    <input
                      type="text"
                      value={brickForm.colorsInput}
                      onChange={(e) => setBrickForm({ ...brickForm, colorsInput: e.target.value })}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                      placeholder="Red, Brown, Yellow"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Active</label>
                    <select
                      value={brickForm.isActive ? 'true' : 'false'}
                      onChange={(e) => setBrickForm({ ...brickForm, isActive: e.target.value === 'true' })}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                    >
                      <option value="true">Yes</option>
                      <option value="false">No</option>
                    </select>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm">
                    {brickForm._id ? 'Update Brick' : 'Add Brick'}
                  </button>
                  {brickForm._id && (
                    <button type="button" onClick={resetBrickForm} className="border px-4 py-2 rounded-md text-sm">
                      Cancel
                    </button>
                  )}
                </div>
              </form>

              {/* Bricks List */}
              {loadingBricks ? (
                <div className="flex justify-center items-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                  <span className="ml-2 text-sm sm:text-base">Loading bricks...</span>
                </div>
              ) : (
                <div className="bg-white rounded-lg shadow overflow-hidden h-full">
                  <div className="hidden sm:block overflow-x-auto h-full">
                    <table className="min-w-full">
                      <thead className="bg-gray-50 sticky top-0">
                        <tr>
                          <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                          <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                          <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Colors</th>
                          <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Active</th>
                          <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {bricks.length > 0 ? (
                          bricks.map((b) => (
                            <tr key={b._id} className="hover:bg-gray-50">
                              <td className="px-3 lg:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                <span className="mr-2 inline-block align-middle">
                                  {typeof b.image === 'string' && (b.image.startsWith('http://') || b.image.startsWith('https://') || b.image.startsWith('data:image')) ? (
                                    <img src={b.image} alt={b.name} className="inline-block h-6 w-6 object-contain" />
                                  ) : (
                                    b.image || '🧱'
                                  )}
                                </span>
                                <span className="align-middle">{b.name}</span>
                              </td>
                              <td className="px-3 lg:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">₹{Number(b.basePrice).toFixed(2)}</td>
                              <td className="px-3 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-500 max-w-xs">
                                {Array.isArray(b.colors) && b.colors.length > 0 ? b.colors.join(', ') : '—'}
                              </td>
                              <td className="px-3 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {b.isActive ? (
                                  <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">Yes</span>
                                ) : (
                                  <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-800">No</span>
                                )}
                              </td>
                              <td className="px-3 lg:px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                                <button onClick={() => editBrick(b)} className="text-blue-600 hover:text-blue-800">Edit</button>
                                <button onClick={() => deleteBrick(b._id)} className="text-red-600 hover:text-red-800">Delete</button>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="5" className="px-6 py-8 text-center text-gray-500">No bricks found</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}
          {/*add logout button */}
          
        </main>
      </div>
    </div>
  );
}

export default Admin;