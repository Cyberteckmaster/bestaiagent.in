import React from "react";
import { Network, ArrowUpRight, Share2, Sparkles, Database, Layers, ShieldCheck, ChevronRight } from "lucide-react";
import { getRelatedConcepts, RelatedConcept } from "../data/canonicalUrls";

interface KnowledgeGraphWidgetProps {
  currentPath: string;
  onNavigate?: (path: string) => void;
}

export default function KnowledgeGraphWidget({ currentPath, onNavigate }: KnowledgeGraphWidgetProps) {
  const relatedConcepts: RelatedConcept[] = getRelatedConcepts(currentPath);

  const getCategoryBadgeColor = (category: string) => {
    switch (category) {
      case "comparison":
        return "border-cyan-500/30 bg-cyan-950/40 text-cyan-400";
      case "pricing":
        return "border-emerald-500/30 bg-emerald-950/40 text-emerald-400";
      case "mcp":
        return "border-amber-500/30 bg-amber-950/40 text-amber-400";
      case "benchmark":
        return "border-purple-500/30 bg-purple-950/40 text-purple-400";
      default:
        return "border-indigo-500/30 bg-indigo-950/40 text-indigo-400";
    }
  };

  return (
    <section className="bg-[#030614]/90 border border-purple-500/20 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-purple-600/5 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-600/5 blur-3xl pointer-events-none"></div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-900/80 pb-5">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/10 text-[10px] text-purple-300 font-mono tracking-widest uppercase font-bold">
            <Network className="h-3.5 w-3.5 text-purple-400 animate-pulse" />
            <span>Semantic Knowledge Graph</span>
          </div>
          <h3 className="text-xl font-extrabold text-white tracking-tight flex items-center space-x-2">
            <span>Related Concepts & Interconnected Architecture</span>
          </h3>
          <p className="text-xs text-gray-400 max-w-2xl">
            Correlated entities, architectural comparisons, and benchmark nodes verified across the BestAIAgent.in neural index.
          </p>
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          <span className="text-[10px] text-gray-500 font-mono uppercase tracking-wider">
            {relatedConcepts.length} Active Nodes
          </span>
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
        </div>
      </div>

      {/* Node Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {relatedConcepts.map((item, idx) => (
          <div
            key={idx}
            onClick={() => onNavigate && onNavigate(item.path)}
            className="bg-[#060b24]/80 border border-gray-800/90 hover:border-purple-500/50 p-4.5 rounded-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-purple-950/30 group cursor-pointer flex flex-col justify-between space-y-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-1.5 text-left">
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider border ${getCategoryBadgeColor(item.category)}`}>
                    {item.badge}
                  </span>
                  <span className="text-[9px] text-gray-500 font-mono">NODE-{idx + 1}</span>
                </div>
                <h4 className="text-sm font-bold text-gray-100 group-hover:text-cyan-300 transition-colors font-sans">
                  {item.title}
                </h4>
              </div>
              <div className="p-2 rounded-lg bg-gray-900/80 group-hover:bg-purple-600/20 text-gray-400 group-hover:text-purple-300 transition-all shrink-0">
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>

            <p className="text-xs text-gray-400 text-left font-sans line-clamp-2 leading-relaxed">
              {item.reason}
            </p>

            <div className="pt-2 border-t border-gray-900/60 flex items-center justify-between text-[11px] text-gray-500 font-mono group-hover:text-purple-400 transition-colors">
              <span className="truncate max-w-[200px]">{item.path}</span>
              <span className="flex items-center space-x-1">
                <span>Explore</span>
                <ChevronRight className="h-3 w-3" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Footer / Citation Bridge */}
      <div className="pt-3 border-t border-gray-900/80 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 font-mono gap-2">
        <div className="flex items-center space-x-2">
          <Database className="h-3.5 w-3.5 text-cyan-400" />
          <span>Bi-directional Knowledge Graph Protocol v3.2</span>
        </div>
        <span className="text-[10px] text-gray-500">
          Ranked by Semantic Relevance & Topic Authority
        </span>
      </div>
    </section>
  );
}
