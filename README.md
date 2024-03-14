# Türkiye Dental - Dental Tourism Website

A modern dental tourism website for Turkey, built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern Stack**: Built with Next.js 14 App Router, TypeScript, and Tailwind CSS
- **Responsive Design**: Fully responsive layout that works on all devices
- **SEO Optimized**: Proper meta tags and structure for search engines
- **Performance**: Optimized for fast loading and great user experience
- **Comprehensive Content**: Services, treatments, testimonials, and contact forms

## 📋 Project Structure

```
TürkiyeDental/
├── src/
│   ├── app/
│   │   ├── layout.tsx        # Root layout with header/footer
│   │   ├── page.tsx           # Homepage
│   │   └── globals.css        # Global styles
│   └── components/
│       ├── layout/
│       │   ├── Header.tsx     # Navigation header
│       │   └── Footer.tsx     # Site footer
│       └── sections/
│           ├── Hero.tsx       # Hero section
│           ├── Services.tsx   # Services overview
│           ├── About.tsx      # About section
│           ├── WhyTurkey.tsx  # Why choose Turkey
│           ├── Testimonials.tsx # Patient testimonials
│           └── Contact.tsx    # Contact form
├── public/                    # Static assets
├── .github/
│   └── copilot-instructions.md
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── next.config.js
```

## 🎨 Design Features

- **Color Scheme**:
  - Primary: Blue (#0066CC)
  - Secondary: Green (#00A86B)
  - Accent: Orange (#FF6B35)
- **Key Sections**:
  - Hero with call-to-action
  - Services grid with 6 main treatments
  - About section with features
  - Why Turkey benefits
  - Patient testimonials carousel
  - Contact form

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository or navigate to the project directory

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🌐 Main Services Featured

1. **Dental Implants** - From $500
2. **Veneers** - From $250
3. **Crowns & Bridges** - From $200
4. **Teeth Whitening** - From $150
5. **Root Canal** - From $120
6. **Smile Makeover** - Custom packages

## 📱 Pages Structure

### Current Pages:

- **Home** (`/`) - Main landing page with all sections

### Planned Pages:

- `/treatments` - Detailed treatment information
- `/about` - Company information
- `/gallery` - Before/After photos
- `/blog` - Dental health blog
- `/contact` - Contact page

## 🔧 Configuration

### Tailwind CSS

Custom colors and fonts are configured in `tailwind.config.js`:

- Custom color palette
- Inter font family
- Responsive breakpoints

### TypeScript

TypeScript configuration in `tsconfig.json` with:

- Strict mode enabled
- Path aliases (@/_ for src/_)
- Next.js plugin integration

## 📝 Content Management

All content is currently hardcoded in components. To update:

1. **Services**: Edit `src/components/sections/Services.tsx`
2. **Testimonials**: Edit `src/components/sections/Testimonials.tsx`
3. **Contact Info**: Edit `src/components/layout/Footer.tsx`

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Deploy automatically

### Other Platforms

Build the project:

```bash
npm run build
```

Start production server:

```bash
npm start
```

## 📄 License

This project is private and proprietary.

## 🤝 Support

For questions or support, contact: info@turkiyedental.com

---

**Note**: This is a demonstration project recreating the functionality of turkiyedental.com. All placeholder content should be replaced with actual clinic information and images before production use.
