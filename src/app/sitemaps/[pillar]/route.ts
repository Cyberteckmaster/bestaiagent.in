import { ALL_CANONICAL_ENTRIES, CanonicalUrlEntry } from "../../../data/canonicalUrls";

// Helper to build XML urlset from CanonicalUrlEntry items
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

// Pillar-Specific Dynamic Sub-Sitemap Route Handler
export async function GET(
  request: Request,
  { params }: { params: { pillar: string } }
) {
  const rawPillar = params.pillar || "";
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
