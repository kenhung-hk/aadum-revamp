import type { Metadata } from "next";
import Link from "next/link";
import { Award, GraduationCap, ArrowRight, CheckCircle2 } from "lucide-react";
import { leadershipTeam, siteConfig } from "@/data/site";
import { assetPath } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Leadership Team",
  description:
    "Meet AADUM's executive leadership: President Dr. Alex Chan (Physiotherapist, DPT, MScMani) and Vice-President Dr. Chan Hoi Chung, Samuel (General Practitioner, HKU Honorary Clinical Assistant Professor).",
};

export default function LeadershipPage() {
  return (
    <div>
      {/* Page Hero */}
      <section className="bg-navy-950 bg-sono-grid text-white py-20 lg:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-sono-400">
              <Award className="w-4 h-4" />
              Executive Faculty &amp; Governance
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-medium leading-tight">
              Leadership Team
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              AADUM is guided by multidisciplinary clinical leaders uniting musculoskeletal physiotherapy, primary care medicine, and international diagnostic ultrasound training across Asia, Europe, and Australia.
            </p>
          </div>
        </div>
      </section>

      {/* Leader Profiles */}
      <section className="py-20 bg-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {leadershipTeam.map((leader, index) => (
            <article
              key={leader.id}
              id={leader.id}
              className="bg-white rounded-3xl border border-hairline shadow-sm overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Portrait & Title Panel */}
                <div
                  className={`lg:col-span-4 bg-gradient-to-b from-slate-50 to-white border-b lg:border-b-0 ${
                    index % 2 === 0 ? "lg:border-r" : "lg:border-r"
                  } border-hairline p-8 flex flex-col justify-between gap-6`}
                >
                  <div className="space-y-4">
                    <span className="inline-block text-xs font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-navy-900 text-sono-400 font-semibold">
                      {leader.role}
                    </span>

                    <div className="aspect-[3/4] max-w-[280px] w-full mx-auto rounded-2xl overflow-hidden bg-white border border-hairline shadow-sm flex items-end justify-center">
                      <img
                        src={assetPath(leader.portrait)}
                        alt={`${leader.name}, ${leader.role} of AADUM`}
                        className={
                          leader.id === "dr-samuel-chan"
                            ? "w-full h-full object-cover object-top"
                            : "w-full h-full object-contain object-bottom pt-4"
                        }
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-hairline text-center lg:text-left">
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-navy-900">
                      {leader.name}
                    </h2>
                    <p className="text-sm font-medium text-sono-600 mt-1">{leader.subtitle}</p>
                    <p className="text-xs font-mono text-muted mt-2 leading-relaxed">
                      {leader.credentialsShort}
                    </p>
                  </div>
                </div>

                {/* Biography & Verified Qualifications */}
                <div className="lg:col-span-8 p-8 sm:p-10 lg:p-12 space-y-8">
                  <p className="text-base sm:text-lg text-navy-900 leading-relaxed font-medium">
                    {leader.intro}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                    {leader.sections.map((sec) => (
                      <div
                        key={sec.heading}
                        className="bg-paper rounded-2xl border border-hairline/80 p-5 space-y-2"
                      >
                        <h3 className="font-display text-lg font-semibold text-navy-900">
                          {sec.heading}
                        </h3>
                        <p className="text-sm text-muted leading-relaxed">{sec.body}</p>
                      </div>
                    ))}
                  </div>

                  {/* Verified Qualifications Grid */}
                  <div className="pt-4 border-t border-hairline space-y-4">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-sono-600 font-semibold">
                      <GraduationCap className="w-4 h-4" />
                      Academic Degrees, Diplomas &amp; Certifications ({leader.qualifications.length})
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                      {leader.qualifications.map((qual) => (
                        <li
                          key={qual}
                          className="flex items-start gap-2.5 text-sm text-ink/90 leading-snug"
                        >
                          <CheckCircle2 className="w-4 h-4 text-sono-500 mt-0.5 shrink-0" />
                          <span>{qual}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}

          {/* Faculty Invitation Banner */}
          <div className="bg-navy-950 text-white rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-mono uppercase tracking-widest text-sono-400">
                Institutional Teaching &amp; Speaking
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-medium">
                Invite {siteConfig.shortName} Faculty to Your University, Hospital, or Conference
              </h3>
              <p className="text-sm text-slate-300">
                Our leadership regularly lectures and leads cadaveric or live-scanning workshops for orthopaedic societies, physiotherapy associations, and medical schools across Asia.
              </p>
            </div>
            <Link
              href="/contact?course=International+Faculty+Invitation"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-sono-500 hover:bg-sono-400 text-white text-sm font-semibold transition-colors shrink-0"
            >
              Contact Academy Office
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
