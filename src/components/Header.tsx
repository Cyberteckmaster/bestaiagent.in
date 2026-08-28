import React, { useState, useRef, useEffect } from "react";
import { 
  Search, Globe, User, Sparkles, Menu, X, ChevronDown, 
  Layers, Terminal, Cpu, ShieldCheck, Compass, BookOpen, 
  Code2, Database, Network, ArrowRight
} from "lucide-react";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  searchQuery: string;
  onSearch: (query: string) => void;
  openCompare: () => void;
  onNavigate?: (path: string) => void;
}

export default function Header({ 
  activeTab, 
  setActiveTab, 
  searchQuery, 
  onSearch, 
  openCompare,
  onNavigate 
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const megaMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (megaMenuRef.current && !megaMenuRef.current.contains(event.target as Node)) {
        setMegaMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navigationItems = [
    { id: "discover", label: "Marketplace" },
    { id: "benchmarks", label: "Benchmark Engine" },
    { id: "workflow-os", label: "Workflow OS" },
    { id: "compare", label: "Spend Simulator" },
    { id: "built-in-india", label: "Sovereign India 🇮🇳" },
    { id: "dashboard", label: "Mission Control" },
  ];

  const megaMenuCategories = [
    {
      title: "Platform & Discovery",
      icon: Compass,
      color: "text-cyan-400",
      bg: "bg-cyan-950/30",
      items: [
        { label: "Platform Overview", path: "/platform", badge: "v2.0" },
        { label: "AI Agents Directory", path: "/ai-agents", badge: "Verified" },
        { label: "Models Leaderboard", path: "/models", badge: "LLM" },
        { label: "Agentic Frameworks", path: "/frameworks" },
        { label: "Cloud Providers", path: "/providers" },
        { label: "Vertical Categories", path: "/categories" },
        { label: "Compare Matrix", path: "/compare" },
        { label: "Sovereign India AI", path: "/built-in-india", badge: "🇮🇳" },
      ],
    },
    {
      title: "MCP & Infrastructure",
      icon: Terminal,
      color: "text-purple-400",
      bg: "bg-purple-950/30",
      items: [
        { label: "MCP Protocol Hub", path: "/mcp", badge: "Standard" },
        { label: "MCP Servers Registry", path: "/mcp/servers" },
        { label: "Developer CLI Tools", path: "/tools" },
        { label: "Architecture Blueprints", path: "/resources" },
        { label: "Enterprise Connectors", path: "/integrations" },
        { label: "REST & MCP API Docs", path: "/api-docs", badge: "Live" },
      ],
    },
    {
      title: "Guides & Architecture",
      icon: BookOpen,
      color: "text-emerald-400",
      bg: "bg-emerald-950/30",
      items: [
        { label: "Master Implementation Hub", path: "/guides", badge: "Core" },
        { label: "Agentic Workflows Guide", path: "/guides/agentic-workflows" },
        { label: "Multi-Agent Systems", path: "/guides/multi-agent-systems" },
        { label: "Tool Calling & Function Exec", path: "/guides/tool-calling" },
        { label: "Vector & Episodic Memory", path: "/guides/memory" },
        { label: "Engineering Blog", path: "/blog" },
        { label: "Empirical Research", path: "/research", badge: "Audit" },
        { label: "Technical Glossary", path: "/glossary" },
      ],
    },
    {
      title: "Trust, Safety & Legal",
      icon: ShieldCheck,
      color: "text-amber-400",
      bg: "bg-amber-950/30",
      items: [
        { label: "Audit Methodology", path: "/trust/methodology-framework", badge: "42-Point" },
        { label: "How We Verify Agents", path: "/trust/how-to-verify" },
        { label: "Evidence Standards", path: "/trust/evidence-methodology" },
        { label: "Scoring & Rating Algorithms", path: "/trust/rating-methodology" },
        { label: "DPDP Privacy Policy", path: "/privacy-policy", badge: "Legal" },
        { label: "Platform Changelog", path: "/changelog" },
        { label: "XML Sitemap Index", path: "/sitemap-directory" },
      ],
    },
  ];

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSearch(e.target.value);
  };

  const handleLinkClick = (path: string) => {
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(path);
    } else {
      window.history.pushState(null, "", path);
      window.dispatchEvent(new PopStateEvent("popstate"));
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-800/80 bg-[#050816]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <div 
          onClick={() => setActiveTab("discover")} 
          className="flex cursor-pointer items-center space-x-2 text-xl font-bold tracking-tight text-white"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-tr from-purple-600 to-cyan-400 p-0.5 shadow-[0_0_15px_rgba(124,58,237,0.5)]">
            <div className="flex h-full w-full items-center justify-center rounded-[6px] bg-[#050816]">
              <Sparkles className="h-5 w-5 text-cyan-400 animate-pulse" />
            </div>
          </div>
          <span className="bg-gradient-to-r from-white via-gray-200 to-cyan-300 bg-clip-text text-transparent">
            BestAIAgent<span className="text-purple-500">.in</span>
          </span>
          <span className="hidden rounded bg-purple-500/20 px-1.5 py-0.5 text-[10px] font-medium text-purple-400 uppercase tracking-widest sm:inline-block">
            Atlas OS
          </span>
        </div>

        {/* Navigation - Desktop */}
        <nav className="hidden lg:flex items-center space-x-1">
          {/* MegaMenu Dropdown Button */}
          <div className="relative" ref={megaMenuRef}>
            <button
              onClick={() => setMegaMenuOpen(!megaMenuOpen)}
              className={`flex items-center space-x-1.5 px-3 py-2 text-sm font-medium transition-all duration-200 rounded-md ${
                megaMenuOpen 
                  ? "text-cyan-400 bg-cyan-950/30 border border-cyan-500/40" 
                  : "text-gray-300 hover:text-white hover:bg-gray-900/60"
              }`}
            >
              <Layers className="h-4 w-4 text-cyan-400" />
              <span>Explore Pillars</span>
              <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${megaMenuOpen ? "rotate-180 text-cyan-400" : "text-gray-400"}`} />
            </button>

            {/* MegaMenu Content Dropdown */}
            {megaMenuOpen && (
              <div className="absolute left-0 mt-2 w-[850px] rounded-2xl border border-gray-800 bg-[#080d21]/95 p-6 shadow-2xl backdrop-blur-xl ring-1 ring-white/10 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="flex items-center justify-between border-b border-gray-800 pb-3 mb-4">
                  <div className="flex items-center space-x-2">
                    <Sparkles className="h-4 w-4 text-purple-400" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Master Pillar Architecture (40+ Indexed Taxonomy Nodes)
                    </span>
                  </div>
                  <button 
                    onClick={() => handleLinkClick("/sitemap-directory")}
                    className="text-xs text-cyan-400 hover:underline flex items-center space-x-1 font-mono"
                  >
                    <span>View XML Sitemaps</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>

                <div className="grid grid-cols-4 gap-6">
                  {megaMenuCategories.map((cat, idx) => {
                    const Icon = cat.icon;
                    return (
                      <div key={idx} className="space-y-3">
                        <div className="flex items-center space-x-2">
                          <div className={`p-1 rounded-md ${cat.bg}`}>
                            <Icon className={`h-3.5 w-3.5 ${cat.color}`} />
                          </div>
                          <span className="text-xs font-semibold text-gray-200">
                            {cat.title}
                          </span>
                        </div>
                        <ul className="space-y-1.5">
                          {cat.items.map((item, i) => (
                            <li key={i}>
                              <button
                                onClick={() => handleLinkClick(item.path)}
                                className="group flex w-full items-center justify-between rounded-md px-2 py-1 text-left text-[11px] text-gray-400 transition-colors hover:bg-gray-800/60 hover:text-white"
                              >
                                <span className="truncate group-hover:text-cyan-300">{item.label}</span>
                                {item.badge && (
                                  <span className="ml-1 rounded bg-gray-800/80 px-1 py-0.2 text-[9px] font-medium text-gray-300 border border-gray-700/50">
                                    {item.badge}
                                  </span>
                                )}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Standard Navigation Tabs */}
          {navigationItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setMegaMenuOpen(false);
                  if (item.id === "compare") {
                    openCompare();
                  } else {
                    setActiveTab(item.id);
                  }
                }}
                className={`relative px-3 py-2 text-sm font-medium transition-all duration-200 hover:text-white rounded-md ${
                  isActive 
                    ? "text-cyan-400 bg-cyan-950/20 shadow-inner border-b border-cyan-500/50" 
                    : "text-gray-400 hover:bg-gray-900/40"
                }`}
              >
                {item.label}
                {item.id === "built-in-india" && (
                  <span className="absolute -top-1 -right-1 flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75"></span>
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-500"></span>
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right side controls */}
        <div className="hidden md:flex items-center space-x-3">
          {/* Global Search Input */}
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Search className="h-4 w-4 text-gray-500" />
            </div>
            <input
              type="text"
              placeholder="Search agents, MCPs, models..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-48 lg:w-56 rounded-full border border-gray-800 bg-[#0B1120] py-1.5 pl-9 pr-4 text-xs text-gray-300 placeholder-gray-500 focus:border-purple-500 focus:bg-gray-950 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all duration-300"
            />
          </div>

          {/* Regional Flag Indicator */}
          <div className="flex cursor-pointer items-center space-x-1.5 rounded-full border border-gray-800 bg-gray-900/30 px-3 py-1.5 hover:bg-gray-900/70 transition-all duration-200">
            <Globe className="h-3.5 w-3.5 text-orange-400" />
            <span className="text-[11px] font-semibold text-gray-300 uppercase">EN-IN</span>
          </div>

          {/* Call-to-action buttons */}
          <button 
            onClick={() => setActiveTab("dashboard")} 
            className="flex items-center space-x-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold border border-purple-500/40 text-purple-300 hover:bg-purple-500/10 transition-all duration-300"
          >
            <User className="h-3.5 w-3.5" />
            <span>Dev Console</span>
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex lg:hidden items-center space-x-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg p-2 text-gray-400 hover:bg-gray-900/80 hover:text-white"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-gray-800 bg-[#050816] px-4 py-4 space-y-4 lg:hidden max-h-[80vh] overflow-y-auto">
          <div className="relative w-full">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search everything..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full rounded-lg border border-gray-800 bg-[#0B1120] py-2 pl-9 pr-4 text-xs text-gray-300 placeholder-gray-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 py-1">
            {navigationItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (item.id === "compare") {
                    openCompare();
                  } else {
                    setActiveTab(item.id);
                  }
                }}
                className={`flex items-center justify-center rounded-lg py-2.5 text-xs font-medium border transition-all ${
                  activeTab === item.id
                    ? "border-cyan-500 bg-cyan-950/20 text-cyan-400"
                    : "border-gray-800 bg-gray-900/40 text-gray-300 hover:bg-gray-900"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile Category Silos */}
          <div className="space-y-4 border-t border-gray-800 pt-3">
            <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
              Directory Pillars (40+ Categories)
            </span>
            <div className="space-y-3">
              {megaMenuCategories.map((cat, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="text-xs font-medium text-cyan-400 flex items-center space-x-1.5">
                    <span>{cat.title}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {cat.items.slice(0, 4).map((item, i) => (
                      <button
                        key={i}
                        onClick={() => handleLinkClick(item.path)}
                        className="truncate rounded bg-gray-900/60 px-2 py-1.5 text-left text-[11px] text-gray-300 hover:text-white border border-gray-800"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-gray-800 pt-3">
            <div className="flex items-center space-x-1.5 text-xs text-gray-400">
              <Globe className="h-4 w-4 text-orange-400" />
              <span>India English</span>
            </div>
            <button 
              onClick={() => {
                setMobileMenuOpen(false);
                setActiveTab("dashboard");
              }}
              className="rounded-full bg-gray-900 border border-gray-800 px-4 py-1.5 text-xs font-semibold text-gray-300 hover:bg-gray-800"
            >
              Sign In
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

