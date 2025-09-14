import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';

function GoogleCallback() {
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
      navigate('/login');
    }
  }, [searchParams, navigate]);

  const handleGoogleCallback = async (code) => {
    try {
      console.log('Exchanging code for token...', { code: code.substring(0, 10) + '...' });
      
      // Exchange code for token with Google
      const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          client_id: process.env.GoogleClient,
          client_secret: process.env.client_secret, // ⚠️ REPLACE THIS WITH YOUR ACTUAL SECRET
          code: code,
          grant_type: 'authorization_code',
          redirect_uri: 'http://localhost:3000/google-callback'
        })
      });

      console.log('Token response status:', tokenResponse.status);
      const tokenData = await tokenResponse.json();
      console.log('Token response data:', tokenData);

      if (!tokenResponse.ok) {
        throw new Error(`Token exchange failed: ${tokenData.error_description || tokenData.error || 'Unknown error'}`);
      }

      if (tokenData.access_token) {
        console.log('Successfully got access token');
        
        // Get user info from Google
        const userResponse = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
          headers: {
            'Authorization': `Bearer ${tokenData.access_token}`
          }
        });

        if (!userResponse.ok) {
          throw new Error('Failed to get user info from Google');
        }

        const userData = await userResponse.json();
        console.log('User data from Google:', userData);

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
        throw new Error(`Failed to get access token: ${JSON.stringify(tokenData)}`);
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

export default GoogleCallback;
