"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  Users,
  BookOpen,
  FileDown,
  Eye,
  X,
  CheckCircle2,
  ArrowUpRight,
  MessageCircle,
  ShieldAlert,
} from "lucide-react";
import { courses, siteConfig, type CourseItem, type CourseTrack } from "@/data/site";
import { assetPath } from "@/lib/assets";

const tracks: ("All" | CourseTrack)[] = ["All", "Foundation", "Advanced", "Dry Needling"];

interface CourseCatalogProps {
  compact?: boolean;
}

export function CourseCatalog({ compact = false }: CourseCatalogProps) {
  const [selectedTrack, setSelectedTrack] = useState<"All" | CourseTrack>("All");
  const [activePoster, setActivePoster] = useState<CourseItem | null>(null);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setActivePoster(null);
    }
    if (activePoster) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activePoster]);

  const filtered =
    selectedTrack === "All"
      ? courses
      : courses.filter((course) => course.track === selectedTrack);

  const trackBadgeStyle = (track: CourseTrack) => {
    switch (track) {
      case "Foundation":
        return "bg-sono-50 text-sono-600 border-sono-500/20";
      case "Advanced":
        return "bg-navy-900 text-white border-navy-900";
      case "Dry Needling":
        return "bg-amber-50 text-amber-800 border-amber-500/25";
    }
  };

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Course tracks">
          {tracks.map((track) => {
            const active = selectedTrack === track;
            const count =
              track === "All"
                ? courses.length
                : courses.filter((c) => c.track === track).length;
            return (
              <button
                key={track}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedTrack(track)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full text-sm font-medium transition-all cursor-pointer border ${
                  active
                    ? "bg-navy-900 text-white border-navy-900 shadow-sm"
                    : "bg-white text-muted border-hairline hover:border-navy-700/40 hover:text-navy-900"
                }`}
              >
                <span>{track === "All" ? "All Programs" : `${track} Series`}</span>
                <span
                  className={`text-xs font-mono px-1.5 py-0.5 rounded-full ${
                    active ? "bg-white/15 text-sono-400" : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-xs font-mono text-muted">
          Sponsored by Pacific Medical Systems · Small-group live scanning
        </p>
      </div>

      {/* Course Grid */}
      <div
        className={
          compact
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            : "grid grid-cols-1 lg:grid-cols-2 gap-8"
        }
      >
        {filtered.map((course) => {
          const whatsappEnquiry = `https://wa.me/85296395826?text=${encodeURIComponent(
            `Hello AADUM, I would like to register / enquire about "${course.title} (${course.cohort})".`
          )}`;

          return (
            <article
              key={course.id}
              id={course.id}
              className="group bg-white rounded-2xl border border-hairline hover:border-sono-500/40 shadow-sm hover:shadow-xl hover:shadow-navy-950/5 transition-all duration-300 flex flex-col overflow-hidden scroll-mt-24"
            >
              {/* Poster Preview Header (Non-compact full view shows rich poster banner; compact shows sleek top bar + preview trigger) */}
              {!compact ? (
                <div className="grid grid-cols-1 sm:grid-cols-12 border-b border-hairline bg-slate-50/70">
                  <button
                    type="button"
                    onClick={() => setActivePoster(course)}
                    className="sm:col-span-5 relative aspect-[3/4] sm:aspect-auto sm:min-h-[260px] overflow-hidden bg-navy-950 cursor-pointer group/poster text-left"
                    aria-label={`View official poster for ${course.title}`}
                  >
                    <img
                      src={assetPath(course.posterPreview)}
                      alt={`${course.title} official course poster`}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/poster:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/15 to-transparent opacity-80 group-hover/poster:opacity-95 transition-opacity" />
                    <span className="absolute bottom-3 left-3 right-3 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/95 text-navy-900 text-xs font-semibold shadow-md">
                      <Eye className="w-3.5 h-3.5 text-sono-600" />
                      Inspect Full Poster
                    </span>
                  </button>

                  <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span
                          className={`text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border ${trackBadgeStyle(
                            course.track
                          )}`}
                        >
                          {course.track}
                        </span>
                        <span className="text-[11px] font-mono text-muted bg-white border border-hairline px-2 py-0.5 rounded-md">
                          {course.cohort}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl font-semibold text-navy-900 leading-snug">
                        {course.title}
                      </h3>
                      <p className="text-xs font-mono uppercase tracking-wide text-sono-600 mt-1.5">
                        {course.regions}
                      </p>
                      <p className="text-sm text-muted mt-3 leading-relaxed">
                        {course.summary}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-hairline flex items-baseline justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-mono uppercase tracking-wider text-muted block">
                          {course.earlyBirdLabel || "Early Bird Tuition"}
                        </span>
                        <span className="text-xl font-bold text-navy-900">
                          {course.earlyBirdFee}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-muted block">
                          Standard
                        </span>
                        <span className="text-sm font-medium text-muted">
                          {course.standardFee}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-6 pb-4">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border ${trackBadgeStyle(
                        course.track
                      )}`}
                    >
                      {course.track}
                    </span>
                    <span className="text-xs font-mono text-muted">{course.cohort}</span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-navy-900 leading-snug group-hover:text-sono-600 transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-xs font-mono text-sono-600 mt-1.5">{course.regions}</p>
                  <p className="text-sm text-muted mt-3 leading-relaxed line-clamp-3">
                    {course.summary}
                  </p>
                </div>
              )}

              {/* Metadata & Highlights */}
              <div className="p-6 pt-5 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  {/* Specs Grid — single column on mobile so nothing truncates */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    <div className="flex items-start gap-2 text-ink bg-slate-50 rounded-lg px-3 py-2.5 border border-hairline/70">
                      <Calendar className="w-3.5 h-3.5 text-sono-500 mt-0.5 shrink-0" />
                      <span className="font-medium leading-snug">{course.schedule}</span>
                    </div>
                    <div className="flex items-start gap-2 text-ink bg-slate-50 rounded-lg px-3 py-2.5 border border-hairline/70">
                      <Clock className="w-3.5 h-3.5 text-sono-500 mt-0.5 shrink-0" />
                      <span className="leading-snug">
                        {course.duration} · {course.time}
                      </span>
                    </div>
                    <div className="flex items-start gap-2 text-ink bg-slate-50 rounded-lg px-3 py-2.5 border border-hairline/70">
                      <Users className="w-3.5 h-3.5 text-sono-500 mt-0.5 shrink-0" />
                      <span className="leading-snug">Capacity: {course.capacity}</span>
                    </div>
                    <div className="flex items-start gap-2 text-ink bg-slate-50 rounded-lg px-3 py-2.5 border border-hairline/70">
                      <BookOpen className="w-3.5 h-3.5 text-sono-500 mt-0.5 shrink-0" />
                      <span className="leading-snug">{course.notesHighlight}</span>
                    </div>
                  </div>

                  {/* Full Highlights on /events */}
                  {!compact && (
                    <ul className="space-y-2 pt-1">
                      {course.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-ink/90">
                          <CheckCircle2 className="w-4 h-4 text-sono-500 mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {course.eligibility && !compact && (
                    <div className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-50/80 border border-amber-200/80 text-xs text-amber-900">
                      <ShieldAlert className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
                      <span>{course.eligibility}</span>
                    </div>
                  )}
                </div>

                {/* Compact Pricing Row */}
                {compact && (
                  <div className="pt-4 border-t border-hairline flex items-baseline justify-between">
                    <div>
                      <span className="text-[11px] font-mono text-muted block">
                        {course.earlyBirdLabel || "Early Bird"}
                      </span>
                      <span className="text-lg font-bold text-navy-900">
                        {course.earlyBirdFee}
                      </span>
                    </div>
                    <span className="text-xs text-muted">Standard {course.standardFee}</span>
                  </div>
                )}

                {/* Action Footer — balanced full-width mobile buttons with >=44px touch targets */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-2.5">
                  <a
                    href={whatsappEnquiry}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-xl bg-navy-900 hover:bg-sono-600 text-white text-sm font-semibold whitespace-nowrap transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    Register via WhatsApp
                  </a>

                  <div className="flex items-center gap-2.5 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={() => setActivePoster(course)}
                      className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-3 min-h-[44px] rounded-xl border border-hairline hover:border-navy-800 text-navy-900 text-sm font-medium bg-white hover:bg-slate-50 whitespace-nowrap transition-colors cursor-pointer"
                    >
                      <Eye className="w-4 h-4 text-sono-600 shrink-0" />
                      Poster
                    </button>

                    {!compact && (
                      <a
                        href={assetPath(course.brochureUrl)}
                        download
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-3 min-h-[44px] rounded-xl border border-hairline hover:border-navy-800 text-navy-900 text-sm font-medium bg-white hover:bg-slate-50 whitespace-nowrap transition-colors"
                        title={course.brochureIsPdf ? "Download official PDF brochure" : "Open full poster"}
                      >
                        <FileDown className="w-4 h-4 text-sono-600 shrink-0" />
                        {course.brochureIsPdf ? "PDF" : "Save"}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {compact && (
        <div className="mt-10 text-center">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sono-50 hover:bg-sono-500 text-sono-600 hover:text-white border border-sono-500/20 font-semibold text-sm transition-all"
          >
            View Complete Syllabi, Venue Details &amp; Downloadable Brochures
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      {/* Official Poster Lightbox Modal */}
      {activePoster && (
        <div
          className="fixed inset-0 z-50 bg-navy-950/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActivePoster(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Official poster for ${activePoster.title}`}
        >
          <div
            className="relative bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start sm:items-center justify-between gap-3 px-4 sm:px-5 py-3.5 sm:py-4 border-b border-hairline bg-slate-50">
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-mono uppercase tracking-wider text-sono-600">
                  {activePoster.code} · {activePoster.cohort}
                </div>
                <h3 className="font-display text-base sm:text-lg font-semibold text-navy-900 leading-snug line-clamp-2">
                  {activePoster.title}
                </h3>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={assetPath(activePoster.brochureUrl)}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg bg-navy-900 hover:bg-sono-600 text-white text-xs font-semibold transition-colors"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  {activePoster.brochureIsPdf ? "Download PDF" : "Open Full Image"}
                </a>
                <button
                  type="button"
                  onClick={() => setActivePoster(null)}
                  className="w-11 h-11 inline-flex items-center justify-center rounded-xl text-muted hover:text-navy-900 hover:bg-slate-200/70 transition-colors cursor-pointer"
                  aria-label="Close poster preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto bg-slate-900/5 p-3 sm:p-6">
              <img
                src={assetPath(activePoster.posterPreview)}
                alt={`${activePoster.title} full course poster`}
                className="mx-auto block w-full max-w-2xl h-auto rounded-lg shadow-lg border border-hairline"
              />
            </div>

            <div className="px-4 sm:px-5 py-3.5 border-t border-hairline bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-muted">
              <span className="leading-snug">
                Venue: {siteConfig.trainingVenueName} · {siteConfig.phone}
              </span>
              <div className="flex items-center gap-2.5 w-full sm:w-auto">
                <a
                  href={assetPath(activePoster.brochureUrl)}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm:hidden flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[44px] rounded-xl bg-navy-900 text-white text-xs font-semibold"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  {activePoster.brochureIsPdf ? "Download PDF" : "Open Image"}
                </a>
                <Link
                  href={`/contact?course=${encodeURIComponent(activePoster.title)}`}
                  onClick={() => setActivePoster(null)}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1 px-3 py-2.5 sm:p-0 min-h-[44px] sm:min-h-0 rounded-xl sm:rounded-none border border-sono-500/25 sm:border-0 bg-sono-50 sm:bg-transparent text-sono-600 font-semibold hover:underline"
                >
                  Online Enquiry
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
