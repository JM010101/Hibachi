# Hibachi SoCal - Premium Hibachi Catering Website

A modern, responsive website for Hibachi SoCal catering service, built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🎨 Modern, responsive design matching hibachicater.com style
- 📱 Fully mobile-responsive layout
- 🎯 Interactive menu with categorized items
- 📅 Booking/reservation form
- 🖼️ Gallery section
- ⭐ Customer testimonials
- 📍 Service areas display
- ❓ FAQ section with accordion
- 🔗 Social media integration

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **React Icons** - Icon library

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page
├── components/
│   ├── Navbar.tsx        # Navigation bar
│   ├── Footer.tsx        # Footer component
│   ├── Hero.tsx          # Hero section
│   ├── Menu.tsx          # Menu section
│   ├── Booking.tsx       # Booking form
│   ├── Gallery.tsx       # Gallery section
│   ├── Testimonials.tsx  # Testimonials
│   ├── ServiceAreas.tsx  # Service areas
│   ├── About.tsx         # About section
│   └── FAQ.tsx           # FAQ section
└── public/
    ├── Hibachi SoCal (1).png              # Logo
    └── 2026 Updated Menu (Price Increase).png  # Menu image
```

## Customization

### Update Contact Information
Edit `components/Footer.tsx` and `components/Booking.tsx` to update contact details.

### Update Social Media Links
Edit social media links in `components/Navbar.tsx` and `components/Footer.tsx`.

### Modify Menu Items
Update menu data in `components/Menu.tsx`.

### Add Real Images
Replace placeholder images in `components/Gallery.tsx` with actual photos.

## Deployment

This project can be deployed on:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- Any Node.js hosting service

## License

All rights reserved - Hibachi SoCal

