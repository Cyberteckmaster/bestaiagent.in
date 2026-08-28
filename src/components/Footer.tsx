import React from "react";
import { 
  ShieldCheck, Award, Globe, FileCode2, Terminal, CheckCircle2, 
  ExternalLink, Sparkles, Database, Cpu, Bot, Lock, ArrowUpRight
} from "lucide-react";
import { MASTER_URL_COUNT } from "../data/canonicalUrls";

interface FooterProps {
  onNavigate: (path: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-gray-900 bg-[#030612] text-gray-400 font-sans mt-auto">
      {/* Top Banner & Editorial Mission */}
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-8 sm:px-6 lg:px-8 border-b border-gray-900/60">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center space-x-3">
              <span className="text-xl font-black text-white font-mono tracking-tight">
                BestAIAgent<span className="text-cyan-400">.in</span>
              </span>
              <span className="inline-flex items-center space-x-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 text-[10px] font-mono text-emerald-400 font-bold">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>MUMBAI & BANGALORE NETWORKS</span>
              </span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Find, compare, and choose the best AI agents for your use case — with India-specific pricing, DPDP compliance notes, INR estimates, and expert editorial reviews.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-gray-950/80 border border-cyan-500/20 rounded-xl px-3.5 py-2 flex items-center space-x-2.5 shadow-sm">
              <div className="p-1 rounded bg-cyan-500/10 text-cyan-400">
                <FileCode2 className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest font-bold">Canonical Index</p>
                <p className="text-xs font-mono font-bold text-white">{MASTER_URL_COUNT} Active Verified URLs</p>
              </div>
            </div>

            <div className="bg-gray-950/80 border border-purple-500/20 rounded-xl px-3.5 py-2 flex items-center space-x-2.5 shadow-sm">
              <div className="p-1 rounded bg-purple-500/10 text-purple-400">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest font-bold">DPDP Compliance</p>
                <p className="text-xs font-mono font-bold text-white">42-Point Safety Audit</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Multi-Column Silos */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          
          {/* Column 1: Reviews Silo */}
          <div className="space-y-3">
            <p className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center space-x-1.5">
              <Bot className="h-3.5 w-3.5 text-cyan-400" />
              <span>Reviews</span>
            </p>
            <ul className="space-y-2 text-xs">
              {[
                { name: "Best AI Agents", path: "/best-ai-agents" },
                { name: "Best AI Coding Agents", path: "/best-ai-agent-for-coding" },
                { name: "Best AI Agents for Business", path: "/best-ai-agent-for-business" },
                { name: "Best AI Voice Agents", path: "/best-ai-voice-agent" },
                { name: "Best AI Agent Builders", path: "/best-ai-agent-builder" },
                { name: "Cursor AI Review", path: "/tools/cursor-ai" },
                { name: "GitHub Copilot Review", path: "/tools/github-copilot" },
                { name: "Vapi AI Voice Review", path: "/tools/vapi-ai" }
              ].map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => onNavigate(item.path)}
                    className="hover:text-cyan-400 transition-colors text-left font-medium block w-full py-0.5"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Commercial & Pricing */}
          <div className="space-y-3">
            <p className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center space-x-1.5">
              <Cpu className="h-3.5 w-3.5 text-purple-400" />
              <span>Commercial</span>
            </p>
            <ul className="space-y-2 text-xs">
              {[
                { name: "Pricing Hub", path: "/pricing-hub" },
                { name: "Alternatives Hub", path: "/alternatives-hub" },
                { name: "Comparisons Hub", path: "/compare" },
                { name: "Free AI Agents", path: "/free-ai-agents-hub" },
                { name: "Cursor Pricing in INR", path: "/cursor-pricing" },
                { name: "GitHub Copilot Pricing", path: "/github-copilot-pricing" },
                { name: "Vapi Pricing Guide", path: "/vapi-pricing" },
                { name: "Cost & ROI Calculators", path: "/calculators" }
              ].map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => onNavigate(item.path)}
                    className="hover:text-purple-400 transition-colors text-left font-medium block w-full py-0.5"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Learn & MCP Protocols */}
          <div className="space-y-3">
            <p className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center space-x-1.5">
              <Database className="h-3.5 w-3.5 text-emerald-400" />
              <span>Learn & MCP</span>
            </p>
            <ul className="space-y-2 text-xs">
              {[
                { name: "Tutorials Hub", path: "/tutorials-hub" },
                { name: "Glossary Hub", path: "/glossary-hub" },
                { name: "MCP Directory", path: "/mcp-directory" },
                { name: "What is MCP?", path: "/what-is-mcp" },
                { name: "What is RAG?", path: "/what-is-rag" },
                { name: "AI Agent Security", path: "/ai-agent-security" },
                { name: "How to Build an AI Agent", path: "/how-to-build-an-ai-agent" },
                { name: "Indian Banking MCPs", path: "/account-aggregator-sahamati-finance-mcp" }
              ].map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => onNavigate(item.path)}
                    className="hover:text-emerald-400 transition-colors text-left font-medium block w-full py-0.5"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Trust & Governance */}
          <div className="space-y-3">
            <p className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center space-x-1.5">
              <Award className="h-3.5 w-3.5 text-amber-400" />
              <span>Trust & Safety</span>
            </p>
            <ul className="space-y-2 text-xs">
              {[
                { name: "Methodology", path: "/methodology" },
                { name: "Editorial Policy", path: "/editorial-policy" },
                { name: "AI Agent Scoring System", path: "/ai-agent-scoring-system" },
                { name: "DPDP Act Safety Checklist", path: "/dpdp-act-ai-compliance" },
                { name: "Authors & Editorial Team", path: "/about-editorial-team" },
                { name: "Affiliate Disclosure", path: "/affiliate-disclosure" },
                { name: "Corrections Policy", path: "/corrections-policy" },
                { name: "Contact Office", path: "/contact" }
              ].map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => onNavigate(item.path)}
                    className="hover:text-amber-400 transition-colors text-left font-medium block w-full py-0.5"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Machine-Readable & Standards */}
          <div className="space-y-3">
            <p className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center space-x-1.5">
              <Terminal className="h-3.5 w-3.5 text-indigo-400" />
              <span>Machine-Readable</span>
            </p>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="/sitemap.xml"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-indigo-400 transition-colors flex items-center space-x-1 font-mono text-[11px]"
                >
                  <span>sitemap.xml</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href="/robots.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-indigo-400 transition-colors flex items-center space-x-1 font-mono text-[11px]"
                >
                  <span>robots.txt</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>
              </li>
              <li>
                <button
                  onClick={() => onNavigate("/llms.txt")}
                  className="hover:text-indigo-400 transition-colors flex items-center space-x-1 font-mono text-[11px]"
                >
                  <span>llms.txt</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate("/feed.xml")}
                  className="hover:text-indigo-400 transition-colors flex items-center space-x-1 font-mono text-[11px]"
                >
                  <span>feed.xml</span>
                </button>
              </li>
              <li className="pt-2">
                <button
                  onClick={() => onNavigate("/privacy-policy")}
                  className="hover:text-gray-200 transition-colors text-left block"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate("/terms")}
                  className="hover:text-gray-200 transition-colors text-left block"
                >
                  Terms of Service
                </button>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Compliance & Affiliate Disclaimer */}
      <div className="border-t border-gray-900/80 bg-black/40 py-6 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-gray-500 font-mono">
          <p>
            Some links may be affiliate links. Rankings remain 100% independent and follow our verified 42-point editorial scoring methodology.
          </p>
          <p className="shrink-0 text-gray-600">
            © 2026 BestAIAgent.in • Built for Bharat & Global AI Orchestration 🇮🇳
          </p>
        </div>
      </div>
    </footer>
  );
}
