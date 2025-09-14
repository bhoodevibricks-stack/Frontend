import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function TestGoogleLogin() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Test function to simulate Google login without OAuth
  const handleTestGoogleLogin = async () => {
    setLoading(true);
    setError('');

    try {
      // Simulate Google user data (for testing only)
      const mockGoogleUser = {
        email: 'test@gmail.com',
        name: 'Test User',
        picture: 'https://via.placeholder.com/150'
      };

      // Send to backend
      const res = await axios.post('http://localhost:8080/api/user/gmailLogin', {
        token: 'test_token',
        email: mockGoogleUser.email,
        name: mockGoogleUser.name,
        picture: mockGoogleUser.picture
      });
      
      // Store user data
      localStorage.setItem('userEmail', res.data.user.email);
      localStorage.setItem('userData', JSON.stringify(res.data.user));
      window.dispatchEvent(new CustomEvent('userLogin'));
      
      // Redirect to home
      navigate('/');
    } catch (error) {
      console.error('Test Google login error:', error);
      setError('Test login failed: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="max-w-md w-full bg-white p-6 rounded-lg shadow">
        <h1 className="text-2xl font-bold text-center mb-6">Test Google Login</h1>
        
        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md">
            {error}
          </div>
        )}

        <button
          onClick={handleTestGoogleLogin}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400"
        >
          {loading ? 'Testing...' : 'Test Google Login (Mock)'}
        </button>

        <p className="text-sm text-gray-600 mt-4 text-center">
          This is a test version that simulates Google login without OAuth.
          <br />
          <a href="/login" className="text-blue-600 hover:underline">Back to real login</a>
        </p>
      </div>
    </div>
  );
}

export default TestGoogleLogin;
