import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, ShieldCheck, HeartHandshake, Microscope } from "lucide-react";
import { missionCharter, siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Mission & Vision",
  description:
    "AADUM's mission is to set the gold standard in musculoskeletal diagnostics and patient care across Hong Kong and Asia through education, innovation, collaboration, advocacy, and empowerment.",
};

const values = [
  {
    icon: ShieldCheck,
    title: "Academic Integrity",
    description:
      "Every curriculum is grounded in peer-reviewed sonoanatomy, cadaveric correlation, and transparent clinical evidence—never commercial shortcuts.",
  },
  {
    icon: Microscope,
    title: "Professional Excellence",
    description:
      "We maintain strict small-group scanning ratios (≤12 clinicians) and clinical-grade ultrasound equipment so practitioners gain genuine probe mastery.",
  },
  {
    icon: HeartHandshake,
    title: "Compassionate Care",
    description:
      "Technology serves the patient. Real-time diagnostic clarity reduces uncertainty, minimizes unnecessary invasive interventions, and guides empathetic recovery.",
  },
];

export default function MissionPage() {
  return (
    <div>
      {/* Page Hero */}
      <section className="bg-navy-950 bg-sono-grid text-white py-20 lg:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-sono-400">
              <Compass className="w-4 h-4" />
              Institutional Charter · {siteConfig.shortName}
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-medium leading-tight">
              Mission &amp; Vision
            </h1>
            <p className="text-lg sm:text-xl text-slate-200 leading-relaxed font-display italic">
              &ldquo;{missionCharter.statement}&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* Five Pillars Detailed Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-sono-600 font-semibold">
              What We Strive To Achieve
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-navy-900">
              Our Five Strategic Pillars
            </h2>
          </div>

          <div className="divide-y divide-hairline border-y border-hairline">
            {missionCharter.pillars.map((pillar) => (
              <div
                key={pillar.number}
                className="py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
              >
                <div className="md:col-span-3 flex items-baseline gap-4">
                  <span className="font-mono text-sm font-semibold text-sono-600">
                    {pillar.number}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-navy-900">
                    {pillar.title}
                  </h3>
                </div>
                <div className="md:col-span-6">
                  <p className="text-base text-ink/85 leading-relaxed">{pillar.summary}</p>
                </div>
                <div className="md:col-span-3 md:text-right">
                  <span className="inline-block text-xs font-mono text-navy-800 bg-sono-50 border border-sono-500/20 px-3 py-1.5 rounded-lg">
                    {pillar.focus}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values & Charter Closing */}
      <section className="py-20 bg-paper border-t border-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="bg-white rounded-2xl border border-hairline p-7 space-y-4 shadow-sm"
                >
                  <div className="w-11 h-11 rounded-xl bg-sono-50 border border-sono-500/20 flex items-center justify-center text-sono-600">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-navy-900">
                    {val.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">{val.description}</p>
                </div>
              );
            })}
          </div>

          <div className="bg-navy-950 text-white rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <p className="font-display text-xl sm:text-2xl text-slate-100 leading-relaxed max-w-3xl">
              {missionCharter.closing}
            </p>
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 w-full sm:w-auto">
              <Link
                href="/leadership"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-sono-500 hover:bg-sono-400 text-white text-sm font-semibold transition-colors"
              >
                Meet Our Leadership
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/events"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/15 text-sm font-medium transition-colors"
              >
                Explore Courses
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
