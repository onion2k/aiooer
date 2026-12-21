import { block } from './editions.mjs';

function unique(values, label) {
  if (!Array.isArray(values) || new Set(values).size !== values.length) throw Error('Invalid or duplicate ' + label);
  return values;
}

// Dependencies are local to a lesson. They must precede their dependent section,
// so the source order is always a valid reading order and cycles cannot occur.
export function compilePaths({ requires, paths }, models, workflows) {
  const catalogue = new Map(models.map((m) => [m.out, m]));
  const get = (key) => {
    const m = catalogue.get(key);
    if (!m) throw Error('Unknown route lesson ' + key);
    return m;
  };
  for (const [key, deps] of Object.entries(requires)) {
    const ids = get(key).sections.map((s) => s.id);
    for (const [id, prior] of Object.entries(deps)) {
      if (
        !ids.includes(id) ||
        unique(prior, key + ' prerequisite').some((p) => !ids.slice(0, ids.indexOf(id)).includes(p))
      )
        throw Error('Invalid prerequisite for ' + key + '#' + id);
    }
  }
  unique(
    paths.map((p) => p.id),
    'route',
  );
  unique(
    paths.map((p) => p.quickStart),
    'Quick start',
  );
  return paths.map((path) => {
    if (!path.group?.trim() || !path.quickStart) throw Error('Missing group or Quick start for ' + path.id);
    if (!/^[a-z][a-z0-9-]*$/.test(path.id) || path.id === 'all' || !path.title || !path.about || !path.stages.length)
      throw Error('Invalid reading route ' + path.id);
    unique(
      path.stages.map((stage) => stage.title),
      'stage title',
    );
    const seen = new Set();
    const lessons = path.stages.flatMap((stage) => {
      if (!stage.title || !stage.lessons.length) throw Error('Empty stage in ' + path.id);
      return stage.lessons.map(({ key, focus, include, optional = [] }) => {
        const m = get(key);
        if (seen.has(key)) throw Error('Repeated lesson ' + key);
        seen.add(key);
        const ids = m.sections.map((s) => s.id);
        if (include === 'all') include = ids;
        if (
          !Array.isArray(include) ||
          !Array.isArray(optional) ||
          !include.length ||
          unique([...include, ...optional], key + ' section').some((id) => !ids.includes(id))
        )
          throw Error('Invalid route sections for ' + key);
        const essential = new Set(include);
        const extras = new Set(optional);
        function expand(set) {
          for (const id of set) for (const dep of requires[key]?.[id] || []) set.add(dep);
        }
        expand(essential);
        expand(extras);
        // Keep reference material available without charging it to core reading time.
        for (const s of m.sections) if (['sources', 'glossary'].includes(s.kind)) extras.add(s.id);
        const weights = m.sections.map((s) => s.blocks.map(block).join(' ').trim().split(/\s+/).length);
        const sum = (predicate) => weights.reduce((n, w, i) => n + (predicate(ids[i]) ? w : 0), 0);
        const minutes = Math.max(
          1,
          Math.round((parseInt(m.time, 10) * sum((id) => essential.has(id))) / sum(() => true)),
        );
        return {
          key,
          title: m.shortTitle,
          focus: focus || m.summary,
          url: m.url,
          stage: stage.title,
          minutes,
          include: ids.filter((id) => essential.has(id)),
          optional: ids.filter((id) => extras.has(id) && !essential.has(id)),
        };
      });
    });
    const picks = unique(path.workflows, 'workflow').map((id) => {
      const w = workflows.find((w) => w.id === id);
      if (!w) throw Error('Unknown workflow ' + id);
      return { id, title: w.title, url: w.path, skill: w.external ? undefined : w.skill };
    });
    return {
      id: path.id,
      title: path.title,
      group: path.group,
      quickStart: path.quickStart,
      picture: path.picture,
      about: path.about,
      minutes: lessons.reduce((n, l) => n + l.minutes, 0),
      lessons,
      workflows: picks,
    };
  });
}
