# 🚀 Quick Start Guide - PIND Restaurant Website

## ⚡ Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Run Development Server
```bash
npm run dev
```
Visit: **http://localhost:5173**

### Step 3: Build for Production
```bash
npm run build
```
Output: **dist/index.html** (ready to deploy!)

---

## 📱 What You Get

A complete restaurant website with:
- ✅ **5 Pages:** Home, Menu, About, Contact, Map
- ✅ **50+ Menu Items** with search and filter
- ✅ **WhatsApp Integration** for easy ordering
- ✅ **Google Maps** for location
- ✅ **Mobile Responsive** - works on all devices
- ✅ **Production Ready** - deploy immediately

---

## 🎨 Quick Customization

### Update Menu Items
**File:** `src/pages/MenuPage.tsx`

Find the `menuItems` array and edit:
```typescript
{
  name: 'Your Dish Name',
  description: 'Description here',
  price: 'PKR 500',
  category: 'karahi',
  spice: 2,
  image: 'https://your-image-url.com'
}
```

### Update Contact Information
**Files to edit:**
- `src/components/Header.tsx` - Phone number
- `src/components/Footer.tsx` - Full contact details
- `src/pages/ContactPage.tsx` - All contact info

**Search and replace:**
- Phone: `+92 308 4761633` → Your number
- Email: `info@pindrestaurant.com` → Your email

### Update Opening Hours
**File:** `src/pages/ContactPage.tsx`

Find the `openingHours` array and modify.

### Change Colors
**File:** `src/index.css`

Edit the CSS variables:
```css
:root {
  --color-primary: #d97706;    /* Your color */
  --color-secondary: #92400e;  /* Your color */
}
```

---

## 🌐 Deploy to Web (Free!)

### Option 1: Netlify (Easiest)
1. Create account at https://netlify.com
2. Drag and drop the `dist/index.html` file
3. Done! Your site is live

### Option 2: Vercel
1. Install: `npm install -g vercel`
2. Run: `vercel`
3. Follow prompts

### Option 3: Traditional Hosting
1. Build: `npm run build`
2. Upload `dist/index.html` to your web host
3. Done!

---

## 📞 Important URLs to Update

After deployment, update these:
- WhatsApp links (currently: +92 308 4761633)
- Google Maps coordinates (currently: 31.634°N, 74.134°E)
- Email addresses (currently: info@pindrestaurant.com)

---

## 🆘 Common Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 📚 More Help?

- **Full Documentation:** See README.md
- **Deployment Guide:** See DEPLOYMENT.md
- **Project Details:** See PROJECT_SUMMARY.md

---

## ✅ Pre-Launch Checklist

Before going live:
- [ ] Update contact phone numbers
- [ ] Update email addresses
- [ ] Customize menu items and prices
- [ ] Update restaurant images (if using local)
- [ ] Test on mobile phone
- [ ] Test WhatsApp links
- [ ] Test phone call links
- [ ] Verify Google Maps location
- [ ] Check all pages load correctly

---

## 🎉 You're Ready!

Your professional restaurant website is ready to deploy. 

**Need help?** Check the documentation files or rebuild with `npm run build`.

**Ready to deploy?** See DEPLOYMENT.md for detailed instructions.

---

**Built with:** React + Vite + Tailwind CSS  
**Status:** Production Ready ✅  
**Support:** Full documentation included
