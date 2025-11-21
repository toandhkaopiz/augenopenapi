#!/bin/bash

# Load nvm if available
if [ -s "$HOME/.nvm/nvm.sh" ]; then
    source "$HOME/.nvm/nvm.sh"
    # Use Node version from .nvmrc if it exists
    if [ -f .nvmrc ]; then
        nvm use
    else
        nvm use 22
    fi
fi

echo "🔧 Restarting dev server with clean cache..."
echo ""

# Kill existing server
echo "1. Stopping existing server..."
lsof -ti:3000 | xargs kill -9 2>/dev/null || echo "   No server running on port 3000"

# Clear cache
echo "2. Clearing Vite cache..."
rm -rf node_modules/.vite dist 2>/dev/null || true
echo "   ✓ Cache cleared"

# Check .env file
echo "3. Checking .env file..."
if [ -f .env ]; then
    echo "   ✓ .env file exists"
    if grep -q "VITE_GITHUB_CLIENT_ID=Iv" .env; then
        echo "   ✓ VITE_GITHUB_CLIENT_ID is set"
    else
        echo "   ✗ VITE_GITHUB_CLIENT_ID not found or empty!"
    fi
else
    echo "   ✗ .env file not found!"
    echo "   Run: cp .env.example .env"
    exit 1
fi

echo ""
echo "4. Starting dev server..."
echo "   Open http://localhost:3000 in your browser"
echo "   Check console for env variable debug info"
echo ""

npm run dev

