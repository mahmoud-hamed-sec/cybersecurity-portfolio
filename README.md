# cybersecurity-portfolio
Professional Cybersecurity Portfolio — SOC Analyst & Incident Response

**Live Site:** https://mahmoud-hamed-sec.github.io/cybersecurity-portfolio/

**GitHub Repository:** https://github.com/mahmoud-hamed-sec/cybersecurity-portfolio

**LinkedIn:** https://www.linkedin.com/in/mahmoud-hamed22/

**TryHackMe:** https://tryhackme.com/p/Mahmoudx22

**CyberDefenders:** https://cyberdefenders.org/p/Mahmoud_Hamed

## Tech
- [Astro](https://astro.build) static site (near-zero JS) deployed to GitHub Pages via GitHub Actions
- Build-time image optimization (`scripts/optimize-images.mjs` + sharp): responsive WebP, lazy loading
- Certificate filtering/search + lightbox, scroll reveal, sticky nav with scroll-spy
- Contact form via Formspree

## Develop
```bash
npm install
npm run dev     # optimizes images, then starts Astro dev server
npm run build   # outputs dist/
```

Original certificate images/PDFs live in the repo root; the build generates
optimized copies under `public/images` and `public/files` (gitignored).
