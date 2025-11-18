#!/bin/bash

# GitHub OAuth Setup Script for Zudoku
# This script helps you set up the .env file for GitHub OAuth

echo "🚀 GitHub OAuth Setup for Zudoku"
echo "================================="
echo ""

# Check if .env already exists
if [ -f .env ]; then
    echo "⚠️  .env file already exists!"
    read -p "Do you want to overwrite it? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "❌ Setup cancelled. Your existing .env file was not modified."
        exit 1
    fi
fi

echo "📋 Please provide your GitHub OAuth App credentials:"
echo "   (You can find these at: https://github.com/settings/developers)"
echo ""

# Get Client ID
read -p "Enter your GitHub Client ID: " CLIENT_ID
if [ -z "$CLIENT_ID" ]; then
    echo "❌ Client ID cannot be empty!"
    exit 1
fi

# Get Client Secret
read -sp "Enter your GitHub Client Secret: " CLIENT_SECRET
echo ""
if [ -z "$CLIENT_SECRET" ]; then
    echo "❌ Client Secret cannot be empty!"
    exit 1
fi

# Get Redirect URI (with default)
read -p "Enter your Redirect URI [http://localhost:3000/auth/callback]: " REDIRECT_URI
REDIRECT_URI=${REDIRECT_URI:-http://localhost:3000/auth/callback}

# Create .env file
cat > .env << EOF
# GitHub OAuth Configuration
# Generated on $(date)

VITE_GITHUB_CLIENT_ID=$CLIENT_ID
VITE_GITHUB_CLIENT_SECRET=$CLIENT_SECRET
VITE_GITHUB_REDIRECT_URI=$REDIRECT_URI
EOF

echo ""
echo "✅ Successfully created .env file!"
echo ""
echo "📝 Next steps:"
echo "   1. Make sure your GitHub OAuth App callback URL is set to:"
echo "      $REDIRECT_URI"
echo "   2. Run 'npm install' (if you haven't already)"
echo "   3. Run 'npm run dev' to start the development server"
echo "   4. Open http://localhost:3000 and test the login!"
echo ""
echo "📚 For more information, see:"
echo "   - README_GITHUB_AUTH.md"
echo "   - GITHUB_OAUTH_SETUP.md"
echo ""

