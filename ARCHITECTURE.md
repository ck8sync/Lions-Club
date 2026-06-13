# Lions Club Website - Architecture & Design Document

## 🏗️ Project Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    LIONS CLUB WEBSITE                       │
│                    (React + TypeScript)                     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  PRESENTATION LAYER (React Components)               │  │
│  │  ├─ Navigation (Sticky, Mobile-Responsive)          │  │
│  │  ├─ Hero (Full-width with CTA)                      │  │
│  │  ├─ Footer (Multi-column with socials)              │  │
│  │  ├─ Cards (Member, Event, Image)                    │  │
│  │  └─ Modals (Lightbox for images)                    │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  ROUTING LAYER (React Router)                        │  │
│  │  ├─ /                 → Home                         │  │
│  │  ├─ /about            → About                        │  │
│  │  ├─ /members          → Members                      │  │
│  │  ├─ /events           → Events                       │  │
│  │  ├─ /gallery          → Gallery                      │  │
│  │  └─ /donate           → Donate                       │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  DATA LAYER (JSON Files)                             │  │
│  │  ├─ settings.json     (Site configuration)          │  │
│  │  ├─ members.json      (Team members)                │  │
│  │  ├─ events.json       (Events & activities)         │  │
│  │  └─ gallery.json      (Photo galleries)             │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  ASSETS LAYER (Public Images)                        │  │
│  │  ├─ public/images/hero/                             │  │
│  │  ├─ public/images/members/                          │  │
│  │  ├─ public/images/events/                           │  │
│  │  ├─ public/images/gallery/                          │  │
│  │  ├─ public/images/logos/                            │  │
│  │  └─ public/images/donate/                           │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  STYLING LAYER (Tailwind CSS)                        │  │
│  │  ├─ Utility-first CSS framework                     │  │
│  │  ├─ Custom color palette                            │  │
│  │  ├─ Responsive grid system                          │  │
│  │  └─ Animation keyframes                             │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎯 Component Hierarchy

```
App.tsx (Router)
├── Home
│   ├── Navigation
│   ├── Hero
│   ├── SectionHeader
│   ├── EventCard (x3)
│   ├── Impact Stats
│   ├── CTASection
│   └── Footer
├── About
│   ├── Navigation
│   ├── Hero
│   ├── SectionHeader
│   ├── Mission & Vision
│   ├── Core Values (Cards)
│   ├── History Section
│   ├── CTASection
│   └── Footer
├── Members
│   ├── Navigation
│   ├── Hero
│   ├── SectionHeader
│   ├── MemberCard (Grid)
│   ├── Membership Info
│   └── Footer
├── Events
│   ├── Navigation
│   ├── Hero
│   ├── SectionHeader
│   ├── Category Filter
│   ├── EventCard (Grid)
│   ├── Event CTA
│   └── Footer
├── Gallery
│   ├── Navigation
│   ├── Hero
│   ├── SectionHeader
│   ├── Gallery Section
│   │   └── Image Grid (with hover overlay)
│   ├── ImageModal (Lightbox)
│   └── Footer
└── Donate
    ├── Navigation
    ├── Hero
    ├── SectionHeader
    ├── Donation Tiers (Cards)
    ├── Donation Methods
    ├── Tax Benefits
    ├── CTASection
    └── Footer
```

---

## 🎨 Design System

### **Color Palette**
```
Primary Blue:     #039be5  (Primary actions, links)
Gold/Accent:      #f7af1f  (Secondary actions, highlights)
Brown/Accent:     #cc6d13  (Hover states)
Neutral Dark:     #222222  (Text)
Neutral Medium:   #707070  (Secondary text)
Neutral Light:    #e7e7e7  (Borders, dividers)
White:            #ffffff  (Backgrounds)
Black Overlay:    #000000/70% (Modal backgrounds)
```

### **Typography**
```
Font Stack:  Inter (sans), Georgia (serif)
Weights:     400 (regular), 500 (medium), 600 (semibold), 700 (bold), 800 (extrabold)
Sizes:       12px, 14px, 16px, 18px, 20px, 24px, 28px, 32px, 36px, 48px, 64px
Line Height: 1.5 (body), 1.2 (headings)
```

### **Spacing Scale**
```
xs: 4px   | sm: 8px   | md: 16px  | lg: 24px  | xl: 32px
xxl: 48px | 3xl: 64px | 4xl: 80px | 5xl: 96px | 6xl: 128px
```

### **Responsive Breakpoints**
```
Mobile:    < 640px
Tablet:    640px - 1024px
Desktop:   > 1024px
```

---

## 📊 Content Data Structure

### **Members Data**
```json
{
  "id": 1,
  "name": "Full Name",
  "role": "Position",
  "image": "/images/members/photo.jpg",
  "bio": "Brief biography"
}
```

### **Events Data**
```json
{
  "id": 1,
  "title": "Event Title",
  "date": "2024-MM-DD",
  "time": "HH:MM AM/PM - HH:MM AM/PM",
  "location": "Venue Name",
  "description": "Event description",
  "image": "/images/events/photo.jpg",
  "category": "Category Name",
  "attendees": 100,
  "featured": true|false
}
```

### **Gallery Data**
```json
{
  "id": 1,
  "title": "Gallery Title",
  "category": "Category",
  "coverImage": "/images/gallery/cover.jpg",
  "images": [
    {
      "id": "unique-id",
      "url": "/images/gallery/photo.jpg",
      "alt": "Alt text",
      "caption": "Photo caption"
    }
  ]
}
```

### **Settings Data**
```json
{
  "siteName": "Lions Club Marasandra Bangalore",
  "siteDomain": "lionsclubmarasandra.org",
  "logo": "/images/logos/logo.svg",
  "contactEmail": "info@example.org",
  "contactPhone": "+91-XXXXXXXXXX",
  "contactAddress": "Address",
  "donationLink": "https://donation-platform.com",
  "socialLinks": {
    "facebook": "url",
    "instagram": "url",
    "twitter": "url",
    "linkedin": "url"
  }
}
```

---

## 🔄 Data Flow

```
User Interaction
       ↓
   Component
       ↓
   State Update (React)
       ↓
   Read from JSON files in src/data/
       ↓
   Render with Tailwind CSS
       ↓
   Display Updated UI
```

---

## 📱 Responsive Design Approach

### **Mobile-First Strategy**
1. **Base Styles** - Mobile (< 640px)
2. **Tablet** - 768px and up (`md:`)
3. **Desktop** - 1024px and up (`lg:`)

### **Responsive Components**
- Navigation: Hamburger menu on mobile, horizontal on desktop
- Grid: 1 column mobile, 2-3 columns tablet, 3-4 columns desktop
- Hero: Shorter on mobile, full height on desktop
- Images: Full width mobile, constrained desktop

---

## ♿ Accessibility Features

### **Semantic HTML**
```html
<header>   <!-- Navigation -->
<main>     <!-- Content -->
<section>  <!-- Major sections -->
<article>  <!-- Content blocks -->
<footer>   <!-- Footer -->
<nav>      <!-- Navigation links -->
```

### **ARIA Attributes**
- `aria-label` on icon buttons
- `aria-labelledby` on sections
- `role="region"` for major sections
- `alt` text on all images

### **Keyboard Navigation**
- Tab through all interactive elements
- Enter/Space to activate buttons
- Escape to close modals
- Focus indicators on all elements

### **Color Contrast**
- All text meets WCAG AA standards
- Minimum 4.5:1 for normal text
- Minimum 3:1 for large text

### **Reduced Motion**
```css
@media (prefers-reduced-motion: reduce) {
  * { animation-duration: 0.01ms !important; }
}
```

---

## 🚀 Performance Optimization

### **Image Optimization**
- Lazy loading with `loading="lazy"`
- WebP format supported
- Responsive images
- Fallback for missing images

### **Code Splitting**
- React Router lazy loading
- Vite automatic code splitting
- Vendor bundle separation

### **Build Optimization**
- Tailwind CSS purging unused styles
- JavaScript minification
- CSS minification
- Tree shaking unused code

### **Runtime Performance**
- React.StrictMode for development
- Component memoization where needed
- Event delegation
- Efficient state management

---

## 🔍 SEO Implementation

### **Meta Tags**
```html
<meta name="title" content="Page Title">
<meta name="description" content="Page description">
<meta name="keywords" content="keywords">
```

### **Open Graph Tags**
```html
<meta property="og:title" content="Title">
<meta property="og:description" content="Description">
<meta property="og:image" content="Image URL">
<meta property="og:url" content="Page URL">
```

### **Twitter Card Tags**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Title">
<meta name="twitter:description" content="Description">
<meta name="twitter:image" content="Image URL">
```

### **Structured Data**
- JSON-LD ready for events, organization, person
- Schema.org markup
- Rich snippets support

---

## 🔐 Security Considerations

- **Content Security Policy** via Vercel
- **HTTPS enforcement** on Vercel
- **No sensitive data** in code or JSON
- **No authentication required** (by design)
- **Input validation** on forms
- **XSS protection** via React escaping

---

## 🔄 Update Workflow

```
1. Non-technical member edits JSON file
                ↓
2. Member adds images to public/images/
                ↓
3. Member commits changes to GitHub
                ↓
4. GitHub webhook triggers Vercel
                ↓
5. Vercel builds and deploys
                ↓
6. Site automatically updated
                ↓
7. Live within seconds
```

---

## 📦 Build Output

```
dist/
├── index.html              # Main HTML file
├── assets/
│   ├── index-xxxx.js       # Main JavaScript bundle
│   ├── vendor-xxxx.js      # React/Router/Dependencies
│   └── index-xxxx.css      # Compiled CSS
└── images/                 # Static images (if needed)
```

**Build Time**: ~15-30 seconds
**Total Size**: ~200-300 KB (gzipped ~60-80 KB)

---

## 🚢 Deployment Pipeline

```
Local Development
       ↓
   Git Commit
       ↓
   Push to GitHub
       ↓
   Vercel Auto-Deploy
       ↓
   Build Process (~1-2 min)
       ↓
   Deploy to CDN
       ↓
   Live Website
```

---

## 📚 Technology Stack Rationale

| Technology | Why | Benefit |
|-----------|-----|---------|
| React | Component-based UI | Reusable, maintainable |
| TypeScript | Type safety | Fewer runtime errors |
| Tailwind CSS | Utility-first CSS | Fast styling, consistent |
| Vite | Modern bundler | Fast builds, dev server |
| React Router | Client-side routing | Fast page transitions |
| Vercel | Deployment platform | Auto-deploy, CDN, analytics |
| JSON | Content storage | No database, easy editing |

---

## ✅ Quality Checklist

- ✅ Mobile-first responsive design
- ✅ WCAG AA accessibility compliance
- ✅ SEO optimization with meta tags
- ✅ Performance optimized (Lighthouse 90+)
- ✅ TypeScript for type safety
- ✅ Clean, maintainable code structure
- ✅ Reusable component architecture
- ✅ JSON-based content management
- ✅ GitHub-only workflow
- ✅ Vercel auto-deployment
- ✅ Professional design aesthetic
- ✅ Error handling and fallbacks
- ✅ Lazy loading for images
- ✅ Smooth animations and transitions
- ✅ Production-ready build process

---

## 🎓 Learning Resources

For team members maintaining this project:
- [React Documentation](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Vite Guide](https://vitejs.dev)
- [Web Accessibility Guide](https://www.w3.org/WAI/)
- [SEO Best Practices](https://web.dev/lighthouse-seo/)

---

Built with ❤️ for Lions Club Marasandra Bangalore
