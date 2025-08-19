#!/bin/bash
# Build script for static deployment on Replit

echo "Building application for static deployment..."

# Run the existing build command
npm run build

echo "Reorganizing files for static deployment..."

# Copy all files from dist/public to dist root
if [ -d "dist/public" ]; then
  # Copy all files from public to root
  cp -r dist/public/* dist/
  
  # Remove the public directory
  rm -rf dist/public
  
  echo "Static files moved to dist/ directory successfully!"
  echo "Contents of dist:"
  ls -la dist/
else
  echo "Error: dist/public directory not found!"
  exit 1
fi

echo "Build complete! Ready for deployment."