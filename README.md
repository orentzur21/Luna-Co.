# Luna & Co. Landing Page

A modern, professional landing page for Luna & Co., a boutique art and design studio specializing in custom hand-painted wall art and murals.

## 🎨 Features

- **Modern Design**: Elegant baby blue and white color scheme
- **Responsive Layout**: Optimized for mobile, tablet, and desktop
- **Smooth Navigation**: Sticky header with smooth scroll to sections
- **Portfolio Gallery**: Showcase of custom artwork and murals
- **Contact Form**: Integrated with Resend for email handling
- **SEO Optimized**: Meta tags and semantic HTML
- **Fast Performance**: Optimized images and Next.js optimizations

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Resend account (for email functionality)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd luna-co-website
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory:
```env
RESEND_API_KEY=your_resend_api_key_here
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
luna-co-website/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts          # Contact form API endpoint
│   ├── globals.css                # Global styles and Tailwind config
│   ├── layout.tsx                 # Root layout with metadata
│   └── page.tsx                   # Main landing page
├── components/
│   ├── Navigation.tsx             # Sticky navigation bar
│   ├── Hero.tsx                   # Hero section
│   ├── About.tsx                  # About section
│   ├── Services.tsx               # Services & pricing section
│   ├── Portfolio.tsx             # Portfolio gallery
│   ├── Contact.tsx                # Contact form and info
│   └── Footer.tsx                 # Footer component
├── public/
│   ├── logo.png                   # Company logo
│   └── images/                    # Portfolio images
└── package.json
```

## 🛠️ Technologies Used

- **Next.js 16**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS v4**: Utility-first CSS framework
- **Resend**: Email service for contact form
- **Next.js Image**: Optimized image component

## 📧 Email Configuration

The contact form uses Resend for email delivery. To set up:

1. Sign up for a [Resend account](https://resend.com)
2. Get your API key from the dashboard
3. Add it to `.env.local` as `RESEND_API_KEY`
4. Update email addresses in `app/api/contact/route.ts`:
   - `from`: Your verified domain email (or use `onboarding@resend.dev` for testing)
   - `to`: Your business email address

## 🚢 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in [Vercel](https://vercel.com)
3. Add environment variable:
   - `RESEND_API_KEY`: Your Resend API key
4. Deploy!

The site will be live at `your-project.vercel.app`

### Manual Deployment

```bash
npm run build
npm start
```

## 🎨 Customization

### Colors

Update the color scheme in `app/globals.css`:
```css
--baby-blue: #89CFF0;
--baby-blue-light: #B6E5F0;
--baby-blue-dark: #6BB3D6;
```

### Content

- Update contact information in `components/Contact.tsx`
- Modify services and pricing in `components/Services.tsx`
- Edit about section in `components/About.tsx`
- Add/remove portfolio images in `public/images/`

### Logo

Replace `public/logo.png` with your logo file (recommended: PNG, 200x200px or larger)

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🔍 SEO

The site includes:
- Meta tags for search engines
- Open Graph tags for social sharing
- Semantic HTML structure
- Optimized images with alt text

## 📝 Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm start`: Start production server
- `npm run lint`: Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is private and proprietary.

## 📞 Support

For questions or issues, please contact:
- Email: info@lunaandco.com
- Phone: (123) 456-7890

---

**Built with ❤️ for Luna & Co.**
