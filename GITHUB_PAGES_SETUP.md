# GitHub Pages Deployment Setup

This project is now configured to automatically deploy to GitHub Pages.

## What was configured:

1. **GitHub Actions Workflow** (`.github/workflows/deploy.yml`)
   - Automatically builds and deploys on push to main/master branch
   - Can be manually triggered from the Actions tab
   - Uses Node.js 20 to build the Zudoku site

2. **Base Path Configuration** (`zudoku.config.tsx`)
   - Added `basePath: "/augenopenapi"` for proper routing on GitHub Pages
   - Your site will be available at: `https://toandhkaopiz.github.io/augenopenapi/`

## Steps to complete the deployment:

### 1. Enable GitHub Pages in your repository settings

1. Go to your GitHub repository: https://github.com/toandhkaopiz/augenopenapi
2. Click on **Settings** tab
3. Scroll down to **Pages** in the left sidebar
4. Under "Build and deployment":
   - **Source**: Select "GitHub Actions"
   - This allows the workflow to deploy your site

### 2. Push the changes

```bash
git add .github/workflows/deploy.yml zudoku.config.tsx GITHUB_PAGES_SETUP.md
git commit -m "Add GitHub Pages deployment workflow"
git push origin main
```

(Replace `main` with `master` if that's your default branch)

### 3. Monitor the deployment

1. Go to the **Actions** tab in your GitHub repository
2. You should see the "Deploy to GitHub Pages" workflow running
3. Once completed, your site will be live at: `https://toandhkaopiz.github.io/augenopenapi/`

## Testing locally with the basePath

To test the site with the basePath configuration locally:

```bash
npm run build
npm run preview
```

## Troubleshooting

### If the build fails:

- Check the Actions tab for error messages
- Ensure all dependencies are in `package.json`
- Make sure the build command works locally: `npm run build`

### If pages don't load correctly:

- Verify the basePath is set correctly in `zudoku.config.tsx`
- Check that all internal links use relative paths
- Review the browser console for 404 errors

### To use a custom domain:

1. Add a `CNAME` file to the `public/` directory with your domain name
2. Configure your DNS settings to point to GitHub Pages
3. In repository settings, add your custom domain under Pages settings
4. Update `basePath: "/"` in `zudoku.config.tsx` if using a custom domain

## Manual deployment

If you need to manually trigger a deployment:

1. Go to the **Actions** tab
2. Click on "Deploy to GitHub Pages" workflow
3. Click "Run workflow" button
4. Select the branch and click "Run workflow"

## Environment variables

If your site needs environment variables (like GitHub OAuth):

### For GitHub Pages deployment:

1. Go to **Settings** > **Secrets and variables** > **Actions**
2. Add your secrets as repository secrets:
   - `ZUDOKU_PUBLIC_GITHUB_CLIENT_ID`
   - `ZUDOKU_PUBLIC_GITHUB_CLIENT_SECRET`
   - `ZUDOKU_PUBLIC_GITHUB_REDIRECT_URI` (should be: `https://toandhkaopiz.github.io/augenopenapi/auth/callback`)

3. Uncomment the environment variables in `.github/workflows/deploy.yml`:

```yaml
- name: Build with Zudoku
  run: npm run build
  env:
    ZUDOKU_PUBLIC_GITHUB_CLIENT_ID: ${{ secrets.ZUDOKU_PUBLIC_GITHUB_CLIENT_ID }}
    ZUDOKU_PUBLIC_GITHUB_CLIENT_SECRET: ${{ secrets.ZUDOKU_PUBLIC_GITHUB_CLIENT_SECRET }}
    ZUDOKU_PUBLIC_GITHUB_REDIRECT_URI: ${{ secrets.ZUDOKU_PUBLIC_GITHUB_REDIRECT_URI }}
    NODE_ENV: production
```

### For GitHub OAuth App:

If you're using GitHub OAuth, you'll need to create a separate OAuth App for production:

1. Go to GitHub Settings > Developer settings > OAuth Apps > New OAuth App
2. Fill in the details:
   - **Application name**: Your App Name (Production)
   - **Homepage URL**: `https://toandhkaopiz.github.io/augenopenapi/`
   - **Authorization callback URL**: `https://toandhkaopiz.github.io/augenopenapi/auth/callback`
3. Copy the Client ID and Client Secret to your GitHub repository secrets

