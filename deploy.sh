#!/bin/bash
echo "🚀 Starting deployment..."

# Install dependencies
npm install

# Build the Vite project
npm run build

# Remove old files in public_html except .git
find public_html -mindepth 1 ! -regex '^public_html/\.git\(/.*\)?' -delete

# Copy the built files to public_html
cp -r dist/* public_html/

echo "✅ Deployment finished successfully!"
