"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight, Calendar, Archive } from "lucide-react";
import { siteConfig } from "@/data/site";
import { assetPath } from "@/lib/assets";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Mission & Vision", href: "/mission" },
  { label: "Leadership", href: "/leadership" },
  {
    label: "Courses & Events",
    href: "/events",
    children: [
      {
        label: "Upcoming Courses",
        description: "Foundation, Advanced Series & Guided Dry Needling",
        href: "/events",
        icon: Calendar,
      },
      {
        label: "Event Archive (2024–2026)",
        description: "104+ workshops, fellowships & international symposia",
        href: "/events/archive",
        icon: Archive,
      },
    ],
  },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 bg-navy-950/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Crest & Wordmark */}
          <Link href="/" className="flex items-center gap-3.5 group">
            <img
              src={assetPath("/images/brand/aadum-crest.png")}
              alt="AADUM Official Crest"
              className="w-11 h-11 rounded-full object-cover shrink-0 transition-transform duration-300 group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="text-white font-semibold tracking-wider text-base leading-none flex items-center gap-2">
                AADUM
                <span className="hidden sm:inline-block text-[10px] font-mono font-medium uppercase tracking-widest text-sono-400 bg-sono-400/10 border border-sono-400/25 px-1.5 py-0.5 rounded">
                  Hong Kong
                </span>
              </span>
              <span className="text-[11px] text-slate-300/90 mt-1 tracking-tight hidden md:block">
                Asian Academy of Diagnostic Ultrasound &amp; MSK Disorders
              </span>
              <span className="text-[11px] text-slate-300/90 mt-1 md:hidden">
                {siteConfig.chineseName}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Main navigation">
            {navItems.map((item) => {
              if (item.children) {
                const active = isActive(item.href);
                return (
                  <div
                    key={item.label}
                    className="relative"
                    ref={dropdownRef}
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setDropdownOpen((o) => !o)}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        active
                          ? "text-sono-400 bg-white/8"
                          : "text-slate-200 hover:text-white hover:bg-white/5"
                      }`}
                      aria-expanded={dropdownOpen}
                    >
                      {item.label}
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          dropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {dropdownOpen && (
                      <div className="absolute left-0 top-full pt-2 w-80">
                        <div className="bg-white rounded-xl shadow-2xl shadow-navy-950/20 border border-hairline p-2 overflow-hidden">
                          {item.children.map((child) => {
                            const Icon = child.icon;
                            const childActive = pathname === child.href;
                            return (
                              <Link
                                key={child.href}
                                href={child.href}
                                className={`flex items-start gap-3 p-3 rounded-lg transition-colors ${
                                  childActive
                                    ? "bg-sono-50 text-navy-900"
                                    : "hover:bg-slate-50 text-ink"
                                }`}
                              >
                                <div
                                  className={`mt-0.5 p-2 rounded-lg shrink-0 ${
                                    childActive
                                      ? "bg-sono-500 text-white"
                                      : "bg-slate-100 text-navy-800"
                                  }`}
                                >
                                  <Icon className="w-4 h-4" />
                                </div>
                                <div>
                                  <div className="text-sm font-semibold text-navy-900">
                                    {child.label}
                                  </div>
                                  <div className="text-xs text-muted mt-0.5 leading-snug">
                                    {child.description}
                                  </div>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    active
                      ? "text-sono-400 bg-white/8"
                      : "text-slate-200 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden xl:flex items-center gap-3 shrink-0">
            <Link
              href="/events"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-sono-500 hover:bg-sono-400 text-white text-sm font-semibold whitespace-nowrap transition-all shadow-sm shadow-sono-500/20"
            >
              Enroll in Courses
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="xl:hidden w-11 h-11 inline-flex items-center justify-center rounded-xl text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-navy-950 border-t border-white/10 px-4 pt-3 pb-6 space-y-1">
          <Link
            href="/"
            className={`flex items-center min-h-[44px] px-3.5 py-2.5 rounded-lg text-sm font-medium ${
              pathname === "/" ? "bg-white/10 text-sono-400" : "text-slate-200 hover:bg-white/5"
            }`}
          >
            Home
          </Link>
          <Link
            href="/mission"
            className={`flex items-center min-h-[44px] px-3.5 py-2.5 rounded-lg text-sm font-medium ${
              pathname === "/mission" ? "bg-white/10 text-sono-400" : "text-slate-200 hover:bg-white/5"
            }`}
          >
            Mission &amp; Vision
          </Link>
          <Link
            href="/leadership"
            className={`flex items-center min-h-[44px] px-3.5 py-2.5 rounded-lg text-sm font-medium ${
              pathname === "/leadership" ? "bg-white/10 text-sono-400" : "text-slate-200 hover:bg-white/5"
            }`}
          >
            Leadership Team
          </Link>
          <div className="pt-1 pb-1 pl-3 border-l-2 border-sono-500/40 ml-3 space-y-1">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 px-2 pt-1">
              Courses &amp; Events
            </div>
            <Link
              href="/events"
              className={`flex items-center min-h-[44px] px-3.5 py-2.5 rounded-lg text-sm font-medium ${
                pathname === "/events" ? "bg-white/10 text-sono-400" : "text-slate-200 hover:bg-white/5"
              }`}
            >
              Upcoming Courses
            </Link>
            <Link
              href="/events/archive"
              className={`flex items-center min-h-[44px] px-3.5 py-2.5 rounded-lg text-sm font-medium ${
                pathname === "/events/archive"
                  ? "bg-white/10 text-sono-400"
                  : "text-slate-200 hover:bg-white/5"
              }`}
            >
              Event Archive (2024–2026)
            </Link>
          </div>
          <Link
            href="/resources"
            className={`flex items-center min-h-[44px] px-3.5 py-2.5 rounded-lg text-sm font-medium ${
              pathname === "/resources" ? "bg-white/10 text-sono-400" : "text-slate-200 hover:bg-white/5"
            }`}
          >
            Resources
          </Link>
          <Link
            href="/contact"
            className={`flex items-center min-h-[44px] px-3.5 py-2.5 rounded-lg text-sm font-medium ${
              pathname === "/contact" ? "bg-white/10 text-sono-400" : "text-slate-200 hover:bg-white/5"
            }`}
          >
            Contact Us
          </Link>
          <div className="pt-4 mt-2 border-t border-white/10 flex flex-col gap-2.5">
            <Link
              href="/events"
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-sono-500 text-white text-sm font-semibold"
            >
              Explore Courses
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-white/20 text-slate-100 text-sm font-medium"
            >
              WhatsApp {siteConfig.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
