# Google OAuth Troubleshooting Guide

## Current Error: "Failed to get access token"

This error occurs during the token exchange step. Here are the most common causes and solutions:

## 🔍 Step 1: Check Your Google Client Secret

**Problem**: The client secret is not set correctly.

**Solution**:
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Navigate to **APIs & Services** > **Credentials**
3. Find your OAuth 2.0 Client ID
4. Copy the **Client Secret**
5. In `src/pages/GoogleCallback.jsx`, replace `YOUR_GOOGLE_CLIENT_SECRET` with your actual secret

```javascript
client_secret: 'your_actual_client_secret_here',
```

## 🔍 Step 2: Verify Redirect URI

**Problem**: Redirect URI mismatch.

**Solution**:
1. In Google Cloud Console, go to your OAuth 2.0 Client ID
2. Make sure **Authorized redirect URIs** includes:
   ```
   http://localhost:3000/google-callback
   ```
3. The URI must match **exactly** (including http vs https, port number, etc.)

## 🔍 Step 3: Check OAuth Consent Screen

**Problem**: OAuth consent screen not configured properly.

**Solution**:
1. Go to **APIs & Services** > **OAuth consent screen**
2. Make sure the app is in **Testing** mode or **Production** mode
3. Add your email to **Test users** if in testing mode
4. Complete all required fields

## 🔍 Step 4: Enable Required APIs

**Problem**: Required Google APIs not enabled.

**Solution**:
1. Go to **APIs & Services** > **Library**
2. Enable these APIs:
   - **Google+ API** (or **Google People API**)
   - **Google OAuth2 API**

## 🧪 Step 5: Test with Mock Data

I've created a test version that bypasses OAuth for testing:

1. Go to `http://localhost:3000/test-google`
2. Click "Test Google Login (Mock)"
3. This will test your backend integration without OAuth

## 🔍 Step 6: Debug with Console Logs

The updated `GoogleCallback.jsx` now includes detailed logging. Check your browser console for:

1. **Code received**: Should show first 10 characters of the authorization code
2. **Token response status**: Should be 200
3. **Token response data**: Should contain `access_token`
4. **User data from Google**: Should contain email, name, etc.

## 🚨 Common Error Messages

### "invalid_client"
- **Cause**: Wrong client ID or client secret
- **Solution**: Double-check your credentials in Google Cloud Console

### "invalid_grant"
- **Cause**: Authorization code expired or already used
- **Solution**: Try the login flow again (codes expire in 10 minutes)

### "redirect_uri_mismatch"
- **Cause**: Redirect URI doesn't match Google Console
- **Solution**: Ensure exact match in Google Cloud Console

### "access_denied"
- **Cause**: User cancelled the OAuth flow
- **Solution**: This is normal user behavior, not an error

## 🔧 Alternative: Use Environment Variables

For better security, use environment variables:

### Frontend (.env)
```env
REACT_APP_GOOGLE_CLIENT_ID=your_client_id
REACT_APP_GOOGLE_CLIENT_SECRET=your_client_secret
```

### Update GoogleCallback.jsx
```javascript
client_id: process.env.REACT_APP_GOOGLE_CLIENT_ID,
client_secret: process.env.REACT_APP_GOOGLE_CLIENT_SECRET,
```

## 🎯 Quick Fix Checklist

- [ ] Client secret is set correctly in GoogleCallback.jsx
- [ ] Redirect URI matches exactly in Google Cloud Console
- [ ] OAuth consent screen is configured
- [ ] Required APIs are enabled
- [ ] App is in testing mode with your email as test user
- [ ] Check browser console for detailed error messages

## 🆘 Still Having Issues?

1. **Test the backend first**: Use `/test-google` route to verify backend integration
2. **Check network tab**: Look for failed requests in browser dev tools
3. **Verify credentials**: Double-check client ID and secret in Google Console
4. **Try a new OAuth client**: Create a fresh OAuth 2.0 client ID

## 📞 Need Help?

If you're still stuck, share:
1. The exact error message from browser console
2. The token response data from console logs
3. Your Google Cloud Console redirect URI configuration
