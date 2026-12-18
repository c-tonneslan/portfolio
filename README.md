# Portfolio

Personal developer portfolio. Lives at **[c-tonneslan-portfolio.vercel.app](https://c-tonneslan-portfolio.vercel.app)**.

## Stack

| Layer | Tool |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion |
| Deployment | Vercel |

## Featured projects

| Project | Stack | What it is |
|---|---|---|
| [transit-agent](https://github.com/c-tonneslan/transit-agent) | TypeScript, Claude API, hybrid RAG | SEPTA rider assistant that combines cited retrieval with live train APIs, with an eval in CI |
| [agent-eval](https://github.com/c-tonneslan/agent-eval) | TypeScript, Anthropic SDK | From-scratch evaluation framework for tool-using agents |
| [civic-rag](https://github.com/c-tonneslan/civic-rag) | Python, SQLite (FTS5 + sqlite-vec), Claude | Cited answers about city council legislation |
| [asknfl](https://github.com/c-tonneslan/asknfl) | TypeScript, DuckDB-WASM | Plain-English questions to SQL, run in the browser over ~295k NFL plays |
| [civic-philly](https://github.com/c-tonneslan/civic-philly) | TypeScript, PostGIS, MapLibre | 5,000+ Philadelphia civic records joined against census tracts and council districts |
| [septa-live](https://github.com/c-tonneslan/septa-live) | TypeScript, Leaflet, SEPTA APIs | Live map of every SEPTA mode that publishes realtime data |

## Run locally

```bash
git clone https://github.com/c-tonneslan/portfolio.git
cd portfolio
npm install
npm run dev
```

Then open <http://localhost:3000>.

## Adding a project

Edit `src/data/projects.ts` and add an entry to the `projects` array. To also feature it on the home page, add it to `src/components/Featured.tsx`.

MIT.
