# AADUM — The Asian Academy of Diagnostic Ultrasound & Musculoskeletal Disorders

Official revamped static website for **The Asian Academy of Diagnostic Ultrasound & Musculoskeletal Disorders (AADUM / 亞洲超聲波造影及肌骼痛症研究中心)**, built with **Next.js 15 (App Router, Static Export)**, **React 19**, and **Tailwind CSS v4**.

- **GitHub Pages**: https://kenhung-hk.github.io/aadum-revamp/
- **Vercel Preview**: https://aadum-revamp.vercel.app/

## Content Management with Agent Skills

This repository includes workspace **Agent Skills** under `.agents/skills/` so anyone working with Antigravity (or other Agent Skills-compatible coding assistants) can update website content safely via natural language:

| Skill | Location | Purpose |
| --- | --- | --- |
| `update-courses` | `.agents/skills/update-courses/SKILL.md` | Add/update upcoming courses, render JPEG previews from PDF posters, adjust fees/dates, and retire completed cohorts. |
| `archive-event` | `.agents/skills/archive-event/SKILL.md` | Record completed workshops, university seminars, international fellowships, or webinars in the 104+ event archive (`/events/archive`). |
| `update-site-content` | `.agents/skills/update-site-content/SKILL.md` | Edit leadership profiles, mission charter, president's welcome letter, contact details, or configure the `aadum.co` custom domain. |

Every push to `main` triggers `.github/workflows/deploy-pages.yml` and automatically publishes the updated static build to GitHub Pages.

## Local Development

```bash
npm install
npm run dev
```

To test a production static export locally:

```bash
npm run build
# Static files are emitted to ./out
```

## Custom Domain (`aadum.co`) on GitHub Pages

1. Add `public/CNAME` containing `aadum.co`.
2. Point your DNS `A` records to GitHub Pages (`185.199.108.153` – `185.199.111.153`) and `www` CNAME to `kenhung-hk.github.io`.
3. Push to `main` — the workflow automatically detects `public/CNAME` and switches `NEXT_PUBLIC_BASE_PATH` to root (`/`).
