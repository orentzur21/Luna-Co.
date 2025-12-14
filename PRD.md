# Product Requirements Document (PRD)
## Luna & Co. Landing Page

### Project Overview
A modern, professional landing page for Luna & Co., a boutique art and design studio specializing in custom hand-painted wall art and murals.

### Objectives
- Create an elegant, professional online presence
- Showcase portfolio and services
- Enable customer inquiries through contact form
- Optimize for SEO and mobile responsiveness

---

## Branding & Design

### Color Scheme
- **Primary**: Baby Blue (#89CFF0, #B6E5F0, #6BB3D6)
- **Secondary**: White (#FFFFFF)
- **Text**: Gray shades (#171717, #333333, #666666)

### Style Guidelines
- Professional, elegant, and inviting
- Strong visual focus on custom hand-painted wall art and murals
- Clean, modern layout with ample white space
- Responsive design for all devices

### Logo
- Text-based logo: "Luna & Co."
- Image logo: `/public/logo.png`
- Both displayed in navigation and hero section

---

## Features & Sections

### 1. Navigation Bar
**Status**: ✅ Implemented
- Sticky header that appears on scroll
- Smooth scroll navigation to sections
- Logo and company name
- Menu items: Home, About, Services, Portfolio, Contact
- Responsive mobile menu (hamburger icon)

### 2. Hero Section
**Status**: ✅ Implemented
- Headline: "Luna & Co."
- Subheadline: "Custom Hand-Painted Wall Art & Murals"
- Tagline: "Transforming spaces with beautiful murals and Luna-Cesseties"
- Call-to-action button: "Get Started"
- Logo display
- Gradient background (baby blue to white)

### 3. About Me Section
**Status**: ✅ Implemented
- Owner introduction: Sabrina Luna
- Business description and history
- Services evolution timeline
- Featured work mentions (galleries, coffee shops, influencer reels)

### 4. Services & Pricing Section
**Status**: ✅ Implemented
- Three service offerings:
  - **Paint Palette**: Custom color consultation ($150+)
  - **Paint Brush**: Hand-painted murals ($500+)
  - **Apron**: Complete design service ($800+)
- Card-based layout with icons
- Hover effects and animations

### 5. Portfolio / Gallery Section
**Status**: ✅ Implemented
- Grid layout displaying images from `/public/images/`
- 8 portfolio images (1a.webp through 2c.webp)
- Responsive grid (1 column mobile, 2 tablet, 4 desktop)
- Hover effects with scale animation
- Optimized image loading with Next.js Image component

### 6. Contact Section
**Status**: ✅ Implemented
- Contact form with fields:
  - Name (required)
  - Phone (required)
  - Email (required)
  - Message (required)
  - Send button
- Contact information display:
  - Phone: (123) 456-7890
  - Email: info@lunaandco.com
- Form submission via Resend API
- Success/error messaging
- Form validation

### 7. Footer
**Status**: ✅ Implemented
- Company information
- Quick links to sections
- Contact information
- Copyright notice

---

## Technical Requirements

### Framework & Technologies
- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4
- **Language**: TypeScript
- **Email Service**: Resend
- **Deployment**: Vercel

### Performance Requirements
- Fast page load times (< 3 seconds)
- Optimized images (WebP format)
- Responsive design (mobile, tablet, desktop)
- SEO optimization (meta tags, semantic HTML)

### Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## API Integration

### Resend Email Service
**Status**: ✅ Implemented
- Endpoint: `/api/contact`
- Method: POST
- Environment variable: `RESEND_API_KEY`
- Email template includes:
  - Customer name, phone, email
  - Message content
  - Subject line with customer name

**Configuration Required**:
1. Sign up for Resend account
2. Get API key from Resend dashboard
3. Verify sending domain (or use onboarding@resend.dev for testing)
4. Update `from` email in `/app/api/contact/route.ts`
5. Update `to` email with actual business email

---

## SEO Optimization

### Meta Tags
**Status**: ✅ Implemented
- Title: "Luna & Co. - Custom Hand-Painted Wall Art & Murals"
- Description: Comprehensive business description
- Keywords: wall art, murals, custom painting, etc.
- Open Graph tags for social sharing

### Semantic HTML
- Proper heading hierarchy (h1, h2, h3)
- Section elements with IDs for navigation
- Alt text for all images
- ARIA labels where appropriate

---

## Responsive Design

### Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### Responsive Features
- Navigation menu adapts to screen size
- Grid layouts adjust column count
- Typography scales appropriately
- Images optimize for viewport
- Touch-friendly buttons and forms

---

## Deployment Steps

### Prerequisites
1. GitHub account
2. Vercel account
3. Resend account (for email functionality)

### Deployment Process

1. **Prepare Repository**
   ```bash
   cd luna-co-website
   git init
   git add .
   git commit -m "Initial commit: Luna & Co. landing page"
   ```

2. **Push to GitHub**
   - Create new repository on GitHub
   - Push code to GitHub repository

3. **Deploy to Vercel**
   - Connect GitHub repository to Vercel
   - Import project in Vercel dashboard
   - Configure environment variables:
     - `RESEND_API_KEY`: Your Resend API key
   - Deploy

4. **Configure Resend**
   - Add verified domain in Resend dashboard
   - Update email addresses in `/app/api/contact/route.ts`
   - Test email functionality

5. **Post-Deployment**
   - Test all navigation links
   - Verify form submission
   - Check responsive design on multiple devices
   - Test SEO meta tags
   - Verify image loading

---

## Future Enhancements (Optional)

### Phase 2 Features
- Blog section for project updates
- Client testimonials section
- Social media integration
- Online booking/consultation scheduler
- Image lightbox for portfolio
- Multi-language support
- Analytics integration (Google Analytics)

### Performance Optimizations
- Image lazy loading
- Code splitting
- Service worker for offline support
- CDN integration

---

## Testing Checklist

### Functionality
- [x] Navigation smooth scrolling works
- [x] All sections display correctly
- [x] Contact form validation
- [x] Form submission (requires Resend API key)
- [x] Responsive design on all devices
- [x] Images load correctly
- [x] Links work properly

### Browser Testing
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge
- [ ] Mobile browsers

### Performance
- [ ] Page load time < 3 seconds
- [ ] Images optimized
- [ ] No console errors
- [ ] Lighthouse score > 90

---

## Project Status

### Completed ✅
- Project setup (Next.js + Tailwind CSS)
- All page sections implemented
- Navigation with smooth scrolling
- Contact form with Resend integration
- Responsive design
- SEO optimization
- Image optimization

### In Progress 🚧
- Deployment configuration
- Environment variable setup

### Pending ⏳
- Resend API key configuration
- Domain verification
- Final testing
- Production deployment

---

## Contact & Support

For questions or issues:
- Developer: [Your Name]
- Project Repository: [GitHub URL]
- Deployment: [Vercel URL]

---

**Last Updated**: [Current Date]
**Version**: 1.0.0

