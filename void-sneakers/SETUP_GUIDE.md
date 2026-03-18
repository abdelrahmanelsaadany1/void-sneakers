# VOID — Complete Setup & Deployment Guide

## Folder Structure

```
void-sneakers/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── cursor/
│   │   │   │   ├── cursor.component.ts
│   │   │   │   └── cursor.component.scss
│   │   │   ├── loader/
│   │   │   │   ├── loader.component.ts
│   │   │   │   └── loader.component.scss
│   │   │   ├── navbar/
│   │   │   │   ├── navbar.component.ts
│   │   │   │   └── navbar.component.scss
│   │   │   └── cart/
│   │   │       ├── cart.component.ts
│   │   │       └── cart.component.scss
│   │   ├── pages/
│   │   │   ├── home/
│   │   │   │   ├── home.component.ts
│   │   │   │   ├── home.component.html
│   │   │   │   └── home.component.scss
│   │   │   ├── products/
│   │   │   │   ├── products.component.ts
│   │   │   │   ├── products.component.html
│   │   │   │   └── products.component.scss
│   │   │   ├── product-detail/
│   │   │   │   ├── product-detail.component.ts
│   │   │   │   ├── product-detail.component.html
│   │   │   │   └── product-detail.component.scss
│   │   │   └── about/
│   │   │       ├── about.component.ts
│   │   │       ├── about.component.html
│   │   │       └── about.component.scss
│   │   ├── services/
│   │   │   └── product.service.ts
│   │   ├── models/
│   │   │   └── product.model.ts
│   │   ├── app.component.ts
│   │   ├── app.config.ts
│   │   └── app.routes.ts
│   ├── styles/
│   │   └── main.scss
│   ├── index.html
│   └── main.ts
├── angular.json
├── package.json
├── tsconfig.json
└── tsconfig.app.json
```

---

## Step-by-Step Terminal Commands

### 1. Install Node.js (if not installed)
```bash
# macOS with Homebrew
brew install node

# Or download from https://nodejs.org (LTS version)
node --version   # Should be 18+
npm --version
```

### 2. Install Angular CLI globally
```bash
npm install -g @angular/cli@17
ng version
```

### 3. Create the project
```bash
# Option A — Use the provided files (recommended)
mkdir void-sneakers
cd void-sneakers
# Copy all provided files into this directory maintaining folder structure

# Option B — Scaffold fresh and replace files
ng new void-sneakers \
  --style=scss \
  --routing=true \
  --standalone \
  --skip-git
cd void-sneakers
```

### 4. Install dependencies
```bash
npm install
npm install gsap locomotive-scroll
npm install --save-dev @types/gsap
```

### 5. Run development server
```bash
ng serve --open
# App opens at http://localhost:4200
```

### 6. Build for production
```bash
ng build --configuration production
# Output in dist/void-sneakers/
```

---

## Deploy to Vercel (Free)

### Option A — Vercel CLI (Fastest)
```bash
# Install Vercel CLI
npm install -g vercel

# Inside your project directory
vercel

# Follow prompts:
# Set up and deploy? Y
# Which scope? (your account)
# Link to existing project? N
# Project name: void-sneakers
# In which directory is your code located? ./
# Want to override settings? Y
# Build Command: ng build --configuration production
# Output Directory: dist/void-sneakers/browser
# Install Command: npm install
```

### Option B — GitHub + Vercel (Recommended for ongoing)
```bash
# 1. Create GitHub repo at github.com/new

# 2. Push your code
git init
git add .
git commit -m "feat: initial VOID sneakers project"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/void-sneakers.git
git push -u origin main

# 3. Go to https://vercel.com
#    → New Project → Import from GitHub
#    → Select void-sneakers
#    → Framework: Angular (auto-detected)
#    → Build Command: ng build --configuration production
#    → Output Directory: dist/void-sneakers/browser
#    → Deploy
```

### vercel.json (create in project root for SPA routing)
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

---

## GSAP Notes

This project uses GSAP v3 with:
- **Core**: Tweens, Timelines
- **ScrollTrigger**: Scroll-based animations
- **SplitText**: Text splitting (Club GSAP plugin — if you have a license, add it; otherwise the text animations use CSS-class splits)

If you DON'T have a GSAP Club membership, replace SplitText references with manual DOM splitting:
```typescript
// Replace SplitText usage with:
const lines = el.querySelectorAll('.split-line span');
gsap.from(lines, { y: 80, opacity: 0, stagger: 0.1, duration: 1 });
```

The project is structured to work without SplitText — HTML templates already wrap text in `.split-line > span` elements manually.

---

## Locomotive Scroll Integration

Locomotive Scroll v4 is included in dependencies. To enable it on a page:

```typescript
import LocomotiveScroll from 'locomotive-scroll';

// In AfterViewInit:
const scroll = new LocomotiveScroll({
  el: document.querySelector('[data-scroll-container]') as HTMLElement,
  smooth: true,
  multiplier: 0.8,
  lerp: 0.08
});

// Connect with ScrollTrigger:
ScrollTrigger.scrollerProxy('[data-scroll-container]', {
  scrollTop(value) {
    return arguments.length
      ? scroll.scrollTo(value, { duration: 0, disableLerp: true })
      : scroll.scroll.instance.scroll.y;
  },
  getBoundingClientRect() {
    return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
  }
});

scroll.on('scroll', ScrollTrigger.update);
ScrollTrigger.addEventListener('refresh', () => scroll.update());
ScrollTrigger.refresh();
```

Add `data-scroll-container` to your page wrapper, and `data-scroll` + `data-scroll-speed` to elements for parallax.

---

## Environment Notes

- **Node**: 18+
- **Angular**: 17.3+
- **GSAP**: 3.12+
- The custom cursor is disabled on touch devices automatically (pointer:none only on desktop)
- All images use Unsplash (no auth required, works in production)
- Fonts load from Google Fonts CDN

---

## Performance Optimizations Applied

1. Lazy-loaded routes (all pages use `loadComponent`)
2. `will-change: transform` on animated elements
3. Image `object-fit: cover` prevents layout shifts
4. CSS variables for instant theming
5. `ScrollTrigger.getAll().forEach(t => t.kill())` in `ngOnDestroy` prevents memory leaks
6. GSAP animations use `ease: 'power4.out'` for 60fps smoothness

---

## Missing Files Checklist — Add These After Extracting

### 1. src/favicon.ico
Create as an empty placeholder or use any .ico file.

### 2. src/assets/fonts/ (optional)
If you want self-hosted fonts instead of Google CDN, download from:
- Cormorant Garamond: https://fonts.google.com/specimen/Cormorant+Garamond
- DM Sans: https://fonts.google.com/specimen/DM+Sans

### 3. Fix Angular build — add `SplitText` check
Since SplitText is a GSAP Club plugin, guard imports:
```typescript
// In any component using SplitText:
try {
  const { SplitText } = await import('gsap/SplitText');
  gsap.registerPlugin(SplitText);
  // use SplitText here
} catch {
  // fallback to manual .split-line spans in HTML
}
```

### 4. Strict TypeScript fixes
If TypeScript strict mode complains, add to affected components:
```typescript
// Before accessing native elements after view init:
if (!this.heroRef?.nativeElement) return;
```

### 5. Production image optimization
Replace Unsplash URLs with your own images:
```scss
// Use Next-gen format + proper sizes:
// ?w=800&q=80&fm=webp
```
