# AADUM — Official Website

**The Asian Academy of Diagnostic Ultrasound & Musculoskeletal Disorders**  
亞洲超聲波造影及肌骼痛症研究中心

A modern, static-exported **Next.js 15** website built for clinical-academic credibility, fast mobile browsing, zero-maintenance GitHub Pages hosting, and AI-assisted content updates via workspace Agent Skills.

---

## Live URLs

| Environment | URL | Notes |
| :--- | :--- | :--- |
| **GitHub Pages (Primary)** | https://kenhung-hk.github.io/aadum-revamp/ | Auto-deployed from `main` via GitHub Actions |
| **Vercel Preview** | https://aadum-revamp.vercel.app/ | Root-path preview deployment |
| **GitHub Repository** | https://github.com/kenhung-hk/aadum-revamp | Source code, media, and Agent Skills |

---

## Site Architecture

All routes are statically prerendered (`output: "export"`, zero backend required):

| Route | Purpose | Data Source |
| :--- | :--- | :--- |
| `/` | Editorial hero, institutional recognition, course catalog preview, President's welcome letter, 5 mission pillars, 19-photo gallery | `src/data/site.ts` |
| `/mission/` | Institutional charter, 5 strategic pillars (*Educate, Innovate, Collaborate, Advocate, Empower*), core values | `src/data/site.ts` |
| `/leadership/` | Profiles & verified qualifications for President **Dr. Alex Chan** and Vice-President **Dr. Chan Hoi Chung, Samuel** | `src/data/site.ts` |
| `/events/` | Upcoming MSK ultrasound courses (Foundation, Advanced Series, Guided Dry Needling), official poster lightboxes, PDF brochures & Kwai Chung venue | `src/data/site.ts`, `public/posters/` |
| `/events/archive/` | Searchable & filterable archive of **104+ events (2024–2026)** and **374 full-resolution photos** with event lightboxes | `src/data/archive.ts`, `public/images/archive/` |
| `/resources/` | Official Instagram channels, Dr Cure Physiotherapy Centre (`physioalex.com`), downloadable PDF syllabi, equipment sponsor | `src/data/site.ts` |
| `/contact/` | Interactive enquiry form with WhatsApp handoff (`+852 9639 5826`), Central HK office & Kwai Chung training lab addresses | `src/data/site.ts`, `src/components/ContactForm.tsx` |

---

## Tech Stack

- **Framework**: Next.js 15 (App Router, `output: "export"`, `trailingSlash: true`)
- **UI & Styling**: React 19, Tailwind CSS v4, Lucide icons
- **Typography**: `Newsreader` (editorial serif), `Plus Jakarta Sans` (body), `JetBrains Mono` (course codes & specs)
- **Hosting / CI**: GitHub Pages via `.github/workflows/deploy-pages.yml`

---

## Repository Structure

```text
aadum-revamp/
├── AGENTS.md                         # Instructions for AI coding assistants working on this repo
├── README.md                         # Project documentation (this file)
├── .agents/skills/                   # Workspace Agent Skills for non-technical content updates
│   ├── update-courses/SKILL.md       # Add/update upcoming courses, dates, fees, and PDF posters
│   ├── archive-event/SKILL.md        # Archive completed workshops & optimize event photos
│   └── update-site-content/SKILL.md  # Edit bios, mission, contact info, or custom domain
├── .github/workflows/
│   └── deploy-pages.yml              # Builds static export & deploys to GitHub Pages on push to main
├── public/
│   ├── images/
│   │   ├── archive/                  # 374 optimized event photos (ev-001-1.jpg ... ev-104-6.jpg)
│   │   ├── brand/                    # Circular AADUM crest, favicon, Dr Cure logo
│   │   ├── events/                   # Featured 2026 international & university cover photos
│   │   ├── leadership/               # Clean studio portraits (Dr. Alex Chan & Dr. Samuel Chan)
│   │   └── workshops/                # All 13 original workshop carousel photos
│   └── posters/                      # Official course PDFs + pre-rendered JPEG previews
└── src/
    ├── app/                          # Next.js App Router pages (all static)
    ├── components/                   # Navbar, Footer, CourseCatalog, ArchiveExplorer, GalleryShowcase, ContactForm
    ├── data/
    │   ├── site.ts                   # Single source of truth for courses, bios, mission, contacts & gallery
    │   └── archive.ts                # Typed record of 104+ historical events and their photo arrays
    └── lib/
        └── assets.ts                 # assetPath() helper for seamless GitHub Pages subpath & custom domain support
```

---

## Updating Content with Agent Skills

Anyone opening this repository with an AI coding agent (Antigravity, Claude Code, Codex, etc.) can update the website using plain language—no manual React editing needed:

- **Post or update a course**: *"Use `update-courses` to add Upper Limb Group 20 on 15 March 2027 with this PDF poster."*
- **Archive a finished workshop**: *"Use `archive-event` to record our HKPA shoulder seminar from yesterday with these 4 photos."*
- **Edit leadership or contact info**: *"Use `update-site-content` to add a new qualification to Dr. Alex Chan's profile."*

See [AGENTS.md](./AGENTS.md) for full engineering and publishing conventions.

---

## Local Development

```bash
npm install
npm run dev
# Open http://localhost:3000
```

### Build Static Export Locally

```bash
# For root domain (aadum.co / Vercel):
npm run build

# For GitHub Pages subpath (kenhung-hk.github.io/aadum-revamp/):
NEXT_PUBLIC_BASE_PATH=/aadum-revamp npm run build
```

Static output is generated in `./out`.

---

## Connecting Custom Domain (`aadum.co`) to GitHub Pages

1. Create `public/CNAME` containing a single line:
   ```text
   aadum.co
   ```
2. At your DNS provider, configure:
   - `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` record for `www`: `kenhung-hk.github.io`
3. Commit and push `public/CNAME` to `main`. `.github/workflows/deploy-pages.yml` automatically detects `public/CNAME` and switches `NEXT_PUBLIC_BASE_PATH` from `/aadum-revamp` to root (`/`).
4. In GitHub **Settings → Pages**, verify **Enforce HTTPS** is checked once DNS propagates.

---

## Scoped Repository Access (Fine-Grained GitHub Token)

To give an editor or automation agent write access **only** to `kenhung-hk/aadum-revamp` (and no other repositories):

1. Open **https://github.com/settings/personal-access-tokens/new**.
2. Set **Repository access** → **Only select repositories** → select `kenhung-hk/aadum-revamp`.
3. Under **Repository permissions**, grant:
   - **Contents**: `Read and write` *(required by GitHub to push commits)*
   - **Metadata**: `Read-only` *(auto-selected)*
   - *(Optional)* **Workflows**: `Read and write` *(only if the editor needs to modify `.github/workflows/`)*
4. Never commit tokens into this repository—store them locally or in your credential manager.
