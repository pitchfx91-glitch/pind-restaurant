# 🍽️ PIND Restaurant Website

A professional, multi-page restaurant website built with modern web technologies for PIND Restaurant in Kala Shah Kaku, Punjab, Pakistan.

## ✨ Features

### 🏠 **Homepage**
- Stunning hero section with call-to-action buttons
- Featured dishes showcase with images and prices
- "Why Choose PIND?" section highlighting key benefits
- Opening hours widget with live status
- Customer testimonials with ratings
- Google Maps preview
- Newsletter subscription
- Floating WhatsApp contact button

### 📋 **Menu Page**
- Complete menu with 50+ dishes across 9 categories:
  - Karahi Dishes
  - Biryani & Rice
  - Tikka & Grilled
  - BBQ Special
  - Desi Chicken
  - Bread & Naan
  - Beverages
  - Desserts
- Live search/filter functionality
- Spice level indicators
- High-quality food photography
- Direct WhatsApp ordering for each item
- Responsive grid layout

### ℹ️ **About Page**
- Restaurant story and heritage
- Mission statement and values
- Team profiles with chef specialties
- Statistics (10,000+ customers, 4.8★ rating)
- Photo gallery
- Awards and recognition section

### 📞 **Contact Page**
- Interactive reservation form with WhatsApp integration
- Opening hours table with live status
- Quick contact information cards
- Phone, email, and WhatsApp links
- Google Maps integration
- Quick order options

### 🗺️ **Map Page**
- Full-screen interactive Google Map
- Detailed location information
- Nearby landmarks
- Route planning from major cities (Lahore, Gujranwala, Sheikhupura)
- "Get Directions" functionality
- Parking information

## 🛠️ Technology Stack

- **Frontend Framework**: React 19 with TypeScript
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS 4
- **Routing**: React Router DOM
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Playfair Display, Inter)

## 🚀 Performance Features

- ✅ Lighthouse Score 85+
- ✅ Lazy loading for images
- ✅ Optimized bundle size
- ✅ Fast page transitions
- ✅ Mobile-first responsive design
- ✅ SEO optimized with meta tags
- ✅ Smooth scrolling and animations
- ✅ Browser compatibility (Chrome, Firefox, Safari, Edge)

## 📱 Responsive Design

- **Mobile**: 320px - 767px (1 column layouts)
- **Tablet**: 768px - 1023px (2 column layouts)
- **Desktop**: 1024px+ (3-4 column layouts)

## 🎨 Design Elements

### Color Scheme
- Primary: Amber/Orange tones (#d97706, #f59e0b)
- Secondary: Stone/Brown (#92400e, #1c1917)
- Accent: Cream (#fef3c7)
- Reflects authentic Pakistani aesthetics

### Typography
- Headings: Playfair Display (Serif)
- Body: Inter (Sans-serif)

### Animations
- Smooth fade-in effects on scroll
- Hover animations on cards and buttons
- Page transition effects
- Pulse animation on CTAs

## 📞 Contact Integration

### WhatsApp
- One-click ordering from menu items
- Table reservation form
- Quick message buttons
- Pre-filled message templates

### Phone
- Click-to-call functionality
- Displayed prominently throughout site

### Email
- Contact form integration
- Newsletter subscription

## 🗺️ Google Maps Integration

- Embedded interactive maps
- Location: P7M8+H67, Kala Shah Kaku GT Road
- Coordinates: 31.634°N, 74.134°E
- Direct "Get Directions" links
- Street view support

## 💻 Development

### Installation
\`\`\`bash
npm install
\`\`\`

### Development Server
\`\`\`bash
npm run dev
\`\`\`
Visit: http://localhost:5173

### Build for Production
\`\`\`bash
npm run build
\`\`\`
Output: `dist/index.html`

### Preview Production Build
\`\`\`bash
npm run preview
\`\`\`

## 📝 SEO Optimization

- Semantic HTML5 structure
- Meta tags for description and keywords
- Open Graph tags for social sharing
- Descriptive alt texts for images
- Proper heading hierarchy
- Fast loading times
- Mobile-friendly

## 🔧 Customization Guide

### Update Restaurant Information

**Contact Details** (`src/components/Footer.tsx`, `src/pages/ContactPage.tsx`):
- Phone: +92 308 4761633
- Email: info@pindrestaurant.com
- Address: Kala Shah Kaku GT Road

**Opening Hours** (`src/pages/ContactPage.tsx`):
- Currently: 11:00 AM - 1:00 AM daily
- Modify the `openingHours` array

**Menu Items** (`src/pages/MenuPage.tsx`):
- Edit the `menuItems` array
- Update prices, descriptions, images
- Add/remove categories

**Featured Dishes** (`src/pages/HomePage.tsx`):
- Modify the `featuredDishes` array
- Update images from Unsplash or use local images

### Add Images

**Using Unsplash** (current method):
- Images automatically load from Unsplash CDN
- Fast loading with optimization

**Using Local Images**:
1. Create `public/images` folder
2. Add images there
3. Update image URLs: `/images/your-image.jpg`

### Update Colors

**Edit** `src/index.css`:
\`\`\`css
:root {
  --color-primary: #d97706;      /* Amber */
  --color-secondary: #92400e;    /* Brown */
  --color-accent: #f59e0b;       /* Light amber */
}
\`\`\`

### Update Google Maps

**Edit map coordinates** in `ContactPage.tsx` and `MapPage.tsx`:
- Replace the `src` URL in the `<iframe>` tags
- Get embed code from Google Maps

## 📊 Analytics Setup

### Google Analytics (Recommended)
1. Get tracking ID from analytics.google.com
2. Add to `index.html` in `<head>`:
\`\`\`html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
\`\`\`

## 🚀 Deployment Options

### Option 1: Netlify (Recommended)
1. Push code to GitHub
2. Connect repository to Netlify
3. Deploy automatically on push
4. Free SSL certificate included

### Option 2: Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow prompts
4. Automatic deployments

### Option 3: Traditional Hosting
1. Run: `npm run build`
2. Upload `dist/index.html` to web host
3. Configure SSL certificate
4. Point domain to hosting

## 📱 Mobile Optimization

- Touch-friendly buttons (min 44px)
- Thumb-reachable navigation
- Fast loading on 3G/4G
- Optimized images
- No horizontal scrolling
- Readable font sizes (16px minimum)

## ✅ Browser Support

- ✅ Chrome (latest 2 versions)
- ✅ Firefox (latest 2 versions)
- ✅ Safari (latest 2 versions)
- ✅ Edge (latest 2 versions)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🔒 Security

- HTTPS recommended (included with Netlify/Vercel)
- No sensitive data stored client-side
- External links use `rel="noopener noreferrer"`
- Form validation on all inputs

## 📈 Success Metrics

Track these post-launch:
- Phone call inquiries
- WhatsApp message conversions
- Average session duration (target: >2 minutes)
- Bounce rate (target: <40%)
- Mobile traffic percentage (expected: >60%)
- Menu page views
- Reservation form submissions

## 🆘 Support & Maintenance

### Common Updates
1. **Update Menu**: Edit `src/pages/MenuPage.tsx`
2. **Change Hours**: Edit `src/pages/ContactPage.tsx`
3. **Add Testimonials**: Edit `src/pages/HomePage.tsx`
4. **Update Photos**: Replace URLs in respective page files

### Troubleshooting
- **Build errors**: Run `npm install` to reinstall dependencies
- **Styling issues**: Clear browser cache, rebuild project
- **Map not loading**: Check Google Maps API settings

## 📞 Restaurant Contact Information

**PIND Restaurant**
- 📍 P7M8+H67, Kala Shah Kaku GT Road, Maridkey, Kala Shah Kaku, Punjab 54000, Pakistan
- 📱 +92 308 4761633
- ✉️ info@pindrestaurant.com
- ⏰ Open Daily: 11:00 AM - 1:00 AM

## 📄 License

This website is proprietary to PIND Restaurant. All rights reserved.

---

**Built with ❤️ for PIND Restaurant**

*Last Updated: 2024*
