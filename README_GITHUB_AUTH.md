# GitHub OAuth Authentication Implementation

This project now uses GitHub OAuth for authentication. Users can log in with their GitHub account to access private API documentation.

## 🎯 Features

- ✅ GitHub OAuth integration
- ✅ Login/Logout with GitHub account
- ✅ Protected routes (private API documentation)
- ✅ Automatic redirect after login
- ✅ Persistent session across page refreshes
- ✅ User profile display with avatar

## 📁 Project Structure

### New Files

```
src/
├── GitHubLoginButton.tsx    # Login/logout button component
├── GitHubCallback.tsx        # OAuth callback handler
├── GitHubRouteGuard.tsx      # Route protection logic
├── vite-env.d.ts            # TypeScript environment types
└── old-auth-backup/         # Backup of previous mock auth components
```

### Configuration Files

- `zudoku.config.tsx` - Updated with GitHub auth components
- `.env.example` - Environment variable template
- `GITHUB_OAUTH_SETUP.md` - Detailed setup instructions

## 🚀 Quick Start

### 1. Set up GitHub OAuth App

Follow the instructions in [GITHUB_OAUTH_SETUP.md](./GITHUB_OAUTH_SETUP.md)

### 2. Configure Environment Variables

```bash
# Copy the example file
cp .env.example .env

# Edit .env and add your GitHub credentials
VITE_GITHUB_CLIENT_ID=your_client_id_here
VITE_GITHUB_CLIENT_SECRET=your_client_secret_here
VITE_GITHUB_REDIRECT_URI=http://localhost:3000/auth/callback
```

### 3. Install & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### 4. Test Authentication

1. Open http://localhost:3000
2. Click "Login with GitHub" button in the top navigation
3. Authorize the app on GitHub
4. You'll be redirected back and logged in
5. Try accessing `/api-private` - you should now have access!

## 🔒 How It Works

### Public Routes
- `/api` - Public API documentation (file1.yaml) - accessible to everyone

### Protected Routes
- `/api-private/*` - Private API documentation (file2.yaml) - requires GitHub login

### Authentication Flow

```
User clicks "Login with GitHub"
        ↓
Redirected to GitHub OAuth
        ↓
User authorizes app
        ↓
GitHub redirects to /auth/callback with code
        ↓
App exchanges code for access token
        ↓
App fetches user profile from GitHub
        ↓
User data stored in localStorage
        ↓
User redirected back to original page
```

### Components

#### GitHubLoginButton
- Displays login button for unauthenticated users
- Shows user avatar and name when logged in
- Handles logout functionality

#### GitHubCallback
- Processes OAuth callback from GitHub
- Exchanges authorization code for access token
- Fetches user profile and email
- Stores user data in localStorage

#### GitHubRouteGuard
- Monitors route changes
- Blocks access to `/api-private/*` for unauthenticated users
- Redirects to login with return path

## 🔧 Configuration

### Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_GITHUB_CLIENT_ID` | GitHub OAuth App Client ID | `abc123...` |
| `VITE_GITHUB_CLIENT_SECRET` | GitHub OAuth App Client Secret | `secret123...` |
| `VITE_GITHUB_REDIRECT_URI` | OAuth callback URL | `http://localhost:3000/auth/callback` |

### Zudoku Config

The main configuration is in `zudoku.config.tsx`:

```tsx
{
  navigation: [
    // OAuth callback route
    { type: "custom-page", path: "/auth/callback", element: <GitHubCallback /> },
    // ... other routes
  ],
  slots: {
    // Login button in header
    "head-navigation-end": () => <GitHubLoginButton />,
    // Route guard
    "layout-before-head": () => <GitHubRouteGuard />,
  },
}
```

## 🐛 Troubleshooting

### "Property 'env' does not exist on type 'ImportMeta'"
- Make sure `src/vite-env.d.ts` exists
- Check that `tsconfig.json` includes `"types": ["vite/client"]`
- Restart your IDE

### Login redirects but doesn't authenticate
- Check browser console for errors
- Verify environment variables are set correctly
- Make sure `.env` file exists and has correct values
- Clear localStorage and try again

### Callback URL mismatch error
- Verify the callback URL in GitHub OAuth App settings matches `.env`
- Should be: `http://localhost:3000/auth/callback`
- For production: `https://yourdomain.com/auth/callback`

### Can't access private API after login
- Open browser DevTools → Application → Local Storage
- Check if `github-auth-user` key exists
- Try logging out and back in

## 🔐 Security Notes

### Development vs Production

**⚠️ IMPORTANT:** The current implementation exchanges the OAuth code for an access token on the client-side. This requires exposing the `VITE_GITHUB_CLIENT_SECRET` to the browser, which is acceptable for development but **NOT recommended for production**.

### Production Recommendations

For production, implement a backend service to:
1. Receive the authorization code from the callback
2. Exchange it for an access token server-side (keeping client_secret secure)
3. Return a session token to the client

Example flow:
```
Client → Backend /auth/github → GitHub OAuth
GitHub → Backend /auth/callback → Exchange code
Backend → Client (Set session cookie)
```

## 📝 Notes

- User sessions persist in `localStorage`
- Tokens are not automatically refreshed
- Users need to re-login when tokens expire
- No automatic token validation

## 🎨 Customization

### Change Login Button Style

Edit `src/GitHubLoginButton.tsx`:
```tsx
<Button onClick={handleLogin} variant="default" size="sm">
  {/* Customize button content */}
</Button>
```

### Modify Protected Routes

In `src/GitHubRouteGuard.tsx`, update the path check:
```tsx
if (currentPath.startsWith("/api-private")) {
  // Your protection logic
}
```

### Add More OAuth Scopes

In `src/GitHubLoginButton.tsx`:
```tsx
const scopes = "read:user user:email repo"; // Add more scopes
```

## 📚 Resources

- [GitHub OAuth Documentation](https://docs.github.com/en/developers/apps/building-oauth-apps/authorizing-oauth-apps)
- [Zudoku Documentation](https://zudoku.dev)
- Setup Guide: [GITHUB_OAUTH_SETUP.md](./GITHUB_OAUTH_SETUP.md)

## 🤝 Contributing

If you improve the authentication system, please update this documentation!

