# Presentations

Talks given by Seth For Privacy ([sethforprivacy.com](https://sethforprivacy.com)). Final exported decks live at the repo root; editable source for the open-slide decks lives under [`decks/`](./decks).

## Decks

| Deck | Given at | Summary |
| --- | --- | --- |
| [Building Monero's Circular Economy via Privacy Tools](<./Building%20Monero's%20Circular%20Economy%20via%20Privacy%20Tools.pdf>) | Monerotopia 2022 (online) | What circular and parallel economies are, why build them, how Monero uniquely enables them, and the privacy tools (Signal, Telegram, Matrix, Tor Browser) that pair with it. |
| [Monero + L2](<./Monero + L2.pdf>) | Monerokon 2022 (Lisbon) | "How a simple layer two can benefit Monero and its users" — why Monero needs an L2, lessons from Lightning's mistakes, and a survey of payment-channel research (PayMo, AuxChannel, MoNet, sleepy channels). |
| [Moving Past Tribalism to Freedom via Monero](<./Moving Past Tribalism to Freedom via Monero.pdf>) | Guns & Bitcoin 2022 | Monero 101 for a Bitcoin audience: history, protocol primer (stealth addresses, CT, ring signatures), dispelling supply/audit/hard-fork/scaling myths, and "use Monero for what you need Monero for." |
| [Silent Payments - The Experience](<./Silent Payments - The Experience.pdf>) | The Bitcoin Conference 2025 (Las Vegas) | Cake Wallet's pitch for Silent Payments (BIP 352): no rotating addresses, simpler wallets, better privacy — and why they force rethinking wallet sync UX. |
| [Cake @ Monerokon](<./Cake @ Monerokon.pdf>) | Monerokon 2025 | Cake Wallet's update to the Monero community: 600k+ users, background sync removing the biggest UX barrier, and Bitcoin Design-style address display. |
| [Putting the punk back in solarpunk](<./Putting the punk back in solarpunk.pdf>) | EthCC 2026 | Cake Wallet deck on solarpunk as an ethos: what "solarpunk" means, its darker-side questions ("larpunk?"), and finding the nuance between techno-optimism and punk self-reliance. |
| [Spark and Ark: the good, the bad, and the ugly](<./Spark and Ark.pptx>) *(PowerPoint)* | BTC Prague 2026 | Head-to-head of the Ark and Spark Bitcoin L2s (VTXOs, expiry, finality, privacy, operator trust) evaluated from the perspective of a mobile-only, mostly-offline wallet user. |
| [Run It Yourself - Why Local AI Matters](<./Run It Yourself - Why Local AI Matters.pdf>) | Upcoming talk | open-slide deck on why to run AI locally: the pace of open model releases, shrinking cloud-plan limits, and hardware tiers (MacBook → RTX 3090 → DGX Spark → Mac Studio → workstation) with measured tokens/sec vs. cloud APIs. Source: [`decks/local-ai-matters`](./decks/local-ai-matters). |
| AI That Never Leaves Your Laptop *(open-slide, in progress)* | Bitmela 2026 (Jaipur) | 15–20 minute re-cut of *Run It Yourself* for an Indian audience, in the Privacy 101 / Cake visual theme: why renting AI bites (India plan prices, shrinking limits), self-custody for your intelligence, the July–October open-weight timeline, and three model tiers (Qwen 3.8-27B, Qwen 3.8 Flash Next, DeepSeek V4.1 Flash 1017) tied to hardware with measured tok/s and India prices in ₹. Source: [`decks/local-ai-matters`](./decks/local-ai-matters) (slide `local-ai-bitmela`). |
| AI That Never Leaves Your Laptop *(open-slide, Sovereign cut)* | Sovereign Conference 2026 (Asunción) | 25-minute version of the Bitmela talk with prices in US dollars, refreshed speeds and a live Q&A page: the three model tiers and hardware ladder, plus a scripted live demo where DeepSeek V4.1 Flash 1017 on Cake's DGX Sparks audits a tiny wallet keygen, recovers its seed phrase with a PoC and fixes it. Figures re-checked 2026-11-20 (subscription and hardware prices, Terminal-Bench 4.1, used-3090 sold medians, PYG rate). Source: [`decks/local-ai-matters`](./decks/local-ai-matters) (slide `local-ai-sovereign`; demo kit in [`demo/keygen-audit`](./decks/local-ai-matters/demo/keygen-audit)). |
| Privacy 101 — From 0 to 1 *(open-slide, in progress)* | Bitmela 2026 (Jaipur) | Hands-on Cake Wallet × Opt Out workshop following the privacy-first-steps guide: why privacy, the 11-step map, a search-engine warm-up, then the room votes on one live track (Proton Mail + alias, a password manager, or Signal from scratch). Source: [`decks/privacy-101`](./decks/privacy-101). |
| State of the Onion 2026 — Cake Wallet *(open-slide)* | State of the Onion 2026 (Tor Project, recorded) | Four-slide recorded segment in Tor purple: a slim intro, local AI for privacy and human-rights activists (open-weight releases from Kimi K3 to Qwen 4 35B-A3B), how Cake puts every coin's node fleet behind one stable .onion with Onionbalance plus the one-toggle built-in Tor, and a thank-you page with a Cake-branded QR to cakewallet.com. Top-right corner kept clear for the camera. Source: [`decks/local-ai-matters`](./decks/local-ai-matters) (slide `state-of-the-onion`). |

## Source decks (`decks/`)

Each open-slide project is a fully self-contained workspace (own `package.json`, lockfile, config, skills). Keep it that way — no shared/root toolchain.

Every push to `main` deploys all decks to GitHub Pages: [sethforprivacy.github.io/presentations](https://sethforprivacy.github.io/presentations/). Each deck is served at `/presentations/s/<slide-id>/`, with a short link at `/presentations/<slide-id>/` (e.g. [`/presentations/privacy-101/`](https://sethforprivacy.github.io/presentations/privacy-101/)), so slide ids must be unique across workspaces.

- [`decks/local-ai-matters`](./decks/local-ai-matters) — source for **Run It Yourself - Why Local AI Matters** (slide `local-ai-matters`) and its re-cuts **AI That Never Leaves Your Laptop** for Bitmela (slide `local-ai-bitmela`) and Sovereign Conference (slide `local-ai-sovereign`, live demo kit in `demo/keygen-audit`), plus the **State of the Onion 2026** segment (slide `state-of-the-onion`)
- [`decks/privacy-101`](./decks/privacy-101) — source for **Privacy 101 — From 0 to 1** (Bitmela 2026, Jaipur)

Working in any project:

```bash
cd decks/<slug>
npm install
npm run dev       # dev server with hot reload
npm run build     # static bundle
npm run preview   # preview the built bundle
```

### Adding a new open-slide deck

1. Create a new directory under `decks/` named as a kebab-case slug of the deck title (`decks/<slug>/`). Fastest path: copy `decks/privacy-101` as a template (open-slide v2: React 19, no `vite` devDependency, npm lockfile), clear its `slides/` content, and run `npm install`.
2. Author the deck at `slides/<slug>/index.tsx` (each project can hold multiple slide decks under `slides/`).
3. When done presenting, export to PDF and commit it at the repo root, named after the deck title.
4. Add a row to the table above — deck link, event + year, one-line summary, and a pointer to the source directory.
