export interface Project {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  highlight: string;
  link: string;
  linkLabel: string;
  tags: string[];
  featured?: boolean;
}

export interface Highlight {
  metric: string;
  label: string;
}

export interface CodingPlatform {
  platform: string;
  handle: string;
  stats: string[];
  url: string;
}

export const PROFILE = {
  name: 'Sarthak Khawle',
  fullName: 'Sarthak Namdeo Khawle',
  tagline: 'Mathematics & Computing @ IIT Guwahati',
  bio: 'Aspiring software engineer who loves learning new things and exploring AI. I enjoy working on RL trading systems, NP-hard optimization research, and practical web apps.',
  email: 's.khawle@iitg.ac.in',
  links: {
    github: 'https://github.com/sarthakkhawle-iitg',
    linkedin: 'https://linkedin.com/in/sarthakkhawle',
    resume: '/Sarthak_Khawle_SDE_CV.pdf',
  },
};

export const PROJECTS: Project[] = [
  {
    id: 'rl-trading',
    eyebrow: 'Inter IIT Tech Meet 14.0 · Nov–Dec 2025',
    title: 'RL-Driven Trading System',
    description:
      'Intraday PPO trading agent trained over 200+ market microstructure features inside a custom, look-ahead-free OpenAI Gym backtester.',
    highlight: '81.61% annualized return · 70.96 Calmar ratio',
    link: 'https://tinyurl.com/ebullient-iitg',
    linkLabel: 'View Project',
    tags: ['Python', 'PPO', 'stable-baselines3', 'Gymnasium'],
    featured: true,
  },
  {
    id: 'heuristic-graph',
    eyebrow: 'Coding Club, IITG · Apr–May 2026',
    title: 'Heuristic Graph Resolution (CHILS)',
    description:
      'Optimization research on the NP-Hard Maximum Weight Independent Set problem using Cooperative Heuristic Iterated Local Search and D-Core parallel search.',
    highlight: 'Near-optimal solutions up to 200,000 vertices',
    link: 'https://bit.ly/Opti-CHILS',
    linkLabel: 'View Project',
    tags: ['NP-Hard Optimization', 'CHILS', 'Graph Research', 'C++'],
    featured: true,
  },
  {
    id: 'slm-bot',
    eyebrow: 'Consulting & Analytics Club · Jan–Feb 2026',
    title: 'Multi-Agent SLM Study Bot',
    description:
      'Local Phi-3.5-mini RAG assistant powered by LangGraph, FAISS semantic search over lecture slides, and 8 deterministic Python tool scripts.',
    highlight: '4 specialist agents · Gradio web app',
    link: 'https://bit.ly/COA-SLM',
    linkLabel: 'View Project',
    tags: ['LangGraph', 'FAISS', 'Phi-3.5', 'Gradio', 'Python'],
    featured: true,
  },
  {
    id: 'mess-tracker',
    eyebrow: 'Side Project · Web App (PWA)',
    title: 'Mess Student Meal Tracker',
    description:
      'Mobile-first PWA for campus mess meal check-ins with allowlisted student login, configurable meal windows, and a server-enforced 2-hour lockout screen.',
    highlight: 'Zero-bypass state machine on Cloudflare D1',
    link: 'https://github.com/sarthakkhawle-iitg/Mess-QR-Scanner',
    linkLabel: 'GitHub',
    tags: ['TypeScript', 'Hono', 'Cloudflare Workers', 'D1'],
    featured: false,
  },
];

export const CODING_PLATFORMS: CodingPlatform[] = [
  {
    platform: 'Codeforces',
    handle: 'Sarthak.Code',
    stats: ['Max Rating 1375', '158 problems'],
    url: 'https://codeforces.com/profile/Sarthak.Code',
  },
  {
    platform: 'LeetCode',
    handle: 'Sarthak_0231',
    stats: ['Rating 1627', '190 problems'],
    url: 'https://leetcode.com/u/Sarthak_0231/',
  },
  {
    platform: 'CSES.fi',
    handle: 'Sarthak@1496',
    stats: ['104 problems', '1 hack'],
    url: 'https://cses.fi/',
  },
];

export const HIGHLIGHTS: Highlight[] = [
  { metric: '1st in IITG · #100 Global', label: 'International Quant Championship (70k+ teams)' },
  { metric: '2nd Runner-Up', label: 'PTC Coding Contest (Final Round)' },
  { metric: 'Top 13 / 1,000+', label: 'Equity Research Challenge, FEC IITG' },
  { metric: '6 Gold · 10 Silver', label: 'IIT Guwahati Athletics Club' },
];

export const STACK: string[] = [
  'C / C++',
  'Python',
  'TypeScript',
  'PyTorch',
  'LangGraph',
  'PPO / RL',
  'Hono',
  'Cloudflare D1',
  'SQL',
  'Git',
];
