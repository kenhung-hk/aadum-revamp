import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Instagram, Globe, Building2, BookOpen, FileDown } from "lucide-react";
import { courses, siteConfig } from "@/data/site";
import { assetPath } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Resources & Affiliated Links",
  description:
    "Official channels, affiliated clinical practice (Dr Cure Physiotherapy Centre), course brochures, and educational resources from AADUM.",
};

const relatedLinks = [
  {
    title: "AADUM Official Instagram",
    subtitle: `${siteConfig.chineseName} IG`,
    handle: siteConfig.instagramHandle,
    description:
      "Daily clinical ultrasound pearls, live workshop highlights, upcoming cohort announcements, and rapid DM registration.",
    href: siteConfig.instagramHref,
    image: "/images/brand/aadum-icon-270.png",
    imageFit: "contain" as const,
    tag: "Official Channel",
    icon: Instagram,
  },
  {
    title: siteConfig.clinicName,
    subtitle: siteConfig.clinicChineseName,
    handle: "physioalex.com",
    description:
      "Dr. Alex Chan’s affiliated musculoskeletal pain and sports injury physiotherapy centre in Hong Kong, integrating diagnostic ultrasound into everyday clinical care.",
    href: siteConfig.clinicHref,
    image: "/images/brand/drcure-logo.jpeg",
    imageFit: "contain" as const,
    tag: "Affiliated Clinic",
    icon: Globe,
  },
  {
    title: "Instagram of Dr. Alex Chan",
    subtitle: "President of AADUM · Clinical Sonoanatomy Sharing",
    handle: siteConfig.drAlexInstagramHandle,
    description:
      "Personal clinical insights, international faculty dispatches, cadaveric anatomy reflections, and physiotherapy mentorship.",
    href: siteConfig.drAlexInstagramHref,
    image: "/images/leadership/dr-alex-chan.jpeg",
    imageFit: "cover" as const,
    tag: "Faculty Profile",
    icon: Instagram,
  },
];

export default function ResourcesPage() {
  const pdfCourses = courses.filter((c) => c.brochureIsPdf);

  return (
    <div>
      {/* Page Hero */}
      <section className="bg-navy-950 bg-sono-grid text-white py-20 lg:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-sono-400">
              <BookOpen className="w-4 h-4" />
              Related Links &amp; Study Material
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-medium leading-tight">
              Resources &amp; Affiliated Partners
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Connect with AADUM’s official educational channels, affiliated physiotherapy clinic, and downloadable course brochures.
            </p>
          </div>
        </div>
      </section>

      {/* Related Links Cards */}
      <section className="py-16 lg:py-20 bg-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <div className="mb-8 space-y-1">
              <span className="text-xs font-mono uppercase tracking-widest text-sono-600 font-semibold">
                Official Channels &amp; Practice
              </span>
              <h2 className="font-display text-3xl font-semibold text-navy-900">Related Links</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-white rounded-2xl border border-hairline hover:border-sono-500/45 shadow-sm hover:shadow-xl hover:shadow-navy-950/5 p-6 flex flex-col justify-between gap-6 transition-all duration-300"
                  >
                    <div className="space-y-5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="w-16 h-16 rounded-full overflow-hidden flex items-center justify-center shrink-0">
                          <img
                            src={assetPath(item.image)}
                            alt={item.title}
                            className={`w-full h-full rounded-full ${
                              item.imageFit === "cover"
                                ? "object-cover object-top"
                                : "object-contain"
                            }`}
                          />
                        </div>
                        <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-sono-50 text-sono-600 border border-sono-500/20">
                          {item.tag}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display text-xl font-semibold text-navy-900 group-hover:text-sono-600 transition-colors leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs font-medium text-muted mt-1">{item.subtitle}</p>
                        <p className="text-sm text-ink/80 leading-relaxed mt-3">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-hairline flex items-center justify-between text-xs font-semibold text-navy-900 group-hover:text-sono-600 transition-colors">
                      <span className="inline-flex items-center gap-1.5 font-mono">
                        <Icon className="w-4 h-4 text-sono-500" />
                        {item.handle}
                      </span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Official Downloadable Course Brochures */}
          <div className="bg-white rounded-3xl border border-hairline p-8 sm:p-10 space-y-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-sono-600 font-semibold">
                  Official PDF Downloads
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-navy-900 mt-1">
                  Course Syllabi &amp; Posters
                </h2>
              </div>
              <Link
                href="/events"
                className="inline-flex items-center min-h-[44px] text-sm font-semibold text-sono-600 hover:text-navy-900 transition-colors"
              >
                View all 6 courses →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pdfCourses.map((course) => (
                <a
                  key={course.id}
                  href={assetPath(course.brochureUrl)}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-paper hover:bg-sono-50/70 border border-hairline hover:border-sono-500/40 transition-colors group"
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-mono text-sono-600">
                      {course.code} · {course.cohort}
                    </div>
                    <div className="text-sm font-semibold text-navy-900 leading-snug mt-0.5">
                      {course.title}
                    </div>
                    <div className="text-xs text-muted mt-1 leading-snug">
                      {course.regions} · {course.notesHighlight}
                    </div>
                  </div>
                  <div className="w-11 h-11 inline-flex items-center justify-center rounded-xl bg-white border border-hairline text-navy-900 group-hover:bg-navy-900 group-hover:text-white transition-colors shrink-0">
                    <FileDown className="w-4 h-4" />
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Equipment Sponsor Recognition */}
          <div className="bg-navy-950 text-white rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-sono-400">
                <Building2 className="w-4 h-4" />
                Equipment &amp; Venue Sponsor
              </div>
              <h3 className="font-display text-2xl font-medium">
                {siteConfig.trainingVenueName}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Supporting AADUM’s hands-on workshops with high-resolution diagnostic ultrasound machines and dedicated small-group training space in Kwai Chung, Hong Kong.
              </p>
            </div>
            <a
              href={siteConfig.trainingVenueMapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-sono-500 text-white border border-white/15 text-sm font-semibold transition-colors shrink-0"
            >
              View Training Lab Location
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
