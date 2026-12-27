import rss from '@astrojs/rss';
import { data, getPosts, urls } from '../../data/i18n';
export async function GET(context) {
  const { SITE } = data('en');
  const posts = await getPosts('en');
  return rss({ title: SITE.name, description: SITE.description, site: context.site,
    items: posts.map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: urls.post('en', p.id) })) });
}
