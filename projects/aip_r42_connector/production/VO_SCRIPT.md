# R42 · 5 connector buat Claude (WHITE, 2D, half-body mascot)
Reference: IG reel DfcHQIqtmb_ (English, 38 s, creator CTA "comment CONNECT for the full guide" — dropped).
VO: ElevenLabs Dakocan, eleven_v4, stability 0.41 / similarity 0.75 / style 0, tags `[playful] [excited]` on every line, ONE untouched take
(take 2: "riset" was misheard as "reset" by whisper small AND medium in take 1 → reworded to "cari data", whole take regenerated).
CTA line from Agent Bikin Cta: "Komen KONEKSI, aku kirim panduan pasang lima connector di Claude lewat DM."

## ATM: what we changed
- Own hook ("pintar tapi tanpa koneksi"), own metaphor (a hub with five sockets that light up), own examples (competitor price page,
  question about shop rent in Bandung, the client's own website for Playwright, illustrative funnel for PostHog).
- Order changed: Firecrawl, Perplexity, Playwright, PostHog, Composio. Removed the superlative "most powerful research engine in the world".
- Added the honest caution beat: some need an account / API key; give only the access needed.
- Uses the client's own recording (marketing.aipreneur.co.id) for the Playwright beat (local only, not committed).

## Fact check (official repos / READMEs, checked 2026-12-01)
- Firecrawl MCP (github.com/firecrawl/firecrawl-mcp-server, MIT): search, read any page and extract content. ✓
- Perplexity MCP (github.com/perplexityai/modelcontextprotocol, MIT): web search / answers from the Perplexity API (needs API key). ✓
- Playwright MCP (github.com/microsoft/playwright-mcp, Apache-2.0): browser automation — open pages, click, fill forms. ✓
- PostHog MCP (github.com/PostHog/posthog services/mcp, MIT): analytics, error tracking, session replay for Claude/Cursor… ✓
- Composio (github.com/ComposioHQ/composio, MIT): 1000+ toolkits (Gmail, Slack…) for agents with auth handled. ✓
- Numbers in the PostHog panel = angka ilustrasi; forms/questions = SIMULASI/CONTOH.

## Techniques (skills)
- throughline-explainer: one hub (Claude + five sockets) born on beat 1, mini under every example, each logo plugs in, dives into the CTA.
- product-launch-film: shared-element hand-off (logo flies from each example into its socket), springs, motion-blur ghosts.
- html-demo: scripted browser windows (Firecrawl scan → markdown, Perplexity typed query, Playwright click + form on the real site).
- business-explainer-30s: problem → 5 steps → caution → CTA.
- prompt-motion-techniques: center-split unfold, card drop with tilt, swing-in rotateY, rotateX flip, orbit — different transition per beat.
