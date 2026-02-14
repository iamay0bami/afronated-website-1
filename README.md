# Afro-Nated Website

A creative media collective building community through stories, culture, and collaboration.

## 🚀 Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons

## 📦 Installation

```bash
npm install
```

## 🛠️ Development

```bash
npm run dev
```

Visit `http://localhost:5173` to see your site.

## 🏗️ Build

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

## 🚀 Deploy to Vercel

### Method 1: Via Vercel CLI (Recommended)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts to link your project

4. For production deployment:
```bash
vercel --prod
```

### Method 2: Via Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will automatically detect it's a Vite project
6. Click "Deploy"

That's it! Vercel will automatically:
- Install dependencies
- Build your project with `npm run build`
- Deploy to a global CDN
- Give you a `.vercel.app` URL

## 📝 Customization

### Update Content

1. **Team Members** - Edit `src/components/TeamSection.jsx`
2. **Interviews** - Edit `src/components/FeaturedInterviews.jsx`
3. **Social Links** - Update URLs in `src/components/Footer.jsx`
4. **YouTube Channel** - Update links in:
   - `src/components/YouTubeCallToAction.jsx`
   - `src/components/FeaturedInterviews.jsx`
   - `src/components/Footer.jsx`

### Update Images

Replace the Unsplash placeholder images with your own:
- Hero section: `src/components/Hero.jsx`
- Team photos: `src/components/TeamSection.jsx`
- Interview thumbnails: `src/components/FeaturedInterviews.jsx`

### Update Colors

The accent red color can be changed in:
- `tailwind.config.js` - Update `accent-red` value
- `src/index.css` - Update CSS custom properties

### Form Submission

The submission form in `src/components/SubmissionForm.jsx` currently simulates a submission. To make it functional:

1. **Option 1: Use a form service like Formspree**
```jsx
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
  // ... form fields
</form>
```

2. **Option 2: Build a backend API**
3. **Option 3: Use Vercel Serverless Functions**

## 🌐 Environment Variables

If you need environment variables (API keys, etc.), create a `.env` file:

```env
VITE_YOUTUBE_CHANNEL_ID=your_channel_id
VITE_FORMSPREE_ID=your_form_id
```

Access them in your code:
```jsx
const channelId = import.meta.env.VITE_YOUTUBE_CHANNEL_ID;
```

## 📱 Features

- ✅ Fully responsive design
- ✅ Smooth scroll animations
- ✅ YouTube integration
- ✅ Contact/submission form
- ✅ Team showcase
- ✅ Partnership information
- ✅ Social media links
- ✅ SEO-friendly
- ✅ Fast loading (optimized with Vite)
- ✅ Modern design with red accent color

## 🔧 Troubleshooting

### Build fails on Vercel

Make sure your `package.json` has the correct build command:
```json
"scripts": {
  "build": "vite build"
}
```

### Images not loading

- Make sure image URLs are accessible
- Consider hosting images on a CDN like Cloudinary or using Vercel's image optimization

### Animations not smooth

- Check if user has reduced motion preferences
- Ensure framer-motion is properly installed

## 📄 License

© 2024 Afro-Nated. All rights reserved.

---

Built with ❤️ by the Afro-Nated team
