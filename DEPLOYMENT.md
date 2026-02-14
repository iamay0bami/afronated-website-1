# 🚀 Deployment Guide for Afro-Nated Website

## Quick Start: Deploy to Vercel in 5 Minutes

### Prerequisites
- A GitHub account
- A Vercel account (free - sign up at vercel.com)

---

## Step-by-Step Deployment

### 1️⃣ Upload to GitHub

1. Go to [github.com](https://github.com) and create a new repository
2. Name it `afronated-website` (or whatever you prefer)
3. Make it **Public** or **Private** (your choice)
4. **Don't** initialize with README (we already have one)
5. Click "Create repository"

6. On your computer, open Terminal/Command Prompt in the project folder and run:

```bash
git init
git add .
git commit -m "Initial commit: Afro-Nated website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/afronated-website.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

### 2️⃣ Deploy on Vercel

#### Option A: Import from GitHub (Easiest)

1. Go to [vercel.com](https://vercel.com)
2. Sign up or log in (you can use your GitHub account)
3. Click "**Add New...**" → "**Project**"
4. Click "**Import Git Repository**"
5. Select your `afronated-website` repository
6. Vercel will auto-detect it's a Vite project
7. **Don't change any settings** - the defaults are perfect
8. Click "**Deploy**"

That's it! ✨ Your site will be live in ~2 minutes at `your-project.vercel.app`

#### Option B: Using Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Follow prompts, then deploy to production
vercel --prod
```

---

## 🎨 Customization Before Deploying

### 1. Update Social Media Links

**File: `src/components/Footer.jsx`**
```jsx
const socialLinks = [
  {
    name: 'YouTube',
    url: 'https://youtube.com/@YOUR_CHANNEL', // ← Change this
  },
  {
    name: 'Twitter',
    url: 'https://twitter.com/YOUR_HANDLE', // ← Change this
  },
  {
    name: 'Instagram',
    url: 'https://instagram.com/YOUR_HANDLE', // ← Change this
  }
];
```

### 2. Update YouTube Links

**Files to update:**
- `src/components/YouTubeCallToAction.jsx` - Lines with YouTube URLs
- `src/components/FeaturedInterviews.jsx` - Line with YouTube channel link
- `src/components/Footer.jsx` - YouTube subscribe link

### 3. Add Real Interview Data

**File: `src/components/FeaturedInterviews.jsx`**

Replace the mock data with real interviews:
```jsx
const interviews = [
  {
    id: 1,
    title: "Your Interview Title",
    guest: "Guest Name",
    description: "Interview description",
    thumbnail: "https://img.youtube.com/vi/VIDEO_ID/maxresdefault.jpg",
    youtubeUrl: "https://youtube.com/watch?v=VIDEO_ID"
  },
  // Add more...
];
```

**Tip:** Get YouTube thumbnail URL by replacing `VIDEO_ID` with your actual YouTube video ID.

### 4. Add Team Photos

**File: `src/components/TeamSection.jsx`**

Replace placeholder images with real team photos:
```jsx
const teamMembers = [
  {
    name: "Your Name",
    role: "Your Role",
    bio: "Your bio",
    imageUrl: "URL_TO_YOUR_PHOTO", // ← Upload photo and add URL here
    socials: {
      twitter: "https://twitter.com/yourhandle",
      instagram: "https://instagram.com/yourhandle",
      linkedin: "https://linkedin.com/in/yourname"
    }
  },
  // Add more team members...
];
```

**Where to host images:**
- **Recommended:** [Cloudinary](https://cloudinary.com) (free, optimized)
- Alternative: [Imgur](https://imgur.com), [PostImg](https://postimg.cc)
- Or upload to your project's `public` folder (e.g., `public/images/team/john.jpg`)

### 5. Update Email Addresses

**Files to update:**
- `src/components/SubmissionForm.jsx` - Line with `hello@afronated.com`
- `src/components/PartnershipsSection.jsx` - Line with `partnerships@afronated.com`
- `src/components/Footer.jsx` - Email contact

### 6. Connect Form Submissions (Optional but Recommended)

The contact form currently simulates submission. To make it work:

#### Option 1: Formspree (Easiest)

1. Go to [formspree.io](https://formspree.io)
2. Sign up and create a new form
3. Copy your form endpoint
4. Update `src/components/SubmissionForm.jsx`:

```jsx
const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);
  
  try {
    const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    
    if (response.ok) {
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '', submissionType: 'story' });
    }
  } catch (error) {
    console.error('Form error:', error);
  } finally {
    setIsSubmitting(false);
  }
};
```

#### Option 2: Google Forms

1. Create a Google Form
2. Update the form to redirect to your Google Form:
```jsx
<form action="YOUR_GOOGLE_FORM_URL" method="POST" target="_blank">
```

---

## 🔄 Making Updates After Deployment

### Automatic Deployments (Recommended)

Once connected to GitHub, Vercel automatically deploys whenever you push changes:

```bash
# Make your changes, then:
git add .
git commit -m "Description of changes"
git push
```

Vercel will automatically rebuild and deploy! ✨

### Manual Deployments

```bash
vercel --prod
```

---

## 🌐 Custom Domain (Optional)

### Adding Your Own Domain

1. Go to your project on Vercel Dashboard
2. Click "**Settings**" → "**Domains**"
3. Add your domain (e.g., `afronated.com`)
4. Follow DNS configuration instructions
5. Vercel handles SSL automatically!

**Popular domain registrars:**
- [Namecheap](https://namecheap.com)
- [Google Domains](https://domains.google)
- [GoDaddy](https://godaddy.com)

---

## 📊 Performance Tips

### Image Optimization

1. **Compress images** before uploading:
   - Use [TinyPNG](https://tinypng.com)
   - Use [Squoosh](https://squoosh.app)

2. **Use WebP format** for better compression

3. **Lazy load images** (already implemented with Framer Motion)

### Speed Optimization

- ✅ Already using Vite (super fast builds)
- ✅ Already minified in production
- ✅ Tailwind CSS purges unused styles
- ✅ Framer Motion animations are hardware-accelerated

---

## 🐛 Troubleshooting

### "Build failed" on Vercel

1. Check that `package.json` has correct scripts:
```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview"
}
```

2. Make sure all imports are correct (check for typos)

3. Look at build logs on Vercel dashboard for specific errors

### Site loads but animations don't work

- Clear browser cache (Ctrl+Shift+R / Cmd+Shift+R)
- Check browser console for errors (F12)

### Form not submitting

- Make sure you've set up Formspree or another form backend
- Check browser console for errors

### Images not loading

- Verify image URLs are accessible
- Check if images are blocked by CORS
- Consider hosting images on Cloudinary

---

## 🎯 Next Steps After Deployment

1. **Test everything:**
   - Click all navigation links
   - Test the contact form
   - Check on mobile devices
   - Test all social media links

2. **Set up analytics:**
   - Add [Google Analytics](https://analytics.google.com)
   - Or use [Vercel Analytics](https://vercel.com/analytics) (built-in)

3. **SEO optimization:**
   - Add a `robots.txt` file
   - Create a sitemap
   - Update meta descriptions

4. **Share your site:**
   - Post on social media
   - Add to your YouTube channel
   - Update Instagram bio

---

## 📞 Need Help?

If you run into issues:
1. Check Vercel's [documentation](https://vercel.com/docs)
2. Look at the build logs in Vercel dashboard
3. Search for error messages on Google
4. Ask in the Vercel Discord community

---

## ✅ Pre-Deployment Checklist

Before deploying, make sure you've:

- [ ] Updated all YouTube links with your channel
- [ ] Updated all social media links
- [ ] Added real team member information and photos
- [ ] Added real interview data
- [ ] Updated email addresses
- [ ] Tested the site locally (`npm run dev`)
- [ ] Set up form submission (Formspree or alternative)
- [ ] Compressed all images
- [ ] Reviewed all content for accuracy
- [ ] Created a GitHub repository
- [ ] Pushed code to GitHub

Then you're ready to deploy! 🚀

---

**Deployment time:** ~5 minutes  
**Cost:** Free with Vercel  
**Updates:** Automatic on every git push

Good luck! 🎉
