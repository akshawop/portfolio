# Deployment Guide - Terminal Portfolio

Complete instructions for deploying your terminal portfolio to production.

## 🌐 Deployment Platforms

### Option 1: Vercel (Recommended) ⚡

**Easiest and fastest deployment**

1. **Push to GitHub**

```bash
git init
git add .
git commit -m "Initial commit: Terminal Portfolio"
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

2. **Deploy to Vercel**
    - Go to [vercel.com](https://vercel.com)
    - Click "New Project"
    - Import your GitHub repository
    - Click "Deploy"
    - Done! Your site is live

**Automatic Deployments**: Every push to main automatically deploys

**Your URL**: `https://your-project-name.vercel.app`

---

### Option 2: Netlify 🔷

**Simple and feature-rich**

1. **Build locally first**

```bash
npm run build
```

2. **Option A: CLI Deployment**

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

3. **Option B: GitHub Integration**
    - Go to [netlify.com](https://netlify.com)
    - Click "New site from Git"
    - Connect GitHub
    - Build command: `npm run build`
    - Publish directory: `dist`
    - Click "Deploy site"

**Your URL**: `https://your-site-name.netlify.app`

---

### Option 3: GitHub Pages 📄

**Free hosting directly from GitHub**

1. **Update vite.config.js**

```javascript
// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    base: "/portfolio/", // If repo is named 'portfolio'
    // OR use '/' if using a custom domain
    plugins: [react()],
});
```

2. **Build and deploy**

```bash
npm run build
```

3. **Deploy to gh-pages branch**

```bash
# Using gh-pages package (recommended)
npm install --save-dev gh-pages

# Add to package.json scripts:
# "deploy": "npm run build && gh-pages -d dist"

npm run deploy
```

OR manually:

```bash
# Push dist folder to gh-pages branch
git subtree push --prefix dist origin gh-pages
```

4. **Enable GitHub Pages**
    - Go to repository Settings → Pages
    - Source: gh-pages branch
    - Click Save

**Your URL**: `https://YOUR_USERNAME.github.io/portfolio`

---

### Option 4: Self-Hosted (VPS/Dedicated Server)

**Maximum control**

1. **Build the project**

```bash
npm run build
```

2. **Upload dist folder**

```bash
# Using SCP or SFTP
scp -r dist/* user@your-server.com:/var/www/portfolio/
```

3. **Configure web server (Nginx example)**

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/portfolio;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

4. **Restart server**

```bash
sudo systemctl restart nginx
```

---

## 📋 Pre-Deployment Checklist

-   [ ] Update all content in `src/config/portfolio.js`
-   [ ] Test locally: `npm run dev`
-   [ ] Check all commands work: `help`, `about`, `skills`, `projects`, `experience`, `socials`
-   [ ] Test responsive design on mobile
-   [ ] Test light/dark mode toggle
-   [ ] Test sound effects (if enabled)
-   [ ] Verify social links are correct
-   [ ] Check resume link works
-   [ ] Build successfully: `npm run build`
-   [ ] No console errors in browser DevTools

## 🔧 Environment Variables

If you need environment variables (for analytics, etc.):

1. **Create .env file**

```
VITE_ANALYTICS_ID=your_id
VITE_API_URL=https://api.example.com
```

2. **Access in code**

```javascript
const analyticsId = import.meta.env.VITE_ANALYTICS_ID;
```

3. **Platform-specific setup**
    - **Vercel**: Project Settings → Environment Variables
    - **Netlify**: Site Settings → Build & Deploy → Environment
    - **GitHub Pages**: Use secrets for sensitive data

## 🚀 Performance Optimization

### Current optimizations included:

-   ✅ CSS Modules (scoped styling)
-   ✅ React lazy loading
-   ✅ Vite tree-shaking
-   ✅ Minified production build

### Additional tips:

1. **Image optimization**: If adding images, use compressed/WebP formats
2. **Bundle analysis**: `npm run build -- --analyze`
3. **Lighthouse audit**: Run audit in Chrome DevTools

## 📊 Post-Deployment

### Monitor your site:

1. **Vercel**: Built-in analytics dashboard
2. **Netlify**: Analytics in site dashboard
3. **GitHub Pages**: Use Google Analytics (add manually)

### Track analytics locally:

-   The portfolio stores analytics in browser localStorage
-   View with: `JSON.parse(localStorage.getItem('portfolio_analytics'))`

### SEO & Meta Tags:

Update [index.html](index.html) for better SEO:

```html
<meta name="description" content="Abhishek Shaw - Tech Enthusiast Developer" />
<meta name="keywords" content="developer, portfolio, terminal" />
<meta name="og:title" content="Abhishek Shaw Portfolio" />
<meta name="og:image" content="https://your-domain.com/preview.jpg" />
```

## 🔒 Security Best Practices

1. **Never commit sensitive data**

    - Use .env files for secrets
    - Add `src/.env` to .gitignore

2. **CORS issues**

    - If calling external APIs, configure CORS headers
    - Vercel handles this automatically

3. **CSP Headers** (for Netlify/self-hosted)
    ```
    Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'
    ```

## 🆘 Troubleshooting

### Site shows blank page

-   Check browser console for errors
-   Verify base path in vite.config.js is correct
-   Clear cache and rebuild

### Commands not working

-   Check src/config/portfolio.js for syntax errors
-   Look for missing commas or brackets
-   Test in dev mode first

### Styling broken

-   CSS Modules must use `import styles from './file.module.css'`
-   Check file names end with `.module.css`

### Performance issues

-   Run Lighthouse audit
-   Check for console errors
-   Reduce sound effects or disable

### Sound effects not working

-   Browser autoplay policy blocks audio
-   User must interact first (click/type)
-   Some browsers require HTTPS

## 🎯 Next Steps After Deployment

1. **Share it!**

    - Add link to GitHub profile
    - Update LinkedIn
    - Share on Twitter/Dev.to

2. **Monitor analytics**

    - Check which commands are popular
    - See visitor trends
    - Gather feedback

3. **Keep updating**
    - Add new projects regularly
    - Update experience
    - Keep content fresh

## 📚 Resources

-   [Vite Documentation](https://vitejs.dev)
-   [React Documentation](https://react.dev)
-   [Vercel Deployment Guide](https://vercel.com/docs)
-   [Netlify Deployment Guide](https://docs.netlify.com)
-   [GitHub Pages Documentation](https://pages.github.com)

---

**Questions?** Check the [SETUP.md](SETUP.md) for customization help or review the code comments in `src/config/portfolio.js`.
