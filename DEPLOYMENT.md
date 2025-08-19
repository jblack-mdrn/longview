# Deployment Guide for Longview Street Partners Website

## Static Deployment on Replit

Your project is configured for static deployment on Replit. Follow these steps:

### 1. Build the Project
Run the static build script to prepare files for deployment:
```bash
./build-static.sh
```

This script will:
- Run the standard build process (`npm run build`)
- Move files from `dist/public/` to `dist/` for static hosting
- Prepare all assets and HTML files in the correct directory structure

### 2. Deploy
After running the build script:
1. Click the "Deploy" button in the Replit interface
2. Your static files in the `dist/` directory will be deployed
3. Your website will be available at your Replit deployment URL

### Project Configuration
- **Deployment Type**: Static (configured in `.replit` file)
- **Public Directory**: `dist/`
- **Build Output**: Static HTML, CSS, and JavaScript files
- **Assets**: Logo and images are bundled in the `dist/assets/` folder

### Troubleshooting
- If deployment fails with "dist directory does not exist", run `./build-static.sh`
- Make sure the `dist/` directory contains `index.html` and `assets/` folder
- Check that all static files are properly generated in the `dist/` directory

### Files Generated After Build
- `dist/index.html` - Main HTML file
- `dist/assets/` - CSS, JavaScript, and image assets
- All files optimized for production static hosting