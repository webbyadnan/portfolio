# Adnan Khan Portfolio Landing Page

A stunning, modern portfolio landing page built with **Next.js 15** and **Tailwind CSS**, featuring smooth animations, glassmorphism effects, and a premium dark theme with purple accents.

## 🚀 Features

- ✨ **Modern Design**: Premium dark theme with vibrant purple/indigo gradients
- 🎨 **Smooth Animations**: Fade-in effects, gradient animations, and micro-interactions
- 📱 **Fully Responsive**: Optimized for mobile, tablet, and desktop
- ⚡ **Next.js 15**: Latest Next.js with Turbopack for blazing-fast development
- 🎯 **SEO Optimized**: Proper meta tags, semantic HTML, and accessibility features
- 🔥 **Interactive Components**: Hover effects, smooth scrolling, and animated backgrounds

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Font**: Inter (Google Fonts)
- **Language**: TypeScript

## 📦 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

The project is already set up! Just make sure dependencies are installed:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the portfolio.

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
portfoilo/
├── app/
│   ├── globals.css          # Global styles and animations
│   ├── layout.tsx            # Root layout with metadata
│   └── page.tsx              # Main portfolio page
├── public/                   # Static assets
└── package.json              # Dependencies
```

## 🎨 Customization

### Update Personal Information

Edit `app/page.tsx` to customize:

- **Name and Title**: Update the hero section
- **Projects**: Modify the projects array in the "Selected Work" section
- **Skills**: Update the skills in the "Technical Expertise" section
- **Contact Info**: Change email and location in the "Contact" section
- **Social Links**: Update Twitter, GitHub, and LinkedIn URLs in the footer

### Colors

The theme uses purple/indigo gradients. To change colors, update the Tailwind classes in `app/page.tsx`:

- `from-purple-600 to-indigo-600` → Your preferred gradient
- `bg-purple-500` → Your accent color
- `text-purple-400` → Your text accent

### Animations

Custom animations are defined in `app/globals.css`. You can:

- Adjust animation durations
- Add new keyframe animations
- Modify delay timings

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import project to [Vercel](https://vercel.com)
3. Deploy with one click!

### Other Platforms

This Next.js app can be deployed to:
- Netlify
- Railway
- AWS Amplify
- Any Node.js hosting

## 📝 Sections

1. **Hero**: Eye-catching introduction with code snippet and tech stack
2. **Selected Work**: Showcase of featured projects
3. **Technical Expertise**: Skills categorized by Frontend, Backend, and Infrastructure
4. **Contact**: Get in touch section with email and location
5. **Footer**: Social links and copyright

## 🎯 Performance

- ✅ Optimized images and fonts
- ✅ Minimal JavaScript bundle
- ✅ Tailwind CSS purging for small CSS files
- ✅ Next.js automatic code splitting

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Credits

Design inspired by the Stitch MCP Server design "Adnan Khan Portfolio Landing Page"

Built with ❤️ using Next.js and Tailwind CSS

---

**Ready to impress?** Open your browser to `http://localhost:3000` and see your portfolio in action! 🚀
