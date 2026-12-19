"use client";

import { motion } from "framer-motion";

type Project = {
  title: string;
  kind: string;
  year: string;
  description: string;
  metrics: string[];
  tech: string[];
  github: string;
  live?: string;
  featured?: boolean;
};

const projects: Project[] = [
  {
    title: "transit-agent",
    kind: "AI agent · RAG + tool calling",
    year: "2026",
    description:
      "A SEPTA Regional Rail assistant. Ask \u201cwhen's the next train from Market East to Glenside, and what zone is it?\u201d and the model decides on its own whether to search a cited knowledge base built from SEPTA's GTFS feed, call four live SEPTA APIs, or both, then streams one short answer with the tool calls and sources inline. Hybrid BM25 + dense retrieval (an int8 Model2Vec model, no vector DB), native Claude citations, a deterministic station resolver, zod-validated tool inputs, and stale-on-error caching so a SEPTA outage degrades instead of failing. Runs on Claude by default, or free on a local model through Ollama: on the 25-question eval scoring tool selection, retrieval, and answers, qwen3:8b got 88% of answers right and 92% of tool calls. An offline baseline of the eval runs in CI.",
    metrics: ["6 tools, 4 live", "88% answers on local qwen3:8b", "Hybrid RAG + citations"],
    tech: ["TypeScript", "Next.js", "Claude API", "Ollama", "Model2Vec", "zod", "Vitest"],
    github: "https://github.com/c-tonneslan/transit-agent",
    featured: true,
  },
  {
    title: "hookshot",
    kind: "Go \u00b7 Webhook delivery",
    year: "2026",
    description:
      "A webhook delivery service in Go, backed only by Postgres. A FOR UPDATE SKIP LOCKED queue with leases, jittered exponential backoff with dead-lettering and replay, a strict per-endpoint concurrency limit, a circuit breaker, HMAC-signed requests, and LISTEN/NOTIFY wakeups that cut idle database load about 100x. A chaos test SIGKILLs worker processes mid-delivery against a receiver that fails 30% of requests: in three runs, all 2,000 events were processed exactly once with none lost. In a laptop load test one endpoint keeps up at 1,000 events/s and tops out around 1.3k\u20131.5k deliveries/s; the README walks through the three bottlenecks the load test found.",
    metrics: ["2,000/2,000 exactly once under SIGKILL", "1,000 events/s sustained", "~100x lower idle DB load"],
    tech: ["Go", "Postgres", "Prometheus", "Grafana", "k6", "Docker"],
    github: "https://github.com/c-tonneslan/hookshot",
  },
  {
    title: "agent-eval",
    kind: "LLM evals · Agents",
    year: "2026",
    description:
      "An evaluation framework for tool-using agents, built from scratch on the Anthropic SDK with no agent framework. A plain ReAct loop runs 28 tasks across web, code, multistep, and reasoning categories. Every trajectory is logged, an LLM judge scores the answers, failures are sorted into a failure-mode taxonomy, and pass rates are reported with Wilson confidence intervals because n is small.",
    metrics: ["28 tasks", "LLM-as-judge", "Failure taxonomy"],
    tech: ["TypeScript", "Anthropic SDK", "ReAct"],
    github: "https://github.com/c-tonneslan/agent-eval",
  },
  {
    title: "civic-rag",
    kind: "RAG · Legistar",
    year: "2026",
    description:
      "Ask plain-English questions about city council legislation, get cited answers. Hybrid retrieval (BM25 + dense embeddings, fused with RRF) over Legistar matters and events, indexed in a single SQLite file via sqlite-vec and FTS5 with no vector DB to run. Local sentence-transformers by default, Voyage AI behind a flag. Claude generates the answer and the CLI parses the citation markers back out and prints the source URLs alongside.",
    metrics: ["Hybrid retrieval", "Single SQLite file", "Cited answers"],
    tech: ["Python", "Anthropic Claude", "sqlite-vec", "sentence-transformers"],
    github: "https://github.com/c-tonneslan/civic-rag",
  },
  {
    title: "merge-odds",
    kind: "Chrome extension · v0.3.0",
    year: "2026",
    description:
      "A Manifest V3 Chrome extension that adds a panel to every GitHub repo page: how often pull requests from outside the team actually get merged, how long they wait, whether the project is still alive, and whether the maintainers have an AI-contribution policy. It lists newcomer issues nobody seems to have claimed, and on issue pages it warns when an open PR already references the issue. Built on a finding from pr-pulse: across 4,750 PRs in 24 repos, first-time strangers were merged 2% of the time against 87% for org members. Everything comes from GitHub's REST API, with no server and no tracking.",
    metrics: ["v0.3.0", "Outside vs insider merge rate", "No server, no tracking"],
    tech: ["TypeScript", "Chrome MV3", "esbuild", "Vitest", "Chrome for Testing"],
    github: "https://github.com/c-tonneslan/merge-odds",
  },
  {
    title: "philly-311",
    kind: "SQL analysis · Philadelphia",
    year: "2026",
    description:
      "How fast does Philadelphia close 311 requests, and does it depend on where you live? A SQL-first analysis of 1.6 million 311 records (2023–2025) in DuckDB, using window functions and spatial joins against council districts and census tracts, published as a static dashboard. Across 688,401 service requests the median closes in 17 days, but abandoned vehicles take 250. Holding request type constant, the lowest-income fifth of tracts beat the citywide typical time 47.2% of the time against 52.2% for the highest. Headline numbers were re-derived with independent queries against the City's CARTO API and matched exactly.",
    metrics: ["1.6M records", "688k service requests", "Verified against source API"],
    tech: ["SQL", "DuckDB", "Python", "Observable Framework", "GitHub Pages"],
    github: "https://github.com/c-tonneslan/philly-311",
    live: "https://c-tonneslan.github.io/philly-311/",
  },
  {
    title: "asknfl",
    kind: "Text-to-SQL · In-browser",
    year: "2026",
    description:
      "Ask a question about the 2020\u20132025 NFL seasons in plain English. An LLM writes DuckDB SQL against a trimmed nflfastR schema, and DuckDB-WASM runs it in your browser over ~295,000 plays shipped as a single parquet file, so there's no database server at all. Results render as SVG charts, alongside curated dashboards and a fantasy draft board.",
    metrics: ["~295k plays", "SQL runs in the browser", "No DB server"],
    tech: ["TypeScript", "Next.js", "DuckDB-WASM", "Llama 3.3 (Groq)"],
    github: "https://github.com/c-tonneslan/asknfl",
    live: "https://asknfl.vercel.app",
  },
  {
    title: "civic-philly",
    kind: "Civic data · Philadelphia",
    year: "2026",
    description:
      "A real-asset civic tool. 5,000+ housing developments, zoning permits, transit projects, and capital infrastructure investments in Philadelphia, joined against 408 ACS census tracts, 10 council district polygons, 239 RCOs, every council member's contact, 4,212 OPA owners, and 6,400+ L&I displacement signals. Full-text search, public API, RSS, OG, equity overlay, mobile bottom-sheet for organizers at meetings.",
    metrics: ["5,000+ projects", "Public JSON API", "Per-district RSS"],
    tech: ["TypeScript", "Next.js 16", "MapLibre GL", "PostGIS", "Census ACS"],
    github: "https://github.com/c-tonneslan/civic-philly",
    live: "https://civic-philly.vercel.app",
  },
  {
    title: "septa-live",
    kind: "Transit · Realtime",
    year: "2026",
    description:
      "Live map of every SEPTA Regional Rail train, trolley, NHSL car, and bus that SEPTA publishes realtime positions for, drawn on real GTFS track and street geometry across 7,700 stops. Six SEPTA endpoints are fronted by Next.js routes behind Vercel's edge cache, and vehicles glide between 15-second polls instead of jumping. A GitHub Action snapshots TrainView every 15 minutes to feed a per-line on-time reliability dashboard at /stats.",
    metrics: ["7,700 stops", "Rail, trolley, and bus", "15s poll, edge-cached"],
    tech: ["TypeScript", "Next.js 16", "Leaflet", "SEPTA APIs"],
    github: "https://github.com/c-tonneslan/septa-live",
    live: "https://septa-live.vercel.app",
  },
  {
    title: "groundwork",
    kind: "Housing · Six cities",
    year: "2026",
    description:
      "Interactive map of ~6,500 affordable-housing projects across NYC, SF, LA, DC, Chicago, and Philly, unified into one Postgres + PostGIS schema. Census-tract rent-burden choropleth, supply-demand gap analysis (PostGIS spatial join), and a stakeholders panel that surfaces the elected representative for any clicked development.",
    metrics: ["6 cities", "~6,500 projects", "PostGIS spatial joins"],
    tech: ["TypeScript", "Next.js", "Postgres", "PostGIS", "Leaflet"],
    github: "https://github.com/c-tonneslan/groundwork",
    live: "https://groundwork-tan.vercel.app",
  },
  {
    title: "soda",
    kind: "Go · Open-data CLI",
    year: "2026",
    description:
      "A Go CLI for Socrata-based open data portals. 49 government portals preconfigured. Nine commands including watch for new rows and diff between snapshots. Outputs JSON, NDJSON, CSV, or directly into SQLite — pull --all auto-paginates million-row datasets, upserts on :id.",
    metrics: ["49 portals", "9 commands", "JSON / CSV / SQLite"],
    tech: ["Go 1.25+", "cobra", "modernc.org/sqlite"],
    github: "https://github.com/c-tonneslan/soda",
  },
  {
    title: "bandstand",
    kind: "Philly · Jazz tonight",
    year: "2026",
    description:
      "Philadelphia jazz, tonight. Twenty-one rooms across the city: live clubs, jam sessions, listening rooms, vinyl bars, DJ nights, and the bistros that play real jazz on the system. Per-venue scrapers pull Chris' Jazz Cafe and South Jazz Kitchen nightly, the rest hand-curated with confidence tags. Repertory-style editorial layout, Source Serif italic mastheads, paper-grain texture. City map at /map with tag-colored markers and filter chips.",
    metrics: ["21 rooms", "City map by tag", "Two nightly scrapers"],
    tech: ["TypeScript", "Next.js 16", "Tailwind v4", "MapLibre GL", "cheerio"],
    github: "https://github.com/c-tonneslan/bandstand",
    live: "https://bandstand-bay.vercel.app",
  },
];

function CTAs({ p }: { p: Project }) {
  return (
    <div className="flex items-center gap-3 text-sm">
      {p.live && (
        <a
          href={p.live}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/15 transition"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-soft" />
          Live →
        </a>
      )}
      <a
        href={p.github}
        target="_blank"
        rel="noopener noreferrer"
        className="text-muted hover:text-foreground transition border-b border-muted/30 hover:border-foreground pb-0.5"
      >
        Code ↗
      </a>
    </div>
  );
}

export default function Featured() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="work" className="px-6 lg:px-8 py-24 md:py-32 border-t border-white/6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-12 gap-6 mb-16"
        >
          <div className="md:col-span-7">
            <p className="text-xs uppercase tracking-widest text-accent mb-4">
              Work
            </p>
            <h2 className="text-4xl md:text-6xl font-semibold tracking-[-0.025em] leading-[1]">
              Selected
              <br />
              <span className="text-muted">work.</span>
            </h2>
          </div>
          <p className="md:col-span-5 self-end text-base md:text-lg text-muted leading-relaxed">
            LLM agents, RAG, and evals, plus the maps, pipelines, and APIs for
            cities and public records they sit on. Every card links to code;
            live demos are marked.
          </p>
        </motion.div>

        {/* Featured project — big card */}
        {featured && (
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative rounded-2xl border border-white/8 bg-card-bg p-6 md:p-10 mb-8 overflow-hidden"
          >
            <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#6bd1ff] opacity-15 blur-[120px]" />
            <div className="relative grid md:grid-cols-12 gap-8 md:gap-10 items-start">
              <div className="md:col-span-7">
                <div className="flex items-center gap-3 mb-4 flex-wrap text-xs">
                  <span className="px-2 py-1 rounded-md bg-accent/15 border border-accent/30 text-accent uppercase tracking-widest font-medium">
                    Featured
                  </span>
                  <span className="text-muted uppercase tracking-widest">
                    {featured.kind}
                  </span>
                  <span className="text-muted font-mono">{featured.year}</span>
                </div>
                <h3 className="text-3xl md:text-5xl font-semibold tracking-[-0.025em] leading-tight mb-4">
                  {featured.title}
                </h3>
                <p className="text-base md:text-lg text-foreground/85 leading-relaxed">
                  {featured.description}
                </p>
              </div>
              <div className="md:col-span-5 space-y-5">
                <div className="grid grid-cols-3 gap-px bg-white/8 rounded-lg overflow-hidden border border-white/8">
                  {featured.metrics.map((m) => (
                    <div key={m} className="bg-card-bg p-3">
                      <p className="text-xs text-foreground/90 leading-tight">
                        {m}
                      </p>
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-xs text-muted uppercase tracking-widest mb-2">
                    Stack
                  </p>
                  <p className="text-sm font-mono text-foreground/85">
                    {featured.tech.join(" · ")}
                  </p>
                </div>
                <CTAs p={featured} />
              </div>
            </div>
          </motion.article>
        )}

        {/* Rest — two-column grid of compact project cards */}
        <div className="grid md:grid-cols-2 gap-5">
          {rest.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: i * 0.04 }}
              className="rounded-xl border border-white/8 bg-card-bg p-6 hover:border-white/15 hover:bg-[#13141a] transition group"
            >
              <div className="flex items-baseline justify-between mb-3 gap-3 flex-wrap">
                <div>
                  <h3 className="text-xl md:text-2xl font-semibold tracking-tight">
                    {p.title}
                  </h3>
                  <p className="text-xs text-muted uppercase tracking-widest mt-1">
                    {p.kind} · {p.year}
                  </p>
                </div>
                <CTAs p={p} />
              </div>
              <p className="text-sm text-foreground/80 leading-relaxed mb-4">
                {p.description}
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-mono text-muted/80 pt-3 border-t border-white/6">
                {p.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
