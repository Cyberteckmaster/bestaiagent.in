import fs from "fs";
import path from "path";

const rawUrlsInput = `
https://bestaiagent.in/
https://bestaiagent.in/aadhaar-ekyc-regulatory-sandbox-mcp
https://bestaiagent.in/abdm-unified-health-interface-mcp
https://bestaiagent.in/about
https://bestaiagent.in/about-editorial-team
https://bestaiagent.in/account-aggregator-sahamati-finance-mcp
https://bestaiagent.in/affiliate-disclosure
https://bestaiagent.in/agent-builders
https://bestaiagent.in/agent-builders-directory
https://bestaiagent.in/agentbench-guide
https://bestaiagent.in/agentic-ai-vs-ai-agents
https://bestaiagent.in/agentops-review
https://bestaiagent.in/agents
https://bestaiagent.in/ai-agent-adoption-report
https://bestaiagent.in/ai-agent-advisor
https://bestaiagent.in/ai-agent-awards
https://bestaiagent.in/ai-agent-awards-2026
https://bestaiagent.in/ai-agent-benchmark
https://bestaiagent.in/ai-agent-benchmark-report-q3-2026
https://bestaiagent.in/ai-agent-benchmarks
https://bestaiagent.in/ai-agent-builders-hub
https://bestaiagent.in/ai-agent-cases-and-examples
https://bestaiagent.in/ai-agent-comparison
https://bestaiagent.in/ai-agent-cost-calculator
https://bestaiagent.in/ai-agent-cost-optimization
https://bestaiagent.in/ai-agent-cost-report
https://bestaiagent.in/ai-agent-directory
https://bestaiagent.in/ai-agent-examples
https://bestaiagent.in/ai-agent-for-indian-smes
https://bestaiagent.in/ai-agent-for-indian-startups
https://bestaiagent.in/ai-agent-for-whatsapp-business
https://bestaiagent.in/ai-agent-frameworks
https://bestaiagent.in/ai-agent-github-projects
https://bestaiagent.in/ai-agent-glossary
https://bestaiagent.in/ai-agent-learning-path
https://bestaiagent.in/ai-agent-market-map
https://bestaiagent.in/ai-agent-marketplace
https://bestaiagent.in/ai-agent-news
https://bestaiagent.in/ai-agent-pricing-india
https://bestaiagent.in/ai-agent-project-ideas
https://bestaiagent.in/ai-agent-projects
https://bestaiagent.in/ai-agent-ranking
https://bestaiagent.in/ai-agent-rankings
https://bestaiagent.in/ai-agent-research
https://bestaiagent.in/ai-agent-roadmap
https://bestaiagent.in/ai-agent-scoring-system
https://bestaiagent.in/ai-agent-security
https://bestaiagent.in/ai-agent-statistics
https://bestaiagent.in/ai-agent-tools
https://bestaiagent.in/ai-agent-trends
https://bestaiagent.in/ai-agent-updates
https://bestaiagent.in/ai-agent-use-cases
https://bestaiagent.in/ai-agents
https://bestaiagent.in/ai-agents-for-business
https://bestaiagent.in/ai-agents-for-crm
https://bestaiagent.in/ai-agents-for-enterprises
https://bestaiagent.in/ai-agents-for-finance
https://bestaiagent.in/ai-agents-for-healthcare
https://bestaiagent.in/ai-agents-for-hr
https://bestaiagent.in/ai-agents-for-marketing
https://bestaiagent.in/ai-agents-for-procurement
https://bestaiagent.in/ai-agents-for-sales
https://bestaiagent.in/ai-agents-for-security
https://bestaiagent.in/ai-agents-for-smes
https://bestaiagent.in/ai-agents-for-support-automation
https://bestaiagent.in/ai-agents-for-workflow-automation
https://bestaiagent.in/ai-agents-india
https://bestaiagent.in/ai-appointment-reminder-calls
https://bestaiagent.in/ai-automation-agency
https://bestaiagent.in/ai-code-completion-tools
https://bestaiagent.in/ai-code-review-tools
https://bestaiagent.in/ai-coding-agents
https://bestaiagent.in/ai-copilots-vs-ai-agents
https://bestaiagent.in/ai-programming-assistant
https://bestaiagent.in/ai-sales-agent-india
https://bestaiagent.in/ai-support-agent-roi-calculator
https://bestaiagent.in/aio-agent-frameworks
https://bestaiagent.in/aio-agents-india
https://bestaiagent.in/alternatives
https://bestaiagent.in/alternatives-hub
https://bestaiagent.in/amadeus-sabre-gds-travel-reservation-mcp
https://bestaiagent.in/amazon-dynamodb-nosql-partition-mcp
https://bestaiagent.in/apollo-review
https://bestaiagent.in/argocd-gitops-synchronization-tracker-mcp
https://bestaiagent.in/arshdeep-singh
https://bestaiagent.in/artisan-review
https://bestaiagent.in/auth0-okta-user-session-lifecycle-mcp
https://bestaiagent.in/authors/arshdeep-singh
https://bestaiagent.in/authors/karan-mehra
https://bestaiagent.in/authors/priya-iyer
https://bestaiagent.in/autogen-alternatives
https://bestaiagent.in/autogen-entity
https://bestaiagent.in/autogen-pricing
https://bestaiagent.in/autogen-review
https://bestaiagent.in/autogen-vs-crewai
https://bestaiagent.in/autogen-vs-langgraph
https://bestaiagent.in/autonomous-ai-agents
https://bestaiagent.in/best-ai-agent
https://bestaiagent.in/best-ai-agent-alternatives
https://bestaiagent.in/best-ai-agent-app-builder
https://bestaiagent.in/best-ai-agent-builder
https://bestaiagent.in/best-ai-agent-builder-reddit
https://bestaiagent.in/best-ai-agent-course
https://bestaiagent.in/best-ai-agent-course-for-beginners
https://bestaiagent.in/best-ai-agent-course-reddit
https://bestaiagent.in/best-ai-agent-creator
https://bestaiagent.in/best-ai-agent-development-tools
https://bestaiagent.in/best-ai-agent-extension-for-vs-code
https://bestaiagent.in/best-ai-agent-for-angular
https://bestaiagent.in/best-ai-agent-for-appointment-booking
https://bestaiagent.in/best-ai-agent-for-backend-development
https://bestaiagent.in/best-ai-agent-for-business
https://bestaiagent.in/best-ai-agent-for-call-centers
https://bestaiagent.in/best-ai-agent-for-coding
https://bestaiagent.in/best-ai-agent-for-codex
https://bestaiagent.in/best-ai-agent-for-content-creators
https://bestaiagent.in/best-ai-agent-for-crm
https://bestaiagent.in/best-ai-agent-for-customer-support
https://bestaiagent.in/best-ai-agent-for-data-analysis
https://bestaiagent.in/best-ai-agent-for-debugging
https://bestaiagent.in/best-ai-agent-for-education
https://bestaiagent.in/best-ai-agent-for-frontend-development
https://bestaiagent.in/best-ai-agent-for-hospitals
https://bestaiagent.in/best-ai-agent-for-hr
https://bestaiagent.in/best-ai-agent-for-ides
https://bestaiagent.in/best-ai-agent-for-inbound-support
https://bestaiagent.in/best-ai-agent-for-law-firms
https://bestaiagent.in/best-ai-agent-for-lead-generation
https://bestaiagent.in/best-ai-agent-for-lead-generation-in-real-estate
https://bestaiagent.in/best-ai-agent-for-lead-qualification
https://bestaiagent.in/best-ai-agent-for-legal
https://bestaiagent.in/best-ai-agent-for-marketing
https://bestaiagent.in/best-ai-agent-for-n8n-workflows
https://bestaiagent.in/best-ai-agent-for-nodejs
https://bestaiagent.in/best-ai-agent-for-outbound-calling
https://bestaiagent.in/best-ai-agent-for-patient-scheduling-in-hospitals
https://bestaiagent.in/best-ai-agent-for-personal-use
https://bestaiagent.in/best-ai-agent-for-real-estate-agencies
https://bestaiagent.in/best-ai-agent-for-real-estate-calls
https://bestaiagent.in/best-ai-agent-for-replit
https://bestaiagent.in/best-ai-agent-for-sales
https://bestaiagent.in/best-ai-agent-for-security-questionnaires
https://bestaiagent.in/best-ai-agent-for-seo
https://bestaiagent.in/best-ai-agent-for-small-business
https://bestaiagent.in/best-ai-agent-for-software-development
https://bestaiagent.in/best-ai-agent-for-solopreneurs
https://bestaiagent.in/best-ai-agent-for-startups
https://bestaiagent.in/best-ai-agent-for-students
https://bestaiagent.in/best-ai-agent-for-testing
https://bestaiagent.in/best-ai-agent-for-unit-testing
https://bestaiagent.in/best-ai-agent-for-vs-code
https://bestaiagent.in/best-ai-agent-for-vue
https://bestaiagent.in/best-ai-agent-for-wordpress
https://bestaiagent.in/best-ai-agent-for-youtube
https://bestaiagent.in/best-ai-agent-frameworks
https://bestaiagent.in/best-ai-agent-in-the-world
https://bestaiagent.in/best-ai-agent-india
https://bestaiagent.in/best-ai-agent-libraries
https://bestaiagent.in/best-ai-agent-maker
https://bestaiagent.in/best-ai-agent-no-code-platform
https://bestaiagent.in/best-ai-agent-orchestration-platform
https://bestaiagent.in/best-ai-agent-orchestration-tools
https://bestaiagent.in/best-ai-agent-platform
https://bestaiagent.in/best-ai-agent-prompt-tools
https://bestaiagent.in/best-ai-agent-reddit
https://bestaiagent.in/best-ai-agent-scoring-system
https://bestaiagent.in/best-ai-agent-sdks
https://bestaiagent.in/best-ai-agent-with-memory
https://bestaiagent.in/best-ai-agent-workflow-builder
https://bestaiagent.in/best-ai-agents
https://bestaiagent.in/best-ai-agents-for-automation
https://bestaiagent.in/best-ai-agents-for-business-automation
https://bestaiagent.in/best-ai-agents-for-personal-use
https://bestaiagent.in/best-ai-agents-in-india
https://bestaiagent.in/best-ai-code-editor
https://bestaiagent.in/best-ai-coding-agent-reddit
https://bestaiagent.in/best-ai-coding-assistant
https://bestaiagent.in/best-ai-voice-agent
https://bestaiagent.in/best-ai-voice-agent-platform
https://bestaiagent.in/best-free-ai-agents
https://bestaiagent.in/best-free-ai-coding-agents
https://bestaiagent.in/best-free-ai-voice-agent
https://bestaiagent.in/best-free-open-source-ai-agents
https://bestaiagent.in/best-mcp-servers
https://bestaiagent.in/best-multi-agent-frameworks-2026
https://bestaiagent.in/best-no-code-ai-agent-builder
https://bestaiagent.in/best-open-source-ai-agent-tools
https://bestaiagent.in/build-your-first-mcp-server
https://bestaiagent.in/building-custom-mcp-server
https://bestaiagent.in/business
https://bestaiagent.in/business-ai-hub
https://bestaiagent.in/buyers-guides
https://bestaiagent.in/calculators
https://bestaiagent.in/calculators-hub
https://bestaiagent.in/claude-code
https://bestaiagent.in/claude-code-alternatives
https://bestaiagent.in/claude-code-pricing
https://bestaiagent.in/claude-code-reddit-review
https://bestaiagent.in/claude-code-vs-copilot
https://bestaiagent.in/claude-vs-cursor
https://bestaiagent.in/codex-alternatives
https://bestaiagent.in/codex-vs-copilot
https://bestaiagent.in/coding-agents-hub
https://bestaiagent.in/compare
https://bestaiagent.in/contact
https://bestaiagent.in/copilot-free-vs-paid
https://bestaiagent.in/copilot-vs-claude-code
https://bestaiagent.in/copilot-vs-codex
https://bestaiagent.in/corrections-policy
https://bestaiagent.in/crewai-review
https://bestaiagent.in/crewai-vs-autogen
https://bestaiagent.in/crewai-vs-langgraph
https://bestaiagent.in/cursor-ai
https://bestaiagent.in/cursor-ai-entity
https://bestaiagent.in/cursor-ai-reddit-review
https://bestaiagent.in/cursor-alternatives
https://bestaiagent.in/cursor-for-python-debugging
https://bestaiagent.in/cursor-pricing
https://bestaiagent.in/cursor-pricing-india
https://bestaiagent.in/cursor-vs-claude-code
https://bestaiagent.in/cursor-vs-codex
https://bestaiagent.in/cursor-vs-github-copilot
https://bestaiagent.in/data-deletion-request
https://bestaiagent.in/databricks-delta-lake-pipeline-mcp
https://bestaiagent.in/debugging-mcp-servers
https://bestaiagent.in/dify-review
https://bestaiagent.in/dify-vs-flowise
https://bestaiagent.in/directories
https://bestaiagent.in/downloads/methodology-42point.pdf
https://bestaiagent.in/dpdp-act-ai-compliance
https://bestaiagent.in/editorial-policy
https://bestaiagent.in/entity
https://bestaiagent.in/feed.xml
https://bestaiagent.in/filesystem-server
https://bestaiagent.in/filesystem-vs-database-mcp
https://bestaiagent.in/flowise-alternatives
https://bestaiagent.in/flowise-pricing
https://bestaiagent.in/flowise-review
https://bestaiagent.in/flowise-vs-dify
https://bestaiagent.in/flowise-vs-n8n
https://bestaiagent.in/free-ai-agent-for-coding
https://bestaiagent.in/free-ai-agents-hub
https://bestaiagent.in/free-mcp-servers
https://bestaiagent.in/future-of-ai-agents
https://bestaiagent.in/getting-started-with-mcp
https://bestaiagent.in/github-copilot
https://bestaiagent.in/github-copilot-alternatives
https://bestaiagent.in/github-copilot-pricing
https://bestaiagent.in/github-copilot-vs-cursor
https://bestaiagent.in/github-copilot-vs-tabnine
https://bestaiagent.in/github-copilot-vs-windsurf
https://bestaiagent.in/glossary-hub
https://bestaiagent.in/google-drive-ai-agent-workspace
https://bestaiagent.in/hindi-ai-agent
https://bestaiagent.in/how-much-do-ai-agents-cost
https://bestaiagent.in/how-to-build-ai-agent-with-flowise
https://bestaiagent.in/how-to-build-an-ai-agent
https://bestaiagent.in/how-to-build-multi-agent-system
https://bestaiagent.in/how-to-connect-claude-to-mcp
https://bestaiagent.in/how-to-create-mcp-server
https://bestaiagent.in/how-to-install-cursor
https://bestaiagent.in/how-to-use-cursor-ai
https://bestaiagent.in/how-to-use-github-copilot
https://bestaiagent.in/how-to-use-vapi
https://bestaiagent.in/how-to-use-yellow-ai
https://bestaiagent.in/humaneval-guide
https://bestaiagent.in/india
https://bestaiagent.in/industry-ai-agents-hub
https://bestaiagent.in/industry-report
https://bestaiagent.in/intercom-alternatives
https://bestaiagent.in/intercom-for-ai-support
https://bestaiagent.in/intercom-pricing
https://bestaiagent.in/intercom-review
https://bestaiagent.in/intercom-vs-zendesk-ai
https://bestaiagent.in/jasper-vs-copy-ai
https://bestaiagent.in/jira-server
https://bestaiagent.in/langchain-vs-langgraph
https://bestaiagent.in/langgraph-pricing
https://bestaiagent.in/langgraph-review
https://bestaiagent.in/langgraph-vs-crewai
https://bestaiagent.in/langgraph-vs-crewai-vs-autogen
https://bestaiagent.in/llamaindex-vs-langchain
https://bestaiagent.in/llms.txt
https://bestaiagent.in/longtail-hub
https://bestaiagent.in/mcp
https://bestaiagent.in/mcp-architecture
https://bestaiagent.in/mcp-best-practices
https://bestaiagent.in/mcp-client-integration
https://bestaiagent.in/mcp-database-server
https://bestaiagent.in/mcp-directory
https://bestaiagent.in/mcp-full-form
https://bestaiagent.in/mcp-hub
https://bestaiagent.in/mcp-logging
https://bestaiagent.in/mcp-notion-integration
https://bestaiagent.in/mcp-open-source-projects
https://bestaiagent.in/mcp-performance-optimization
https://bestaiagent.in/mcp-registry
https://bestaiagent.in/mcp-security
https://bestaiagent.in/mcp-servers
https://bestaiagent.in/mcp-testing
https://bestaiagent.in/mcp-tutorials
https://bestaiagent.in/mcp-use-case-education
https://bestaiagent.in/mcp-vs-a2a
https://bestaiagent.in/mcp-vs-api
https://bestaiagent.in/mcp-vscode-extension
https://bestaiagent.in/mcp-with-claude-desktop
https://bestaiagent.in/mcp-with-cursor-ai
https://bestaiagent.in/mcp/best-mcp-servers
https://bestaiagent.in/mcp/mcp-vs-api
https://bestaiagent.in/mcp/servers
https://bestaiagent.in/mcp/servers/google-drive-server
https://bestaiagent.in/mcp/servers/puppeteer-server
https://bestaiagent.in/mcp/servers/snowflake-server
https://bestaiagent.in/mcp/servers/twilio-server
https://bestaiagent.in/mcp/servers/youtube-server
https://bestaiagent.in/mcp/tutorials
https://bestaiagent.in/mcp/tutorials/mcp-with-claude-desktop
https://bestaiagent.in/mcp/what-is-mcp
https://bestaiagent.in/methodology
https://bestaiagent.in/n8n-alternatives
https://bestaiagent.in/n8n-pricing
https://bestaiagent.in/news-api-server
https://bestaiagent.in/official-mcp-vs-community-mcp
https://bestaiagent.in/paid-mcp-servers
https://bestaiagent.in/pinecone
https://bestaiagent.in/pricing
https://bestaiagent.in/pricing-hub
https://bestaiagent.in/pricing-intelligence
https://bestaiagent.in/privacy-policy
https://bestaiagent.in/priya-iyer
https://bestaiagent.in/reddit
https://bestaiagent.in/reddit-hub
https://bestaiagent.in/replit-agent
https://bestaiagent.in/replit-alternatives
https://bestaiagent.in/replit-vs-cursor
https://bestaiagent.in/retell-cost-calculator
https://bestaiagent.in/retell-pricing
https://bestaiagent.in/retell-reddit-review
https://bestaiagent.in/retell-review
https://bestaiagent.in/retell-vs-bland
https://bestaiagent.in/reviews
https://bestaiagent.in/robots.txt
https://bestaiagent.in/search
https://bestaiagent.in/sitemap.xml
https://bestaiagent.in/team
https://bestaiagent.in/terms
https://bestaiagent.in/tools/agentops
https://bestaiagent.in/tools/apollo
https://bestaiagent.in/tools/artisan
https://bestaiagent.in/tools/autogen
https://bestaiagent.in/tools/bland-ai
https://bestaiagent.in/tools/clay
https://bestaiagent.in/tools/crewai
https://bestaiagent.in/tools/cursor-ai
https://bestaiagent.in/tools/elevenlabs
https://bestaiagent.in/tools/flowise
https://bestaiagent.in/tools/github-copilot
https://bestaiagent.in/tools/intercom-ai
https://bestaiagent.in/tools/langflow
https://bestaiagent.in/tools/langgraph
https://bestaiagent.in/tools/llamaindex
https://bestaiagent.in/tools/open-interpreter
https://bestaiagent.in/tools/openai-agents-sdk
https://bestaiagent.in/tools/retell-ai
https://bestaiagent.in/tools/semantic-kernel
https://bestaiagent.in/tools/superagent
https://bestaiagent.in/tools/vapi-ai
https://bestaiagent.in/tools/yellow-ai
https://bestaiagent.in/tutorials-hub
https://bestaiagent.in/twilio-server
https://bestaiagent.in/vapi-alternatives
https://bestaiagent.in/vapi-cost-calculator
https://bestaiagent.in/vapi-pricing
https://bestaiagent.in/vapi-reddit-review
https://bestaiagent.in/vapi-review
https://bestaiagent.in/vapi-vs-bland
https://bestaiagent.in/vapi-vs-retell
https://bestaiagent.in/vapi-vs-synthflow
https://bestaiagent.in/voice-ai-case-studies
https://bestaiagent.in/voice-ai-faq
https://bestaiagent.in/voice-ai-for-banking
https://bestaiagent.in/voice-ai-for-education
https://bestaiagent.in/voice-ai-for-real-estate
https://bestaiagent.in/voice-ai-hub
https://bestaiagent.in/what-are-ai-agents
https://bestaiagent.in/what-is-agentic-ai
https://bestaiagent.in/what-is-agentops
https://bestaiagent.in/what-is-crewai
https://bestaiagent.in/what-is-function-calling
https://bestaiagent.in/what-is-gaia
https://bestaiagent.in/what-is-langgraph
https://bestaiagent.in/what-is-mcp
https://bestaiagent.in/what-is-rag
https://bestaiagent.in/what-is-swe-bench
https://bestaiagent.in/what-is-tool-use
https://bestaiagent.in/windsurf
https://bestaiagent.in/windsurf-vs-cursor
https://bestaiagent.in/yellow-ai-alternatives
https://bestaiagent.in/yellow-ai-pricing
https://bestaiagent.in/yellow-ai-review
`;

// Extract, normalize (remove trailing slash except for root), deduplicate, sort
const lines = rawUrlsInput.split("\n");
const urlSet = new Set<string>();

// Always include homepage
urlSet.add("https://bestaiagent.in/");

// Read existing from json if available
const existingPath = path.join(process.cwd(), "data", "seo", "canonical-urls.json");
if (fs.existsSync(existingPath)) {
  const existing: string[] = JSON.parse(fs.readFileSync(existingPath, "utf-8"));
  existing.forEach(u => {
    let clean = u.trim();
    if (!clean) return;
    if (clean === "https://bestaiagent.in" || clean === "https://bestaiagent.in/") {
      urlSet.add("https://bestaiagent.in/");
    } else {
      clean = clean.replace(/\/+$/, "");
      urlSet.add(clean);
    }
  });
}

lines.forEach(line => {
  let clean = line.trim();
  if (!clean || !clean.startsWith("https://bestaiagent.in")) return;
  if (clean.includes("%7Bsearch_term_string%7D")) return; // skip query template from sitemap
  
  if (clean === "https://bestaiagent.in" || clean === "https://bestaiagent.in/") {
    urlSet.add("https://bestaiagent.in/");
  } else {
    clean = clean.replace(/\/+$/, "");
    urlSet.add(clean);
  }
});

const sortedUrls = Array.from(urlSet).sort((a, b) => {
  if (a === "https://bestaiagent.in/") return -1;
  if (b === "https://bestaiagent.in/") return 1;
  return a.localeCompare(b);
});

// Write to /data/seo/canonical-urls.json
fs.writeFileSync(existingPath, JSON.stringify(sortedUrls, null, 2), "utf-8");

// Generate /public/sitemap.xml
const xmlItems = sortedUrls.map((url) => {
  const isHome = url === "https://bestaiagent.in/" || url === "https://bestaiagent.in";
  const priority = isHome ? "1.0" : url.includes("/tools/") || url.includes("pricing") || url.includes("best-") ? "0.9" : "0.8";
  const changefreq = isHome || url.includes("news") ? "daily" : "weekly";
  return `  <url>
    <loc>${url}</loc>
    <lastmod>2026-08-20</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}).join("\n");

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${xmlItems}
</urlset>
`;

fs.writeFileSync(path.join(process.cwd(), "public", "sitemap.xml"), sitemapXml, "utf-8");

// Write /src/data/canonicalUrls.ts
const tsContent = `// Automatically generated master canonical URL registry
export const CANONICAL_URLS: string[] = ${JSON.stringify(sortedUrls, null, 2)};

export const MASTER_URL_COUNT = ${sortedUrls.length};
`;

fs.writeFileSync(path.join(process.cwd(), "src", "data", "canonicalUrls.ts"), tsContent, "utf-8");

console.log(`Successfully compiled and synchronized ${sortedUrls.length} canonical URLs.`);
