// Category -> CSS class for the color-coded badges.
export const CATEGORY_CLASS: Record<string, string> = {
  'Offensive Security': 'offsec',
  'Python Tooling': 'python',
  'AI-Assisted Builds': 'ai',
  'Milestones': 'milestone',
};

export function badgeClass(tag: string): string {
  return CATEGORY_CLASS[tag] ?? 'other';
}

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}

export interface Project {
  name: string;
  category: 'Python Tooling' | 'AI-Assisted Builds';
  summary: string;
}

// Credit rule: Python security tooling is hand-written; everything else was assembled with AI coding
// agents under my direction and testing. Descriptions are intentionally conservative -- edit freely.
export const projects: Project[] = [
  {
    name: 'Raw-socket HTTP request smugglers',
    category: 'Python Tooling',
    summary:
      'Hand-written Python built on the standard-library socket and ssl modules, so every byte of the request framing is under my control.',
  },
  {
    name: 'S3 / AEM scanners',
    category: 'Python Tooling',
    summary: 'Python scanners for exposed S3 buckets and misconfigured Adobe Experience Manager instances.',
  },
  {
    name: 'Erika',
    category: 'Python Tooling',
    summary: 'A phishing monitor aimed at fake-recruiter outreach.',
  },
  {
    name: 'Living Archive workflows',
    category: 'Python Tooling',
    summary: 'Python automation supporting SOC 2 and web/API audit work (sanitized; no client details).',
  },
  {
    name: 'RogueColony / Sabrina',
    category: 'AI-Assisted Builds',
    summary:
      'A multi-agent research platform. Experiments include a Lean 4 verified, cryptographically gated LoRA swarm. Built with AI coding agents under my direction and testing.',
  },
  {
    name: 'Kage',
    category: 'AI-Assisted Builds',
    summary: 'AI-assisted build assembled by coding agents under my direction and testing.',
  },
  {
    name: 'Phred',
    category: 'AI-Assisted Builds',
    summary: 'AI-assisted build assembled by coding agents under my direction and testing.',
  },
  {
    name: 'Nmap Timing Visualizer',
    category: 'AI-Assisted Builds',
    summary: 'A browser visualizer for Nmap scan timing. Frontend assembled by AI agents; I defined the problem and tested it.',
  },
  {
    name: 'Order365',
    category: 'AI-Assisted Builds',
    summary: 'AI-assisted full-stack build assembled by coding agents under my direction and testing.',
  },
];
