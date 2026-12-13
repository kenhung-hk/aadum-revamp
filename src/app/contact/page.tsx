import { Suspense } from "react";
import type { Metadata } from "next";
import { MapPin, Phone, Instagram, MessageCircle, Building2, ArrowUpRight, Mail } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact & Course Registration",
  description:
    "Contact The Asian Academy of Diagnostic Ultrasound & Musculoskeletal Disorders (AADUM) in Hong Kong for course registration, WhatsApp enquiries (+852 9639 5826), or faculty invitations.",
};

export default function ContactPage() {

  return (
    <div>
      {/* Page Hero */}
      <section className="bg-navy-950 bg-sono-grid text-white py-20 lg:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-sono-400">
              <Mail className="w-4 h-4" />
              Registration &amp; Enquiries
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-medium leading-tight">
              Contact Us
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Reach out to reserve seats in upcoming MSK ultrasound cohorts, coordinate hospital or association training, or connect directly with our Hong Kong academy team.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-16 lg:py-20 bg-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Direct Contact Cards */}
            <div className="lg:col-span-5 space-y-5">
              {/* Direct Channels Card */}
              <div className="bg-white rounded-2xl border border-hairline p-6 sm:p-7 shadow-sm space-y-5">
                <div className="space-y-1">
                  <span className="text-xs font-mono uppercase tracking-widest text-sono-600 font-semibold">
                    Direct Registration Desk
                  </span>
                  <h2 className="font-display text-2xl font-semibold text-navy-900">
                    Fastest Ways to Reach AADUM
                  </h2>
                </div>

                <div className="space-y-3">
                  <a
                    href={siteConfig.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 p-4 rounded-xl bg-emerald-50/70 hover:bg-emerald-50 border border-emerald-200/80 transition-colors group"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                        <MessageCircle className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-mono uppercase tracking-wider text-emerald-800 font-semibold">
                          WhatsApp Enquiry
                        </div>
                        <div className="text-sm font-bold text-navy-900 mt-0.5">
                          {siteConfig.phone}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-emerald-700 group-hover:translate-x-0.5 transition-transform" />
                  </a>

                  <a
                    href={siteConfig.phoneHref}
                    className="flex items-center justify-between gap-4 p-4 rounded-xl bg-paper hover:bg-sono-50 border border-hairline hover:border-sono-500/40 transition-colors group"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-navy-900 text-sono-400 flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-mono uppercase tracking-wider text-muted">
                          Telephone (Hong Kong)
                        </div>
                        <div className="text-sm font-bold text-navy-900 mt-0.5">
                          {siteConfig.phone}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-sono-600" />
                  </a>

                  <a
                    href={siteConfig.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 p-4 rounded-xl bg-paper hover:bg-sono-50 border border-hairline hover:border-sono-500/40 transition-colors group"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-sono-500 text-white flex items-center justify-center shrink-0">
                        <Instagram className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-mono uppercase tracking-wider text-muted">
                          Instagram DM
                        </div>
                        <div className="text-sm font-bold text-navy-900 mt-0.5">
                          {siteConfig.instagramHandle}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-sono-600" />
                  </a>
                </div>
              </div>

              {/* Locations Card */}
              <div className="bg-white rounded-2xl border border-hairline p-6 sm:p-7 shadow-sm space-y-5">
                <div className="space-y-1">
                  <span className="text-xs font-mono uppercase tracking-widest text-sono-600 font-semibold">
                    Hong Kong Addresses
                  </span>
                  <h2 className="font-display text-2xl font-semibold text-navy-900">
                    Academy Office &amp; Training Lab
                  </h2>
                </div>

                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-paper border border-hairline space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-navy-900 font-semibold">
                      <MapPin className="w-4 h-4 text-sono-600" />
                      Academy Office — Central, HK
                    </div>
                    <p className="text-sm text-muted leading-relaxed">
                      {siteConfig.officeAddress}
                    </p>
                    <a
                      href={siteConfig.officeMapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-sono-600 hover:underline pt-1"
                    >
                      Open in Google Maps
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="p-4 rounded-xl bg-paper border border-hairline space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-navy-900 font-semibold">
                      <Building2 className="w-4 h-4 text-sono-600" />
                      Workshop Venue — Kwai Chung, NT
                    </div>
                    <p className="text-sm text-muted leading-relaxed">
                      <strong className="text-ink">{siteConfig.trainingVenueName}</strong>
                      <br />
                      {siteConfig.trainingVenueAddress}
                    </p>
                    <a
                      href={siteConfig.trainingVenueMapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-sono-600 hover:underline pt-1"
                    >
                      Open Training Venue in Google Maps
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Enquiry Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="bg-white rounded-2xl border border-hairline p-8 text-sm text-muted">
                    Loading enquiry form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
