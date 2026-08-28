import React, { useState, useMemo, useEffect } from "react";
import { MASTER_CANONICAL_ENTRIES, CanonicalUrlEntry } from "../data/canonicalUrls";
import { Search, ExternalLink, Filter, Layers, CheckCircle2 } from "lucide-react";

interface DirectoryGridProps {
  entries?: CanonicalUrlEntry[];
  onSelectPath?: (path: string) => void;
  isLoading?: boolean;
}

export default function DirectoryGrid({
  entries = MASTER_CANONICAL_ENTRIES,
  onSelectPath,
  isLoading: initialLoading = false,
}: DirectoryGridProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPillar, setSelectedPillar] = useState<string>("all");
  const [isTransitioning, setIsTransitioning] = useState(initialLoading);

  // Simulate smooth transition state when filter or search changes
  useEffect(() => {
    setIsTransitioning(true);
    const timer = setTimeout(() => {
      setIsTransitioning(false);
    }, 180);
    return () => clearTimeout(timer);
  }, [searchQuery, selectedPillar]);

  const filteredEntries = useMemo(() => {
    return entries.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.path.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPillar = selectedPillar === "all" || item.pillar === selectedPillar;
      return matchesSearch && matchesPillar;
    });
  }, [entries, searchQuery, selectedPillar]);

  const pillarLabels: Record<string, string> = {
    all: "All Canonical Routes",
    coding: "Coding & DevOps",
    business: "Business & Workflows",
    "content-marketing": "Voice & Content",
    mcp: "MCP Ecosystem",
    "india-sovereign": "🇮🇳 Sovereign India",
    "trust-edu": "Trust & Guides",
  };

  return (
    <div className="space-y-6">
      {/* Search & Filter Controls */}
      <div className="flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center bg-slate-900/90 p-4 sm:p-5 rounded-2xl border border-slate-800 shadow-xl backdrop-blur-md">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search 150+ canonical agents, MCPs, benchmarks & guides..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-950/80 border border-slate-800 rounded-xl text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 transition-colors text-sm"
          />
        </div>

        <div className="flex flex-wrap gap-1.5 items-center">
          <Filter className="w-3.5 h-3.5 text-slate-500 mr-1 hidden sm:inline-block" />
          {["all", "coding", "business", "content-marketing", "mcp", "india-sovereign", "trust-edu"].map((pillar) => (
            <button
              key={pillar}
              type="button"
              onClick={() => setSelectedPillar(pillar)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                selectedPillar === pillar
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold shadow-md shadow-cyan-500/20"
                  : "bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              {pillarLabels[pillar] || pillar}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count & Metrics */}
      <div className="flex justify-between items-center px-1 text-xs text-slate-400">
        <div>
          Showing <span className="font-bold text-cyan-400 font-mono">{filteredEntries.length}</span> of{" "}
          <span className="font-mono text-slate-300">{entries.length}</span> verified canonical routes
        </div>
        <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[11px]">
          <CheckCircle2 className="w-3.5 h-3.5" />
          100% Zero-Orphan Indexing
        </div>
      </div>

      {/* Skeleton Loaders during transition to prevent CLS */}
      {isTransitioning ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-pulse">
          {[...Array(6)].map((_, idx) => (
            <div
              key={idx}
              className="p-5 bg-slate-900/40 border border-slate-800/50 rounded-2xl space-y-4 h-44 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <div className="h-4 w-20 bg-slate-800 rounded"></div>
                  <div className="h-3 w-10 bg-slate-800 rounded"></div>
                </div>
                <div className="h-5 w-4/5 bg-slate-800 rounded"></div>
                <div className="h-3 w-1/2 bg-slate-800/60 rounded"></div>
              </div>
              <div className="pt-3 border-t border-slate-800/40 flex justify-between">
                <div className="h-3 w-16 bg-slate-800 rounded"></div>
                <div className="h-3 w-14 bg-slate-800 rounded"></div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Rendered Cards Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredEntries.map((entry) => (
            <div
              key={entry.id}
              onClick={() => onSelectPath && onSelectPath(entry.path)}
              className="group p-5 bg-slate-900/60 border border-slate-800/80 hover:border-cyan-500/50 rounded-2xl transition-all duration-200 flex flex-col justify-between space-y-4 hover:shadow-xl hover:shadow-cyan-500/5 cursor-pointer"
            >
              <div className="space-y-2.5">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono tracking-wider uppercase px-2.5 py-0.5 bg-slate-800/90 text-cyan-400 rounded-md border border-slate-700/50">
                    {entry.pillar}
                  </span>
                  <span className="text-[11px] font-mono text-slate-500">ID #{entry.id}</span>
                </div>
                <h3 className="font-semibold text-slate-100 group-hover:text-cyan-400 transition-colors line-clamp-2 text-sm leading-snug">
                  {entry.title}
                </h3>
                <p className="text-xs font-mono text-slate-400 truncate bg-slate-950/60 px-2.5 py-1 rounded border border-slate-800/60">
                  {entry.path}
                </p>
              </div>
              <div className="flex justify-between items-center text-xs text-slate-500 pt-3 border-t border-slate-800/60 font-mono">
                <span className="flex items-center gap-1">
                  <Layers className="w-3 h-3 text-slate-500" />
                  Priority: <strong className="text-slate-300">{entry.priority}</strong>
                </span>
                <span className="text-cyan-400 group-hover:translate-x-0.5 transition-transform flex items-center gap-1 font-semibold text-[11px]">
                  Explore <ExternalLink className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
