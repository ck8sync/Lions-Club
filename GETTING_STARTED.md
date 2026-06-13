# 🦁 Lions Club Marasandra Bangalore Website - Getting Started Guide

## ✅ Project Setup Complete!

Your professional, production-ready Lions Club website has been fully scaffolded with **React, TypeScript, Tailwind CSS, and Vite**. The project is hosted on **Vercel** with automatic deployments.

---

## 🚀 Quick Start

### 1. **Start the Development Server**
```bash
npm run dev
```
The site will open automatically at `http://localhost:5173`

### 2. **Build for Production**
```bash
npm run build
```
Creates optimized production files in the `dist/` folder

### 3. **Preview Production Build**
```bash
npm run preview
```

---

## 📝 Content Management (For Non-Technical Members)

### **Adding Team Members**
Edit `src/data/members.json`:
```json
{
  "members": [
    {
      "id": 1,
      "name": "John Doe",
      "role": "President",
      "image": "/images/members/john.jpg",
      "bio": "Passionate community leader"
    }
  ]
}
```
**Image placement**: Add photos to `public/images/members/`

### **Creating Events**
Edit `src/data/events.json`:
```json
{
  "events": [
    {
      "id": 1,
      "title": "Health Camp",
      "date": "2024-07-15",
      "time": "09:00 AM - 04:00 PM",
      "location": "Marasandra Community Center",
      "description": "Free health checkup camp",
      "image": "/images/events/health-camp.jpg",
      "category": "Health",
      "attendees": 150,
      "featured": true
    }
  ]
}
```
**Image placement**: Add photos to `public/images/events/`

### **Adding Photos to Gallery**
Edit `src/data/gallery.json`:
```json
{
  "galleries": [
    {
      "id": 1,
      "title": "Health Camp 2024",
      "category": "Health Initiatives",
      "coverImage": "/images/gallery/cover.jpg",
      "images": [
        {
          "id": "h1",
          "url": "/images/gallery/photo1.jpg",
          "alt": "Health consultation",
          "caption": "Expert doctors providing consultation"
        }
      ]
    }
  ]
}
```
**Image placement**: Add photos to `public/images/gallery/`

### **Site Settings**
Edit `src/data/settings.json` to update:
- Site name, description
- Logo and favicon
- Social media links
- Contact information
- Donation link
- Color scheme

---

## 🎨 Customization

### **Colors**
Modify `tailwind.config.js`:
```javascript
colors: {
  primary: '#039be5',      // Main blue
  gold: '#f7af1f',         // Accent gold
  neutral: '#222222'       // Text color
}
```

### **Fonts**
Update `src/index.css` to change Google Fonts

### **Animations**
Add custom animations in `tailwind.config.js` under `keyframes`

---

## 🌐 Page Structure

| Page | URL | Purpose |
|------|-----|---------|
| Home | `/` | Landing page with hero, featured events |
| About | `/about` | Mission, vision, values |
| Members | `/members` | Team showcase & membership info |
| Events | `/events` | Filterable event list |
| Gallery | `/gallery` | Photo galleries with lightbox |
| Donate | `/donate` | Donation information & CTA |

---

## 📂 Project Folder Structure

```
lions-club-website/
├── public/
│   ├── images/
│   │   ├── hero/           # Hero section images
│   │   ├── members/        # Team member photos
│   │   ├── events/         # Event images
│   │   ├── gallery/        # Photo gallery images
│   │   ├── logos/          # Organization logos
│   │   └── donate/         # Donation page images
│   └── favicon.svg
├── src/
│   ├── components/         # Reusable React components
│   │   ├── Navigation.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── EventCard.tsx
│   │   ├── MemberCard.tsx
│   │   └── ImageModal.tsx
│   ├── routes/             # Page components
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── Members.tsx
│   │   ├── Events.tsx
│   │   ├── Gallery.tsx
│   │   └── Donate.tsx
│   ├── data/               # JSON content files
│   │   ├── settings.json
│   │   ├── members.json
│   │   ├── events.json
│   │   └── gallery.json
│   ├── styles/
│   ├── App.tsx             # Main app with routing
│   ├── main.tsx            # React entry point
│   └── index.css           # Global styles
├── index.html
├── package.json
├── tsconfig.json
├── tailwind.config.js      # Tailwind CSS config
├── vite.config.ts          # Vite bundler config
├── vercel.json             # Vercel deployment config
└── README.md
```

---

## 🚢 Deployment to Vercel

### **Step 1: Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit: Lions Club website"
git branch -M main
git remote add origin https://github.com/yourusername/lions-club.git
git push -u origin main
```

### **Step 2: Connect to Vercel**
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Keep default settings (Vite is auto-detected)
5. Click "Deploy"

### **Step 3: Auto-Deployments**
- Every push to `main` branch automatically deploys
- Preview deployments for pull requests
- Instant rollback if needed

---

## ✨ Features Included

### **Performance**
- ✅ Image lazy loading
- ✅ Code splitting via Vite
- ✅ Tailwind CSS purging
- ✅ Production minification
- ✅ Gzip compression on Vercel
- **Target**: Lighthouse score 90+

### **Accessibility**
- ✅ WCAG AA compliant
- ✅ Semantic HTML5
- ✅ Keyboard navigation
- ✅ ARIA labels
- ✅ Focus indicators
- ✅ Alt text on images
- ✅ Reduced motion support

### **SEO**
- ✅ Meta tags (title, description)
- ✅ Open Graph tags (social sharing)
- ✅ Twitter Card tags
- ✅ Responsive meta viewport
- ✅ Structured data ready
- ✅ Sitemap structure

### **Design**
- ✅ Mobile-first responsive design
- ✅ Smooth animations
- ✅ Professional color scheme
- ✅ Consistent typography
- ✅ Hero sections
- ✅ Card layouts
- ✅ CTA sections

---

## 🔧 Common Tasks

### **Add a New Page**

1. Create `src/routes/NewPage.tsx`
2. Add route in `src/App.tsx`:
```tsx
<Route path="/newpage" element={<NewPage />} />
```
3. Add navigation link in `src/components/Navigation.tsx`

### **Change Donation Link**

Edit `src/data/settings.json`:
```json
{
  "donationLink": "https://your-donation-platform.com"
}
```

### **Update Contact Information**

Edit `src/data/settings.json`:
```json
{
  "contactEmail": "info@lionsclub.org",
  "contactPhone": "+91-XXXXXXXXXX",
  "contactAddress": "Your Address"
}
```

### **Add Social Media Links**

Edit `src/data/settings.json`:
```json
{
  "socialLinks": {
    "facebook": "https://facebook.com/...",
    "instagram": "https://instagram.com/...",
    "twitter": "https://twitter.com/...",
    "linkedin": "https://linkedin.com/..."
  }
}
```

---

## 🆘 Troubleshooting

### **Images Not Showing**
- Ensure image files are in the correct `public/images/` folder
- Check file names match exactly in JSON (case-sensitive)
- Use forward slashes `/` in paths

### **Page Not Updating After Changes**
- Save the file
- Refresh browser (Ctrl+R or Cmd+R)
- Check browser console for errors
- Restart dev server if needed (`npm run dev`)

### **Build Errors**
```bash
# Clear cache and rebuild
rm -rf node_modules package-lock.json
npm install
npm run build
```

### **Port 5173 Already in Use**
Edit `vite.config.ts`:
```typescript
server: {
  port: 3000  // Change to different port
}
```

---

## 📚 Dependencies

- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Vite** - Fast bundler
- **React Router** - Routing
- **Lucide React** - Icons

---

## 🎯 Next Steps

1. ✅ **Upload Images**
   - Add team member photos to `public/images/members/`
   - Add event photos to `public/images/events/`
   - Add gallery photos to `public/images/gallery/`

2. ✅ **Update Content**
   - Edit JSON files in `src/data/` with real information
   - Update member details
   - Add upcoming events
   - Fill in gallery details

3. ✅ **Deploy to Vercel**
   - Push to GitHub
   - Connect repository to Vercel
   - Site automatically deploys

4. ✅ **Configure Domain**
   - Set custom domain in Vercel dashboard
   - Update social links and contact info

---

## 📞 Support & Resources

- **Vite Docs**: https://vitejs.dev
- **React Docs**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com
- **TypeScript**: https://www.typescriptlang.org
- **Vercel Docs**: https://vercel.com/docs

---

## 📄 License

© Lions Club Marasandra Bangalore. All rights reserved.

---

**Built with ❤️ for community service**

Happy Building! 🚀
