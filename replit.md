# Longview Street Partners Website

## Project Overview
An informational website for Longview Street Partners search fund showcasing Josh Carmenate's background and investment approach with UNC-inspired design.

## Architecture
- Frontend: React with Vite
- Styling: Tailwind CSS with UNC color scheme
- Navigation: Single-page application with smooth scrolling sections
- No backend needed for this informational site

## Design Requirements
- UNC Color Palette:
  - Carolina Blue: #7BAFD4
  - Navy Blue: #13294B
  - White: #FFFFFF
  - Silver: #8D9092
  - Flat Gray: #A2AAAD
  - Pitch Black: #000000
- Logo: Incorporated in header/navigation
- No placeholder images - clean, professional design

## Content Sections
1. Hero/Landing section with logo
2. About Josh (Principal background)
3. Investment Approach/Thesis
4. Search Fund Overview
5. Contact Information

## User Preferences
- Focus on clean, professional design
- Remove placeholder images
- Incorporate logo prominently in navigation
- Follow inspiration from nuarcpartners.com and ionianpinepartners.com

## Deployment Setup
- Static deployment configured with `deploymentTarget = "static"`
- Build script creates `dist/` directory with static files
- Use `./build-static.sh` to prepare files for deployment

## Build Commands
- Development: `npm run dev`
- Production build: `npm run build` 
- Static deployment build: `./build-static.sh` (reorganizes files for Replit static deployment)

## Recent Changes
- Initial project setup - Aug 19, 2025
- Fixed deployment configuration for static hosting - Aug 19, 2025