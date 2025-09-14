import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';

function SimpleGoogleLogin() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const code = searchParams.get('code');
    const error = searchParams.get('error');

    if (error) {
      console.error('Google OAuth error:', error);
      navigate('/login?error=google_auth_failed');
      return;
    }

    if (code) {
      handleGoogleCallback(code);
    } else {
      // No code, redirect to login
      navigate('/login');
    }
  }, [searchParams, navigate]);

  const handleGoogleCallback = async (code) => {
    try {
      // Exchange code for token with Google
      const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          client_id: '313269334884-vgng1r9qgsu33d3qq8bmdk87fqtulfu2.apps.googleusercontent.com',
          client_secret: 'YOUR_GOOGLE_CLIENT_SECRET', // Replace with your actual secret
          code: code,
          grant_type: 'authorization_code',
          redirect_uri: 'http://localhost:3000/google-callback'
        })
      });

      const tokenData = await tokenResponse.json();

      if (tokenData.access_token) {
        // Get user info from Google
        const userResponse = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
          headers: {
            'Authorization': `Bearer ${tokenData.access_token}`
          }
        });

        const userData = await userResponse.json();

        // Send to backend
        const res = await axios.post('http://localhost:8080/api/user/gmailLogin', {
          token: tokenData.access_token,
          email: userData.email,
          name: userData.name,
          picture: userData.picture
        });
        
        // Store user data
        localStorage.setItem('userEmail', res.data.user.email);
        localStorage.setItem('userData', JSON.stringify(res.data.user));
        window.dispatchEvent(new CustomEvent('userLogin'));
        
        // Redirect to home or intended page
        navigate('/');
      } else {
        throw new Error('Failed to get access token');
      }
    } catch (error) {
      console.error('Google login error:', error);
      navigate('/login?error=google_login_failed');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Completing Google sign-in...</p>
      </div>
    </div>
  );
}

export default SimpleGoogleLogin;
