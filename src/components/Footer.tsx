import Link from "next/link";
import { MapPin, Phone, Instagram, ArrowUpRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import { assetPath } from "@/lib/assets";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3.5 group">
              <img
                src={assetPath("/images/brand/aadum-crest.png")}
                alt="AADUM Official Crest"
                className="w-11 h-11 rounded-full object-cover shrink-0 transition-transform duration-300 group-hover:scale-105"
              />
              <div>
                <div className="text-white font-semibold tracking-wider text-base">AADUM</div>
                <div className="text-xs text-sono-400">{siteConfig.chineseName}</div>
              </div>
            </Link>

            <p className="text-sm text-slate-300/85 leading-relaxed max-w-sm">
              {siteConfig.fullName}. Dedicated to advancing diagnostic musculoskeletal ultrasound education, research, and clinical excellence across Hong Kong and Asia.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={siteConfig.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-white/8 hover:bg-sono-500/20 border border-white/10 hover:border-sono-400/40 text-xs font-medium text-white transition-colors"
              >
                <Instagram className="w-4 h-4 text-sono-400" />
                {siteConfig.instagramHandle}
              </a>
              <a
                href={siteConfig.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-white/8 hover:bg-emerald-500/20 border border-white/10 hover:border-emerald-400/40 text-xs font-medium text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Academy Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-mono uppercase tracking-widest text-sono-400 font-semibold mb-4">
              Academy
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-slate-300 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/mission" className="text-slate-300 hover:text-white transition-colors">
                  Mission &amp; Vision
                </Link>
              </li>
              <li>
                <Link href="/leadership" className="text-slate-300 hover:text-white transition-colors">
                  Leadership Team
                </Link>
              </li>
              <li>
                <Link href="/resources" className="text-slate-300 hover:text-white transition-colors">
                  Resources &amp; Partners
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-300 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Education Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-mono uppercase tracking-widest text-sono-400 font-semibold mb-4">
              Education &amp; Programs
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/events" className="text-slate-300 hover:text-white transition-colors">
                  Upcoming Courses (2026)
                </Link>
              </li>
              <li>
                <Link
                  href="/events#upper-limb-foundation"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Upper &amp; Lower Limb Foundation
                </Link>
              </li>
              <li>
                <Link
                  href="/events#spine-foundation"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Spine Ultrasound Foundation
                </Link>
              </li>
              <li>
                <Link
                  href="/events#lower-limb-dry-needling"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  US-Guided Dry Needling
                </Link>
              </li>
              <li>
                <Link
                  href="/events/archive"
                  className="inline-flex items-center gap-1 text-sono-400 hover:text-white font-medium transition-colors"
                >
                  Full Archive (104+ Events)
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Venues */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-widest text-sono-400 font-semibold mb-4">
              Hong Kong Locations
            </h3>
            <div className="space-y-3.5 text-sm">
              <a
                href={siteConfig.officeMapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-slate-300 hover:text-white transition-colors group"
              >
                <MapPin className="w-4 h-4 text-sono-400 mt-0.5 shrink-0" />
                <span>
                  <strong className="block text-white text-xs uppercase tracking-wider font-medium mb-0.5">
                    Academy Office (Central)
                  </strong>
                  {siteConfig.officeAddress}
                </span>
              </a>

              <a
                href={siteConfig.phoneHref}
                className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-sono-400 shrink-0" />
                <span>{siteConfig.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar — crisp high-contrast text */}
      <div className="border-t border-white/10 bg-[#050f18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {siteConfig.fullName} ({siteConfig.shortName}). All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a
              href={siteConfig.clinicHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors inline-flex items-center gap-1"
            >
              Dr Cure Physiotherapy Centre
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <Link href="/contact" className="hover:text-white transition-colors">
              Course Registration
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
