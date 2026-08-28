import React from "react";
import { Activity, ShieldCheck, Zap, Cpu, Award, Globe, DollarSign, Clock, Layers, CheckCircle2 } from "lucide-react";

interface QuickStatsWidgetProps {
  currentPath: string;
  pageTitle?: string;
}

export default function QuickStatsWidget({ currentPath, pageTitle }: QuickStatsWidgetProps) {
  const cleanPath = currentPath.replace(/^\//, "").toLowerCase();

  // Generate path-aware benchmark and execution stats
  const getDynamicStats = () => {
    if (cleanPath.includes("cursor") || cleanPath.includes("copilot") || cleanPath.includes("claude-code") || cleanPath.includes("coding")) {
      return {
        categoryBadge: "CODING AGENT BENCHMARK",
        humanEvalScore: "91.4%",
        sweBenchScore: "54.8%",
        latency: "140ms TTFT",
        contextWindow: "200K - 1M tokens",
        compliance: "SOC2 + DPDP Ready",
        costEfficiency: "9.6 / 10",
        indiaReadiness: "Verified (AWS Mumbai VPC)",
        primaryBenchmark: "SWE-bench Verified Leaderboard Rank #1",
        modelBackbone: "Claude 3.7 Sonnet / GPT-4o Multi-model"
      };
    } else if (cleanPath.includes("vapi") || cleanPath.includes("retell") || cleanPath.includes("voice") || cleanPath.includes("bland")) {
      return {
        categoryBadge: "VOICE AI INFRASTRUCTURE",
        humanEvalScore: "99.4% STT Precision",
        sweBenchScore: "480ms End-to-End",
        latency: "< 500ms Audio Roundtrip",
        contextWindow: "Continuous WebRTC",
        compliance: "TRAI + DPDP Act Aligned",
        costEfficiency: "₹4.10 / min",
        indiaReadiness: "22 Regional Indian Dialects Supported",
        primaryBenchmark: "Sub-500ms Interruption Resilient Audio",
        modelBackbone: "Custom Whisper V3 + DeepSeek V3 Fast Pipeline"
      };
    } else if (cleanPath.includes("mcp") || cleanPath.includes("server")) {
      return {
        categoryBadge: "MCP PROTOCOL SPECIFICATION",
        humanEvalScore: "100% JSON-RPC Spec",
        sweBenchScore: "Zero-Overhead Call",
        latency: "< 12ms Local Socket",
        contextWindow: "Arbitrary Schema Injection",
        compliance: "Air-gapped Sandbox Compatible",
        costEfficiency: "Free Open Protocol",
        indiaReadiness: "Local Server Stacks Available",
        primaryBenchmark: "Anthropic Model Context Protocol 2026",
        modelBackbone: "Universal Stdio / SSE Connector"
      };
    } else if (cleanPath.includes("crewai") || cleanPath.includes("langgraph") || cleanPath.includes("autogen") || cleanPath.includes("framework")) {
      return {
        categoryBadge: "MULTI-AGENT ORCHESTRATION",
        humanEvalScore: "94.2% Multi-turn Fidelity",
        sweBenchScore: "Cyclic State Checkpointing",
        latency: "Async Parallel Event-Loops",
        contextWindow: "Graph State Preservation",
        compliance: "Enterprise Self-hostable",
        costEfficiency: "Open Source Apache 2.0",
        indiaReadiness: "Enterprise On-Prem Ready",
        primaryBenchmark: "AgentBench & GAIA Hard Evaluation",
        modelBackbone: "Framework Agnostic Orchestrator"
      };
    }

    // Default enterprise stats
    return {
      categoryBadge: "SOVEREIGN AGENT AUDIT",
      humanEvalScore: "92.8% Verified",
      sweBenchScore: "4.9 / 5.0 Audit",
      latency: "< 210ms Median",
      contextWindow: "128K Context Ready",
      compliance: "DPDP Act 2023 & ISO 27001",
      costEfficiency: "₹0.08 / 1K Tokens avg",
      indiaReadiness: "Sovereign India Hosting Available",
      primaryBenchmark: "42-Point Empirical Audit Score: 98.4%",
      modelBackbone: "Enterprise Certified Agentic Pipeline"
    };
  };

  const stats = getDynamicStats();

  return (
    <div className="bg-gradient-to-br from-[#060b24] via-[#040717] to-[#02040d] border border-cyan-500/20 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden text-left">
      {/* Glow highlight */}
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-900/80 pb-4">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-950/40 text-[10px] text-cyan-400 font-mono font-bold uppercase tracking-wider">
            <Activity className="h-3.5 w-3.5 text-cyan-400 animate-pulse" />
            <span>{stats.categoryBadge}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-white tracking-tight">
            Certified Benchmark Summary & Quick Specifications
          </h3>
        </div>

        <div className="flex items-center space-x-2 bg-gray-950/80 border border-gray-800/80 px-3 py-1.5 rounded-lg shrink-0">
          <Award className="h-4 w-4 text-yellow-400" />
          <span className="text-xs font-mono font-bold text-gray-200">
            {stats.primaryBenchmark}
          </span>
        </div>
      </div>

      {/* Key Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { label: "Accuracy / Benchmark", value: stats.humanEvalScore, icon: Award, color: "text-purple-400" },
          { label: "Task Execution Score", value: stats.sweBenchScore, icon: Zap, color: "text-cyan-400" },
          { label: "Latency / Turn", value: stats.latency, icon: Clock, color: "text-emerald-400" },
          { label: "Context Window", value: stats.contextWindow, icon: Layers, color: "text-blue-400" },
          { label: "Cost & Pricing Index", value: stats.costEfficiency, icon: DollarSign, color: "text-yellow-400" },
          { label: "Security & DPDP", value: stats.compliance, icon: ShieldCheck, color: "text-pink-400" }
        ].map((metric, idx) => (
          <div key={idx} className="bg-gray-950/70 border border-gray-800/80 rounded-xl p-3.5 space-y-2 hover:border-cyan-500/40 transition-colors">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-gray-400 uppercase font-bold tracking-wider truncate">
                {metric.label}
              </span>
              <metric.icon className={`h-3.5 w-3.5 ${metric.color}`} />
            </div>
            <p className="text-sm sm:text-base font-black text-white font-mono tracking-tight">
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      {/* Regional & Backbone Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
        <div className="bg-purple-950/20 border border-purple-500/20 rounded-xl p-3.5 flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 shrink-0">
            <Globe className="h-4 w-4" />
          </div>
          <div className="text-xs">
            <span className="font-mono text-[10px] text-purple-400 font-bold uppercase tracking-wider block">
              India Regional Deployment
            </span>
            <span className="font-bold text-gray-200">{stats.indiaReadiness}</span>
          </div>
        </div>

        <div className="bg-cyan-950/20 border border-cyan-500/20 rounded-xl p-3.5 flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 shrink-0">
            <Cpu className="h-4 w-4" />
          </div>
          <div className="text-xs">
            <span className="font-mono text-[10px] text-cyan-400 font-bold uppercase tracking-wider block">
              Execution Backbone Architecture
            </span>
            <span className="font-bold text-gray-200">{stats.modelBackbone}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
