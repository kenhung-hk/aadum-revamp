import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, MapPin, ArrowUpRight, Sparkles, Building2 } from "lucide-react";
import { CourseCatalog } from "@/components/CourseCatalog";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Upcoming Courses & Events",
  description:
    "Explore AADUM's musculoskeletal ultrasound foundation courses (Upper Limb, Lower Limb, Spine), Ultrasound-Guided Dry Needling, and Advanced Knee & Ankle Masterclasses in Hong Kong.",
};

export default function EventsPage() {
  return (
    <div>
      {/* Page Hero */}
      <section className="bg-navy-950 bg-sono-grid text-white py-20 lg:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-sono-400">
                <Calendar className="w-4 h-4" />
                Coming Events &amp; Course Schedule
              </div>
              <h1 className="font-display text-4xl sm:text-5xl font-medium leading-tight">
                Musculoskeletal Ultrasound Training Programs
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                Small-group clinical training led by Dr. Alex Chan—combining 400–500+ pages of full-colour sonoanatomy notes, cadaveric correlations, and guided live scanning on high-resolution systems.
              </p>
            </div>

            <Link
              href="/events/archive"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-sm font-medium text-white transition-colors shrink-0"
            >
              View Past 104 Events (2024–2026)
              <ArrowUpRight className="w-4 h-4 text-sono-400" />
            </Link>
          </div>
        </div>
      </section>

      {/* Main Courses Catalog */}
      <section className="py-16 lg:py-20 bg-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CourseCatalog />
        </div>
      </section>

      {/* Training Venue & Equipment Partner */}
      <section className="py-16 bg-white border-t border-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-paper rounded-3xl border border-hairline p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sono-600 font-semibold">
                <Building2 className="w-4 h-4" />
                Official Hong Kong Training Venue &amp; Equipment Sponsor
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-navy-900">
                {siteConfig.trainingVenueName}
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                All Hong Kong Foundation, Advanced Series, and Ultrasound-Guided Dry Needling practical cohorts are hosted in collaboration with Pacific Medical Systems, providing high-resolution clinical ultrasound equipment for small-group scanning.
              </p>
              <div className="flex items-start gap-2.5 text-sm text-navy-900 pt-2">
                <MapPin className="w-4 h-4 text-sono-600 mt-1 shrink-0" />
                <span>{siteConfig.trainingVenueAddress}</span>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href={siteConfig.trainingVenueMapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-sono-50 border border-hairline hover:border-sono-500/40 text-navy-900 text-sm font-semibold transition-colors"
              >
                Open Venue in Google Maps
                <ArrowUpRight className="w-4 h-4 text-sono-600" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-navy-900 hover:bg-sono-600 text-white text-sm font-semibold transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                Request Group / Hospital Cohort
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
