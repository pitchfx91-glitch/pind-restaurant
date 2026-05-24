# 🚀 Deployment Guide - PIND Restaurant Website

## Quick Deployment Options

### Option 1: Netlify (Recommended - Easiest)

**Why Netlify?**
- ✅ Free hosting
- ✅ Automatic SSL certificate
- ✅ Global CDN
- ✅ Continuous deployment from Git
- ✅ Custom domain support

**Steps:**

1. **Create a GitHub account** (if you don't have one)
   - Go to https://github.com
   - Sign up for free

2. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - PIND Restaurant website"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

3. **Deploy to Netlify**
   - Go to https://netlify.com
   - Sign up with GitHub
   - Click "New site from Git"
   - Select your repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

4. **Configure Custom Domain** (Optional)
   - Go to Site settings → Domain management
   - Add your custom domain
   - Update DNS records as instructed

**Done!** Your site will be live at `https://your-site-name.netlify.app`

---

### Option 2: Vercel (Alternative)

**Steps:**

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Follow the prompts**
   - Login with GitHub/GitLab/Bitbucket
   - Confirm project settings
   - Wait for deployment

4. **Production deployment**
   ```bash
   vercel --prod
   ```

**Live URL:** `https://your-project.vercel.app`

---

### Option 3: Traditional Web Hosting (cPanel/FTP)

**For shared hosting services:**

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Upload files**
   - Open your hosting cPanel or FTP client (FileZilla)
   - Navigate to `public_html` or `www` folder
   - Upload the `dist/index.html` file
   - That's it! Single file upload.

3. **Configure SSL**
   - Most hosts offer free SSL (Let's Encrypt)
   - Enable SSL in your hosting control panel

4. **Set custom domain**
   - Point your domain to your hosting server
   - Update DNS A records

---

## Custom Domain Setup

### Connecting Your Domain

**If you bought a domain (e.g., pindrestaurant.com):**

1. **For Netlify/Vercel:**
   - Add domain in platform settings
   - Update nameservers or A/CNAME records

2. **DNS Records to Add:**
   ```
   Type: A
   Name: @
   Value: [Your hosting IP or Netlify IP]
   
   Type: CNAME
   Name: www
   Value: [your-site.netlify.app or vercel.app]
   ```

3. **Wait for DNS propagation** (up to 48 hours, usually <1 hour)

---

## SSL Certificate Setup

### Free SSL with Let's Encrypt

**Netlify/Vercel:** Automatic SSL ✅

**cPanel Hosting:**
1. Go to cPanel → SSL/TLS
2. Click "Let's Encrypt SSL"
3. Select your domain
4. Click "Issue"

**Manual Setup:**
- Use Certbot: https://certbot.eff.org/
- Follow platform-specific instructions

---

## Environment Configuration

### Update Google Maps API (Optional for better maps)

1. **Get API Key:**
   - Go to https://console.cloud.google.com/
   - Create a project
   - Enable "Maps JavaScript API" and "Maps Embed API"
   - Create credentials (API key)

2. **Add to your maps iframe:**
   Replace the iframe `src` URLs in:
   - `src/pages/HomePage.tsx`
   - `src/pages/ContactPage.tsx`
   - `src/pages/MapPage.tsx`
   
   Add `&key=YOUR_API_KEY` to the URL

---

## Performance Optimization

### Enable Gzip Compression

**Netlify:** Built-in ✅

**cPanel (.htaccess):**
```apache
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript
</IfModule>
```

### Enable Browser Caching

**Add to .htaccess:**
```apache
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>
```

---

## Post-Deployment Checklist

After deployment, verify:

- [ ] All pages load correctly (Home, Menu, About, Contact, Map)
- [ ] Navigation works smoothly
- [ ] WhatsApp buttons open correctly
- [ ] Phone links work on mobile
- [ ] Google Maps displays properly
- [ ] Forms submit successfully
- [ ] Images load properly
- [ ] Mobile responsive on all devices
- [ ] SSL certificate is active (https://)
- [ ] Page load time < 3 seconds
- [ ] No console errors (F12 in browser)

---

## Testing Tools

### Before Going Live:

1. **Lighthouse Test** (in Chrome DevTools)
   - Press F12
   - Go to "Lighthouse" tab
   - Run audit
   - Aim for 85+ score

2. **Mobile Test**
   - Google Mobile-Friendly Test: https://search.google.com/test/mobile-friendly
   - Enter your URL

3. **Speed Test**
   - GTmetrix: https://gtmetrix.com
   - PageSpeed Insights: https://pagespeed.web.dev

4. **Cross-Browser Testing**
   - Test on Chrome, Firefox, Safari, Edge
   - Test on mobile devices (iOS & Android)

---

## Monitoring & Analytics

### Setup Google Analytics

1. **Create account:** https://analytics.google.com
2. **Get tracking ID**
3. **Add to `index.html`** in the `<head>` section:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Setup Google Search Console

1. Go to https://search.google.com/search-console
2. Add your property (website)
3. Verify ownership
4. Submit sitemap

---

## Backup & Updates

### Regular Backups

**Automatic (Git):**
```bash
git add .
git commit -m "Update: [description]"
git push
```

**Manual:**
- Download `dist/index.html` after each build
- Store in safe location

### Making Updates

1. **Update content** in source files
2. **Test locally:** `npm run dev`
3. **Build:** `npm run build`
4. **Deploy:**
   - **Git platforms:** Push to GitHub (auto-deploys)
   - **Manual hosting:** Upload new `dist/index.html`

---

## Troubleshooting

### Common Issues

**"Site not loading"**
- Check DNS settings
- Wait for DNS propagation
- Clear browser cache

**"Images not showing"**
- Check image URLs
- Verify file paths
- Check CORS settings

**"WhatsApp not opening"**
- Verify phone number format
- Check URL encoding
- Test on mobile device

**"Map not displaying"**
- Check Google Maps embed URL
- Verify API key (if using)
- Check browser console for errors

**"Slow loading"**
- Check image sizes (should be < 500KB each)
- Enable gzip compression
- Use CDN (Netlify/Vercel have built-in CDN)

---

## Support Contacts

**For technical issues:**
- Check project README.md
- Review error logs in browser console (F12)
- Check build logs on deployment platform

**For hosting support:**
- Netlify: https://docs.netlify.com
- Vercel: https://vercel.com/docs
- cPanel: Contact your hosting provider

---

## Cost Breakdown

### Free Tier (Recommended for start)
- **Hosting:** $0 (Netlify/Vercel)
- **SSL:** $0 (Included)
- **CDN:** $0 (Included)
- **Domain:** ~$10-15/year (optional)

**Total:** $0-15/year

### Paid Hosting (If needed later)
- Shared hosting: $3-10/month
- VPS hosting: $20-50/month
- Dedicated: $100+/month

---

## Going Live Checklist

- [ ] Final content review
- [ ] Test all links and buttons
- [ ] Verify contact information
- [ ] Test on multiple devices
- [ ] Check loading speed
- [ ] Enable SSL
- [ ] Setup analytics
- [ ] Submit to Google Search Console
- [ ] Share on social media
- [ ] Add to Google My Business
- [ ] Print QR code for in-restaurant use

---

**🎉 Congratulations! Your website is live!**

Share it with customers:
- 📱 Print QR codes for tables
- 🌐 Add to business cards
- 📧 Include in email signatures
- 📱 Add to WhatsApp status
- 📱 Share on social media

---

*For questions or assistance, refer to the main README.md file.*
