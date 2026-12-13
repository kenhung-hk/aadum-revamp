"use client";

import { useState, useEffect } from "react";
import { MapPin, X, ChevronLeft, ChevronRight, Maximize2, Images } from "lucide-react";
import { featuredGallery } from "@/data/site";
import { assetPath } from "@/lib/assets";

export function GalleryShowcase() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);

  const visibleItems = expanded ? featuredGallery : featuredGallery.slice(0, 8);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (activeIndex === null) return;
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight")
        setActiveIndex((i) => (i === null ? null : (i + 1) % featuredGallery.length));
      if (e.key === "ArrowLeft")
        setActiveIndex((i) =>
          i === null ? null : (i - 1 + featuredGallery.length) % featuredGallery.length
        );
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex]);

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {visibleItems.map((item, idx) => (
          <button
            key={item.src}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-navy-900 border border-white/10 text-left cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
          >
            <img
              src={assetPath(item.src)}
              alt={item.title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/25 to-transparent" />

            <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-navy-950/75 backdrop-blur-sm text-sono-400 border border-white/15">
                {item.category}
              </span>
              <span className="p-1.5 rounded-full bg-navy-950/60 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-3.5 h-3.5" />
              </span>
            </div>

            <div className="absolute bottom-3.5 left-3.5 right-3.5">
              <div className="text-sm font-semibold text-white leading-snug line-clamp-2">
                {item.title}
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-300 mt-1.5">
                <MapPin className="w-3 h-3 text-sono-400 shrink-0" />
                <span>{item.location}</span>
                <span className="text-slate-500">·</span>
                <span className="font-mono text-slate-300">{item.date}</span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {featuredGallery.length > 8 && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-xl bg-white/8 hover:bg-white/15 text-white border border-white/15 text-sm font-medium transition-colors cursor-pointer"
          >
            <Images className="w-4 h-4 text-sono-400" />
            {expanded
              ? "Show Curated Highlights (8)"
              : `View All ${featuredGallery.length} Workshop & Conference Photos`}
          </button>
        </div>
      )}

      {/* Lightbox */}
      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-navy-950/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveIndex(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            className="absolute top-4 right-4 w-11 h-11 inline-flex items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
            aria-label="Close gallery lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex(
                (activeIndex - 1 + featuredGallery.length) % featuredGallery.length
              );
            }}
            className="absolute left-2 sm:left-6 w-11 h-11 inline-flex items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="max-w-5xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={assetPath(featuredGallery[activeIndex].src)}
              alt={featuredGallery[activeIndex].title}
              className="max-h-[75vh] w-auto rounded-xl shadow-2xl border border-white/10 object-contain"
            />
            <div className="mt-4 text-center text-white">
              <div className="text-xs font-mono uppercase tracking-widest text-sono-400">
                {featuredGallery[activeIndex].category} · {featuredGallery[activeIndex].date}
              </div>
              <h4 className="font-display text-xl font-medium mt-1">
                {featuredGallery[activeIndex].title}
              </h4>
              <p className="text-xs text-slate-300 mt-1">
                {featuredGallery[activeIndex].location} ({activeIndex + 1} /{" "}
                {featuredGallery.length})
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex + 1) % featuredGallery.length);
            }}
            className="absolute right-2 sm:right-6 w-11 h-11 inline-flex items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
            aria-label="Next photo"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </div>
  );
}
