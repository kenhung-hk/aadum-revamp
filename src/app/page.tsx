import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Globe2,
  Instagram,
  MapPin,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import {
  collaboratingInstitutions,
  missionCharter,
  presidentWelcome,
  siteConfig,
  stats,
} from "@/data/site";
import { CourseCatalog } from "@/components/CourseCatalog";
import { GalleryShowcase } from "@/components/GalleryShowcase";
import { assetPath } from "@/lib/assets";

export default function HomePage() {
  return (
    <div>
      {/* 1. EDITORIAL ACADEMIC HERO */}
      <section className="relative overflow-hidden bg-navy-950 bg-sono-grid text-white">
        {/* Subtle Ultrasound Transducer Sector Arc SVG Motif */}
        <svg
          aria-hidden="true"
          viewBox="0 0 900 900"
          className="pointer-events-none absolute -right-32 -top-24 w-[780px] h-[780px] opacity-30"
          fill="none"
        >
          <circle cx="450" cy="450" r="140" stroke="#56afd5" strokeOpacity="0.35" strokeDasharray="4 6" />
          <circle cx="450" cy="450" r="240" stroke="#56afd5" strokeOpacity="0.25" />
          <circle cx="450" cy="450" r="340" stroke="#56afd5" strokeOpacity="0.18" strokeDasharray="6 8" />
          <circle cx="450" cy="450" r="430" stroke="#c7a970" strokeOpacity="0.14" />
          <path d="M450 20 L450 880 M20 450 L880 450" stroke="#56afd5" strokeOpacity="0.08" />
        </svg>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7 space-y-7">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/6 border border-white/15 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-sono-400" />
                <span className="text-xs font-mono tracking-wider text-sono-400 uppercase">
                  {siteConfig.chineseName}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-medium tracking-tight leading-[1.08] text-white">
                Advancing Clinical Clarity Through{" "}
                <span className="italic text-sono-400">Musculoskeletal Ultrasound</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                The Asian Academy of Diagnostic Ultrasound &amp; Musculoskeletal Disorders (AADUM) trains physiotherapists, physicians, and allied health clinicians across Asia in high-resolution sonoanatomy, real-time clinical reasoning, and ultrasound-guided intervention.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/events"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-sono-500 hover:bg-sono-400 text-white text-sm font-semibold transition-all shadow-lg shadow-sono-500/20"
                >
                  Explore 2026 Courses
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/events/archive"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/8 hover:bg-white/14 text-white border border-white/15 text-sm font-medium transition-colors"
                >
                  Academic Archive (104 Events)
                  <ArrowUpRight className="w-4 h-4 text-sono-400" />
                </Link>
              </div>

              {/* Compact Trust Line */}
              <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sono-400" />
                  Max 12 clinicians per scanning cohort
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sono-400" />
                  500+ pages full-colour sonoanatomy notes
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sono-400" />
                  Hong Kong · Korea · Taiwan · Macau
                </span>
              </div>
            </div>

            {/* Hero Editorial Visual Frame */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-navy-900 shadow-2xl shadow-black/40">
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img
                    src={assetPath("/images/events/korea-2026-1.jpeg")}
                    alt="Dr. Alex Chan serving as International Faculty at Korea University Medicine"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
                  <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy-950/80 backdrop-blur-md border border-white/15 text-[11px] font-mono text-sono-400">
                    <Globe2 className="w-3.5 h-3.5" />
                    International Faculty · Dec 2026
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="font-display text-lg text-white leading-snug">
                      Korea University 2027 Fellowship in Interventional Pain Medicine
                    </p>
                    <p className="text-xs text-slate-300 mt-1">
                      Bridging clinical examination, functional assessment, and real-time lumbar &amp; upper-limb sonoanatomy.
                    </p>
                  </div>
                </div>

                {/* Integrated Quick Stats Bar */}
                <div className="grid grid-cols-2 divide-x divide-y divide-white/10 bg-navy-900/95 border-t border-white/10">
                  {stats.map((stat) => (
                    <div key={stat.label} className="p-4">
                      <div className="font-display text-2xl sm:text-3xl font-semibold text-white">
                        {stat.value}
                      </div>
                      <div className="text-xs font-medium text-sono-400 mt-0.5">{stat.label}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                        {stat.detail}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INSTITUTIONAL RECOGNITION & COLLABORATORS BAND */}
      <section className="bg-paper border-b border-hairline py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-muted font-medium">
              Faculty Lectures, Workshops &amp; Academic Collaborations Across Asia
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {collaboratingInstitutions.map((inst) => (
              <span
                key={inst}
                className="text-xs sm:text-sm font-medium text-navy-900/75 hover:text-navy-900 transition-colors"
              >
                {inst}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CORE TRAINING CURRICULUM (INTERACTIVE FILTERABLE CATALOG) */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-sono-600 font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              Structured Clinical Curriculum
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-navy-900 tracking-tight">
              Musculoskeletal Ultrasound Courses &amp; Practical Workshops
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Every AADUM cohort pairs layer-by-layer applied anatomy and cadaveric correlations with supervised live scanning on clinical-grade systems in Hong Kong.
            </p>
          </div>

          <CourseCatalog compact />
        </div>
      </section>

      {/* 4. PRESIDENT'S WELCOME LETTER (VERBATIM, EDITORIAL 2-COLUMN) */}
      <section className="py-20 lg:py-24 bg-paper border-y border-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Portrait Column */}
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <div className="bg-white rounded-2xl border border-hairline overflow-hidden shadow-sm">
                <div className="bg-gradient-to-b from-slate-50 to-white pt-6 px-6 flex justify-center">
                  <img
                    src={assetPath("/images/leadership/dr-alex-chan.jpeg")}
                    alt="Dr. Alex Chan, President of AADUM"
                    className="w-64 sm:w-72 h-auto object-contain"
                  />
                </div>
                <div className="p-6 border-t border-hairline bg-white space-y-3">
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-widest text-sono-600 font-semibold">
                      {presidentWelcome.signatureRole}
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-navy-900 mt-0.5">
                      {presidentWelcome.signatureName}
                    </h3>
                    <p className="text-xs font-mono text-muted mt-1">
                      {presidentWelcome.signatureCredentials}
                    </p>
                  </div>
                  <Link
                    href="/leadership"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-sono-600 transition-colors pt-1"
                  >
                    View Full Leadership Profiles
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Letter Column */}
            <div className="lg:col-span-8 space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-mono uppercase tracking-[0.18em] text-gold-500 font-semibold">
                  President&rsquo;s Welcome Address
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-navy-900 leading-tight">
                  {presidentWelcome.heading}
                </h2>
              </div>

              {/* Editorial Pull Quote */}
              <blockquote className="border-l-4 border-sono-500 bg-white rounded-r-2xl p-6 shadow-sm">
                <p className="font-display italic text-xl sm:text-2xl text-navy-900 leading-snug">
                  &ldquo;{presidentWelcome.pullQuote}&rdquo;
                </p>
              </blockquote>

              <div className="space-y-4 text-base text-ink/85 leading-relaxed">
                <p className="font-medium text-navy-900">{presidentWelcome.salutation}</p>
                {presidentWelcome.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="pt-4 border-t border-hairline">
                <p className="text-sm text-muted italic">{presidentWelcome.closing}</p>
                <p className="font-display text-xl font-semibold text-navy-900 mt-1">
                  {presidentWelcome.signatureName}
                </p>
                <p className="text-xs font-mono text-muted">
                  ({presidentWelcome.signatureCredentials})
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FIVE PILLARS OF MISSION & VISION */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-mono uppercase tracking-[0.18em] text-sono-600 font-semibold">
                Institutional Charter
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-navy-900 tracking-tight">
                Five Pillars Advancing Musculoskeletal Diagnostics
              </h2>
            </div>
            <Link
              href="/mission"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-sono-600 transition-colors shrink-0"
            >
              Read Full Mission &amp; Vision
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {missionCharter.pillars.map((pillar) => (
              <div
                key={pillar.number}
                className="rounded-2xl border border-hairline bg-paper hover:bg-white hover:border-sono-500/40 hover:shadow-lg hover:shadow-navy-950/5 p-6 transition-all flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="text-xs font-mono font-semibold text-sono-600 tracking-widest">
                    {pillar.number}
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-navy-900">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">{pillar.summary}</p>
                </div>
                <div className="pt-3 border-t border-hairline text-[11px] font-mono text-navy-800/80">
                  {pillar.focus}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ACADEMIC GALLERY & REGIONAL FOOTPRINT */}
      <section className="py-20 lg:py-24 bg-navy-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-mono uppercase tracking-[0.18em] text-sono-400 font-semibold">
                In Practice Across Asia
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-white tracking-tight">
                Workshops, Cadaveric Labs &amp; International Symposia
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Highlights from over 104 clinical workshops, university lectures, and medical society collaborations across Hong Kong, Seoul, Taipei, Macau, and Chongqing.
              </p>
            </div>
            <Link
              href="/events/archive"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-sono-500 text-white text-sm font-semibold border border-white/15 transition-colors shrink-0"
            >
              Browse All 104 Events
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <GalleryShowcase />
        </div>
      </section>

      {/* 7. REGISTRATION & INSTITUTIONAL ENQUIRY CTA BAND */}
      <section className="py-20 bg-paper border-t border-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-hairline p-8 sm:p-12 lg:p-14 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sono-600 font-semibold">
                <Award className="w-4 h-4" />
                Join an Upcoming Cohort
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-navy-900 leading-tight">
                Ready to Integrate Diagnostic Ultrasound Into Your Clinical Practice?
              </h2>
              <p className="text-base text-muted leading-relaxed">
                With cohorts capped at 12 clinicians to preserve hands-on scanning mentorship, seats fill rapidly. Reach out via WhatsApp, Instagram DM, or our online enquiry form to secure early-bird tuition or arrange institutional training.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-sono-600" />
                  Central, Hong Kong &amp; Kwai Chung Training Lab
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Instagram className="w-3.5 h-3.5 text-sono-600" />
                  {siteConfig.instagramHandle}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href={siteConfig.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-navy-900 hover:bg-sono-600 text-white text-sm font-semibold transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                Enquire on WhatsApp ({siteConfig.phone})
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-paper hover:bg-sono-50 text-navy-900 border border-hairline hover:border-sono-500/40 text-sm font-semibold transition-colors"
              >
                Online Course &amp; Faculty Enquiry Form
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
