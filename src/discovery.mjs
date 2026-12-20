import { slugify } from './content.mjs';
import { site, askGuide } from './editions.mjs';
import { esc } from './inline.mjs';

export function discovery(pages) {
  return new Map([
    ['robots.txt', 'User-agent: *\nAllow: /\n\nSitemap: ' + site + 'sitemap.xml\n'],
    [
      'sitemap.xml',
      '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        pages.map((p) => '  <url><loc>' + esc(site + p.url) + '</loc></url>').join('\n') +
        '\n</urlset>\n',
    ],
  ]);
}

const listItems = (items) =>
  items.map(({ name, url }, i) => ({ '@type': 'ListItem', position: i + 1, name, item: url }));
function entries(p, intro) {
  if (p.workflows)
    return p.workflows.flatMap((g) => {
      const items = g.items.map((w) => ({ name: w.title, url: site + w.path }));
      if (g.name === 'Everyday') items.push({ name: askGuide.skillTitle, url: site + p.url + '#' + askGuide.skill });
      return items;
    });
  if (p.guide) return intro.modules.map((m) => ({ name: m.name, url: site + m.url }));
  if (p.routes)
    return intro.sections['Suggested routes'].blocks
      .find((b) => b.type === 'table')
      .rows.map((r) => ({ name: r[0].text, url: site + p.url + '#' + slugify(r[0].text) }));
  if (p.changelog) return p.changelog.map(({ date }) => ({ name: date, url: site + p.url + '#changes-' + date }));
  if (p.module) return p.module.parts.filter((x) => x.written).map((x) => ({ name: x.shortTitle, url: site + x.url }));
  if (p.directory.models) return p.directory.models.map((m) => ({ name: m.name, url: m.source }));
  return p.directory.sections.flatMap((s) => s.links.map((l) => ({ name: l.title, url: l.url })));
}

export function metadata(p, intro) {
  const url = site + p.url;
  const course = site + '#course';
  const base = { name: p.name, url, inLanguage: 'en-GB', description: p.lesson?.summary ?? p.description };
  const byline = (data) => ({
    author: data.author ? { '@type': 'Person', name: data.author } : undefined,
    datePublished: data.date || undefined,
  });
  const graph = [];
  if (!p.url) {
    graph.push(
      { '@type': 'WebSite', '@id': site + '#site', ...base, mainEntity: { '@id': course } },
      {
        '@type': 'Course',
        '@id': course,
        ...base,
        ...byline(intro),
        hasPart: intro.modules.filter((m) => m.parts.some((x) => x.written)).map((m) => ({ '@id': site + m.url })),
      },
    );
  } else {
    const crumbs = [{ name: intro.courseTitle, url: site }];
    if (p.module || p.lesson) crumbs.push({ name: 'Guide', url: site + 'guide/' });
    if (p.lesson) {
      const l = p.lesson;
      const parent = site + l.moduleSlug + '/';
      crumbs.push({ name: l.module, url: parent });
      graph.push({
        '@type': ['Article', 'LearningResource'],
        '@id': url,
        ...base,
        ...byline(l),
        headline: l.fullTitle,
        teaches: l.outcome,
        isPartOf: { '@id': parent },
        articleSection: l.module,
      });
    } else if (p.workflow) {
      const parent = site + 'skills/';
      crumbs.push({ name: 'Skills + Workflows', url: parent });
      graph.push({
        '@type': 'LearningResource',
        '@id': url,
        ...base,
        learningResourceType: 'Exercise',
        isPartOf: { '@id': parent },
        isBasedOn: site + p.workflow.url,
      });
    } else {
      graph.push({
        '@type': 'CollectionPage',
        '@id': url,
        ...base,
        isPartOf: { '@id': p.module ? course : site + '#site' },
        lastReviewed: p.directory?.checked,
        mainEntity: { '@type': 'ItemList', itemListElement: listItems(entries(p, intro)) },
      });
    }
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: listItems([...crumbs, { name: p.lesson?.shortTitle ?? p.name, url }]),
    });
  }
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c');
  return `<link rel="canonical" href="${esc(url)}">
<link rel="alternate" type="text/markdown" href="index.md">
<script type="application/ld+json">${json}</script>`;
}
