# AGENTS.md — AI Agent Guide for `aadum-revamp`

This file provides operating rules and architecture context for AI coding agents working on **The Asian Academy of Diagnostic Ultrasound & Musculoskeletal Disorders (AADUM)** website.

---

## 1. Project Overview & Hosting Model

- **Stack**: Next.js 15 (App Router, `output: "export"`), React 19, TypeScript (strict), Tailwind CSS v4, Lucide React.
- **100% Static Export**: Every route must remain statically prerenderable (`○`). Do **not** introduce server-only APIs, server `searchParams` props, Node runtime route handlers, or dynamic SSR pages that break `output: "export"`.
- **Dual-Path Hosting**:
  - GitHub Pages project URL (`https://kenhung-hk.github.io/aadum-revamp/`) builds with `NEXT_PUBLIC_BASE_PATH=/aadum-revamp`.
  - Custom domain (`https://aadum.co/`, enabled automatically when `public/CNAME` exists) and Vercel build with `NEXT_PUBLIC_BASE_PATH=""`.
  - **CRITICAL RULE**: Always wrap every local asset path (`/images/...`, `/posters/...`) in `assetPath()` from `src/lib/assets.ts`. Never hardcode raw `<img src="/images/...">` without `assetPath(...)`, or images will 404 on GitHub Pages subpath builds.

---

## 2. Workspace Skills (Use These First!)

Before editing content, read and follow the relevant skill in `.agents/skills/`:

| Task | Skill Path |
| :--- | :--- |
| Add, edit, or retire upcoming courses, fees, dates, or posters | `.agents/skills/update-courses/SKILL.md` |
| Archive a completed workshop, lecture, fellowship, or webinar + photos | `.agents/skills/archive-event/SKILL.md` |
| Edit bios, qualifications, mission, welcome letter, contacts, or domain | `.agents/skills/update-site-content/SKILL.md` |

---

## 3. Data Sources (Single Source of Truth)

Keep routine content changes in `src/data/` rather than editing page components:

- **`src/data/site.ts`**:
  - `siteConfig`: contact phone (`+852 9639 5826`), WhatsApp link, Instagram (`@mskusg`, `@dr.alexchan_hk`), Dr Cure clinic (`https://physioalex.com/`), Central HK office, Kwai Chung training venue (Pacific Medical Systems).
  - `stats`: hero KPI metrics (`104+`, `6`, `19+`, `≤12`).
  - `collaboratingInstitutions`: universities, hospitals, and medical societies list.
  - `presidentWelcome`: Dr. Alex Chan's verbatim welcome address.
  - `missionCharter`: mission statement, 5 strategic pillars, and closing charter.
  - `leadershipTeam`: Dr. Alex Chan & Dr. Samuel Chan profiles and qualifications.
  - `courses`: all upcoming courses (`CourseItem[]`).
  - `featuredGallery`: homepage gallery photos (marquee 2026 highlights + 13 workshop slides).
- **`src/data/archive.ts`**:
  - `archiveEvents`: chronological record (newest first) of all 104+ completed events, each with `id`, `title`, `description`, `date`, `year`, `region`, `category`, `photoCount`, and `images: string[]`.

---

## 4. Media & Image Conventions

- **Filenames**: Always lowercase kebab-case ASCII (e.g. `ev-105-1.jpg`, `upper-limb-group-20.pdf`). Never commit raw `WhatsApp Image ...`, `Screenshot ...`, or Unicode/narrow-no-break-space filenames.
- **Course Posters (`public/posters/`)**:
  - For PDF posters, always generate a JPEG preview so cards and lightboxes load instantly:
    ```bash
    pdftoppm -jpeg -r 140 -singlefile public/posters/<slug>.pdf public/posters/<slug>-preview
    ```
  - Read the rendered preview image to transcribe exact fees, early-bird tuition, dates, time, capacity, and syllabus bullets. Never invent pricing or dates.
- **Archive & Event Photos (`public/images/archive/`, `public/images/events/`)**:
  - Always correct EXIF rotation and resize to max `1080px` progressive JPEG (`quality ~76–80`, ~80–150 KB each) to keep GitHub Pages fast and lightweight.
- **Brand Crest (`public/images/brand/aadum-crest.png`)**:
  - Keep as a clean transparent circle with no extra outer ring/border around it in the navbar or footer.

---

## 5. UI & Mobile UX Standards

- Maintain the **clinical-academic aesthetic**: deep navy (`#071521` / `#0b1f30`), diagnostic ultrasound cyan (`#2b8fc2` / `#56afd5`), subtle academic gold (`#b28e4e`), high-contrast ink on archival paper (`#f8fafc` / `#ffffff`).
- **Mobile (`390×844`) requirements**:
  - Zero horizontal overflow (`scrollWidth <= innerWidth`).
  - Minimum `44×44px` (`min-h-[44px]`) touch targets on interactive buttons, filter pills, form controls, and modal close/arrow controls.
  - Never truncate essential course metadata (dates, hours, capacity, syllabus titles) on mobile screens.

---

## 6. Verification & Deployment Workflow

Before committing and pushing to `main`:

1. Verify static export passes cleanly with GitHub Pages subpath:
   ```bash
   NEXT_PUBLIC_BASE_PATH=/aadum-revamp npm run build
   ```
2. Confirm `out/` is generated with zero TypeScript errors and zero dynamic (`ƒ`) routes.
3. Never commit secrets, `.env*.local`, or GitHub tokens (`ghp_*`, `github_pat_*`).
4. Commit with a clear conventional commit message (e.g. `content(courses): add Upper Limb Group 20`) and push to `origin main`.
5. Pushing to `main` automatically runs `.github/workflows/deploy-pages.yml` and publishes to GitHub Pages.
