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

## Contact Form Setup (Formspree)
The contact form uses Formspree for email delivery to joshua@longviewstreet.co.

### Current Status
- Form implementation: Complete (native HTML form submission)
- Form ID: **NEEDS SETUP** - Current ID `xjkvlobw` is invalid

### Setup Instructions
To activate the contact form:
1. Go to https://formspree.io and create a free account
2. Click the + button to create a new form
3. Name it "Longview Street Contact Form" (or similar)
4. After creation, go to the Integration tab
5. Copy your form ID from the endpoint URL: `https://formspree.io/f/{YOUR_FORM_ID}`
6. Update `client/src/components/contact.tsx` line 19:
   - Change: `action="https://formspree.io/f/xjkvlobw"`
   - To: `action="https://formspree.io/f/{YOUR_FORM_ID}"`
7. Rebuild the site with `./build-static.sh`
8. Republish the deployment

### Form Configuration
- Free plan: 50 submissions/month
- Email delivery to: joshua@longviewstreet.co
- Fields: Name, Email, Subject (dropdown), Message
- Spam protection: Built-in with Formspree

## Recent Changes
- Initial project setup - Aug 19, 2025
- Fixed deployment configuration for static hosting - Aug 19, 2025
- Converted contact form to Formspree native HTML format - Nov 11, 2025