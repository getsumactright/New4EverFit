# 4Ever Fit — consultation redesign

Review build for Paul and Marley Urciaga. Astro static site in `site/`.

## Local development

Use Node 22.12 or newer. From `site/`, run `npm ci`, then `npm run dev`. Run `npm run build` for production output in `site/dist`.

## Review status

Live at https://4everfit.lifestyle. Every push to `main` builds and deploys the site to GitHub Pages (`.github/workflows/deploy-pages.yml`); the domain's DNS is at GoDaddy. The previous September site is kept on the `archive/september-main` branch.

The consultation form posts to Formspree. Set `formspreeId` in `site/src/config/business.ts`; while it is empty the form stays in preview mode and sends nothing. The receiving inbox is set in Formspree, not in this repo.

Form delivery was verified end-to-end on 2026-12-22, and the site is open to search engines.

## Editing

- Business details, flexible locations, services: `site/src/config/business.ts`
- Homepage: `site/src/pages/index.astro`
- Styling: `site/src/styles/global.css`
- Consultation interaction: `site/src/scripts/consultation.ts`
- Silver intro: `site/src/components/SilverIntro.astro`

The approved silver video is retained. The hero uses the client-supplied `4EverFitMain.jpg` gym photograph, cropped and retouched with imagegen on 2026-10-22, with responsive WebP variants and a JPEG fallback. Prior assessment components remain in source history/unused files and are not rendered by the redesigned page.
