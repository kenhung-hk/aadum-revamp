import type { Metadata } from "next";
import Link from "next/link";
import { Archive, ArrowLeft, Globe2, Calendar } from "lucide-react";
import { ArchiveExplorer } from "@/components/ArchiveExplorer";
import { archiveEvents } from "@/data/archive";

export const metadata: Metadata = {
  title: "Event Archive (2024–2026)",
  description:
    "Browse AADUM's complete academic record of 104+ musculoskeletal ultrasound courses, university modules, international fellowships, and clinical workshops from 2024 to 2026.",
};

export default function ArchivePage() {
  const count2026 = archiveEvents.filter((e) => e.year === 2026).length;
  const count2025 = archiveEvents.filter((e) => e.year === 2025).length;
  const count2024 = archiveEvents.filter((e) => e.year === 2024).length;

  return (
    <div>
      {/* Hero */}
      <section className="bg-navy-950 bg-sono-grid text-white py-20 lg:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/events"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-sono-400 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Upcoming Courses
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-sono-400">
                <Archive className="w-4 h-4" />
                Academic Track Record · 2024–2026
              </div>
              <h1 className="font-display text-4xl sm:text-5xl font-medium leading-tight">
                Previous Events &amp; Symposia Archive
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                A complete, searchable chronicle of {archiveEvents.length} hands-on foundation cohorts, international fellowships, hospital workshops, and academic lectures delivered across Asia.
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-3 gap-3">
              <div className="bg-white/6 border border-white/10 rounded-xl p-4 text-center">
                <div className="font-display text-2xl sm:text-3xl font-semibold text-white">
                  {count2026}
                </div>
                <div className="text-[11px] font-mono text-sono-400 mt-1">In 2026</div>
              </div>
              <div className="bg-white/6 border border-white/10 rounded-xl p-4 text-center">
                <div className="font-display text-2xl sm:text-3xl font-semibold text-white">
                  {count2025}
                </div>
                <div className="text-[11px] font-mono text-sono-400 mt-1">In 2025</div>
              </div>
              <div className="bg-white/6 border border-white/10 rounded-xl p-4 text-center">
                <div className="font-display text-2xl sm:text-3xl font-semibold text-white">
                  {count2024}
                </div>
                <div className="text-[11px] font-mono text-sono-400 mt-1">In 2024</div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-6 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <Globe2 className="w-4 h-4 text-sono-400" />
              Hong Kong · South Korea · Taiwan · Macau · Mainland China · Malaysia
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-sono-400" />
              February 2024 – December 2026
            </span>
          </div>
        </div>
      </section>

      {/* Interactive Searchable Archive */}
      <section className="py-16 lg:py-20 bg-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ArchiveExplorer />
        </div>
      </section>
    </div>
  );
}
