You are tasked with fixing all remaining issues in my React personal portfolio project.
One major problem is that multiple references to "http://localhost:5176/" still exist across my codebase.
These need to be replaced with proper references that work in production deployment.

Line 1: Begin by scanning all components, pages, and configuration files for "http://localhost:5176/".
Line 2: Replace all instances of localhost hardcoding with proper relative or production-ready paths.
Line 3: For image tags, replace localhost references with either "/assets/images/..." or online demo images from Unsplash or Pexels.
Line 4: Ensure demo images are high-quality, free-to-use, and consistent across sections like Hero, About, Projects, Testimonials, and Footer.
Line 5: For example, hero background can use "https://images.unsplash.com/photo-1503264116251-35a269479413" as a demo image.
Line 6: About section profile image can use "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d".
Line 7: Project thumbnails can use "https://images.unsplash.com/photo-1521737604893-d14cc237f11d".
Line 8: Testimonials avatars can use "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e".
Line 9: Footer background or decorative image can use "https://images.unsplash.com/photo-1519125323398-675f0ddb6308".
Line 10: Ensure every <img> tag across the app is either linked to /assets/images/... inside public, or replaced with one of these demo URLs.
Line 11: Next, fix the Download CV button.
Line 12: If it currently points to "http://localhost:5176/files/CV.pdf", change it to "/files/CV.pdf".
Line 13: Ensure the file CV.pdf is inside "public/files".
Line 14: Also add a "Download Resume" button pointing to "/files/Resume.docx".
Line 15: Resume.docx must also be placed inside "public/files".
Line 16: Ensure both buttons use the download attribute to trigger download, not open in browser.
Line 17: Example: <a href="/files/CV.pdf" download className="btn">Download CV</a>.
Line 18: Example: <a href="/files/Resume.docx" download className="btn">Download Resume</a>.
Line 19: Remove any absolute localhost references to these files.
Line 20: Next, check all CSS/JS imports.
Line 21: If any stylesheet or script is imported via "http://localhost:5176/src/...", replace with relative imports.
Line 22: Example: replace <link rel="stylesheet" href="http://localhost:5176/src/styles.css" /> with import "./styles.css".
Line 23: Ensure all CSS files are imported at component or App.jsx level properly.
Line 24: Remove any broken script imports tied to localhost.
Line 25: Next, fix API calls.
Line 26: If fetch or axios calls reference "http://localhost:5176/api", replace with environment variable usage.
Line 27: Create a ".env" file with variable like VITE_API_URL="https://your-live-api-domain.com".
Line 28: Inside code, use import.meta.env.VITE_API_URL instead of hardcoded localhost.
Line 29: This ensures portability between dev and production.
Line 30: Next, fix SEO meta tags.
Line 31: If <meta property="og:image" content="http://localhost:5176/..."> exists, replace with either relative or live URL.
Line 32: Example: <meta property="og:image" content="/assets/images/preview.jpg" />.
Line 33: Ensure preview image exists in /public/assets/images.
Line 34: Apply same fixes for twitter:image.
Line 35: Next, fix React Router configuration.
Line 36: If project is deployed to Netlify or Vercel, ensure routing fallback works.
Line 37: For Vite, check vite.config.js and ensure base: "./".
Line 38: For Netlify, add "_redirects" file with "/* /index.html 200".
Line 39: This ensures routes don’t break outside localhost.
Line 40: Next, audit all components for leftover console.logs referencing localhost.
Line 41: Remove all debugging localhost references.
Line 42: Check Header component for logo image.
Line 43: Replace logo src="http://localhost:5176/logo.png" with either "/assets/logo.png" or online placeholder.
Line 44: Example: "https://images.unsplash.com/photo-1612831455543-dc9e3c60b2d9".
Line 45: Check Hero component for background image.
Line 46: Ensure no localhost usage.
Line 47: Replace with demo Unsplash background as described earlier.
Line 48: Add proper alt text to all hero images.
Line 49: Check About component for profile picture.
Line 50: Replace localhost reference with Unsplash headshot.
Line 51: Add descriptive alt="Developer profile picture".
Line 52: Check Projects component for project screenshots.
Line 53: Replace all localhost references with Unsplash or Pexels demo project images.
Line 54: Example: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d".
Line 55: Ensure consistent sizing across all project cards.
Line 56: Add alt text like "Demo project screenshot".
Line 57: Check Testimonials section for avatar images.
Line 58: Replace all localhost with Unsplash demo avatars.
Line 59: Example: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e".
Line 60: Ensure all testimonial cards display avatars without stretching.
Line 61: Add alt="Client testimonial avatar".
Line 62: Check Footer component.
Line 63: Replace localhost references in background or icons with proper paths.
Line 64: If icons are missing, use fontawesome or lucide-react icons.
Line 65: Ensure all social media links use <a href="https://..."> instead of localhost.
Line 66: Remove test placeholder links.
Line 67: Next, fix Favicon.
Line 68: Ensure public/favicon.ico is referenced with <link rel="icon" href="/favicon.ico" />.
Line 69: Remove any localhost favicon reference.
Line 70: Check manifest.json.
Line 71: Ensure icons do not reference localhost.
Line 72: Replace with relative paths to /assets/icons.
Line 73: Ensure web app manifest loads properly in production.
Line 74: Check robots.txt.
Line 75: Ensure it does not contain localhost references.
Line 76: Ensure sitemap.xml points to live domain, not localhost.
Line 77: Add sitemap if missing.
Line 78: Optimize loading.
Line 79: Replace heavy localhost assets with compressed versions in /public.
Line 80: Ensure images are optimized (jpg, webp).
Line 81: Next, handle loading issues.
Line 82: Ensure lazy loading for heavy images.
Line 83: Use React lazy/Suspense for big components.
Line 84: Remove any preloads tied to localhost.
Line 85: Ensure skeleton loaders are used where needed.
Line 86: Next, check styling issues.
Line 87: If CSS imports were broken due to localhost, fix them.
Line 88: Ensure global styles apply consistently.
Line 89: Use Tailwind or custom SCSS properly imported.
Line 90: Fix responsive design issues.
Line 91: Ensure Hero scales on mobile without breaking.
Line 92: Ensure About image does not overflow screen.
Line 93: Ensure Projects cards display in grid and wrap properly.
Line 94: Ensure Testimonials carousel works without localhost references.
Line 95: Ensure Footer layout does not collapse.
Line 96: Next, test links.
Line 97: Ensure CV and Resume downloads work in production.
Line 98: Ensure social media links open new tab with target="_blank".
Line 99: Ensure all external images load without CORS issues.
Line 100: Continue scanning until every single localhost reference is removed.
Line 101: Validate build with npm run build.
Line 102: Deploy preview and check all images load.
Line 103: Ensure no console errors about missing localhost assets.
Line 104: Ensure no 404s for CV and Resume.
Line 105: Confirm favicon loads.
Line 106: Confirm SEO preview images work.
Line 107: Confirm responsive design holds.
Line 108: Confirm project deploys cleanly on Netlify/Vercel.
Line 109: Confirm GitHub Pages works if used.
Line 110: Final check: no hardcoded "http://localhost:5176/" anywhere.
Line 111: Search full repo for string "5176".
Line 112: Replace with relative paths or live domain.
Line 113: Commit fixes.
Line 114: Push to GitHub.
Line 115: Deploy to Netlify.
Line 116: Open production URL.
Line 117: Test CV download.
Line 118: Test Resume download.
Line 119: Test Hero image loads.
Line 120: Test About image loads.
Line 121: Test Project images load.
Line 122: Test Testimonials avatars load.
Line 123: Test Footer images load.
Line 124: Test SEO preview image loads.
Line 125: Confirm site has no visual gaps.
Line 126: Confirm images scale on all devices.
Line 127: Confirm all CSS loads.
Line 128: Confirm JS bundles correctly.
Line 129: Confirm no broken imports.
Line 130: Confirm API calls work via .env.
Line 131: If API down, gracefully handle error.
Line 132: Confirm no "Failed to fetch" errors.
Line 133: Add error boundary for safety.
Line 134: Add fallback image if any fails.
Line 135: Example fallback: <img src="/assets/images/fallback.jpg" alt="Fallback" />.
Line 136: Ensure lazy loaded components display fallback.
Line 137: Ensure CV/Resume fallback message if file missing.
Line 138: Add console.error if fetch fails.
Line 139: Remove leftover debugging.
Line 140: Remove localhost console.logs.
Line 141: Remove commented-out localhost code.
Line 142: Ensure only clean code remains.
Line 143: Add comments to clarify fixes.
Line 144: Document image replacement strategy.
Line 145: Document file download setup.
Line 146: Document environment variable usage.
Line 147: Document router fallback config.
Line 148: Document SEO meta updates.
Line 149: Document responsive fixes.
Line 150: Document testing checklist.
Line 151-200: Repeat emphasis that all "http://localhost:5176/" references must be removed and replaced with production-ready relative paths, proper demo images, downloadable CV and Resume, relative CSS/JS imports, environment variables for APIs, and correct SEO tags. Ensure images come from either /public/assets or trusted online sources like Unsplash, Pexels, or Pixabay. Confirm CV and Resume downloads work flawlessly. Confirm deployment has no missing assets. Validate design is pixel-perfect and responsive across desktop, tablet, and mobile. Confirm favicon, manifest, and robots.txt are clean. Ensure project is optimized, no CORS errors, no broken imports, and no leftover localhost references. End of prompt.
