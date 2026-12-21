// Enhance the original pages in place. Route links work even when storage is disabled.
window.startReadingPath = function (paths) {
  const root = new URL(document.querySelector('.wordmark').href);
  const url = new URL(location.href);
  const prefix = 'field-guide/' + root.pathname;
  function save(key, value) {
    try {
      localStorage.setItem(prefix + key, JSON.stringify(value));
    } catch {
      return;
    }
  }
  function read(key) {
    try {
      return JSON.parse(localStorage.getItem(prefix + key));
    } catch {
      return null;
    }
  }
  const choice = url.searchParams.get('reading');
  const preferred = choice ?? read('active');
  const path = paths.find((p) => p.id === preferred);
  if (choice === 'all') save('active', null);
  if (!path) return null;
  save('active', path.id);
  const { lessons } = path;
  const index = lessons.findIndex((l) => new URL(l.url, root).pathname === location.pathname);
  const current = lessons[index];
  const key = 'position/' + path.id;
  const saved = read(key);
  const done = new Set(
    lessons.filter((l) => Array.isArray(saved?.done) && saved.done.includes(l.key)).map((l) => l.key),
  );
  const resume =
    lessons.find((l) => l.key === saved?.lesson && !done.has(l.key)) ||
    lessons.find((l) => !done.has(l.key)) ||
    lessons[0];
  const hash =
    resume.key === saved?.lesson && [...resume.include, ...resume.optional].includes(saved.section)
      ? '#' + saved.section
      : '';
  function remember(section) {
    if (!current) return;
    // A second tab may have completed another lesson while this one was open.
    const prior = read(key);
    if (Array.isArray(prior?.done)) for (const id of prior.done) if (lessons.some((l) => l.key === id)) done.add(id);
    save(key, { lesson: current.key, section, done: [...done] });
  }
  function to(destination, mode = path.id) {
    const link = new URL(destination, root);
    link.searchParams.set('reading', mode);
    return link.href;
  }
  function el(tag, text, cls) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }
  function link(text, href, cls) {
    const a = el('a', text, cls);
    a.href = href;
    return a;
  }
  const main = document.querySelector('main');
  const bar = el('nav', null, 'path-bar');
  bar.ariaLabel = 'Reading route';
  bar.dataset.route = path.id;
  const row = el('div', null, 'shell');
  const guide = to('guide/');
  const resumeURL = to(resume.url + hash);
  row.append(
    link(path.title, guide),
    el(
      'span',
      current ? 'Lesson ' + (index + 1) + ' of ' + lessons.length : done.size + ' of ' + lessons.length + ' complete',
    ),
    link('Change route', to('guide/routes/')),
    link('Full guide', to('guide/', 'all')),
  );
  bar.append(row);
  main.prepend(bar);
  const view = document.getElementById('guide-' + path.id);
  if (view) {
    const content = view.content.cloneNode(true);
    const plan = content.querySelector('.path-guide');
    const action = plan.querySelector('.path-resume');
    action.href = resumeURL;
    if (saved) action.textContent = done.size === lessons.length ? 'Read again' : 'Continue reading';
    plan.querySelector('.path-status').textContent =
      done.size === lessons.length
        ? 'Route complete. Revisit any lesson below.'
        : saved
          ? 'Continue with “' + resume.title + '”.'
          : '';
    plan.querySelectorAll('.path-stage li').forEach((li, i) => {
      if (done.has(lessons[i].key)) li.querySelector('span').prepend('Complete · ');
      else if (saved && resume === lessons[i]) li.classList.add('resume-here');
    });
    const original = el('div', null, 'original-guide');
    for (const child of [...main.children]) if (child !== bar) original.append(child);
    main.append(content, original);
    document.title = path.title + ' · ' + document.title;
    function guideView() {
      const target = document.getElementById(location.hash.slice(1));
      const outside = !!target && original.contains(target);
      original.hidden = !outside;
      plan.hidden = outside;
      if (outside) target.scrollIntoView();
    }
    guideView();
    window.addEventListener('hashchange', guideView);
  }
  const home = main.querySelector('.welcome');
  if (home) {
    home
      .querySelector('.start')
      .replaceWith(
        link(
          (done.size === lessons.length ? 'Revisit' : saved ? 'Continue' : 'Start') + ' · ' + resume.title,
          resumeURL,
          'btn-primary',
        ),
      );
    home.querySelector('.home-lede').textContent = path.about;
    main.querySelector('.guide-intro .label').textContent = path.title + ' · ' + lessons.length + ' lessons';
    main.querySelector('.guide-intro h2').textContent = 'Your reading route';
    main.querySelector('.guide-intro .btn-primary').firstChild.textContent = 'View your route ';
    main.querySelector('.guide-intro h2 + p').textContent =
      'See your progress, choose a lesson or open the reading list in Markdown.';
  }
  const skills = main.querySelector('.skill-tools');
  if (skills) {
    const picks = el('section', null, 'path-picks');
    picks.append(el('h2', 'For your route', 'module-title'));
    const list = el('div', null, 'quick-links');
    for (const w of path.workflows) {
      list.append(link(w.title, to(w.url)));
      document.getElementById(w.id)?.classList.add('path-pick');
    }
    picks.append(list);
    skills.before(picks);
    picks.classList.add('shell');
  }
  const original = current
    ? { summary: main.querySelector('.lesson-summary').textContent, label: main.querySelector('.eyebrow').textContent }
    : null;
  if (current) {
    const initial = document.getElementById(location.hash.slice(1))?.closest('.sec')?.querySelector('.sec-title').id;
    if (!initial || current.include.includes(initial) || current.optional.includes(initial)) {
      remember(initial || (saved?.lesson === current.key ? saved.section : null));
    }
    main.querySelector('.lesson-summary').textContent = current.focus;
    main.querySelector('.outcome-text strong').textContent = 'After the complete lesson:';
    const fullTime = main.querySelector('.hero-meta li span');
    fullTime.textContent = 'Complete lesson: ' + fullTime.textContent.toLowerCase();
    main.querySelector('.eyebrow').textContent =
      current.stage + ' · About ' + current.minutes + ' min · ' + current.include.length + ' sections';
    const crumbs = main.querySelectorAll('.crumbs li');
    crumbs[1].querySelector('a').textContent = path.title;
    crumbs[2].remove();
    crumbs[3].querySelector('a').textContent = 'Lesson ' + (index + 1) + ': ' + current.title;
    const menu = document.getElementById('lesson-list');
    main.querySelector('.lesson-nav button').firstChild.textContent = 'Browse this route ';
    menu.replaceChildren(link(path.title, guide, 'rail-heading'));
    const ol = el('ol', null, 'parts-list');
    lessons.forEach((l, i) => {
      const li = el('li', null, 'parts-item');
      const a = link(i + 1 + '. ' + l.title, to(l.url));
      if (i === index) a.setAttribute('aria-current', 'page');
      li.append(a);
      ol.append(li);
    });
    menu.append(ol);
    const pager = main.querySelector('.pager');
    for (const [side, lesson] of [
      ['prev', lessons[index - 1]],
      ['next', lessons[index + 1]],
    ]) {
      const a = pager.querySelector('.is-' + side);
      a.href = lesson ? to(lesson.url) : guide;
      a.querySelector('.pager-title').textContent = lesson?.title || 'Route overview';
      if (side === 'next') {
        a.querySelector('.pager-dir span').textContent = lesson
          ? 'Complete and continue'
          : done.size + (done.has(current.key) ? 0 : 1) === lessons.length
            ? 'Finish route'
            : 'Complete and review route';
        a.addEventListener('click', () => {
          done.add(current.key);
          remember(null);
        });
      }
    }
    main
      .querySelector('.export-actions')
      .prepend(link('Route in Markdown', new URL('guide/routes/' + path.id + '.md', root)));
    main.querySelector('[data-copy="page"]').textContent = 'Copy complete lesson';
    main.querySelector('.export-actions a[href="index.md"]').textContent = 'Complete lesson in Markdown';
    const related = main.querySelector('.related');
    const own = path.workflows.find((w) => current.include.includes(w.id) || current.optional.includes(w.id));
    related.replaceChildren(
      el('p', 'Try a workflow', 'label'),
      own ? link(own.title, to(own.url)) : link('Workflows for your route', to('skills/')),
    );
  } else if (main.querySelector('.article .sec')) {
    row.children[1].replaceWith(link('Outside this route · Resume', resumeURL));
  }
  // Keep fragment-only links intact for the contents list and in-page tools.
  for (const a of document.querySelectorAll('a[href]')) {
    if (
      a.getAttribute('href').startsWith('#') ||
      !a.href.startsWith(root.href) ||
      !a.pathname.endsWith('/') ||
      new URL(a.href).searchParams.has('reading')
    )
      continue;
    a.href = to(a.href);
  }
  function matches(dest) {
    const [url, id] = dest.split('#');
    return (
      lessons.some((l) => url === l.url && (!id || l.include.includes(id) || l.optional.includes(id))) ||
      path.workflows.some((w) => url === w.url)
    );
  }
  return { current, original, remember, to, matches };
};
