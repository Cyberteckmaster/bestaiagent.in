import { ALL_CANONICAL_ENTRIES, CanonicalUrlEntry } from "../../data/canonicalUrls";

// Helper to build XML urlset from a list of CanonicalUrlEntry items
export function buildSitemapXml(entries: CanonicalUrlEntry[]): string {
  const currentDate = new Date().toISOString();
  const urlNodes = entries.map((entry) => {
    const isHome = entry.path === "/" || entry.path === "";
    const loc = isHome ? "https://bestaiagent.in/" : `https://bestaiagent.in${entry.path}`;
    const priority = entry.priority !== undefined ? Number(entry.priority).toFixed(1) : "0.7";
    const changefreq = entry.priority && Number(entry.priority) >= 0.8 ? "daily" : "weekly";

    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
  }).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlNodes}
</urlset>`;
}

// Master Sitemap Index & Segmented Sub-Sitemaps Route Handler
export async function GET(request: Request) {
  const url = new URL(request.url);
  const pillar = url.searchParams.get("pillar")?.toLowerCase();
  const baseUrl = "https://bestaiagent.in";
  const currentDate = new Date().toISOString();

  // If a specific pillar is requested via ?pillar=coding, return that segmented sub-sitemap
  if (pillar) {
    let filteredEntries: CanonicalUrlEntry[] = [];

    if (pillar === "core") {
      filteredEntries = ALL_CANONICAL_ENTRIES.filter(e =>
        ["business", "content-marketing", "trust-edu", "agents", "models", "categories"].includes(e.pillar)
      );
    } else if (pillar === "coding") {
      filteredEntries = ALL_CANONICAL_ENTRIES.filter(e =>
        ["coding", "frameworks", "tools"].includes(e.pillar)
      );
    } else if (pillar === "mcp") {
      filteredEntries = ALL_CANONICAL_ENTRIES.filter(e =>
        ["mcp", "integrations"].includes(e.pillar)
      );
    } else if (pillar === "india-sovereign" || pillar === "india") {
      filteredEntries = ALL_CANONICAL_ENTRIES.filter(e =>
        e.pillar === "india-sovereign"
      );
    } else if (pillar === "platform") {
      filteredEntries = ALL_CANONICAL_ENTRIES.filter(e =>
        ["platform", "agents", "models", "frameworks", "providers", "categories", "compare"].includes(e.pillar)
      );
    } else if (pillar === "guides") {
      filteredEntries = ALL_CANONICAL_ENTRIES.filter(e =>
        ["guides", "learning", "research", "blog", "glossary", "newsletter"].includes(e.pillar)
      );
    } else {
      filteredEntries = ALL_CANONICAL_ENTRIES.filter(e => e.pillar === pillar);
    }

    if (filteredEntries.length === 0 && pillar !== "core") {
      return new Response("Sitemap pillar not found", { status: 404 });
    }

    const xml = buildSitemapXml(filteredEntries);
    return new Response(xml, {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, max-age=86400, stale-while-revalidate=43200",
      },
    });
  }

  // Otherwise, return the RFC-compliant Master Sitemap Index orchestrating segmented sub-sitemaps
  const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>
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

  return new Response(sitemapIndexXml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=43200",
    },
  });
}
