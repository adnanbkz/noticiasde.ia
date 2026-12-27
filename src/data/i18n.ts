// Los dos idiomas de la web: español en la raíz (/) e inglés en /en/.
// Los textos de los botones y menús están aquí; los tuyos (bio, proyectos…), en site.ts y site.en.ts.
import { getCollection, type CollectionEntry } from 'astro:content';
import * as es from './site';
import * as en from './site.en';
import type { CatId } from './site';

export type Lang = 'es' | 'en';
export type Post = CollectionEntry<'articulos'> | CollectionEntry<'articles'>;

export const data = (lang: Lang) => (lang === 'en' ? en : es);

// Nombre de cada categoría en las direcciones en inglés (/en/category/security/).
const CAT_EN: Record<CatId, string> = {
  agentes: 'agents', modelos: 'models', cloud: 'cloud', dev: 'dev',
  seguridad: 'security', explicado: 'explained', opinion: 'opinion', camino: 'journey',
};

export const urls = {
  home: (l: Lang) => (l === 'en' ? '/en/' : '/'),
  articles: (l: Lang) => (l === 'en' ? '/en/articles/' : '/articulos/'),
  post: (l: Lang, id: string) => `${urls.articles(l)}${id}/`,
  catSlug: (l: Lang, c: CatId) => (l === 'en' ? CAT_EN[c] : c),
  category: (l: Lang, c: CatId) => (l === 'en' ? `/en/category/${CAT_EN[c]}/` : `/categoria/${c}/`),
  rss: (l: Lang) => (l === 'en' ? '/en/rss.xml' : '/rss.xml'),
};

// Artículos publicados de un idioma, del más nuevo al más viejo.
export async function getPosts(lang: Lang): Promise<Post[]> {
  const all: Post[] = lang === 'en'
    ? await getCollection('articles', ({ data }) => !data.draft)
    : await getCollection('articulos', ({ data }) => !data.draft);
  return all.sort((a, b) => +b.data.date - +a.data.date);
}

// Id del artículo original en español: enlaza las dos versiones y hace que compartan portada.
export const originalId = (p: Post) => ('translationOf' in p.data ? p.data.translationOf : p.id);

export const formatDate = (l: Lang, d: Date, opts: Intl.DateTimeFormatOptions) =>
  d.toLocaleDateString(l === 'en' ? 'en-US' : 'es-ES', opts);

export const T = {
  es: {
    articles: 'Artículos', whatIDo: 'Lo que hago', story: 'Trayectoria', contact: 'Contacto',
    menu: 'Menú', close: 'Cerrar', mainNav: 'Principal', footerNav: 'Pie de página', homeLabel: 'noticiasde.ia, inicio',
    otherLang: 'English', noTracking: 'Sin cookies de seguimiento', madeWith: 'Hecho con Astro',
    hi: 'Hola, soy Adnan 👋', h1a: 'IA explicada', h1b: 'por un developer.', heroSub: 'Programo cobots y cuento la IA en reels de un minuto.',
    reelLabel: (t: string, v: string) => `Ver en Instagram: ${t} (${v} visualizaciones)`,
    topReel: 'El más visto', latestArticle: 'Último artículo', openStory: 'Abrir mi trayectoria', myStory: 'Mi historia',
    scrollDown: 'Bajar a lo que hago', doA: 'Lo que', doB: 'hago', article: 'Artículo', project: 'Proyecto',
    ctA: '¿Te gusta la IA', ctB: 'contada sin humo?', followTikTok: 'Sígueme en TikTok', writeInstagram: 'Escríbeme por Instagram', coffee: 'Invítame a un café',
    gmail: 'Escribir con Gmail', mailApp: 'Abrir mi app de correo', copyEmail: 'Copiar email', copied: '¡Copiado!',
    closeStory: 'Cerrar trayectoria', storyEyebrow: 'Mi trayectoria', here: 'estoy aquí', workAlt: 'Adnan trabajando con un cobot', myGithub: 'Ver mi GitHub',
    articlesDesc: 'Artículos sobre IA, cloud y desarrollo, por Adnan.', articlesLead: 'IA, cloud y desarrollo explicados por un developer.',
    latest: 'Lo último', justWritten: 'Recién escrito', sections: 'Secciones', seeSection: 'Ver sección', allArticles: 'Todos los artículos',
    filterBy: 'Filtrar por sección', all: 'Todo', count: (n: number) => `${n} ${n === 1 ? 'artículo' : 'artículos'}`,
    emptyCat: 'Todavía no hay artículos aquí. Estoy escribiendo el primero.',
    minRead: 'min de lectura', inThis: 'En este artículo', share: 'Compartir', reelOf: 'El reel de este artículo', seeReel: 'Ver el reel',
    errorA: 'Si ves un error, me lo puedes decir en', keepReading: 'Sigue leyendo',
  },
  en: {
    articles: 'Articles', whatIDo: 'What I do', story: 'My story', contact: 'Contact',
    menu: 'Menu', close: 'Close', mainNav: 'Main', footerNav: 'Footer', homeLabel: 'noticiasde.ia, home',
    otherLang: 'Español', noTracking: 'No tracking cookies', madeWith: 'Built with Astro',
    hi: "Hi, I'm Adnan 👋", h1a: 'AI explained', h1b: 'by a developer.', heroSub: 'I program cobots and explain AI in one-minute reels (in Spanish).',
    reelLabel: (t: string, v: string) => `Watch on Instagram, in Spanish: ${t} (${v} views)`,
    topReel: 'Most viewed', latestArticle: 'Latest article', openStory: 'Open my story', myStory: 'My story',
    scrollDown: 'Scroll down to what I do', doA: 'What I', doB: 'do', article: 'Article', project: 'Project',
    ctA: 'Do you like AI', ctB: 'without the hype?', followTikTok: 'Follow me on TikTok', writeInstagram: 'Message me on Instagram', coffee: 'Buy me a coffee',
    gmail: 'Write with Gmail', mailApp: 'Open my mail app', copyEmail: 'Copy email', copied: 'Copied!',
    closeStory: 'Close my story', storyEyebrow: 'My story', here: "I'm here", workAlt: 'Adnan working with a cobot', myGithub: 'See my GitHub',
    articlesDesc: 'Articles about AI, cloud and software development, by Adnan.', articlesLead: 'AI, cloud and software development explained by a developer.',
    latest: 'Latest', justWritten: 'Fresh off the keyboard', sections: 'Sections', seeSection: 'See section', allArticles: 'All articles',
    filterBy: 'Filter by section', all: 'All', count: (n: number) => `${n} ${n === 1 ? 'article' : 'articles'}`,
    emptyCat: "There are no articles here yet. I'm writing the first one.",
    minRead: 'min read', inThis: 'In this article', share: 'Share', reelOf: 'The reel for this article (in Spanish)', seeReel: 'Watch the reel',
    errorA: 'If you spot a mistake, you can tell me on', keepReading: 'Keep reading',
  },
};
