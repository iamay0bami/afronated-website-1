# ⚡ Quick Customization Checklist

## Priority 1: Essential Updates (Do These First!)

### 1. YouTube Channel Links
Replace ALL instances of `https://youtube.com/@afronated` with your actual channel:

**Files to update:**
- [ ] `src/components/YouTubeCallToAction.jsx` (2 places)
- [ ] `src/components/FeaturedInterviews.jsx` (1 place)
- [ ] `src/components/Footer.jsx` (1 place)

**Find & Replace:** Search for `@afronated` in all files

---

### 2. Social Media Links

**File: `src/components/Footer.jsx`**

Update these URLs (around line 10-26):
```jsx
const socialLinks = [
  {
    url: 'https://youtube.com/@YOUR_CHANNEL',  // ← UPDATE
  },
  {
    url: 'https://twitter.com/YOUR_HANDLE',   // ← UPDATE
  },
  {
    url: 'https://instagram.com/YOUR_HANDLE', // ← UPDATE
  }
];
```

---

### 3. Email Addresses

Replace with your actual email:

- [ ] `src/components/SubmissionForm.jsx` - Line ~148: `hello@afronated.com`
- [ ] `src/components/PartnershipsSection.jsx` - Line ~160: `partnerships@afronated.com`
- [ ] `src/components/Footer.jsx` - Line ~80: `hello@afronated.com`

**Quick tip:** Search for `@afronated.com` and replace all

---

## Priority 2: Content Updates

### 4. Team Members

**File: `src/components/TeamSection.jsx`** (starting around line 5)

```jsx
const teamMembers = [
  {
    name: "YOUR NAME",                    // ← UPDATE
    role: "YOUR ROLE",                    // ← UPDATE
    bio: "YOUR BIO",                      // ← UPDATE
    imageUrl: "URL_TO_YOUR_PHOTO",        // ← UPLOAD PHOTO & ADD URL
    socials: {
      twitter: "#",   // ← UPDATE or remove if not using
      instagram: "#", // ← UPDATE or remove if not using
      linkedin: "#"   // ← UPDATE or remove if not using
    }
  },
  // Add more team members by copying this structure
];
```

**Where to get photos:**
1. Upload to [Cloudinary](https://cloudinary.com) (recommended - free & fast)
2. Or use [Imgur](https://imgur.com)
3. Or put in `public/images/` folder and use `/images/filename.jpg`

---

### 5. Featured Interviews

**File: `src/components/FeaturedInterviews.jsx`** (starting around line 5)

```jsx
const interviews = [
  {
    id: 1,
    title: "YOUR INTERVIEW TITLE",                           // ← UPDATE
    guest: "GUEST NAME",                                     // ← UPDATE
    description: "INTERVIEW DESCRIPTION",                     // ← UPDATE
    thumbnail: "https://img.youtube.com/vi/VIDEO_ID/maxresdefault.jpg", // ← UPDATE
    youtubeUrl: "https://youtube.com/watch?v=VIDEO_ID"       // ← UPDATE
  },
  // Add 2-3 interviews minimum
];
```

**Getting YouTube Thumbnails:**
- Replace `VIDEO_ID` with your actual YouTube video ID
- Example: If video URL is `youtube.com/watch?v=dQw4w9WgXcQ`
- Then thumbnail is: `https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg`

---

### 6. Statistics / Numbers

Update the stats to reflect your actual metrics:

**File: `src/components/Introduction.jsx`** (around line 42)
```jsx
<p className="text-4xl font-grotesk font-bold text-accent-red">50+</p>  // ← UPDATE
<p className="text-sm text-black/60 uppercase tracking-wide">Interviews</p>

<p className="text-4xl font-grotesk font-bold text-accent-red">10K+</p> // ← UPDATE
<p className="text-sm text-black/60 uppercase tracking-wide">Community</p>
```

**Also update in:**
- [ ] `src/components/YouTubeCallToAction.jsx` (around line 67)
- [ ] `src/components/PartnershipsSection.jsx` (around line 115)

---

## Priority 3: Optional Customizations

### 7. Colors

**File: `tailwind.config.js`**

Change the red accent color:
```js
colors: {
  'accent-red': '#dc2626',  // ← Change this hex code
}
```

**Popular alternatives:**
- Burgundy: `#8B0000`
- Crimson: `#DC143C`
- Dark Red: `#B91C1C`
- Bright Red: `#EF4444`

---

### 8. Hero Image

**File: `src/components/Hero.jsx`** (around line 69)

```jsx
<img
  src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=800"  // ← REPLACE
  alt="Creative community"
  className="w-full h-full object-cover"
/>
```

Replace with your own image URL or use path to local image in `public/` folder.

---

### 9. About Section Text

**File: `src/components/Introduction.jsx`**

Update the mission and expectations text (around lines 35-48) to match your brand voice.

---

### 10. Partnership Benefits

**File: `src/components/PartnershipsSection.jsx`**

Customize the partnership types and benefits (starting around line 5) to match what you actually offer.

---

## Testing Checklist

Before deploying, test these:

- [ ] All navigation links scroll to correct sections
- [ ] YouTube links open your channel
- [ ] Social media links go to correct profiles
- [ ] Contact form appears to work (even if not connected yet)
- [ ] Mobile responsive (test on phone or use browser dev tools)
- [ ] All images load correctly
- [ ] No broken links
- [ ] Looks good on different browsers (Chrome, Safari, Firefox)

---

## Quick Find & Replace Guide

Use your code editor's "Find in Files" feature (usually Ctrl+Shift+F or Cmd+Shift+F):

1. **Find:** `@afronated` → **Replace with:** your actual handles
2. **Find:** `afronated.com` → **Replace with:** your domain
3. **Find:** `YOUR_` → Find all placeholder text to update

---

## Most Important Files to Customize

In order of priority:

1. ✅ `src/components/Footer.jsx` - Social links & email
2. ✅ `src/components/TeamSection.jsx` - Team info
3. ✅ `src/components/FeaturedInterviews.jsx` - Interview content
4. ✅ `src/components/YouTubeCallToAction.jsx` - YouTube links
5. ⚡ `src/components/SubmissionForm.jsx` - Contact email
6. ⚡ `src/components/PartnershipsSection.jsx` - Partnership email

---

## Need Help?

**Can't find a file?**
- Use your code editor's file search (Ctrl+P or Cmd+P)
- All component files are in `src/components/`

**Image not loading?**
- Make sure the URL is publicly accessible
- Try opening it in a browser first
- Check for typos in the URL

**Something broke?**
- Run `npm run dev` to see errors
- Check the browser console (F12)
- Undo recent changes and try again

---

## Time Estimate

- **Essential updates (Priority 1):** 15 minutes
- **Content updates (Priority 2):** 30-60 minutes
- **Optional customizations (Priority 3):** 30 minutes

**Total:** About 1-2 hours for complete customization

---

Ready to deploy? See **DEPLOYMENT.md** for step-by-step instructions! 🚀
