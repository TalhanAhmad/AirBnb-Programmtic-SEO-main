# 🎯 DEPLOYMENT PRE-PRODUCTION CHECKLIST

## ✅ Configuration Updates Required

### 1. **Domain Replacement** (CRITICAL)
```bash
Find and replace in entire project:
- "yourhotels.pk" → "your-actual-domain.com"

Files to update:
- src/lib/pseo.js
- src/app/robots.js
- src/app/sitemap.js
- src/lib/analytics.js (if updated)
```

### 2. **Google Analytics 4 Setup**
```
[ ] Get GA4 Measurement ID: https://analytics.google.com
[ ] Replace "G-XXXXXXXXXX" with your ID in:
    - src/app/layout.js (2 places)
    - src/lib/analytics.js
```

### 3. **Google Search Console**
```
[ ] Verify domain: https://search.google.com/search-console
[ ] Get verification code
[ ] Replace "YOUR_GOOGLE_VERIFICATION_CODE" in src/app/layout.js
```

### 4. **Hotjar (Optional but Recommended)**
```
[ ] Sign up: https://www.hotjar.com
[ ] Get Hotjar ID
[ ] Replace "0000000" in src/app/layout.js
```

---

## 📝 Pre-Deployment Testing

### Page Testing
```
[ ] Home page loads in < 2s
[ ] Visit /peshawar/hotels
[ ] Visit /peshawar/hotels/serena-peshawar
[ ] Click "Reserve Now" button
[ ] Click "Check Availability" button
[ ] Test all filters
[ ] Test sorting
```

### Mobile Testing
```
[ ] Test on iPhone (Safari)
[ ] Test on Android (Chrome)
[ ] Check responsive layout
[ ] Verify buttons are clickable
[ ] Text is readable
```

### SEO Testing
```
[ ] Run: https://pagespeed.web.dev
[ ] Check Core Web Vitals (LCP, FID, CLS)
[ ] Validate structured data: https://schema.org/validator
[ ] Check /sitemap.xml loads
[ ] Check /robots.txt loads
```

### Links
```
[ ] All internal links working
[ ] No 404 errors in console
[ ] External links open in new tab
[ ] Phone numbers are clickable
```

---

## 🚀 Deployment Commands

```bash
# 1. Install dependencies
npm install

# 2. Build for production
npm run build

# 3. Test production build locally
npm run start

# 4. Delete build (if deploying elsewhere)
rm -rf .next

# 5. Deploy to Vercel (Recommended)
vercel deploy --prod
```

---

## 📊 Post-Deployment Actions

### Day 1
```
[ ] Verify site is live
[ ] Test all pages loading
[ ] Check no console errors
[ ] Verify GA4 tracking (check realtime)
```

### Day 2-3
```
[ ] Submit to Google Search Console
[ ] Check indexing status
[ ] Monitor Core Web Vitals
[ ] Verify sitemaps accepted
```

### Week 1
```
[ ] Daily check: Google Search Console
[ ] Monitor: Indexing progress
[ ] Analyze: GA4 traffic patterns
[ ] Track: Bounce rate per city page
```

### Month 1
```
[ ] Analyze GA4 data:
    - Which cities get most traffic?
    - Which hotels most viewed?
    - Which cities have highest bounce rate?
[ ] Optimize underperforming pages
[ ] Add more content if needed
```

---

## 🔍 Verification Links

Open these in browser after deployment:

1. **Sitemap Testing**
   ```
   https://your-domain.com/sitemap.xml
   Should show 35+ URL entries
   ```

2. **Robots.txt**
   ```
   https://your-domain.com/robots.txt
   Should show Allow / and sitemap URL
   ```

3. **Mobile Friendly**
   ```
   https://search.google.com/test/mobile-friendly?url=https://your-domain.com
   Should show: Page is mobile friendly ✓
   ```

4. **Page Speed**
   ```
   https://pagespeed.web.dev/?url=https://your-domain.com
   Target: 90+ performance score
   ```

5. **Structured Data**
   ```
   https://schema.org/validator
   Paste: https://your-domain.com/peshawar/hotels/serena-peshawar
   Should show valid Hotel schema
   ```

6. **Schema.org Test**
   ```
   https://search.google.com/test/rich-results?url=https://your-domain.com
   Should show: Rich results found
   ```

---

## 📈 Success Metrics (30 Days)

| Metric | Target | Actual | Status |
|--------|--------|--------|--------|
| Pages Indexed | 2000+ | | ⏳ |
| Organic Traffic | 100+/day | | ⏳ |
| Avg Session Duration | 2+ min | | ⏳ |
| Bounce Rate | <40% | | ⏳ |
| Core Web Vitals | All Green | | ⏳ |
| Mobile Friendly | 100% | | ⏳ |

---

## ⚠️ Common Issues & Fixes

### Issue: Pages not indexing
**Solution:**
1. Submit sitemap to Google Search Console
2. Request indexing for important pages
3. Check robots.txt isn't blocking indexing
4. Wait 2-4 weeks

### Issue: Slow page speed
**Solution:**
1. Enable image optimization in next.config
2. Reduce database queries
3. Use CDN for static files
4. Minify CSS/JS

### Issue: Low click-through rate
**Solution:**
1. Optimize meta descriptions (160 chars)
2. Add power words: "Best", "Top", "Free"
3. Include numbers: "50+", "4.8 stars"
4. Include city name in title

### Issue: High bounce rate
**Solution:**
1. Check page loads within 2s
2. Improve content relevance
3. Make CTA buttons more visible
4. Add related links

---

## 🎉 You're Ready to Deploy!

**Final Checklist:**
- [ ] All code reviewed
- [ ] All links tested
- [ ] GA4 configured
- [ ] GSC verified
- [ ] Domain replacement done
- [ ] Build passes with no errors

**Deploy Command:**
```bash
vercel deploy --prod
```

**Next:** Monitor GA4 for first week! 📊
