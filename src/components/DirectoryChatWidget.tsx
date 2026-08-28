import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, Sparkles, Bot, User, X, Minimize2, Maximize2, ExternalLink, ChevronRight } from "lucide-react";
import { MASTER_CANONICAL_ENTRIES, CanonicalUrlEntry } from "../data/canonicalUrls";

interface Message {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
  matchedRoutes?: CanonicalUrlEntry[];
}

interface DirectoryChatWidgetProps {
  onNavigate?: (path: string) => void;
}

export default function DirectoryChatWidget({ onNavigate }: DirectoryChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputQuery, setInputQuery] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "msg-0",
      sender: "bot",
      text: "👋 Namaste! I am the BestAIAgent Directory RAG Assistant. Ask me anything about 150+ verified AI coding agents, MCP connectors, DPDP Act 2023 compliance, or pricing in INR.",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  // Client-side RAG search engine over the 150 canonical directory dataset
  const performRAGLookup = (query: string) => {
    const tokens = query.toLowerCase().split(/\s+/).filter((t) => t.length > 2);
    
    if (tokens.length === 0) {
      return {
        answer: "Could you please specify your requirement in more detail? You can ask about Cursor vs Claude Code, MCP setup guides, Indian speech APIs, or SWE-bench scores.",
        matched: []
      };
    }

    const scored = MASTER_CANONICAL_ENTRIES.map((entry) => {
      let score = 0;
      const titleLower = entry.title.toLowerCase();
      const pathLower = entry.path.toLowerCase();
      const pillarLower = entry.pillar.toLowerCase();

      tokens.forEach((t) => {
        if (titleLower.includes(t)) score += 3;
        if (pathLower.includes(t)) score += 2;
        if (pillarLower.includes(t)) score += 1;
      });

      return { entry, score };
    })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((item) => item.entry);

    if (scored.length > 0) {
      const topPillars = Array.from(new Set(scored.map((s) => s.pillar))).join(", ");
      return {
        answer: `I found ${scored.length} verified canonical resources matching "${query}" in our directory across the [${topPillars}] category:`,
        matched: scored
      };
    }

    // Keyword heuristics fallback
    if (query.toLowerCase().includes("mcp") || query.toLowerCase().includes("protocol")) {
      const mcps = MASTER_CANONICAL_ENTRIES.filter((e) => e.pillar === "mcp").slice(0, 3);
      return {
        answer: "Here are our top Model Context Protocol (MCP) server connectors and implementation guides:",
        matched: mcps
      };
    }

    if (query.toLowerCase().includes("india") || query.toLowerCase().includes("dpdp") || query.toLowerCase().includes("inr")) {
      const sovereign = MASTER_CANONICAL_ENTRIES.filter((e) => e.pillar === "india-sovereign").slice(0, 3);
      return {
        answer: "Here are verified sovereign Indian AI models, DPDP Act 2023 compliance audits, and Indic voice APIs:",
        matched: sovereign
      };
    }

    return {
      answer: "We have 150+ verified tools and guides indexed. Explore our directory categories or browse below:",
      matched: MASTER_CANONICAL_ENTRIES.slice(0, 3)
    };
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputQuery.trim()) return;

    const userText = inputQuery.trim();
    setInputQuery("");

    const newMsg: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, newMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const ragResult = performRAGLookup(userText);
      const botResponse: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: ragResult.answer,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        matchedRoutes: ragResult.matched,
      };
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-2.5 px-4 py-3 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-bold rounded-2xl shadow-2xl shadow-cyan-500/30 transition-all duration-300 hover:scale-105"
        >
          <div className="relative">
            <Bot className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-slate-950 animate-pulse" />
          </div>
          <span className="text-sm font-semibold tracking-tight text-slate-950 font-mono">
            Chat with Directory AI
          </span>
        </button>
      ) : (
        <div className="w-[360px] sm:w-[420px] h-[540px] bg-slate-900/95 border border-slate-800 rounded-2xl shadow-2xl flex flex-col backdrop-blur-xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="p-4 bg-slate-950 border-b border-slate-800 flex justify-between items-center">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-slate-950 shadow-md">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-100 flex items-center gap-1.5 font-mono">
                  Directory RAG AI
                  <span className="text-[10px] font-sans px-1.5 py-0.5 bg-emerald-500/10 text-emerald-400 rounded border border-emerald-500/20 font-semibold">
                    Live Context
                  </span>
                </h4>
                <p className="text-[10px] text-slate-400 font-mono">Grounded on 150 Canonical URLs</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 font-sans text-xs">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-2.5 ${m.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                {m.sender === "bot" && (
                  <div className="w-6 h-6 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 mt-0.5 text-cyan-400">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                )}
                <div
                  className={`max-w-[82%] p-3 rounded-xl space-y-2 leading-relaxed ${
                    m.sender === "user"
                      ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-medium rounded-tr-none"
                      : "bg-slate-950/80 border border-slate-800 text-slate-200 rounded-tl-none shadow-sm"
                  }`}
                >
                  <p>{m.text}</p>

                  {/* Render Grounded RAG Links if available */}
                  {m.matchedRoutes && m.matchedRoutes.length > 0 && (
                    <div className="pt-2 border-t border-slate-800/80 space-y-1.5 mt-2">
                      <span className="text-[10px] font-mono text-cyan-400 font-semibold uppercase tracking-wider block">
                        Verified Canonical Citations:
                      </span>
                      {m.matchedRoutes.map((route) => (
                        <div
                          key={route.id}
                          onClick={() => {
                            if (onNavigate) {
                              onNavigate(route.path);
                              setIsOpen(false);
                            }
                          }}
                          className="p-2 rounded-lg bg-slate-900/90 border border-slate-800 hover:border-cyan-500/50 cursor-pointer transition-all flex items-center justify-between group"
                        >
                          <div className="truncate pr-2">
                            <div className="font-semibold text-slate-200 group-hover:text-cyan-300 truncate text-[11px]">
                              {route.title}
                            </div>
                            <div className="text-[9px] font-mono text-slate-500 truncate">{route.path}</div>
                          </div>
                          <ChevronRight className="w-3 h-3 text-slate-500 group-hover:text-cyan-400 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      ))}
                    </div>
                  )}

                  <span
                    className={`block text-[9px] font-mono mt-1 ${
                      m.sender === "user" ? "text-slate-900/70" : "text-slate-500"
                    }`}
                  >
                    {m.timestamp}
                  </span>
                </div>

                {m.sender === "user" && (
                  <div className="w-6 h-6 rounded-lg bg-cyan-500 flex items-center justify-center shrink-0 mt-0.5 text-slate-950 font-bold">
                    <User className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2 items-center text-slate-500 text-[11px] font-mono pl-8">
                <Sparkles className="w-3 h-3 text-cyan-400 animate-spin" />
                <span>Searching directory vector index...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          <div className="px-3 py-1.5 bg-slate-950/60 border-t border-slate-800/60 flex gap-1.5 overflow-x-auto text-[10px] font-mono text-slate-400 no-scrollbar">
            <button
              type="button"
              onClick={() => setInputQuery("Cursor vs Claude Code benchmarks")}
              className="px-2 py-1 bg-slate-900 rounded border border-slate-800 hover:text-cyan-300 hover:border-slate-700 shrink-0"
            >
              ⚡ Coding Agents
            </button>
            <button
              type="button"
              onClick={() => setInputQuery("What is Model Context Protocol MCP?")}
              className="px-2 py-1 bg-slate-900 rounded border border-slate-800 hover:text-cyan-300 hover:border-slate-700 shrink-0"
            >
              🔌 MCP Connectors
            </button>
            <button
              type="button"
              onClick={() => setInputQuery("DPDP Act 2023 compliance checklist")}
              className="px-2 py-1 bg-slate-900 rounded border border-slate-800 hover:text-cyan-300 hover:border-slate-700 shrink-0"
            >
              🇮🇳 DPDP Compliance
            </button>
          </div>

          {/* Input Box */}
          <form onSubmit={handleSendMessage} className="p-3 bg-slate-950 border-t border-slate-800 flex gap-2">
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder="Ask about tools, MCPs, pricing..."
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
            />
            <button
              type="submit"
              disabled={!inputQuery.trim() || isTyping}
              className="px-3.5 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-40 text-slate-950 font-bold rounded-xl transition-all shadow-md flex items-center justify-center"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
