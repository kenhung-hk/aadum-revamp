---
name: update-courses
description: >-
  Add, update, or retire upcoming AADUM musculoskeletal ultrasound courses,
  cohorts, fees, schedules, and poster brochures (PDF or image) on the website.
  Use whenever the user asks to post a new course, update cohort dates or
  pricing, replace a course poster, or move a finished course to the archive.
---

# Update AADUM Courses & Coming Events

All upcoming courses rendered on `/` (Home) and `/events` (Upcoming Courses) are driven from a single typed source of truth: `src/data/site.ts` (`courses` array), with poster assets stored in `public/posters/`.

## 1. Handle Poster / Brochure Assets
- Place new poster files in `public/posters/` using clean lowercase kebab-case filenames (no spaces or Chinese/WhatsApp timestamps):
  - Example: `public/posters/upper-limb-group-20.pdf` or `public/posters/spine-group-4.png`.
- **If the poster is a PDF**, generate a crisp JPEG preview so the course card and Poster Lightbox render instantly without slow embedded PDF viewers:
  ```bash
  pdftoppm -jpeg -r 140 -singlefile public/posters/<slug>.pdf public/posters/<slug>-preview
  ```
  - Set `posterPreview: "/posters/<slug>-preview.jpg"`, `brochureUrl: "/posters/<slug>.pdf"`, and `brochureIsPdf: true`.
- **If the poster is already an image (`.jpg`/`.png`)**:
  - Set both `posterPreview` and `brochureUrl` to `"/posters/<slug>.<ext>"`, and `brochureIsPdf: false`.
- **Inspect the poster visually** (using `read_file` on the image/preview) to extract exact dates, time, early-bird/standard fees, class capacity, venue, and syllabus highlights—never guess or invent fees/dates.

## 2. Edit `src/data/site.ts`
Update the `courses: CourseItem[]` array in `src/data/site.ts`:
- `id`: kebab-case anchor ID (e.g. `"upper-limb-foundation"`).
- `code`: course code with cohort number (e.g. `"AADUM-UL20"`).
- `track`: one of `"Foundation" | "Advanced" | "Dry Needling"`.
- `cohort`: e.g. `"Group 20"`.
- `schedule`: e.g. `"14 March 2027 (Sun)"` or `"Registration Open (Date TBA)"`.
- `standardFee` & `earlyBirdFee`: formatted as `"HKD 4,500"`.
- Keep all local paths starting with `"/posters/..."` (the UI automatically prefixes `basePath` via `assetPath()`).

## 3. Retire Completed Cohorts (When Applicable)
If a cohort date has passed and is being replaced by the next intake, preserve the completed cohort in `src/data/archive.ts` following the `archive-event` skill so AADUM's academic track record stays complete.

## 4. Verify & Publish
1. Run a static production build to verify TypeScript and export integrity:
   ```bash
   npm run build
   ```
2. Commit the changes cleanly and push to `main` (GitHub Actions automatically deploys the updated static site to GitHub Pages):
   ```bash
   git add public/posters src/data/site.ts
   git commit -m "content(courses): update <course name / cohort>"
   git push origin main
   ```
