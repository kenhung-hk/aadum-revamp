---
name: archive-event
description: >-
  Add newly completed workshops, international faculty lectures, university
  seminars, hospital masterclasses, or webinars to AADUM's searchable event
  archive (/events/archive) and optional homepage photo gallery. Use whenever
  the user wants to record a past event or upload new workshop photos.
---

# Archive a Completed AADUM Event

All historical workshops, lectures, and symposia displayed on `/events/archive` live in `src/data/archive.ts` (`archiveEvents` array, sorted newest first).

## 1. Save & Optimize Event Photography
- Save uploaded event photos into `public/images/archive/` using clean sequential filenames matching the new event's `id`:
  - Example: `public/images/archive/ev-105-1.jpg`, `public/images/archive/ev-105-2.jpg`
- Resize images to max `1080px` (quality ~76–80 JPEG) so GitHub Pages stays fast:
  ```bash
  sips -Z 1080 -s format jpeg -s formatOptions 78 <file> --out public/images/archive/ev-105-1.jpg
  ```

## 2. Prepend Entry to `src/data/archive.ts`
Add the new `ArchiveEvent` object at the **top** of `archiveEvents` in `src/data/archive.ts`:
- `id`: next unused integer (check the highest existing `id` in `archiveEvents` and add `1`).
- `title`: clear official title of the workshop, lecture, or webinar.
- `description`: 1–3 concise sentences describing host organization, venue, and key topics (may be `""` for standard Foundation cohorts).
- `date`: formatted date string, e.g. `"20-12-2026 (Group 3)"` or `"14 to 16-3-2027"`.
- `year`: 4-digit integer (e.g. `2026` or `2027`).
  - **Note**: If introducing a new year (e.g. `2027`), also add it to the `years` array in `src/components/ArchiveExplorer.tsx` and the year counter cards in `src/app/events/archive/page.tsx`.
- `region`: use one of the existing filter values when matching (`"Hong Kong"`, `"Korea"`, `"Taiwan"`, `"Macau"`, `"Mainland China"`, `"Malaysia"`, `"Asia-Pacific"`). If adding a new country/region, also add it to `regions` in `src/components/ArchiveExplorer.tsx`.
- `category`: one of `"AADUM Course" | "Academic & Institutional" | "International" | "Webinar"`.
- `photoCount`: equals `images.length`.
- `images`: array of local paths (e.g. `["/images/archive/ev-105-1.jpg", "/images/archive/ev-105-2.jpg"]`). All thumbnails and the full-screen lightbox render automatically from this array.

## 3. Update Marquee Gallery & Stats (Optional)
- For major international fellowships or flagship hospital/university workshops, optionally feature the photo in `featuredGallery` inside `src/data/site.ts`.
- Keep the `"Workshops & Symposia"` count in `stats` (`src/data/site.ts`) aligned with `archiveEvents.length` (e.g. `"105+"`, `"110+"`).

## 4. Verify & Publish
```bash
npm run build
git add public/images/archive public/images/events src/data/archive.ts src/data/site.ts
git commit -m "content(archive): add <event title>"
git push origin main
```
Pushing to `main` automatically triggers the GitHub Pages workflow.
