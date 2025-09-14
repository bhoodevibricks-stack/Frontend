# Google OAuth Setup Guide

## Prerequisites
1. Google Cloud Console account
2. Your React app running on `http://localhost:3000`
3. Your backend running on `http://localhost:8080`

## Step 1: Create Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API:
   - Go to "APIs & Services" > "Library"
   - Search for "Google+ API" and enable it
4. Go to "APIs & Services" > "Credentials"
5. Click "Create Credentials" > "OAuth 2.0 Client IDs"
6. Choose "Web application"
7. Configure the OAuth consent screen if prompted
8. Add authorized redirect URIs:
   - `http://localhost:3000/google-callback` ⚠️ **IMPORTANT: This must match exactly**
9. Copy your Client ID and Client Secret

## Step 2: Update Your Code

### Update GoogleCallback.jsx
Replace `YOUR_GOOGLE_CLIENT_SECRET` in `src/pages/GoogleCallback.jsx` with your actual client secret:

```javascript
client_secret: 'YOUR_ACTUAL_GOOGLE_CLIENT_SECRET',
```

### Update Login.jsx (if needed)
The client ID in `src/pages/Login.jsx` should match your Google OAuth client ID:

```javascript
client_id: 'YOUR_GOOGLE_CLIENT_ID',
```

## Step 3: Environment Variables (Recommended)

For better security, store your credentials in environment variables:

### Frontend (.env)
```env
REACT_APP_GOOGLE_CLIENT_ID=your_client_id_here
REACT_APP_GOOGLE_CLIENT_SECRET=your_client_secret_here
```

### Backend (.env)
```env
GOOGLE_CLIENT_ID=your_client_id_here
GOOGLE_CLIENT_SECRET=your_client_secret_here
```

## Step 4: Test the Integration

1. Start your backend server: `npm start` (in backend folder)
2. Start your React app: `npm start` (in root folder)
3. Go to `http://localhost:3000/login`
4. Click "Sign in with Google"
5. Complete the OAuth flow
6. You should be redirected back to your app and logged in

## Security Notes

- Never commit your client secret to version control
- Use environment variables for sensitive data
- In production, use HTTPS for all OAuth redirects
- Consider implementing proper error handling and logging

## Troubleshooting

### Common Issues:
1. **"redirect_uri_mismatch"**: Make sure the redirect URI in Google Console matches exactly
2. **"invalid_client"**: Check that your client ID is correct
3. **"access_denied"**: User cancelled the OAuth flow
4. **CORS errors**: Make sure your backend allows requests from `http://localhost:3000`

### Debug Steps:
1. Check browser console for errors
2. Check network tab for failed requests
3. Verify Google OAuth configuration
4. Test with a different Google account

## Production Deployment

When deploying to production:
1. Update redirect URIs to your production domain
2. Use HTTPS for all OAuth flows
3. Store credentials securely (environment variables, secret management)
4. Test thoroughly before going live
