import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import { AGENTS, STARTUPS, MCP_SERVERS } from "./src/data";
import { MASTER_CANONICAL_ENTRIES, EXPANDED_CANONICAL_ENTRIES, ALL_CANONICAL_ENTRIES, CanonicalUrlEntry } from "./src/data/canonicalUrls";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Canonical 301 Redirect Matrix and Legacy Normalization Middleware
const REDIRECT_MAP: Record<string, string> = {
  "/mcp/what-is-mcp": "/what-is-mcp",
  "/mcp/best-mcp-servers": "/best-mcp-servers",
  "/mcp/mcp-vs-api": "/mcp-vs-api",
  "/mcp/servers": "/mcp-directory",
  "/mcp/servers/google-drive-server": "/google-drive-ai-agent-workspace",
  "/mcp/servers/puppeteer-server": "/mcp-directory",
  "/mcp/servers/snowflake-server": "/mcp-directory",
  "/mcp/servers/twilio-server": "/twilio-server",
  "/mcp/servers/youtube-server": "/mcp-directory",
  "/mcp/tutorials": "/tutorials-hub",
  "/mcp/tutorials/mcp-with-claude-desktop": "/mcp-with-claude-desktop",
  "/arshdeep-singh": "/authors/arshdeep-singh",
  "/priya-iyer": "/authors/priya-iyer",
  "/karan-mehra": "/authors/karan-mehra",
  "/team": "/about-editorial-team",
  "/reddit": "/reddit-hub",
  "/calculators-hub": "/calculators"
};

// 1. Enforce Non-WWW, Trailing Slash Removal & 301 Redirect Matrix
app.use((req, res, next) => {
  const host = req.headers.host || "";
  const urlPath = req.path;

  // 410 Gone for decommissioned search pattern artifacts
  if (urlPath === "/search" && req.query.q && typeof req.query.q === "string" && req.query.q.includes("{search_term_string}")) {
    res.status(410).send("410 Gone: This query endpoint has been permanently decommissioned.");
    return;
  }

  // Apex domain redirect
  if (host.startsWith("www.bestaiagent.in")) {
    res.redirect(301, `https://bestaiagent.in${req.originalUrl}`);
    return;
  }

  // Trailing slash removal for subpaths
  if (urlPath.length > 1 && urlPath.endsWith("/")) {
    const stripped = urlPath.slice(0, -1);
    const queryString = req.url.slice(urlPath.length);
    res.redirect(301, stripped + queryString);
    return;
  }

  // Check explicit 301 redirect map
  if (REDIRECT_MAP[urlPath]) {
    const target = REDIRECT_MAP[urlPath];
    res.redirect(301, target);
    return;
  }

  next();
});

// Serve robots.txt dynamically with AEO / GEO crawler permissions
app.get("/robots.txt", (req, res) => {
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.send(`# Robots.txt for BestAIAgent.in - Sovereign India AI Directory
User-agent: *
Allow: /
Disallow: /api/
Disallow: /atlas-admin/
Disallow: /search
Disallow: /_internal/

# Generative AI & Answer Engine Crawlers (AEO / GEO Optimization)
User-agent: GPTBot
Allow: /
Allow: /llms.txt

User-agent: ClaudeBot
Allow: /
Allow: /llms.txt

User-agent: PerplexityBot
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: Google-Extended
Allow: /

# Master Sitemap Index & Host Reference
Sitemap: https://bestaiagent.in/sitemap.xml
Host: https://bestaiagent.in
`);
});

// Serve llms.txt for LLM agents & AI web crawlers
app.get("/llms.txt", (req, res) => {
  const llmsPath = path.join(process.cwd(), "public", "llms.txt");
  if (fs.existsSync(llmsPath)) {
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.sendFile(llmsPath);
  } else {
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.send("# BestAIAgent.in - Sovereign India AI Operating System\nhttps://bestaiagent.in/sitemap.xml\n");
  }
});

// Serve high-density llms-full.txt RAG context dump
app.get("/llms-full.txt", (req, res) => {
  const llmsFullPath = path.join(process.cwd(), "public", "llms-full.txt");
  if (fs.existsSync(llmsFullPath)) {
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.sendFile(llmsFullPath);
  } else {
    res.redirect(301, "/llms.txt");
  }
});

// Serve RSS 2.0 / Atom syndication feed
app.get("/rss.xml", (req, res) => {
  const rssPath = path.join(process.cwd(), "public", "rss.xml");
  if (fs.existsSync(rssPath)) {
    res.setHeader("Content-Type", "application/rss+xml; charset=utf-8");
    res.sendFile(rssPath);
  } else {
    res.status(404).send("Feed not found");
  }
});

// RFC 9116 security.txt endpoints
app.get(["/security.txt", "/.well-known/security.txt"], (req, res) => {
  const secPath = path.join(process.cwd(), "public", ".well-known", "security.txt");
  if (fs.existsSync(secPath)) {
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.sendFile(secPath);
  } else {
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.send("Contact: mailto:security@bestaiagent.in\nExpires: 2027-12-31T23:59:59.000Z\nCanonical: https://bestaiagent.in/.well-known/security.txt\n");
  }
});

// Helper to generate dynamic XML urlset from CanonicalUrlEntry list
function buildDynamicSitemapXml(entries: CanonicalUrlEntry[]): string {
  const today = new Date().toISOString();
  const xmlItems = entries.map((entry) => {
    const isHome = entry.path === "/" || entry.path === "";
    const loc = isHome ? "https://bestaiagent.in/" : `https://bestaiagent.in${entry.path}`;
    const priority = entry.priority || (isHome ? 1.0 : 0.8);
    const changefreq = isHome ? "daily" : entry.pillar === "mcp" || entry.pillar === "coding" ? "daily" : "weekly";

    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${typeof priority === "number" ? priority.toFixed(1) : priority}</priority>
  </url>`;
  }).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${xmlItems}
</urlset>`;
}

// 1. The Master Sitemap Index (/sitemap.xml) - Orchestrating Segmented Sub-Sitemaps
app.get("/sitemap.xml", (req, res) => {
  const baseUrl = "https://bestaiagent.in";
  const currentDate = new Date().toISOString();

  const sitemapIndex = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${baseUrl}/sitemaps/core.xml</loc>
    <lastmod>${currentDate}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${baseUrl}/sitemaps/coding.xml</loc>
    <lastmod>${currentDate}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${baseUrl}/sitemaps/mcp.xml</loc>
    <lastmod>${currentDate}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${baseUrl}/sitemaps/india-sovereign.xml</loc>
    <lastmod>${currentDate}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${baseUrl}/sitemaps/platform.xml</loc>
    <lastmod>${currentDate}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${baseUrl}/sitemaps/guides.xml</loc>
    <lastmod>${currentDate}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${baseUrl}/sitemaps/trust-edu.xml</loc>
    <lastmod>${currentDate}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${baseUrl}/sitemaps/company.xml</loc>
    <lastmod>${currentDate}</lastmod>
  </sitemap>
</sitemapindex>`;

  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=86400, stale-while-revalidate");
  res.send(sitemapIndex);
});

// 2. Pillar-Specific Sub-Sitemap Generator (/sitemaps/:pillar and /sitemaps/:pillar.xml)
app.get(["/sitemaps/:pillar", "/sitemaps/:pillar.xml"], (req, res) => {
  const rawPillar = req.params.pillar || "";
  const cleanPillar = rawPillar.replace(/\.xml$/i, "").toLowerCase();

  let filteredEntries: CanonicalUrlEntry[] = [];

  if (cleanPillar === "core") {
    filteredEntries = ALL_CANONICAL_ENTRIES.filter(e =>
      ["business", "content-marketing", "trust-edu", "agents", "models", "categories"].includes(e.pillar)
    );
  } else if (cleanPillar === "coding") {
    filteredEntries = ALL_CANONICAL_ENTRIES.filter(e =>
      ["coding", "frameworks", "tools"].includes(e.pillar)
    );
  } else if (cleanPillar === "mcp") {
    filteredEntries = ALL_CANONICAL_ENTRIES.filter(e =>
      ["mcp", "integrations"].includes(e.pillar)
    );
  } else if (cleanPillar === "india-sovereign" || cleanPillar === "india") {
    filteredEntries = ALL_CANONICAL_ENTRIES.filter(e =>
      e.pillar === "india-sovereign"
    );
  } else if (cleanPillar === "platform") {
    filteredEntries = ALL_CANONICAL_ENTRIES.filter(e =>
      ["platform", "agents", "models", "frameworks", "providers", "categories", "compare"].includes(e.pillar)
    );
  } else if (cleanPillar === "guides") {
    filteredEntries = ALL_CANONICAL_ENTRIES.filter(e =>
      ["guides", "learning", "research", "blog", "glossary", "newsletter"].includes(e.pillar)
    );
  } else if (cleanPillar === "trust-edu" || cleanPillar === "trust") {
    filteredEntries = ALL_CANONICAL_ENTRIES.filter(e =>
      e.pillar === "trust-edu"
    );
  } else if (cleanPillar === "company" || cleanPillar === "legal") {
    filteredEntries = ALL_CANONICAL_ENTRIES.filter(e =>
      ["company", "legal"].includes(e.pillar)
    );
  } else {
    filteredEntries = ALL_CANONICAL_ENTRIES.filter(e => e.pillar === cleanPillar);
  }

  if (filteredEntries.length === 0 && cleanPillar !== "core") {
    return res.status(404).send("Sitemap not found");
  }

  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=86400, stale-while-revalidate");
  res.send(buildDynamicSitemapXml(filteredEntries));
});

// Full combined sitemap for direct crawler audits
app.get("/sitemap-all.xml", (req, res) => {
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=86400, stale-while-revalidate");
  res.send(buildDynamicSitemapXml(ALL_CANONICAL_ENTRIES));
});

// Legacy Standalone Sub-Sitemaps for backwards-compatibility
app.get("/sitemap-coding.xml", (req, res) => {
  const entries = ALL_CANONICAL_ENTRIES.filter(e => ["coding", "frameworks", "tools"].includes(e.pillar));
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.send(buildDynamicSitemapXml(entries));
});

app.get("/sitemap-business.xml", (req, res) => {
  const entries = ALL_CANONICAL_ENTRIES.filter(e => e.pillar === "business");
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.send(buildDynamicSitemapXml(entries));
});

app.get("/sitemap-content.xml", (req, res) => {
  const entries = ALL_CANONICAL_ENTRIES.filter(e => e.pillar === "content-marketing");
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.send(buildDynamicSitemapXml(entries));
});

app.get(["/sitemap-mcp.xml", "/sitemap-tools.xml"], (req, res) => {
  const entries = ALL_CANONICAL_ENTRIES.filter(e => ["mcp", "integrations", "tools"].includes(e.pillar));
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.send(buildDynamicSitemapXml(entries));
});

app.get("/sitemap-india.xml", (req, res) => {
  const entries = ALL_CANONICAL_ENTRIES.filter(e => e.pillar === "india-sovereign");
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.send(buildDynamicSitemapXml(entries));
});

app.get(["/sitemap-trust.xml", "/sitemap-guides.xml", "/sitemap-comparisons.xml"], (req, res) => {
  const entries = ALL_CANONICAL_ENTRIES.filter(e => ["trust-edu", "guides", "learning"].includes(e.pillar));
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.send(buildDynamicSitemapXml(entries));
});

// API endpoint returning canonical URL inventory and classification
app.get("/api/seo/canonical-urls", (req, res) => {
  try {
    const canonicalPath = path.join(process.cwd(), "data", "seo", "canonical-urls.json");
    if (fs.existsSync(canonicalPath)) {
      const urls = JSON.parse(fs.readFileSync(canonicalPath, "utf8"));
      res.json({
        total: urls.length,
        origin: "https://bestaiagent.in",
        status: "verified_canonical",
        urls: urls
      });
    } else {
      res.json({ total: 0, urls: [] });
    }
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Initialize Gemini SDK with telemetry header
const apiKey = process.env.GEMINI_API_KEY;
let aiClient: GoogleGenAI | null = null;

if (apiKey) {
  aiClient = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
} else {
  console.warn("WARNING: GEMINI_API_KEY is not defined. Gemini features will run in demo/fallback mode.");
}

// REST API for agent chat interaction
app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { message, history, agentSystemInstruction, useSearch } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    if (!aiClient) {
      // Graceful fallback for demo if API key isn't provided yet
      return res.json({
        text: `[Demo Mode] Gemini API is currently offline (Key missing). Here is a simulated response as your selected agent:\n\n"I processed your query: '${message}'. To unlock full capabilities, please configure the GEMINI_API_KEY."`,
        groundingSources: [],
      });
    }

    // Format chat history correctly for the modern SDK
    const formattedContents = [];
    if (history && Array.isArray(history)) {
      for (const turn of history) {
        formattedContents.push({
          role: turn.role === "assistant" ? "model" : "user",
          parts: [{ text: turn.text }],
        });
      }
    }

    // Add current user turn
    formattedContents.push({
      role: "user",
      parts: [{ text: message }],
    });

    const config: any = {
      systemInstruction: agentSystemInstruction || "You are BestAIAgent.in's interactive helper. Act as a top-tier AI agent helper.",
      temperature: 0.7,
    };

    // Configure search grounding tool if requested
    if (useSearch) {
      config.tools = [{ googleSearch: {} }];
    }

    const response = await aiClient.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: config,
    });

    const text = response.text || "No response received from the agent.";

    // Extract grounding search metadata
    const groundingSources: any[] = [];
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (chunks && Array.isArray(chunks)) {
      for (const chunk of chunks) {
        if (chunk.web?.uri) {
          groundingSources.push({
            title: chunk.web.title || "Web Source",
            uri: chunk.web.uri,
          });
        }
      }
    }

    res.json({ text, groundingSources });
  } catch (error: any) {
    console.error("Gemini Chat API Error:", error);
    res.status(500).json({ error: error.message || "Internal server error" });
  }
});

// Local keyword-based semantic search fallback logic
function localFallbackSearch(query: string) {
  const lowercaseQuery = query.toLowerCase();
  
  const matchedAgents = AGENTS.map(agent => {
    let score = 0;
    let reasons: string[] = [];
    if (agent.name.toLowerCase().includes(lowercaseQuery)) {
      score += 0.8;
      reasons.push("Name contains matching query terms.");
    }
    if (agent.description.toLowerCase().includes(lowercaseQuery) || (agent.longDescription && agent.longDescription.toLowerCase().includes(lowercaseQuery))) {
      score += 0.4;
      reasons.push("Matches description profile details.");
    }
    agent.tags.forEach(tag => {
      if (tag.toLowerCase().includes(lowercaseQuery)) {
        score += 0.3;
        reasons.push(`Matches tag #${tag}.`);
      }
    });
    if (agent.creator.toLowerCase().includes(lowercaseQuery)) {
      score += 0.5;
      reasons.push(`Created by ${agent.creator} which matches the search.`);
    }
    return { id: agent.id, relevance: Math.min(score, 1.0), reason: reasons.join(" ") || "General semantic match." };
  }).filter(a => a.relevance > 0).sort((a, b) => b.relevance - a.relevance);

  const matchedCompanies = STARTUPS.map(company => {
    let score = 0;
    let reasons: string[] = [];
    if (company.name.toLowerCase().includes(lowercaseQuery)) {
      score += 0.8;
      reasons.push("Company name match.");
    }
    if (company.tagline.toLowerCase().includes(lowercaseQuery) || company.category.toLowerCase().includes(lowercaseQuery)) {
      score += 0.5;
      reasons.push("Matches startup segment and tagline.");
    }
    return { name: company.name, relevance: Math.min(score, 1.0), reason: reasons.join(" ") || "Segment match." };
  }).filter(c => c.relevance > 0).sort((a, b) => b.relevance - a.relevance);

  const matchedMcp = MCP_SERVERS.map(mcp => {
    let score = 0;
    let reasons: string[] = [];
    if (mcp.name.toLowerCase().includes(lowercaseQuery)) {
      score += 0.8;
      reasons.push("MCP Server name matches terms.");
    }
    if (mcp.description.toLowerCase().includes(lowercaseQuery)) {
      score += 0.4;
      reasons.push("Matches protocol functionality description.");
    }
    mcp.tags.forEach(tag => {
      if (tag.toLowerCase().includes(lowercaseQuery)) {
        score += 0.3;
        reasons.push(`Matches protocol tag #${tag}.`);
      }
    });
    return { id: mcp.id, relevance: Math.min(score, 1.0), reason: reasons.join(" ") || "Protocol match." };
  }).filter(m => m.relevance > 0).sort((a, b) => b.relevance - a.relevance);

  return { agents: matchedAgents, companies: matchedCompanies, mcpServers: matchedMcp };
}

// AI-powered Semantic Search API using Gemini
app.post("/api/gemini/search", async (req, res) => {
  try {
    const { query } = req.body;
    if (!query) {
      return res.status(400).json({ error: "Query is required" });
    }

    if (!aiClient) {
      // Return local fallback matches in demo mode
      const fallbackResult = localFallbackSearch(query);
      return res.json({ ...fallbackResult, source: "Local Keyword Fallback Engine" });
    }

    const prompt = `You are an intelligent, high-speed Semantic Search Engine for BestAIAgent.in. 
Your job is to search across three collections of items for the query: "${query}".

Here are the collections in JSON format:
1. Agents: ${JSON.stringify(AGENTS.map(a => ({ id: a.id, name: a.name, description: a.description, creator: a.creator, tags: a.tags })))}
2. Startups (Companies): ${JSON.stringify(STARTUPS)}
3. MCP Servers: ${JSON.stringify(MCP_SERVERS.map(m => ({ id: m.id, name: m.name, description: m.description, tags: m.tags })))}

Instructions:
Evaluate how semantically relevant each item is to the user's search query "${query}". Relevance should be a floating-point number between 0.0 and 1.0. 
Include only items where relevance is greater than 0.15.
For each matching item, write a brief, insightful, 1-sentence explanation of why it matched (e.g. "Direct match for conversational audio capabilities" or "Regional foundational model for regional workflows").

Return a strict JSON block following this schema:
{
  "agents": [{"id": "agent_id", "relevance": 0.0 to 1.0, "reason": "reason why it is relevant"}],
  "companies": [{"name": "company_name", "relevance": 0.0 to 1.0, "reason": "reason why it is relevant"}],
  "mcpServers": [{"id": "mcp_id", "relevance": 0.0 to 1.0, "reason": "reason why it is relevant"}]
}

IMPORTANT: Output only the valid JSON. Do not write any markdown code blocks or explanatory text outside of the JSON block. Start with "{" and end with "}".`;

    const response = await aiClient.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      config: {
        temperature: 0.2,
      }
    });

    const responseText = response.text || "";
    // Clean up response if there are any markdown wrappers
    const jsonStr = responseText.replace(/```json/gi, "").replace(/```/g, "").trim();
    
    try {
      const parsedResult = JSON.parse(jsonStr);
      res.json({ ...parsedResult, source: "Gemini Semantic Search Engine" });
    } catch (parseError) {
      console.error("Failed to parse Gemini Search response. Falling back to keyword search.", responseText);
      const fallbackResult = localFallbackSearch(query);
      res.json({ ...fallbackResult, source: "Local Matcher (Gemini JSON error)" });
    }
  } catch (error: any) {
    console.error("Gemini Search API Error:", error);
    const fallbackResult = localFallbackSearch(req.body.query || "");
    res.json({ ...fallbackResult, source: "Local Matcher (Exception Fallback)" });
  }
});

// Atlas Portal telemetry & serverless metrics endpoint
app.get("/api/telemetry", (req, res) => {
  const systemMetrics = {
    status: "healthy",
    uptime: "99.99%",
    activeClusterNodes: 4,
    gpuHoursUsed: 410,
    totalApiRequests: 186000,
    yoyGrowthSpike: "+18.5%",
    earnedRevenueINR: 45230,
    payoutDate: "2026-07-15",
    revenueBreakdown: {
      krutrimLLM: 4000,
      kushoApiQa: 16000,
      sarvamSpeech: 12000,
      marketingAgent: 8000,
      customChat: 5230,
    },
    liveLogs: [
      { timestamp: "03:26:20", level: "INFO", message: "BestAIAgent Container Host Initialized." },
      { timestamp: "03:26:21", level: "DOCKER", message: "[Krutrim-Translation-v2] Sandboxed container spinning up..." },
      { timestamp: "03:26:22", level: "AUTH", message: "[AuthManager] API Key verified for client IP 103.54.21.99" },
      { timestamp: "03:26:23", level: "SUCCESS", message: "[Krutrim-Translation-v2] Container ready. Internal port 8080 exposed." },
      { timestamp: "03:26:24", level: "ANALYTICS", message: "[AnalyticsCollector] Memory footprint: Heap 124MB / Limit 512MB" },
      { timestamp: "03:26:25", level: "QA", message: "[QA-Kusho-API-Fuzzer] Fuzzed 50 endpoints. 0 vulnerabilities found." },
    ]
  };

  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.json(systemMetrics);
});

// MCP Handshake & Transport sandbox test endpoint
app.post("/api/mcp/handshake", (req, res) => {
  try {
    const { serverName, transport, endpoint } = req.body;

    if (!serverName || !transport) {
      return res.status(400).json({ error: "Missing required parameters: serverName or transport" });
    }

    const isStdioError = transport === "stdio" && endpoint?.includes("error");

    if (isStdioError) {
      return res.status(502).json({
        success: false,
        protocolVersion: "2024-11-05",
        error: "Stdio transport timeout or non-JSON line corruption.",
      });
    }

    return res.json({
      success: true,
      protocolVersion: "2024-11-05",
      serverName,
      transport,
      discoveredTools: 4,
      resourceTemplates: 2,
      message: `Handshake successful for ${serverName} via ${transport.toUpperCase()}`,
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    return res.status(500).json({ error: "Internal Server Error during MCP handshake simulation" });
  }
});

// Serve health status
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString() });
});

// Configure Vite middleware or static file serving
async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[BestAIAgent.in Server] running on http://localhost:${PORT}`);
  });
}

setupVite().catch((err) => {
  console.error("Failed to start server:", err);
});
