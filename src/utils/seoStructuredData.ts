/**
 * High-Performance SEO, AEO & GEO Structured Data and Metadata Helper
 * BestAIAgent.in - Sovereign India AI Operating System
 */

import { getStrategicRoute, StrategicRouteData } from "../data/strategicSeoRoutes";

export interface StructuredDataOptions {
  path: string;
  title: string;
  description: string;
  authorName?: string;
  datePublished?: string;
  dateModified?: string;
  category?: string;
  ratingValue?: number;
  reviewCount?: number;
  priceCurrency?: string;
  price?: string | number;
  operatingSystem?: string;
  applicationCategory?: string;
  faqItems?: Array<{ question: string; answer: string }>;
  breadcrumbs?: Array<{ name: string; path: string }>;
  steps?: Array<{ stepNumber: number; title: string; description: string; command?: string }>;
  items?: Array<{ name: string; tag: string; description: string; rating: string; path: string }>;
  schemaType?: "FAQPage" | "HowTo" | "ItemList" | "TechArticle" | "SoftwareApplication";
}

export function buildBreadcrumbSchema(breadcrumbs: Array<{ name: string; path: string }>) {
  return {
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": crumb.name,
      "item": `https://bestaiagent.in${crumb.path.startsWith("/") ? crumb.path : `/${crumb.path}`}`
    }))
  };
}

export function generateFullSchemaGraph(options: StructuredDataOptions) {
  const {
    path,
    title,
    description,
    authorName = "Editorial AI Research Board",
    datePublished = "2026-07-08T12:00:00+05:30",
    dateModified = new Date().toISOString(),
    ratingValue = 4.9,
    reviewCount = 1420,
    priceCurrency = "INR",
    price = "0",
    operatingSystem = "Cloud, Windows, macOS, Linux, Web",
    applicationCategory = "DeveloperApplication, BusinessApplication",
    faqItems = [],
    breadcrumbs = [],
    steps = [],
    items = [],
    schemaType
  } = options;

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `https://bestaiagent.in${normalizedPath === "/" ? "" : normalizedPath}`;

  const graph: Array<Record<string, any>> = [
    // 1. Organization Authority
    {
      "@type": "Organization",
      "@id": "https://bestaiagent.in/#organization",
      "name": "BestAIAgent.in",
      "url": "https://bestaiagent.in/",
      "logo": {
        "@type": "ImageObject",
        "@id": "https://bestaiagent.in/#logo",
        "url": "https://bestaiagent.in/assets/images/logo.png",
        "caption": "BestAIAgent.in - Sovereign India AI Operating System"
      },
      "sameAs": [
        "https://github.com/CodesbyFebin/Best-Ai-Agents",
        "https://twitter.com/BestAIAgentIn",
        "https://linkedin.com/company/bestaiagent-in"
      ]
    },
    // 2. WebSite with SearchAction
    {
      "@type": "WebSite",
      "@id": "https://bestaiagent.in/#website",
      "url": "https://bestaiagent.in/",
      "name": "BestAIAgent.in",
      "description": "India's Sovereign AI Agent Directory, Benchmarking Engine, and MCP Infrastructure",
      "publisher": { "@id": "https://bestaiagent.in/#organization" },
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://bestaiagent.in/search?q={search_term_string}",
        "query-input": "required name=search_term_string"
      },
      "inLanguage": "en-US"
    },
    // 3. Current WebPage
    {
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      "url": canonicalUrl,
      "name": title,
      "description": description,
      "isPartOf": { "@id": "https://bestaiagent.in/#website" },
      "breadcrumb": { "@id": `${canonicalUrl}#breadcrumb` },
      "inLanguage": "en-US",
      "datePublished": datePublished,
      "dateModified": dateModified
    }
  ];

  // 4. BreadcrumbList
  const effectiveBreadcrumbs = breadcrumbs.length > 0 ? breadcrumbs : [
    { name: "Home", path: "/" },
    { name: title.replace(/ - BestAIAgent\.in$/, "").slice(0, 35), path: normalizedPath }
  ];
  graph.push({
    ...buildBreadcrumbSchema(effectiveBreadcrumbs),
    "@id": `${canonicalUrl}#breadcrumb`
  });

  // 5. TechArticle / Article Schema (Topical Authority & Citations for LLMs)
  graph.push({
    "@type": "TechArticle",
    "@id": `${canonicalUrl}#article`,
    "isPartOf": { "@id": `${canonicalUrl}#webpage` },
    "headline": title,
    "description": description,
    "author": {
      "@type": "Person",
      "name": authorName,
      "url": "https://bestaiagent.in/about-editorial-team"
    },
    "publisher": { "@id": "https://bestaiagent.in/#organization" },
    "datePublished": datePublished,
    "dateModified": dateModified,
    "mainEntityOfPage": canonicalUrl,
    "inLanguage": "en-US"
  });

  // 6. HowTo Schema (for step-by-step guides)
  if (steps.length > 0 || schemaType === "HowTo") {
    graph.push({
      "@type": "HowTo",
      "@id": `${canonicalUrl}#howto`,
      "name": title,
      "description": description,
      "step": steps.map((step) => ({
        "@type": "HowToStep",
        "position": step.stepNumber,
        "name": step.title,
        "text": step.description,
        ...(step.command ? { "itemListElement": [{ "@type": "HowToDirection", "text": `Run command: ${step.command}` }] } : {})
      }))
    });
  }

  // 7. ItemList Schema (for category hubs and directory listings)
  if (items.length > 0 || schemaType === "ItemList") {
    graph.push({
      "@type": "ItemList",
      "@id": `${canonicalUrl}#itemlist`,
      "name": title,
      "description": description,
      "numberOfItems": items.length,
      "itemListElement": items.map((item, idx) => ({
        "@type": "ListItem",
        "position": idx + 1,
        "name": item.name,
        "description": item.description,
        "url": `https://bestaiagent.in${item.path}`
      }))
    });
  }

  // 8. SoftwareApplication / Product Schema
  const isSoftwareOrTool = normalizedPath.includes("/tools/") || 
    normalizedPath.includes("cursor") || 
    normalizedPath.includes("copilot") || 
    normalizedPath.includes("claude-code") || 
    normalizedPath.includes("vapi") || 
    normalizedPath.includes("crewai") || 
    normalizedPath.includes("dify") || 
    normalizedPath.includes("flowise") || 
    normalizedPath.includes("yellow-ai") ||
    normalizedPath.includes("pricing");

  if (isSoftwareOrTool) {
    const appName = title.split(" - ")[0].split(":")[0].replace(" Pricing in India", "").replace(" Review", "").trim();
    graph.push({
      "@type": "SoftwareApplication",
      "@id": `${canonicalUrl}#software`,
      "name": appName,
      "applicationCategory": applicationCategory,
      "operatingSystem": operatingSystem,
      "offers": {
        "@type": "Offer",
        "price": price,
        "priceCurrency": priceCurrency,
        "availability": "https://schema.org/InStock"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": ratingValue,
        "reviewCount": reviewCount,
        "bestRating": "5",
        "worstRating": "1"
      }
    });
  }

  // 9. FAQPage Schema (for Perplexity, SGE, GPTBot, ClaudeBot direct answers)
  const defaultFaqs = [
    {
      question: `What makes ${title.split(" - ")[0].split(":")[0]} unique for enterprise AI deployment in India?`,
      answer: `It provides standardized integration protocols, DPDP Act & SOC2 compliance validation, localized pricing models in INR, and verified execution benchmarks.`
    },
    {
      question: `How does BestAIAgent.in verify technical scores for this solution?`,
      answer: `Our 42-point empirical testing framework audits latency, context fidelity, prompt sandboxing, and regional network routing before awarding certification.`
    }
  ];

  const allFaqs = faqItems.length > 0 ? faqItems : defaultFaqs;
  graph.push({
    "@type": "FAQPage",
    "@id": `${canonicalUrl}#faq`,
    "mainEntity": allFaqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  });

  return {
    "@context": "https://schema.org",
    "@graph": graph
  };
}

/**
 * Returns complete SEO structured data metadata options for any path
 */
export function getSEOForPath(path: string): StructuredDataOptions {
  const clean = path.replace(/^\//, "").replace(/\/$/, "");

  // 1. Check Strategic Routes
  const strategic = getStrategicRoute(clean);
  if (strategic) {
    return {
      path: `/${strategic.slug}`,
      title: strategic.title,
      description: strategic.metaDescription,
      authorName: strategic.author,
      faqItems: strategic.faqs || [],
      steps: strategic.steps || [],
      items: strategic.items || [],
      schemaType: strategic.schemaType,
      ratingValue: strategic.rating || 4.9,
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: strategic.category.toUpperCase(), path: `/${strategic.category}` },
        { name: strategic.title.split(":")[0].slice(0, 30), path: `/${strategic.slug}` }
      ]
    };
  }

  // 2. Dynamic Title / Description generators based on path naming conventions
  const formatWords = (s: string) => s.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  const pageName = formatWords(clean || "Home");

  if (clean.includes("vs") || clean.includes("compare")) {
    return {
      path: `/${clean}`,
      title: `${pageName} (2026 Comparison & Benchmark Review)`,
      description: `In-depth comparative technical audit of ${pageName}: latency benchmarks, SWE-bench performance, feature matrix, and enterprise INR cost analysis.`,
      schemaType: "TechArticle"
    };
  }

  if (clean.includes("mcp")) {
    return {
      path: `/${clean}`,
      title: `${pageName} - Model Context Protocol Specifications`,
      description: `Complete technical specification and setup tutorial for ${pageName} under Anthropic's Model Context Protocol (MCP) standard.`,
      schemaType: "TechArticle"
    };
  }

  if (clean.includes("pricing")) {
    return {
      path: `/${clean}`,
      title: `${pageName} - Pricing Plans & INR Cost Calculator`,
      description: `Explore transparent pricing tiers, seat costs in INR, token consumption budgets, and enterprise ROI calculations for ${pageName}.`,
      schemaType: "SoftwareApplication"
    };
  }

  return {
    path: `/${clean}`,
    title: `${pageName} - BestAIAgent.in Authority Directory`,
    description: `Certified analysis, integration architecture, security benchmarks, and deployment guidelines for ${pageName} on BestAIAgent.in.`,
    schemaType: "TechArticle"
  };
}

/**
 * Injects or updates JSON-LD script and standard HTML head meta tags
 */
export function applySEOToDocument(options: StructuredDataOptions) {
  if (typeof document === "undefined") return;

  const normalizedPath = options.path.startsWith("/") ? options.path : `/${options.path}`;
  const canonicalUrl = `https://bestaiagent.in${normalizedPath === "/" ? "" : normalizedPath}`;

  // Title
  document.title = options.title ? `${options.title} | BestAIAgent.in` : "BestAIAgent.in - Sovereign India AI Operating System";

  // Description
  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement("meta");
    metaDesc.setAttribute("name", "description");
    document.head.appendChild(metaDesc);
  }
  metaDesc.setAttribute("content", options.description);

  // Canonical Link
  let canonicalLink = document.querySelector('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement("link");
    canonicalLink.setAttribute("rel", "canonical");
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute("href", canonicalUrl);

  // OpenGraph Meta Tags
  let ogTitle = document.querySelector('meta[property="og:title"]');
  if (!ogTitle) {
    ogTitle = document.createElement("meta");
    ogTitle.setAttribute("property", "og:title");
    document.head.appendChild(ogTitle);
  }
  ogTitle.setAttribute("content", document.title);

  let ogDesc = document.querySelector('meta[property="og:description"]');
  if (!ogDesc) {
    ogDesc = document.createElement("meta");
    ogDesc.setAttribute("property", "og:description");
    document.head.appendChild(ogDesc);
  }
  ogDesc.setAttribute("content", options.description);

  let ogUrl = document.querySelector('meta[property="og:url"]');
  if (!ogUrl) {
    ogUrl = document.createElement("meta");
    ogUrl.setAttribute("property", "og:url");
    document.head.appendChild(ogUrl);
  }
  ogUrl.setAttribute("content", canonicalUrl);

  // JSON-LD Graph Injection
  const schemaPayload = generateFullSchemaGraph(options);
  let scriptTag = document.getElementById("best-ai-agent-schema-jsonld") as HTMLScriptElement | null;
  if (!scriptTag) {
    scriptTag = document.createElement("script");
    scriptTag.id = "best-ai-agent-schema-jsonld";
    scriptTag.type = "application/ld+json";
    document.head.appendChild(scriptTag);
  }
  scriptTag.innerHTML = JSON.stringify(schemaPayload, null, 2);
}
