# Charles McGowen

**Senior Web/API Penetration Tester · Python Security Tooling · AI-Assisted Research & Systems**

6+ years of real client and enterprise security assessments (Walmart L3 Penetration Tester, 4+ years Senior Web App Pentester at Polito Inc., Living Archive SOC 2 & web/API audits, WVU security mentoring). Self-taught via source code, bug bounties since 2017, Hack The Box (Top-500 peak, Level 51 Professional, 33,610+ XP), and Brakesec CTF club presidency.

**[Read the full blog & projects site →](https://charlesmcgowen.github.io/CharlesMcGowen/)**

---

## Featured Writing

- [I Tested 'Neuralese' to Cut Multi-Agent Token Costs — Here Is What I Actually Measured](https://charlesmcgowen.github.io/CharlesMcGowen/blog/kv-cache-relay-vs-neuralese/) — Measuring KV-cache handoffs vs. text relays (-38.2% tokens, -23.9% cost), why it turned out to be prefix caching, three subtle traps, and scaling limits.
- [Knowing Python Before AI, and Why I Let Agents Write the Boilerplate Now](https://charlesmcgowen.github.io/CharlesMcGowen/blog/python-before-ai/) — Why hand-written raw-socket experience catches subtle bugs in AI-generated code.
- [Tools Born Out of Annoyance](https://charlesmcgowen.github.io/CharlesMcGowen/blog/tools-born-out-of-annoyance/) — Raw-socket `socket`/`ssl` HTTP smugglers, Erika (fake-recruiter phishing monitor), and browser visualizers.
- [Self-Taught to Senior Pentester](https://charlesmcgowen.github.io/CharlesMcGowen/blog/self-taught-to-senior-pentester/) — Practical milestones from HTB and bug bounties to enterprise assessments.

## How I Split Credit

- **Hand-written Python:** raw-socket HTTP request smugglers, S3/AEM scanners, Erika phishing monitor, and Living Archive audit automation.
- **Go:** reading and auditing security tooling (Nuclei / ProjectDiscovery) with minor edits.
- **AI-assisted builds (directed, reviewed, and tested by me):** frontends, multi-service wrappers, visualizers, and multi-agent / Lean 4 verification experiments (`RogueColony / Sabrina`).

---

<details>
<summary>Site development & GitHub Pages deployment</summary>

This repository also builds and deploys the Astro static site at `https://charlesmcgowen.github.io/CharlesMcGowen/` via `.github/workflows/deploy.yml`.

```bash
npm install
npm run dev        # local dev server
npm run verify     # production build + internal link check
```

To publish on GitHub Pages: **Settings → Pages → Source: GitHub Actions**.

</details>
