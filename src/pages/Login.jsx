import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import google from '../logo/google.png';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';


function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);  
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get redirect path from location state
  const redirectTo = location.state?.redirectTo || '/';
  const redirectMessage = location.state?.message;

  // Check for Google OAuth errors in URL params
  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const googleError = urlParams.get('error');
    
    if (googleError === 'google_auth_failed') {
      setError('Google authentication failed. Please try again.');
    } else if (googleError === 'google_login_failed') {
      setError('Google login failed. Please try again.');
    }
  }, [location.search]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await axios.post('http://localhost:8080/api/user/login', {
        email: formData.email,
        password: formData.password
      });
      
      // Store user email in localStorage for auto-filling checkout
      localStorage.setItem('userEmail', formData.email);
      localStorage.setItem('userData', JSON.stringify(response.data.user));
      
      // Dispatch custom login event to update navbar
      window.dispatchEvent(new CustomEvent('userLogin'));
      
      setSuccess('Login successful! Redirecting...');
      console.log('Login successful:', response.data);
      
      setTimeout(() => {
        navigate(redirectTo); // Redirect to intended page or home
      }, 1500);
    } catch (err) {
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else if (err.response?.status === 404) {
        setError('User not found');
      } else if (err.response?.status === 401) {
        setError('Invalid password');
      } else {
        setError('Failed to login. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };
  // Google Login/Register Handler - Simple redirect approach
  const handleGoogleLogin = () => {
    setGoogleLoading(true);
    setError('');
    setSuccess('');
    
    // Redirect to Google OAuth
    const googleAuthUrl = 'https://accounts.google.com/o/oauth2/v2/auth?' +
      new URLSearchParams({
        client_id: '313269334884-vgng1r9qgsu33d3qq8bmdk87fqtulfu2.apps.googleusercontent.com',
        redirect_uri: 'http://localhost:3000/google-callback',
        response_type: 'code',
        scope: 'email profile',
        prompt: 'select_account'
      }).toString();

    // Redirect the entire page to Google OAuth
    window.location.href = googleAuthUrl;
  };
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <section className="w-full max-w-md rounded-lg bg-white p-6 shadow">
        <h1 className="text-3xl font-bold text-slate-900">Login</h1>
        
        {/* Redirect Message */}
        {redirectMessage && (
          <div className="mt-4 p-3 bg-blue-100 border border-blue-400 text-blue-700 rounded-md">
            {redirectMessage}
          </div>
        )}
        
        {/* Error Message */}
        {error && (
          <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md">
            {error}
          </div>
        )}
        
        {/* Success Message */}
        {success && (
          <div className="mt-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded-md">
            {success}
          </div>
        )}
        
        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-slate-700">Email</label>
            <input type="email" className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="you@company.com" name="email" value={formData.email} onChange={handleInputChange} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Password</label>
            <input type="password" className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="••••••••" name="password" value={formData.password} onChange={handleInputChange} required />
          </div>
          <button 
            type="submit" 
            className="w-full rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed" 
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Sign in'}
          </button>
        </form>
        <div>
          <p className="mt-3 text-center text-sm text-slate-600 mb-2">or</p>
            <button 
              type="button"
              onClick={handleGoogleLogin}
              disabled={googleLoading || loading}
              className="w-full flex items-center justify-center gap-3 mt-3 hover:bg-gray-100 p-2 rounded-md border border-gray-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <img src={google} alt="Google" className="w-8 h-8" />
              <span className="text-sm text-slate-600">
                {googleLoading ? 'Signing in with Google...' : 'Sign in with Google'}
              </span>
            </button>
        </div>
        <p className="mt-3 text-center text-sm text-slate-600">
          No account? <Link to="/create-account" className="font-medium text-blue-600 hover:underline">Create one</Link>
        </p>
      </section>
    </div>
  );
}

export default Login;


