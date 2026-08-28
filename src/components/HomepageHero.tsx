import React, { useState } from "react";
import { 
  Sparkles, Zap, Cpu, Database, Terminal, Network, Activity, 
  ShieldCheck, Globe, ChevronRight, ArrowRight, Layers, Search, CheckCircle2, Award
} from "lucide-react";

interface HomepageHeroProps {
  searchQuery: string;
  onSearchQueryChange?: (query: string) => void;
  onNavigate?: (path: string) => void;
  trendingChips: Array<{ label: string; term: string; rate: number; type: string }>;
}

export default function HomepageHero({
  searchQuery,
  onSearchQueryChange,
  onNavigate,
  trendingChips
}: HomepageHeroProps) {
  const [activeHeroTab, setActiveHeroTab] = useState<"enterprise" | "coding" | "voice" | "mcp">("enterprise");

  const heroTabs = [
    { id: "enterprise", label: "Enterprise AI OS", subtitle: "Sovereign India Infrastructure" },
    { id: "coding", label: "AI Coding Agents", subtitle: "SWE-bench Leaderboards" },
    { id: "voice", label: "Voice AI & Telephony", subtitle: "22 Regional Dialects" },
    { id: "mcp", label: "MCP Directory & Hub", subtitle: "1000+ Verified Servers" },
  ];

  return (
    <section className="relative overflow-hidden px-4 pt-12 pb-16 sm:px-6 lg:px-8 border-b border-gray-900/60 bg-gradient-to-b from-[#0a0f2e] via-[#050816] to-[#050816]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/4 h-[550px] w-[550px] rounded-full bg-purple-600/10 blur-[150px] animate-pulse pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 h-[550px] w-[550px] rounded-full bg-cyan-600/10 blur-[150px] animate-pulse pointer-events-none"></div>

      <div className="mx-auto max-w-7xl relative z-10 space-y-12">
        
        {/* Interactive Mode Pills */}
        <div className="flex items-center justify-center">
          <div className="inline-flex p-1 rounded-2xl bg-black/60 border border-gray-800 backdrop-blur-md gap-1">
            {heroTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveHeroTab(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer flex flex-col sm:flex-row items-center sm:space-x-2 ${
                  activeHeroTab === tab.id
                    ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-900/40"
                    : "text-gray-400 hover:text-white hover:bg-gray-900/50"
                }`}
              >
                <span>{tab.label}</span>
                <span className="text-[9px] opacity-70 hidden sm:inline">({tab.subtitle})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Main Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Value Proposition & High-Conversion Copy */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            <div className="inline-flex items-center space-x-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-xs text-purple-300 font-mono tracking-wider">
              <Sparkles className="h-4 w-4 text-purple-400 animate-pulse" />
              <span>SOVEREIGN AI OPERATING SYSTEM • BESTAIAGENT.IN</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-tight">
                Powering <br />
                <span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                  AI in India
                </span>
              </h1>
              <p className="text-xl sm:text-2xl font-bold text-cyan-400 tracking-wide font-sans">
                Solutions. Innovation. Impact.
              </p>
              <p className="max-w-2xl text-xs sm:text-sm text-gray-300 leading-relaxed font-sans font-medium">
                The world’s first sovereign discovery and execution platform for AI agents, Model Context Protocol (MCP) servers, enterprise benchmarks, and cost calculators engineered for India’s digital economy.
              </p>
            </div>

            {/* Quick Search & Trending Bar */}
            <div className="space-y-3 pt-2">
              <div className="relative max-w-xl">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchQueryChange && onSearchQueryChange(e.target.value)}
                  placeholder="Search 200+ agents, MCP servers, or pricing (e.g. 'Cursor', 'Vapi', 'CrewAI')..."
                  className="w-full pl-10 pr-24 py-3 bg-black/60 border border-gray-700/80 focus:border-purple-500 rounded-xl text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none transition-all shadow-inner"
                />
                <div className="absolute inset-y-1.5 right-1.5">
                  <button 
                    onClick={() => onNavigate && onNavigate("calculators-hub")}
                    className="h-full px-3 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-[10px] font-mono font-bold transition-colors cursor-pointer flex items-center space-x-1"
                  >
                    <span>Audits</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>

              {/* Trending Chips */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[10px] text-gray-400 font-mono font-bold uppercase mr-1">Trending:</span>
                {trendingChips.slice(0, 5).map((chip, idx) => (
                  <button
                    key={idx}
                    onClick={() => onSearchQueryChange && onSearchQueryChange(chip.term)}
                    className="rounded-full bg-[#0c112b]/90 hover:bg-purple-950/60 border border-gray-800 hover:border-purple-500/40 px-2.5 py-0.5 text-[10px] text-gray-300 hover:text-purple-300 font-medium transition-all flex items-center space-x-1 cursor-pointer"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
                    <span>{chip.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Core Services Quick Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-3">
              {[
                { name: "AI Agents Dev", path: "tools/cursor-ai", icon: Cpu },
                { name: "MCP Protocol", path: "what-is-mcp", icon: Database },
                { name: "Custom Solutions", path: "best-multi-agent-frameworks-2026", icon: Terminal },
                { name: "Cost Audits", path: "cursor-pricing", icon: Network },
                { name: "Voice AI Lab", path: "tools/vapi-ai", icon: Activity }
              ].map((serv, idx) => (
                <button
                  key={idx}
                  onClick={() => onNavigate && onNavigate(serv.path)}
                  className="flex flex-col items-center justify-center bg-gray-950/75 border border-gray-900/80 hover:border-purple-500/40 rounded-xl p-2.5 text-center space-y-1 transition-all group cursor-pointer"
                >
                  <div className="p-1.5 rounded-lg bg-purple-950/20 text-purple-400 group-hover:text-cyan-400 transition-colors">
                    <serv.icon className="h-4 w-4" />
                  </div>
                  <span className="text-[10px] text-gray-400 group-hover:text-white transition-colors font-mono font-bold">
                    {serv.name}
                  </span>
                </button>
              ))}
            </div>

            {/* Trusted Innovators Bar */}
            <div className="pt-4 border-t border-gray-900/60 space-y-2">
              <p className="text-[10px] text-gray-400 font-mono font-bold uppercase tracking-widest">
                Trusted by Enterprise AI Leaders in India
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-gray-300 font-mono">
                {["TATA", "Infosys", "Wipro", "Reliance", "Zoho"].map((brand, i) => (
                  <div key={i} className="flex items-center space-x-1.5 hover:text-white transition-colors">
                    <span className="font-black text-gray-200">{brand}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-500"></span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Immersive Indian AI Map Hero Graphic */}
          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[350px]">
            
            {/* Map Frame */}
            <div className="relative w-full max-w-md aspect-video sm:aspect-square bg-gray-950/80 border border-purple-500/30 rounded-2xl overflow-hidden shadow-2xl group">
              <img 
                src="/src/assets/images/india_ai_hero_banner_1783578713288.jpg" 
                alt="Powering AI in India - BestAIAgent.in Sovereign Map" 
                className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent pointer-events-none"></div>
              
              <div className="absolute bottom-4 left-4 right-4 bg-[#030612]/95 border border-purple-500/30 p-3 rounded-xl flex items-center justify-between">
                <div className="space-y-0.5 text-left">
                  <p className="text-[9px] text-purple-400 font-mono uppercase tracking-widest font-bold">SOVEREIGN AI HUB</p>
                  <p className="text-xs font-bold text-white font-mono">200+ AGENTS & 1000+ MCP SERVERS</p>
                </div>
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              </div>
            </div>

            {/* Floating Badge 1 (Top Left) */}
            <div 
              onClick={() => onNavigate && onNavigate("india")}
              className="absolute -top-3 -left-3 sm:top-6 sm:left-2 bg-[#030612]/95 border border-purple-500/30 px-3.5 py-2 rounded-xl flex items-center space-x-2.5 shadow-xl hover:-translate-y-1 transition-transform cursor-pointer"
            >
              <div className="p-1.5 rounded-lg bg-purple-500/10 text-purple-400">
                <Globe className="h-4 w-4" />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-bold text-white font-mono">Built in India</p>
                <p className="text-[9px] text-gray-400 font-sans">Solutions for Bharat</p>
              </div>
            </div>

            {/* Floating Badge 2 (Top Right) */}
            <div 
              onClick={() => onNavigate && onNavigate("ai-agent-security")}
              className="absolute -top-3 -right-3 sm:top-6 sm:right-2 bg-[#030612]/95 border border-cyan-500/30 px-3.5 py-2 rounded-xl flex items-center space-x-2.5 shadow-xl hover:-translate-y-1 transition-transform cursor-pointer"
            >
              <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-bold text-white font-mono">Enterprise Ready</p>
                <p className="text-[9px] text-gray-400 font-sans">SOC2 & DPDP Compliant</p>
              </div>
            </div>

            {/* Floating Badge 3 (Bottom Left) */}
            <div 
              onClick={() => onNavigate && onNavigate("ai-agent-benchmarks")}
              className="absolute -bottom-3 -left-3 sm:bottom-12 sm:left-2 bg-[#030612]/95 border border-yellow-500/30 px-3.5 py-2 rounded-xl flex items-center space-x-2.5 shadow-xl hover:-translate-y-1 transition-transform cursor-pointer"
            >
              <div className="p-1.5 rounded-lg bg-yellow-500/10 text-yellow-400">
                <Sparkles className="h-4 w-4" />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-bold text-white font-mono">Benchmark Engine</p>
                <p className="text-[9px] text-gray-400 font-sans">SWE-bench Verified</p>
              </div>
            </div>

            {/* Floating Badge 4 (Bottom Right) */}
            <div 
              onClick={() => onNavigate && onNavigate("mcp-hub")}
              className="absolute -bottom-3 -right-3 sm:bottom-12 sm:right-2 bg-[#030612]/95 border border-emerald-500/30 px-3.5 py-2 rounded-xl flex items-center space-x-2.5 shadow-xl hover:-translate-y-1 transition-transform cursor-pointer"
            >
              <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400">
                <Database className="h-4 w-4" />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-bold text-white font-mono">Global MCP Hub</p>
                <p className="text-[9px] text-gray-400 font-sans">1000+ Tools Indexed</p>
              </div>
            </div>

          </div>

        </div>

        {/* 6 Core Bento Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-4">
          {[
            {
              title: "AI AGENTS DEVELOPMENT",
              desc: "Custom autonomous agents that reason, execute multi-file refactoring, and act on business pipelines.",
              path: "tools/cursor-ai",
              color: "border-purple-500/20 text-purple-400 hover:border-purple-500",
              icon: Cpu
            },
            {
              title: "MCP SERVERS & INTEGRATION",
              desc: "Discover, connect and sandbox Model Context Protocol servers across Claude, Cursor, and enterprise LLMs.",
              path: "what-is-mcp",
              color: "border-cyan-500/20 text-cyan-400 hover:border-cyan-500",
              icon: Database
            },
            {
              title: "CUSTOM AI SOLUTIONS",
              desc: "Tailored fine-tuned models, Indian linguistic adapters, and multi-agent cyclic state graphs.",
              path: "best-multi-agent-frameworks-2026",
              color: "border-blue-500/20 text-blue-400 hover:border-blue-500",
              icon: Terminal
            },
            {
              title: "AI INFRASTRUCTURE & HOSTING",
              desc: "High performance hosting, localized vector DBs, and sub-100ms inference pipelines.",
              path: "pricing-intelligence",
              color: "border-emerald-500/20 text-emerald-400 hover:border-emerald-500",
              icon: Network
            },
            {
              title: "AI CONSULTING & STRATEGY",
              desc: "AI transformation roadmaps, agentic architecture reviews, and enterprise ROI optimization.",
              path: "methodology",
              color: "border-pink-500/20 text-pink-400 hover:border-pink-500",
              icon: Activity
            },
            {
              title: "SECURITY & COMPLIANCE",
              desc: "DPDP Act 2023 compliance, prompt injection sandboxing, and enterprise security auditing.",
              path: "dpdp-act-ai-compliance",
              color: "border-yellow-500/20 text-yellow-400 hover:border-yellow-500",
              icon: ShieldCheck
            }
          ].map((box, idx) => (
            <div 
              key={idx} 
              onClick={() => onNavigate && onNavigate(box.path)}
              className={`bg-[#030612]/90 border ${box.color} p-5 rounded-2xl space-y-3 shadow-md hover:shadow-xl transition-all duration-300 group cursor-pointer text-left`}
            >
              <div className="flex items-center justify-between">
                <div className="p-2 rounded-lg bg-gray-950/80 text-gray-300 group-hover:text-white transition-colors">
                  <box.icon className="h-5 w-5" />
                </div>
                <ChevronRight className="h-4 w-4 text-gray-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
              </div>
              <div className="space-y-1.5">
                <h4 className="text-[11px] font-mono font-bold tracking-wider text-white uppercase">
                  {box.title}
                </h4>
                <p className="text-xs text-gray-400 leading-relaxed font-sans font-medium">
                  {box.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Platform Live Metrics */}
        <div className="pt-8 border-t border-gray-900/60 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
          {[
            { label: "200+ AI Agents", sub: "Discovered & Audited" },
            { label: "150+ Indian Startups", sub: "Indexed & Benchmarked" },
            { label: "1000+ MCP Servers", sub: "Cataloged & Tested" },
            { label: "50+ Enterprise Clients", sub: "Onboarded in India" },
            { label: "10K+ Devs Trust Us", sub: "Active Platform Devs" },
            { label: "100% Sovereign", sub: "India AI Ecosystem" }
          ].map((stat, idx) => (
            <div key={idx} className="space-y-0.5 hover:scale-105 transition-transform duration-300 cursor-default">
              <p className="text-xs sm:text-sm font-black text-white font-mono uppercase tracking-wider">
                {stat.label}
              </p>
              <p className="text-[10px] text-gray-400 font-sans font-semibold">
                {stat.sub}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
