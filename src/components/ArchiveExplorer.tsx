"use client";

import { useState, useMemo } from "react";
import { Search, Calendar, MapPin, Camera, Filter, X } from "lucide-react";
import { archiveEvents, type EventCategory } from "@/data/archive";
import { assetPath } from "@/lib/assets";

const years = ["All", 2026, 2025, 2024] as const;
const categories: ("All" | EventCategory)[] = [
  "All",
  "AADUM Course",
  "Academic & Institutional",
  "International",
  "Webinar",
];

const regions = [
  "All",
  "Hong Kong",
  "Korea",
  "Taiwan",
  "Macau",
  "Mainland China",
  "Malaysia",
  "Asia-Pacific",
];

export function ArchiveExplorer() {
  const [query, setQuery] = useState("");
  const [selectedYear, setSelectedYear] = useState<"All" | number>("All");
  const [selectedCategory, setSelectedCategory] = useState<"All" | EventCategory>("All");
  const [selectedRegion, setSelectedRegion] = useState<string>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return archiveEvents.filter((ev) => {
      if (selectedYear !== "All" && ev.year !== selectedYear) return false;
      if (selectedCategory !== "All" && ev.category !== selectedCategory) return false;
      if (selectedRegion !== "All" && ev.region !== selectedRegion) return false;
      if (q) {
        const hay = `${ev.title} ${ev.description} ${ev.date} ${ev.region} ${ev.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [query, selectedYear, selectedCategory, selectedRegion]);

  const groupedByYear = useMemo(() => {
    const map = new Map<number, typeof filtered>();
    for (const ev of filtered) {
      const list = map.get(ev.year) || [];
      list.push(ev);
      map.set(ev.year, list);
    }
    return [...map.entries()].sort((a, b) => b[0] - a[0]);
  }, [filtered]);

  const hasFilters =
    query.trim() !== "" ||
    selectedYear !== "All" ||
    selectedCategory !== "All" ||
    selectedRegion !== "All";

  const clearFilters = () => {
    setQuery("");
    setSelectedYear("All");
    setSelectedCategory("All");
    setSelectedRegion("All");
  };

  const categoryColor = (cat: EventCategory) => {
    switch (cat) {
      case "International":
        return "bg-indigo-50 text-indigo-700 border-indigo-200";
      case "Academic & Institutional":
        return "bg-emerald-50 text-emerald-800 border-emerald-200";
      case "Webinar":
        return "bg-amber-50 text-amber-800 border-amber-200";
      default:
        return "bg-sono-50 text-sono-600 border-sono-500/20";
    }
  };

  return (
    <div className="space-y-8">
      {/* Filter Control Panel */}
      <div className="bg-white rounded-2xl border border-hairline p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search topic, university, city, or cohort (e.g. Korea, Knee, Spine)..."
              className="w-full pl-10 pr-4 py-3 min-h-[44px] rounded-xl border border-hairline bg-slate-50/70 focus:bg-white focus:border-sono-500 focus:outline-none text-sm text-ink placeholder:text-slate-400 transition-colors"
            />
          </div>

          {/* Region Select */}
          <div className="flex items-center gap-2 shrink-0">
            <Filter className="w-4 h-4 text-muted hidden sm:block" />
            <select
              aria-label="Filter by region"
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="w-full md:w-auto px-3.5 py-3 min-h-[44px] rounded-xl border border-hairline bg-slate-50/70 focus:bg-white focus:border-sono-500 focus:outline-none text-sm text-ink cursor-pointer"
            >
              {regions.map((r) => (
                <option key={r} value={r}>
                  {r === "All" ? "All Regions (6)" : r}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Year & Category Pills */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-hairline">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-muted mr-1">
              Year:
            </span>
            {years.map((yr) => {
              const active = selectedYear === yr;
              const count =
                yr === "All"
                  ? archiveEvents.length
                  : archiveEvents.filter((e) => e.year === yr).length;
              return (
                <button
                  key={String(yr)}
                  type="button"
                  onClick={() => setSelectedYear(yr)}
                  className={`px-3.5 py-2.5 min-h-[44px] rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-navy-900 text-white"
                      : "bg-slate-100 text-muted hover:bg-slate-200 hover:text-navy-900"
                  }`}
                >
                  {yr === "All" ? "All Years" : yr} ({count})
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2.5 min-h-[44px] rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                    active
                      ? "bg-sono-500 text-white border-sono-500"
                      : "bg-white text-muted border-hairline hover:border-navy-800/40 hover:text-navy-900"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Result Counter */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted pt-1">
          <span>
            Showing <strong className="text-navy-900">{filtered.length}</strong> of{" "}
            {archiveEvents.length} documented workshops, lectures &amp; symposia
          </span>
          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg bg-sono-50 text-sono-600 hover:text-navy-900 font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5 shrink-0" />
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-hairline p-12 text-center space-y-3">
          <p className="font-display text-2xl text-navy-900">No matching events found</p>
          <p className="text-sm text-muted">
            Try clearing your filters or searching a broader term like &ldquo;Knee&rdquo;, &ldquo;Korea&rdquo;, or &ldquo;HKPA&rdquo;.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-2 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-navy-900 text-white text-sm font-medium cursor-pointer"
          >
            Show All {archiveEvents.length} Events
          </button>
        </div>
      ) : (
        /* Year-Grouped Timeline */
        <div className="space-y-12">
          {groupedByYear.map(([year, items]) => (
            <section key={year} className="space-y-5">
              <div className="flex items-center gap-4">
                <h2 className="font-display text-3xl font-semibold text-navy-900">{year}</h2>
                <span className="text-xs font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-navy-900 text-sono-400">
                  {items.length} {items.length === 1 ? "Event" : "Events"}
                </span>
                <div className="h-px flex-1 bg-hairline" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {items.map((ev) => (
                  <article
                    key={ev.id}
                    className="bg-white rounded-2xl border border-hairline hover:border-sono-500/35 p-5 sm:p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      {ev.coverImage && (
                        <div className="aspect-[16/9] rounded-xl overflow-hidden bg-navy-950 mb-4 border border-hairline">
                          <img
                            src={assetPath(ev.coverImage)}
                            alt={ev.title}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${categoryColor(
                            ev.category
                          )}`}
                        >
                          {ev.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-mono text-muted">
                          <MapPin className="w-3 h-3 text-sono-500" />
                          {ev.region}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-semibold text-navy-900 leading-snug">
                        {ev.title}
                      </h3>

                      {ev.description && (
                        <p className="text-sm text-muted leading-relaxed">{ev.description}</p>
                      )}
                    </div>

                    <div className="pt-3 border-t border-hairline/80 flex items-center justify-between text-xs text-muted">
                      <span className="inline-flex items-center gap-1.5 font-mono text-ink/80">
                        <Calendar className="w-3.5 h-3.5 text-sono-500" />
                        {ev.date || String(ev.year)}
                      </span>
                      {ev.photoCount > 0 && (
                        <span className="inline-flex items-center gap-1 text-slate-500">
                          <Camera className="w-3.5 h-3.5" />
                          {ev.photoCount} {ev.photoCount === 1 ? "photo" : "photos"} documented
                        </span>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
