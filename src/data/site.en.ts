// ─────────────────────────────────────────────────────────────
//  Versión en inglés de los textos de site.ts.
//  Aquí solo van los textos: enlaces, fotos, colores y cifras se leen de site.ts.
//  Si añades un proyecto, un reel o un paso en site.ts, tradúcelo aquí en la misma posición.
// ─────────────────────────────────────────────────────────────
import * as es from './site';

export const SITE = {
  name: es.SITE.name,
  tagline: 'AI explained by a developer.',
  description:
    'A blog about artificial intelligence, IoT, data and software development. Articles by a software developer who programs cobots and is heading towards IoT, AI and data.',
};

export const AUTHOR = {
  ...es.AUTHOR,
  role: 'Software developer · IoT, AI and data',
  bio: "I've been programming professionally for 2 years. Now I'm learning in public everything I need to work in IoT, AI and data: connecting machines, collecting what happens in them and putting it to good use with AI. I write about it here, without the hype.",
};

export const EMAIL = es.EMAIL;

export const SOCIALS: es.Social[] = es.SOCIALS.map((s) => (s.id === 'kofi' ? { ...s, handle: 'buy me a coffee' } : s));

const REEL_TITLES = [
  'The Flipper One is out',
  "The Pirate Bay of AI… and it's legal",
  'How a company gets hacked. No AI',
  'Claude turned into a whole team',
];
export const REELS = es.REELS.map((r, i) => ({ ...r, title: REEL_TITLES[i] ?? r.title }));

const STAT_LABELS = ['followers across all platforms', 'likes', 'total views'];
export const STATS = es.STATS.map((s, i) => ({ value: s.value.replace(/^\+(.*)$/, '$1+'), label: STAT_LABELS[i] ?? s.label }));

const cat = (id: es.CatId, name: string, short: string, blurb: string) => ({ ...es.CATEGORIES[id], name, short, blurb });
export const CATEGORIES: Record<es.CatId, { name: string; short: string; color: string; color2: string; blurb: string }> = {
  agentes:   cat('agentes',   'Agents and MCP',      'Agents',    'Agents, tool calling, MCP and everything that lets AI get things done.'),
  modelos:   cat('modelos',   'Models and LLMs',     'Models',    'How GPT, Claude, Gemini and the rest work on the inside.'),
  cloud:     cat('cloud',     'Cloud and infra',     'Cloud',     'Servers, GPUs, deployment and the part nobody teaches you.'),
  dev:       cat('dev',       'Dev with AI',         'Dev',       'Tools to code better: Copilot, Claude Code, GitHub.'),
  seguridad: cat('seguridad', 'Cybersecurity',       'Security',  'Deepfakes, prompt injection and how to protect yourself.'),
  explicado: cat('explicado', 'Made simple',         'Explained', 'How on earth does this work? Everyday things, clearly explained.'),
  opinion:   cat('opinion',   'Opinion',             'Opinion',   'What I think, signed and unfiltered.'),
  camino:    cat('camino',    'My road to AI Engineer', 'Journal', "A learning journal: what I study, what breaks and what I build."),
};

export const WORK = {
  title: 'I program cobots',
  intro: 'I currently work implementing software in real environments, in the collaborative robot industry. These arms work next to people, with no cages. My job is to implement features using programming, maths and physics.',
  facts: [
    { label: 'What I do', value: 'Full stack software developer, specialized in Java and Maven.' },
    { label: 'What I use', value: 'Universal Robots, Java, URScript, PLC languages and the communication between the cobot and the equipment around it.' },
    { label: 'What I enjoy most', value: "I love seeing code run in a real environment. It's constant feedback :)" },
  ],
  photo: es.WORK.photo,
};

const PROJECT_TEXTS = [
  { name: 'Cobots', what: 'I have implemented cutting-edge technology in the cobot world, such as MultiLayer, Touch Sensing and Matrix Replica, designing both the interfaces and what goes inside them.', cta: '' },
  { name: 'FinallyLoseWeight', what: 'My fitness journal, which I use every day to track my own calorie deficit. It is an installable app (PWA) where I log weight, meals, steps and cardio, with charts and a 7-day average. Only invited friends can join, and each person only sees their own data.', cta: 'View on GitHub' },
  { name: 'AI reel factory', what: 'The system I use to make the noticiasde.ia videos: script, voice, word-by-word transcription and automatic editing with Remotion.', cta: 'Watch the videos' },
];
export const PROJECTS = es.PROJECTS.map((p, i) => ({ ...p, ...PROJECT_TEXTS[i] }));

export const STORY = [
  { when: '2024', title: 'I start as a software developer', text: 'My first job programming professionally.' },
  { when: '2025', title: 'I get into cobots', text: 'Software for robots that work next to people.' },
  { when: '2026', title: 'noticiasde.ia is born', text: 'One-minute reels explaining AI in Spanish, and this blog.' },
  { when: '2027', title: 'Expanding my knowledge', text: 'Starting a computer engineering degree with a focus on IoT, AI and data.' },
  { when: 'Goal', title: 'IoT + AI + Data', text: 'Connecting machines and sensors, collecting their data and turning it into decisions with AI.' },
];
