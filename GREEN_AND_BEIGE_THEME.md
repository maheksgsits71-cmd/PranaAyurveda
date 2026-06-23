# Green and Beige Theme Implementation

## Overview
Successfully updated the entire UI to match a soft, natural, and elegant green and beige color palette.

## Color Palette
- **Primary Green**: #3B7A57 (Deep forest green)
- **Accent Green**: #A8C686 (Light olive green)
- **Beige Background**: #F5F5DC (Classic beige)
- **Text**: #2C2C2C (Dark brown/charcoal)

## Key Changes Made

### 1. **CSS/Theme Updates** (`src/index.css`)
- Updated all color variables to use the new green and beige palette
- Enhanced gradients with the new colors
- Updated shadow effects to match the green theme
- Added aesthetic background patterns:
  - `.bg-pattern-beige` - Subtle diagonal pattern
  - `.bg-gradient-soft` - Soft beige to green gradient

### 2. **Hero Section** (`src/pages/Home.tsx`)
- Added aesthetic gradient background with organic shapes
- Implemented animated pulsing orbs in green and beige colors
- Enhanced text with drop shadows for better readability
- Updated button colors to match the green theme

### 3. **Navigation Bar** (`src/components/Navbar.tsx`)
- Changed navbar background to beige with subtle transparency
- Updated logo and brand name colors to green
- Enhanced nav links with green hover effects
- Added underline animation on hover

### 4. **Product Cards** (`src/components/ProductCard.tsx`)
- Updated heart icon colors:
  - Default: #A8C686 (Accent green)
  - Liked: #3B7A57 (Primary green)
  - Hover: Scale animation with color change
- Changed price color to primary green
- Updated buttons to match the green theme

### 5. **Typography** (`index.html` & `tailwind.config.ts`)
- Added Poppins and Nunito fonts
- Updated heading font to use Poppins for rounded, elegant look
- Maintained Inter for body text

### 6. **Animations & Effects**
- Smooth heart icon animations with pop effect
- Hover effects on all interactive elements
- Card 3D transformations
- Fade-in and slide animations
- Gradient text effects

## Design Features

### Responsive Layout
- Fully responsive across all devices
- Mobile-first approach maintained
- Adaptive grid layouts

### Interactive Elements
- Hover effects on cards (lift with shadow)
- Button scale animations
- Heart icon state changes with pop animation
- Smooth transitions (0.3s-0.4s with ease-in-out)

### Visual Enhancements
- Organic background shapes with blur effects
- Gradient overlays for depth
- Soft shadows for 3D effects
- Subtle patterns for texture

## How to Run

```bash
cd prana-connect-hub-33163-59522-76861-623-38641-main
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

## Theme Consistency

All components now use:
- Green colors: #3B7A57 (primary) and #A8C686 (accent)
- Beige background: #F5F5DC
- Dark text: #2C2C2C
- Smooth animations with 0.3s timing
- Rounded corners with 16px radius
- Soft shadows for depth

## Sections Updated

✅ Hero section with aesthetic background  
✅ Navigation bar with beige/green theme  
✅ Product cards with heart icons and green accents  
✅ Buttons with green theme and hover effects  
✅ Footer with consistent styling  
✅ Forms with green focus states  
✅ Contact/Newsletter section  

The website now has a cohesive, soft, natural, and elegant aesthetic that's both modern and premium-feeling.
