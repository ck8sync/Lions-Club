# Lions Club Marasandra Bangalore Website

A modern, responsive NGO website for Lions Club Marasandra Bangalore, built with React, TypeScript, Tailwind CSS, and Vite.

## 🎯 Features

- **Responsive Design** - Fully responsive and mobile-first approach
- **Performance Optimized** - Built for Lighthouse 90+ scores
- **Accessibility** - WCAG AA compliant with semantic HTML
- **SEO Optimized** - Proper meta tags and structured data
- **JSON-Based Content** - Easy content management without a database
- **Reusable Components** - Modular and composable component architecture
- **Modern UI** - Professional design with smooth animations

## 🗂️ Project Structure

```
├── public/
│   └── images/
│       ├── hero/
│       ├── members/
│       ├── events/
│       ├── gallery/
│       ├── logos/
│       └── donate/
├── src/
│   ├── components/
│   │   ├── Navigation.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── SectionHeader.tsx
│   │   ├── CTASection.tsx
│   │   ├── MemberCard.tsx
│   │   ├── EventCard.tsx
│   │   ├── ImageModal.tsx
│   │   └── index.ts
│   ├── routes/
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── Members.tsx
│   │   ├── Events.tsx
│   │   ├── Gallery.tsx
│   │   ├── Donate.tsx
│   │   └── index.ts
│   ├── data/
│   │   ├── settings.json
│   │   ├── members.json
│   │   ├── events.json
│   │   └── gallery.json
│   ├── styles/
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   └── vite-env.d.ts
├── index.html
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.ts
└── README.md
```

## 📋 Pages

- **Home** - Landing page with hero, featured events, and call-to-action
- **About** - Organization mission, vision, and values
- **Members** - Leadership team and membership information
- **Events** - Upcoming and past events with filtering
- **Gallery** - Photo galleries with lightbox functionality
- **Donate** - Donation information and call-to-action

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📝 Content Management

### Adding Members
Edit `src/data/members.json`:
```json
{
  "members": [
    {
      "id": 1,
      "name": "Name",
      "role": "Position",
      "image": "/images/members/image.jpg",
      "bio": "Biography"
    }
  ]
}
```

### Adding Events
Edit `src/data/events.json`:
```json
{
  "events": [
    {
      "id": 1,
      "title": "Event Title",
      "date": "2024-01-01",
      "time": "09:00 AM - 05:00 PM",
      "location": "Location",
      "description": "Description",
      "image": "/images/events/image.jpg",
      "category": "Category",
      "attendees": 100,
      "featured": true
    }
  ]
}
```

### Adding Gallery Images
Edit `src/data/gallery.json`:
```json
{
  "galleries": [
    {
      "id": 1,
      "title": "Gallery Title",
      "category": "Category",
      "coverImage": "/images/gallery/cover.jpg",
      "images": [
        {
          "id": "1",
          "url": "/images/gallery/image.jpg",
          "alt": "Alt text",
          "caption": "Caption"
        }
      ]
    }
  ]
}
```

### Updating Site Settings
Edit `src/data/settings.json` to update site name, logo, social links, contact info, etc.

## 🎨 Customization

### Colors
Tailwind CSS custom color palette is defined in `tailwind.config.js`:
- Primary: Blue (`#039be5`)
- Secondary: Gold (`#f7af1f`)
- Accent: Brown (`#cc6d13`)

### Typography
Font stack: Inter (sans) with Georgia (serif) fallback

### Animations
Custom animations defined in `tailwind.config.js`:
- `fade-in`
- `slide-up`
- `pulse-slow`

## 📊 Performance Optimization

- **Image Optimization** - Lazy loading for all images
- **Code Splitting** - Automatic chunking via Vite
- **CSS Minification** - Tailwind CSS purges unused styles
- **Asset Compression** - Gzip compression on Vercel

## ♿ Accessibility

- Semantic HTML5 elements
- ARIA labels for interactive elements
- Keyboard navigation support
- Color contrast compliance
- Focus indicators
- Alt text for all images

## 🔍 SEO

- Meta tags for all pages
- Open Graph tags for social sharing
- Twitter Card tags
- Structured data (JSON-LD)
- Responsive meta viewport
- Sitemap ready

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect repository to Vercel
3. Configure build command: `npm run build`
4. Configure output directory: `dist`
5. Set environment variables if needed
6. Deploy!

Auto-deployments will trigger on push to main branch.

### Netlify

1. Connect GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy!

## 📝 License

All content and design © Lions Club Marasandra Bangalore. All rights reserved.

## 📧 Contact

For questions or support, reach out to:
- Email: info@lionsclubmarasandra.org
- Phone: +91-XXXXXXXXXX
- Address: Marasandra, Bangalore, India

## 🤝 Contributing

For non-technical members to contribute:
1. Add/update images in appropriate `public/images/` folders
2. Edit JSON files in `src/data/` to update content
3. Commit changes to GitHub
4. Site auto-updates on Vercel

For developers:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

Built with ❤️ for community service.
"# Lions-Club" 
