# NexusAI - AI-Powered Software Development Company Website

A modern, professional website for an AI-focused software development company built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

![NexusAI Website](https://via.placeholder.com/1200x630/000000/FFFFFF?text=NexusAI)

## Features

- **Modern Design**: Clean, minimal aesthetic with white dominant color scheme and black accents
- **Fully Responsive**: Mobile-first design that works beautifully on all devices
- **Smooth Animations**: Powered by Framer Motion for engaging user interactions
- **Complete Sections**:
  - Hero with bold CTA
  - Comprehensive Services showcase
  - Why Us / Differentiators
  - Process workflow
  - Portfolio/Case Studies
  - Tech Stack display
  - Contact form with validation
  - Professional footer
- **Performance Optimized**: Static export for fast loading
- **SEO Ready**: Proper metadata and semantic HTML

## Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Font**: Inter (Google Fonts)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd dev-company-website
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

To create a static export:

```bash
npm run build
```

This will generate a `dist` folder with all static files ready for deployment.

## Project Structure

```
dev-company-website/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── Navbar.tsx         # Navigation
│   ├── Hero.tsx           # Hero section
│   ├── Services.tsx       # Services grid
│   ├── WhyUs.tsx          # Differentiators
│   ├── Process.tsx        # Process workflow
│   ├── CaseStudies.tsx    # Portfolio
│   ├── TechStack.tsx      # Technologies
│   ├── Contact.tsx        # Contact form
│   └── Footer.tsx         # Footer
├── public/               # Static assets
├── next.config.js        # Next.js configuration
├── tailwind.config.ts    # Tailwind configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Dependencies
```

## Customization

### Colors
The website uses a minimal black and white color scheme. To customize:

1. Edit `tailwind.config.ts` to add your color palette
2. Update `app/globals.css` for custom CSS variables
3. Modify component files for section-specific styling

### Content

- **Services**: Edit `components/Services.tsx`
- **Case Studies**: Edit `components/CaseStudies.tsx`
- **Tech Stack**: Edit `components/TechStack.tsx`
- **Contact Info**: Edit `components/Contact.tsx`

### Form Handling

The contact form currently simulates submission. To connect to a real backend:

1. Update the `handleSubmit` function in `components/Contact.tsx`
2. Add your API endpoint
3. Handle form data submission

Example:
```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
  });
  
  if (response.ok) {
    setIsSubmitted(true);
  }
};
```

## Deployment

### Static Hosting (Recommended)

This project is configured for static export and can be deployed to:

- **Vercel**: `vercel --prod`
- **Netlify**: Drag and drop the `dist` folder
- **GitHub Pages**: Use GitHub Actions workflow
- **AWS S3**: Upload `dist` contents
- **Any static host**: Upload `dist` folder contents

### Environment Variables

Create a `.env.local` file for environment-specific settings:

```env
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
CONTACT_API_ENDPOINT=https://api.yourdomain.com/contact
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Static HTML export for fast loading
- Optimized images
- Minimal JavaScript bundle
- CSS purging for production
- Lazy loading for below-fold content

## License

MIT License - feel free to use this template for your projects.

## Credits

- Design & Development: NexusAI Team
- Icons: [Lucide](https://lucide.dev/)
- Font: [Inter](https://rsms.me/inter/) by Rasmus Andersson

---

Built with ❤️ using Next.js and Tailwind CSS