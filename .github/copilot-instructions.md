# Lions Club Marasandra Bangalore - Development Guidelines

## Project Overview
Modern NGO website built with React, TypeScript, Antigravity, and Tailwind CSS. 
- Content managed via GitHub and JSON files
- No database, no admin panel, no authentication
- Deploy to Vercel with automatic builds
- Target Lighthouse score: 90+

## Architecture Principles
1. **Simplicity First** - Prefer JSON over complex backends
2. **Component Reusability** - Build composable, maintainable components
3. **Performance** - Optimize images, lazy-load, minimize JS
4. **Mobile First** - Responsive design from small screens up
5. **Accessibility** - WCAG AA compliance, semantic HTML, proper labels
6. **SEO** - Meta tags, Open Graph, structured data

## Folder Structure
```
public/images/{hero,members,events,gallery,logos,donate}
src/components/                          # Reusable components
src/routes/                              # Page components
src/data/                                # JSON content files
src/styles/                              # CSS utilities
```

## Content Management Workflow
- **Images**: Add to `public/images/*` folders via GitHub
- **Content**: Edit JSON files in `src/data/`
- **Deploy**: Push to main branch → Vercel auto-deploys

## JSON Content Files
- `members.json` - Team members with photos
- `events.json` - Upcoming events
- `gallery.json` - Photo galleries
- `settings.json` - Site configuration

## Key Development Rules
- Non-technical users can update content via GitHub JSON edits
- No code changes needed when adding images
- Images auto-load when referenced in JSON
- All components responsive and accessible
- Use Tailwind CSS for styling
- TypeScript for type safety
