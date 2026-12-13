---
name: update-site-content
description: >-
  Update AADUM institutional copy, leadership profiles and qualifications,
  president's welcome letter, mission & vision charter, contact details,
  training venue, collaborating institutions, resources links, or custom domain
  configuration. Use for any general content or metadata update across the site.
---

# Update AADUM Institutional Content & Site Settings

Most copy, links, leadership bios, and contact information are centralized in `src/data/site.ts` so content edits rarely require modifying React components.

## Content Map (`src/data/site.ts`)
| What to Update | Symbol in `src/data/site.ts` | Pages Affected |
| --- | --- | --- |
| Phone, WhatsApp, Instagram, Central Office, Kwai Chung Venue | `siteConfig` | Navbar, Footer, Home, `/events`, `/resources`, `/contact` |
| Hero metrics (`104+`, `6`, `19+`, `≤12`) | `stats` | Home (`/`) |
| University & Medical Society names strip | `collaboratingInstitutions` | Home (`/`) |
| President's welcome address & signature | `presidentWelcome` | Home (`/`) |
| Mission statement, 5 pillars, closing charter | `missionCharter` | Home (`/`), `/mission` |
| Executive bios, portraits, & 12+ qualifications each | `leadershipTeam` | `/leadership` |
| Homepage gallery photos & captions | `featuredGallery` | Home (`/`) |

## Asset & Path Rules
- Place leadership portraits in `public/images/leadership/` and brand/partner logos in `public/images/brand/`.
- Always store paths in data files with a leading slash (e.g. `"/images/leadership/..."`). All components pass local paths through `assetPath()` from `src/lib/assets.ts` so they work both on GitHub Pages project URLs (`/aadum-revamp/...`) and root custom domains (`https://aadum.co/...`).

## Connecting the Custom Domain (`aadum.co`) on GitHub Pages
1. Create `public/CNAME` containing a single line:
   ```text
   aadum.co
   ```
2. Configure DNS at your registrar (`A` records pointing to GitHub Pages IPs `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`, plus `www` `CNAME` to `<username>.github.io`).
3. Push `public/CNAME` to `main`. `.github/workflows/deploy-pages.yml` automatically detects `public/CNAME` and switches `NEXT_PUBLIC_BASE_PATH` from `/aadum-revamp` to `""` (root).

## Verify & Publish
```bash
npm run build
git add -A
git commit -m "content: <concise summary of update>"
git push origin main
```
