# LEJHRO Bootcamp Website

A modern, responsive website for LEJHRO Bootcamp built with React.js, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Responsive Design**: Fully responsive layout for desktop, tablet, and mobile devices
- **Modern Tech Stack**: Built with React.js, TypeScript, and Tailwind CSS
- **Multiple Pages**: Home, Courses, Blog, Free Masterclass, Enterprise, and more
- **Interactive Components**: Dynamic navigation, testimonials, bootcamp cards, and forms
- **SEO Optimized**: Proper meta tags and structured content

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Shadcn/ui components
│   ├── Navbar.tsx      # Navigation header
│   ├── Hero.tsx        # Main hero section
│   ├── BlogContent.tsx # Blog article component
│   ├── BootcampCards.tsx # Course cards
│   ├── Testimonials.tsx # Student testimonials
│   ├── AlumniLogos.tsx  # Company logos
│   ├── Masterclass.tsx  # Free masterclass section
│   └── Footer.tsx       # Site footer
├── pages/              # Page components
│   ├── Index.tsx       # Home page
│   ├── Courses.tsx     # Courses page
│   ├── BlogPage.tsx    # Blog page wrapper
│   ├── FreeMasterclass.tsx
│   ├── ReferAndEarn.tsx
│   ├── Enterprise.tsx
│   └── NotFound.tsx
└── App.tsx             # Main app component with routing
```

## 🛠️ Tech Stack

- **Frontend Framework**: React.js 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/ui
- **Routing**: React Router DOM
- **State Management**: React Query (TanStack Query)
- **Icons**: Lucide React
- **Build Tool**: Vite

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd lejhro-bootcamp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 🎯 Pages & Routes

- `/` - Home page with all sections
- `/courses` - Courses overview page
- `/blog/how-to-attract-first-1000-visitors` - Blog article page
- `/free-masterclass` - Free masterclass registration
- `/refer-and-earn` - Referral program
- `/enterprise` - Enterprise solutions

## 🎨 Key Components

### Navigation
- Responsive navbar with mobile menu
- Smooth scrolling to sections
- Active state management

### Hero Section
- Main banner with call-to-action
- Lead capture form
- Background image overlay

### Bootcamp Cards
- Interactive course cards
- Career outcomes and features
- Hover effects and animations

### Blog Content
- Rich text article layout
- Social sharing buttons
- Related CTA section

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔧 Customization

### Colors
Update the CSS variables in your global CSS file:
```css
:root {
  --primary: #0066FF;
  --secondary: #FF6B00;
  --hero-gradient-start: #1a365d;
  --hero-gradient-end: #2d3748;
}
```

### Content
- Update bootcamp data in `BootcampCards.tsx`
- Modify testimonials in `Testimonials.tsx`
- Change company logos in `AlumniLogos.tsx`

## 📊 SEO & Meta Tags

The project includes:
- Proper HTML meta tags
- Open Graph tags for social sharing
- Twitter Card meta tags
- Structured data for better SEO
- Favicon and app icons

## 🚀 Deployment

The project can be deployed to any static hosting service:

### Vercel
```bash
npm run build
vercel --prod
```

### Netlify
```bash
npm run build
# Drag and drop the dist folder to Netlify
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is proprietary and owned by LEJHRO.

## 📞 Support

For support and inquiries, contact LEJHRO Bootcamp:
- Email: chintalapudiabhiram2001@gmail.com
- Phone: +91-7095885614

---

**Built with ❤️ by LEJHRO Bootcamp Team**
```
