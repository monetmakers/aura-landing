#!/bin/bash

echo "======================================"
echo "Aura Landing Page - Vercel Deploy"
echo "======================================"
echo ""

cd "$(dirname "$0")"

# Check if vercel is installed
if ! command -v vercel &> /dev/null; then
    echo "Installing Vercel CLI..."
    npm install -g vercel
fi

echo "Deploying to Vercel..."
echo ""

# Deploy with non-interactive flags
vercel --prod

echo ""
echo "======================================"
echo "Deployment complete!"
echo "======================================"
