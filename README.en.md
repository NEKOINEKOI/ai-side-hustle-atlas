# AI Side Hustle Atlas · TOMOAI

<!-- TOMOAI:LANG:BEGIN -->
[中文](README.md) · **English**
<!-- TOMOAI:LANG:END -->

**Browse online: https://nekoinekoi.github.io/ai-side-hustle-atlas/**

No download, installation or local server. Open the URL above in a browser. For local preview, open `index.html` directly.

Jump to sections:

- [Find a direction that fits you](https://nekoinekoi.github.io/ai-side-hustle-atlas/#profiles)
- [All 100 directions · difficulty scale](https://nekoinekoi.github.io/ai-side-hustle-atlas/#atlas)

## What this site is

A public starter reference board for people new to AI side hustles. It answers four questions for each direction: what it is called, the most basic way to do it, who it suits, and what it takes to start (money, accounts and equipment, daily time). Each direction is rated ★ to ★★★★★ by difficulty, sorted low to high by default.

## What you can do on the page

- Find a direction that fits you: pick a statement matching your situation, then filter by time, starting budget and difficulty
- Full project atlas: filter by difficulty, daily time, starting budget and keywords, sort by difficulty / time / name, and click an entry to expand the basic method and upfront investment

## Maintain the data

`window.ATLAS` in `data/atlas.js` holds all site data:

- `profiles`: ten personal situations and preferences; one project can belong to multiple categories
- `projects`: list of directions; `stars` is the difficulty rating (1–5)
- `tiers`: explanation of each tier

Search for "海外" (overseas) to see 12 additional overseas cases. `result` shows monthly or annual amounts. Numbers marked "测算" (estimated) are examples with unit price and volume set by the editor; see the `estimate` field for the calculation basis, also available on hover. The rest are collected cases, with monthly and annual averages converted from their original reporting periods. Individual cases do not represent typical income, and revenue is not personal profit.

When adding a direction, fill in the existing fields; the page groups entries by star rating automatically. Pushing to `main` updates the online page.

## Disclaimer

Star ratings reflect starting difficulty only. Budgets and times are estimates. Platform rules, category admission and tool versions change; verify them yourself before starting.

<!-- TOMOAI:FOOTER:BEGIN -->
---

## About the Author & License

I'm Zhijing (TOMOAI), an AI content creator behind the WeChat Official Account and WeChat Channels account "智井AI", covering hands-on AI tool reviews and practical workflows.

This project and all other TOMOAI open projects are **for personal learning and self-use only. No commercial use** (including but not limited to selling, renting, integrating into paid products, offering paid services, or using in a commercial environment). Third-party dependencies, tools and assets keep their own licenses. See [LICENSE](LICENSE) for details.

<div align="center">

| WeChat Official Account · 智井AI | WeChat Channels · 智井AI |
| :---: | :---: |
| <img src="assets/brand/wechat-public-account.png" alt="智井AI WeChat Official Account" width="220" /> | <img src="assets/brand/video-channel.png" alt="智井AI WeChat Channels" width="220" /> |

Scan to follow for AI tool reviews and practical updates. Star the repo if it helps.

[@NEKOINEKOI](https://github.com/NEKOINEKOI) · 智井AI · TOMOAI

</div>
<!-- TOMOAI:FOOTER:END -->
