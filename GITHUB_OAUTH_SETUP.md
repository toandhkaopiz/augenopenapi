# GitHub OAuth Setup Instructions

This project uses GitHub OAuth for authentication. Follow these steps to configure it:

## Step 1: Create a GitHub OAuth App

1. Go to your GitHub account settings
2. Navigate to **Settings** → **Developer settings** → **OAuth Apps**
3. Click **New OAuth App**

## Step 2: Configure the OAuth App

Fill in the following details:

- **Application name**: `Your App Name` (e.g., "Augen OpenAPI Docs")
- **Homepage URL**: 
  - For local development: `http://localhost:3000`
  - For production: `https://yourdomain.com`
- **Application description**: (Optional) "API Documentation Portal"
- **Authorization callback URL**: 
  - For local development: `http://localhost:3000/auth/callback`
  - For production: `https://yourdomain.com/auth/callback`

## Step 3: Get Your Credentials

After creating the OAuth App:

1. Copy the **Client ID**
2. Click **Generate a new client secret** and copy the **Client Secret**
   - ⚠️ **Important**: Save the client secret immediately - you won't be able to see it again!

## Step 4: Configure Environment Variables

1. Copy the `.env.example` file to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Open `.env` and fill in your credentials:
   ```env
   VITE_GITHUB_CLIENT_ID=your_actual_client_id
   VITE_GITHUB_CLIENT_SECRET=your_actual_client_secret
   VITE_GITHUB_REDIRECT_URI=http://localhost:3000/auth/callback
   ```

## Step 5: Start the Development Server

```bash
npm run dev
```

## How It Works

- **Public API** (`/api`): Accessible to everyone (file1.yaml)
- **Private API** (`/api-private`): Requires GitHub login (file2.yaml)

When users try to access `/api-private/*` routes without being authenticated, they will be prompted to log in with GitHub.

## Authentication Flow

1. User clicks login or tries to access protected route
2. User is redirected to GitHub for authentication
3. User authorizes the app
4. GitHub redirects back to your app with auth code
5. App exchanges code for access token
6. User is authenticated and can access private content

## Troubleshooting

### "Authentication is not enabled" error
- Make sure your `.env` file exists and contains valid credentials
- Restart the dev server after adding environment variables

### Callback URL mismatch
- Verify that the callback URL in your GitHub OAuth App settings matches the `VITE_GITHUB_REDIRECT_URI` in your `.env` file
- Common mistake: forgetting `/callback` at the end or using wrong path (`/callback` vs `/auth/callback`)

### Cannot access private routes
- Clear your browser cache and cookies
- Try logging out and logging in again
- Check browser console for any error messages

## Production Deployment

When deploying to production:

1. Update the GitHub OAuth App with your production URLs
2. Set environment variables in your hosting platform
3. Update `GITHUB_REDIRECT_URI` to your production callback URL

