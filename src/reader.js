// The page in the browser, and the only implementation of how it behaves: the
// reading settings, the header's panels, the deep dives, the contents
// following the reader, and the lifecycle calculator. Plain script, no build step, no
// dependencies, and it starts from the markup the build wrote, so a reader
// with JavaScript turned off still gets the whole course with its default
// settings.

(function () {
  'use strict';

  var STORE_KEY = 'how-frontier-llms-work/reading-settings/v1';
  var reader = document.querySelector('.reader');
  if (!reader) return;
  // The build's own check asks each page whether this ran.
  document.documentElement.setAttribute('data-reader', 'on');

  // The buttons select a precomputed combination in the same order as
  // the fieldsets. With no script, every combination stays readable.
  document.querySelectorAll('.experiment').forEach((figure) => {
    const controls = figure.querySelector('.experiment-controls');
    const outcomes = figure.querySelector('.outcomes');
    const groups = [...controls.querySelectorAll('fieldset')].map((group) => [...group.querySelectorAll('button')]);
    const panels = [...outcomes.children];
    function update() {
      const index = groups.reduce(
        (n, buttons) => n * buttons.length + buttons.findIndex((b) => b.getAttribute('aria-pressed') === 'true'),
        0,
      );
      panels.forEach((panel, i) => {
        panel.hidden = i !== index;
      });
    }
    groups.forEach((buttons) =>
      buttons.forEach((button) =>
        button.addEventListener('click', () => {
          buttons.forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
          update();
          followSoon();
        }),
      ),
    );
    update();
    controls.hidden = false;
    outcomes.setAttribute('aria-live', 'polite');
  });

  // All four frames remain in reading order without script and in print.
  document.querySelectorAll('.figure.shelf').forEach((figure) => {
    const nav = figure.querySelector('.shelf-nav');
    const steps = [...figure.querySelectorAll('.shelf-step')];
    const next = nav.lastElementChild;
    let current = 0;
    function select(index) {
      current = index;
      steps.forEach((step, i) => {
        step.hidden = i !== index;
      });
      nav.firstElementChild.disabled = index === 0;
      next.textContent = steps[index].dataset.action;
    }
    nav.firstElementChild.addEventListener('click', () => {
      if (current === 1) next.focus({ preventScroll: true });
      select(current - 1);
    });
    next.addEventListener('click', () => select((current + 1) % steps.length));
    select(0);
    nav.hidden = false;
    figure.querySelector('.shelf-steps').setAttribute('aria-live', 'polite');
  });

  // Keep the route step shareable and reachable with Back or Forward, including
  // when the reader arrived at the index from a link to an older section.
  const reading = window.startReadingPath(window.readingPaths);
  const routeTitle = document.title;
  function openFragment() {
    const target = document.getElementById(location.hash.slice(1));
    const notes = target?.closest('.guide-notes');
    if (notes && !notes.open) {
      notes.open = true;
      target.scrollIntoView();
    }
    if (document.querySelector('.activity')) {
      const active = target?.matches('.activity');
      document.title = active ? target.querySelector('.title').textContent + ' · ' + routeTitle : routeTitle;
      if (active) target.focus({ preventScroll: true });
      const skip = document.querySelector('.skip-link');
      skip.hash = active ? target.id : 'main';
    }
  }
  openFragment();
  window.addEventListener('hashchange', openFragment);
  document.querySelectorAll('details').forEach((d) => d.addEventListener('toggle', followSoon));

  // Older home links pointed into the full course index.
  if (
    document.querySelector('.home-hero') &&
    /^#(module-|the-modules|four-ideas|what-this-course-is-for|how-each-part-is-laid-out|a-note-on-currency)/.test(
      location.hash,
    )
  ) {
    location.replace('guide/' + location.hash);
  }
  if (location.hash === '#try-a-guided-workflow' && document.getElementById('try-a-guided-workflow')) {
    location.replace('../../skills/');
  }

  // ---- The reading settings. Each is a class on .reader, as the build wrote
  // it, so choosing one swaps that class and nothing else.
  var KEYS = ['theme', 'size', 'spacing', 'measure', 'font'];

  // What the page itself offers for a setting, read from the panel the build
  // wrote, so the options live in one place and this never has to repeat them.
  function optionsFor(key) {
    var out = [];
    var inputs = document.querySelectorAll('input[name="setting-' + key + '"]');
    for (var o = 0; o < inputs.length; o++) out.push(inputs[o].value);
    return out;
  }

  // Saved settings are a reader's, from whatever version of the site wrote
  // them, so they are not to be trusted: a setting that has since been
  // renamed or dropped would otherwise put a class on the page that no
  // stylesheet knows, and the reader would get a page with no theme at all.
  // Anything the panel does not offer is discarded and the default stands.
  function readSaved() {
    var clean = {};
    try {
      var raw = JSON.parse(window.localStorage.getItem(STORE_KEY) || 'null');
      if (!raw || typeof raw !== 'object') return clean;
      for (var k in raw) {
        if (Object.prototype.hasOwnProperty.call(raw, k) && optionsFor(k).indexOf(raw[k]) !== -1) clean[k] = raw[k];
      }
    } catch (e) {
      // Storage is unavailable in a private window; the defaults still work.
    }
    return clean;
  }

  function writeSaved(saved) {
    try {
      if (Object.keys(saved).length) window.localStorage.setItem(STORE_KEY, JSON.stringify(saved));
      else window.localStorage.removeItem(STORE_KEY);
    } catch (e) {
      // As above: the choice still applies to this page.
    }
  }

  // The class a key currently has, which is also what the build wrote, so the
  // defaults never have to be repeated here.
  function classFor(key) {
    var found = null;
    reader.classList.forEach(function (c) {
      if (c.indexOf(key + '-') === 0) found = c;
    });
    return found;
  }

  function apply(key, value) {
    var old = classFor(key);
    if (old) reader.classList.remove(old);
    reader.classList.add(key + '-' + value);
    // Deep dives follow the setting: open means every one open.
    if (key === 'deep') setAllDives(value === 'open');
  }

  function setAllDives(open) {
    var toggles = document.querySelectorAll('.deep-toggle');
    for (var i = 0; i < toggles.length; i++) setDive(toggles[i], open);
    // As in toggleExpanded: the headings have all moved, so the contents have
    // to look again even though the page did not scroll.
    followSoon();
  }

  var saved = readSaved();

  // A phone starts at the smaller text size, since Standard is set for a
  // reader further from the screen. A phone is narrow and touched: the width
  // is the stylesheet's own 40em, and the touch is what tells a phone from a
  // desktop window zoomed to that width, whose reader zoomed in to make the
  // text bigger and would not thank the page for shrinking it. This is where
  // the page starts, not a choice, so it is not saved, and Reset comes back to
  // it; a reader who picks Standard keeps Standard.
  var atStart = {};
  for (var k in saved) atStart[k] = saved[k];
  if (!atStart.size && window.matchMedia && window.matchMedia('(max-width: 40em) and (pointer: coarse)').matches)
    atStart.size = 'smaller';

  for (var i = 0; i < KEYS.length; i++) {
    var key = KEYS[i];
    if (atStart[key]) {
      apply(key, atStart[key]);
      var input = document.querySelector('input[name="setting-' + key + '"][value="' + atStart[key] + '"]');
      if (input) input.checked = true;
    }
  }
  if (saved.deep === 'open') setAllDives(true);

  document.addEventListener('change', function (event) {
    var input = event.target;
    if (!input.name || input.name.indexOf('setting-') !== 0) return;
    var key = input.name.slice('setting-'.length);
    if (key === 'deep') setAllDives(input.value === 'open');
    else apply(key, input.value);
    saved[key] = input.value;
    writeSaved(saved);
    follow();
  });

  var reset = document.querySelector('.settings-reset');
  if (reset)
    reset.addEventListener('click', function () {
      saved = {};
      writeSaved({});
      window.location.reload();
    });

  // ---- The header's panels, and the contents on a phone. Each button says
  // what it controls, so one handler serves them all.
  function toggleExpanded(button) {
    var id = button.getAttribute('aria-controls');
    var panel = id && document.getElementById(id);
    if (!panel) return;
    var open = button.getAttribute('aria-expanded') !== 'true';
    if (open && button.closest('.site-header')) {
      var other = document.querySelector('.site-header [aria-expanded="true"]');
      if (other) toggleExpanded(other);
    }
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) panel.removeAttribute('hidden');
    else panel.setAttribute('hidden', '');
    // Opening a deep dive above the reader pushes every heading below it down
    // without the page scrolling, so nothing would tell the contents to look
    // again and they would go on marking the section the reader has left.
    followSoon();
  }

  var expanders = document.querySelectorAll('[aria-expanded][aria-controls]');
  for (var e = 0; e < expanders.length; e++) {
    (function (button) {
      button.addEventListener('click', function () {
        toggleExpanded(button);
      });
    })(expanders[e]);
  }

  // The settings panel's Close button does what Escape does, and puts the
  // focus back on the button that opened the panel rather than losing it.
  var settingsClose = document.querySelector('.settings-close');
  var settingsOpener = document.querySelector('button[aria-controls="settings-panel"]');
  if (settingsClose && settingsOpener)
    settingsClose.addEventListener('click', function () {
      toggleExpanded(settingsOpener);
      settingsOpener.focus();
    });

  // Escape shuts a panel and puts the focus back on the button that opened it.
  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape' || dialog?.open) return;
    var open =
      document.querySelector('.settings-toggle[aria-expanded="true"]') ||
      Array.from(document.querySelectorAll('.menu-toggle,.toc-toggle')).find(function (toggle) {
        return toggle.offsetWidth && toggle.getAttribute('aria-expanded') === 'true';
      });
    if (!open) return;
    toggleExpanded(open);
    open.focus();
  });

  // ---- Deep dives. The toggle and its body are a pair; the build marked
  // which body each opens.
  function setDive(toggle, open) {
    var id = toggle.getAttribute('aria-controls');
    var body = id && document.getElementById(id);
    if (!body) return;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) body.removeAttribute('hidden');
    else body.setAttribute('hidden', '');
  }

  // ---- The contents follow the reader: the section being read is marked, and
  // the ones passed are dimmed. The rule is also the build's, so that both
  // sites mark the same section: the last heading to have risen past a line
  // 30% of the way down the window, the first before any has, and the last
  // when scrolled to the end.
  var items = [].slice.call(document.querySelectorAll('.toc-list li'));
  var ids = items
    .map(function (li) {
      var link = li.querySelector('a');
      var href = link && link.getAttribute('href');
      return href && href.charAt(0) === '#' ? href.slice(1) : null;
    })
    .filter(Boolean);

  function sectionInView() {
    var view = window.innerHeight;
    var end = document.documentElement.scrollHeight - view;
    if (end <= 0) return 0;
    var index = 0;
    var last = -1;
    for (var i = 0; i < ids.length; i++) {
      var heading = document.getElementById(ids[i]);
      if (!heading || heading.closest('.sec')?.hidden) continue;
      if (last < 0) index = i;
      last = i;
      if (heading.getBoundingClientRect().top <= view * 0.3) index = i;
    }
    return window.scrollY >= end - 2 ? last : index;
  }

  var here = -1;
  function follow() {
    if (!items.length) return;
    var now = sectionInView();
    if (now === here) return;
    here = now;
    for (var i = 0; i < items.length; i++) {
      items[i].classList.toggle('is-past', i < now);
      items[i].classList.toggle('is-current', i === now);
      var link = items[i].querySelector('a');
      if (!link) continue;
      if (i === now) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  var frame = 0;
  function followSoon() {
    if (frame) return;
    frame = window.requestAnimationFrame(function () {
      frame = 0;
      follow();
    });
  }
  window.addEventListener('scroll', followSoon, { passive: true });
  window.addEventListener('resize', followSoon);
  follow();

  // Fetch the edition only on demand. Section boundaries are checked at build time.
  var exportsPanel = document.querySelector('.exports');
  exportsPanel.addEventListener('toggle', followSoon);
  var canonical = document.querySelector('link[rel=canonical]').href;
  var schema = JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent)['@graph'];
  var work =
    schema.find(function (entry) {
      return entry.author;
    }) || schema[0];
  var citation = [
    work.author?.name,
    document.title,
    work.datePublished || (work.lastReviewed && 'Checked ' + work.lastReviewed),
    canonical,
  ]
    .filter(Boolean)
    .join(' · ');
  var sections = Array.from(document.querySelectorAll('.sec-title'));
  const routeId = new URLSearchParams(location.search).get('route');
  document.querySelectorAll('.route-progress').forEach((panel) => {
    panel.hidden = panel.dataset.route !== routeId;
  });
  // Keep headings in the reading order without resetting exercises or open deep dives.
  const skim = document.querySelector('.skim');
  if (skim) {
    const filter = document.querySelector('#find-section');
    const finder = filter.parentElement;
    finder.hidden = false;
    const articles = sections.map((h) => h.closest('.sec'));
    const searchable = articles.map((s) =>
      Array.from(s.children)
        .filter((el) => !el.matches('.route-progress,.section-actions'))
        .map((el) => el.textContent)
        .join(' ')
        .toLowerCase()
        .replace(/\s+/g, ' '),
    );
    filter.addEventListener('input', () => {
      const words = filter.value.toLowerCase().trim().split(/\s+/);
      let count = 0;
      items.forEach((item, i) => {
        item.hidden = item.classList.contains('excluded') || !words.every((word) => searchable[i].includes(word));
        if (!item.hidden) count++;
      });
      finder.querySelector('[role=status]').textContent = filter.value.trim()
        ? count
          ? count + ' of ' + articles.filter((s) => !s.hidden).length + ' sections'
          : 'No sections found. Try a shorter phrase.'
        : '';
    });
    filter.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' && !event.isComposing)
        items
          .find((item) => !item.hidden)
          ?.querySelector('a')
          .click();
      if (event.key === 'Escape' && filter.value) event.stopPropagation();
    });
    const buttons = articles.map((s, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'btn-line read-section';
      button.hidden = true;
      button.setAttribute('aria-label', 'Read section — ' + items[i].querySelector('.toc-text').dataset.bold);
      button.textContent = 'Read section';
      if (!s.classList.contains('sec-numbered')) {
        button.textContent = items[i].querySelector('.toc-text').dataset.bold;
        button.removeAttribute('aria-label');
      }
      const close = document.createElement('button');
      close.type = 'button';
      close.className = 'btn-line return-to-skim';
      close.textContent = 'Back to Quick read';
      close.addEventListener('click', () => {
        showSection(s, false);
        button.focus({ preventScroll: true });
        sections[i].scrollIntoView();
      });
      s.querySelector('.section-actions').prepend(close);
      (s.querySelector('.takeaway') || sections[i]).after(button);
      const figure = s.querySelector('figure[id^="try-"]');
      if (figure) {
        const example = document.createElement('a');
        example.href = '#' + figure.id;
        example.className = 'try-example';
        example.textContent = 'Try the example';
        example.setAttribute('aria-label', 'Try the example — ' + items[i].querySelector('.toc-text').dataset.bold);
        button.after(example);
      }
      button.addEventListener('click', () => {
        if (selection && !complete) reading.remember(sections[i].id);
        showSection(s, true);
        sections[i].focus({ preventScroll: true });
        sections[i].scrollIntoView();
      });
      sections[i].tabIndex = -1;
      return button;
    });
    const selection = reading?.current;
    let complete = false;
    const isOptional = (s) => !complete && selection?.optional.includes(s.querySelector('.sec-title').id);
    function tailor() {
      if (!selection) return;
      articles.forEach((s, i) => {
        s.querySelector('.path-note')?.remove();
        const optional = isOptional(s);
        const excluded = !complete && !optional && !selection.include.includes(sections[i].id);
        s.hidden = excluded;
        items[i].classList.toggle('excluded', excluded);
        items[i].classList.toggle('optional', optional);
        s.classList.toggle('optional', optional);
      });
      // The reset form belongs with the last checklist item still in the route.
      const reset = document.getElementById('task-list');
      if (reset)
        articles
          .findLast((s) => !s.hidden && s.querySelector('.task'))
          ?.querySelector('.section-actions')
          .before(reset);
      filter.dispatchEvent(new Event('input'));
      here = -1;
      followSoon();
    }
    if (selection) {
      const toggle = document.createElement('button');
      toggle.className = 'btn-line complete-lesson';
      toggle.type = 'button';
      toggle.textContent = 'Show complete lesson';
      const intro = document.querySelector('.lesson-summary');
      const label = document.querySelector('.eyebrow');
      const selectedLabel = label.textContent;
      toggle.addEventListener('click', () => {
        complete = !complete;
        intro.textContent = complete ? reading.original.summary : selection.focus;
        label.textContent = complete ? reading.original.label : selectedLabel;
        toggle.textContent = complete ? 'Return to selected sections' : 'Show complete lesson';
        tailor();
        setOverview(false);
      });
      skim.after(toggle);
      finder.querySelector('label').textContent = 'Find a visible section';
      tailor();
    }
    function showSection(section, open) {
      section.classList.toggle('condensed', !open);
      buttons[articles.indexOf(section)].hidden = open;
      followSoon();
    }
    skim.hidden = false;
    function setOverview(quick) {
      document.querySelector('.article').classList.toggle('skimming', quick);
      skim.textContent = quick
        ? selection && !complete
          ? 'Expand selected sections'
          : 'Show full lesson'
        : 'Quick read';
      skim.title = skim.textContent;
      articles.forEach((s, i) => {
        showSection(s, !quick && !isOptional(s));
        if (isOptional(s))
          buttons[i].textContent =
            'Optional · ' +
            (s.classList.contains('sec-numbered') ? 'Read section' : items[i].querySelector('.toc-text').dataset.bold);
        else if (s.classList.contains('sec-numbered')) buttons[i].textContent = 'Read section';
        else buttons[i].textContent = items[i].querySelector('.toc-text').dataset.bold;
      });
    }
    skim.addEventListener('click', () =>
      setOverview(!document.querySelector('.article').classList.contains('skimming')),
    );
    // Open the full reading by default. Route-only optional sections stay folded unless linked.
    setOverview(false);
    const initial = document.getElementById(location.hash.slice(1));
    if (initial?.closest('.sec')) revealPassage(initial);
    function revealPassage(target) {
      const s = target?.closest('.sec');
      if (s?.hidden) {
        s.hidden = false;
        const item = items[articles.indexOf(s)];
        item.classList.remove('excluded');
        item.hidden = false;
        if (!s.querySelector('.path-note')) {
          const note = document.createElement('p');
          note.className = 'path-note';
          note.textContent = 'This link opens a section outside your route. Your reading order is unchanged.';
          s.querySelector('.sec-title').after(note);
        }
      }
      if (s && selection && !complete && !s.querySelector('.path-note'))
        reading.remember(s.querySelector('.sec-title').id);
      if (s?.classList.contains('condensed')) showSection(s, true);
      const myth = target?.closest('.myth');
      if (myth) myth.querySelector('details').open = true;
      if (target?.id === 'toc-title') {
        const toggle = target.querySelector('button');
        if (toggle.offsetWidth && toggle.getAttribute('aria-expanded') === 'false') toggleExpanded(toggle);
        filter.focus({ preventScroll: true });
      }
    }
    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[href]');
      if (
        !link?.hash ||
        link.pathname !== location.pathname ||
        link.origin !== location.origin ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey
      )
        return;
      revealPassage(document.getElementById(link.hash.slice(1)));
    });
    window.addEventListener('hashchange', () => {
      const target = document.getElementById(location.hash.slice(1));
      if (target?.closest('.condensed,.myth,.sec[hidden]')) {
        revealPassage(target);
        target.scrollIntoView();
      }
    });
  }
  var edition;
  async function copyText(button) {
    if (button.dataset.copy === 'prompt') return button.closest('.practice').querySelector('blockquote').textContent;
    if (button.dataset.copy === 'skill') return button.closest('.skill-panel').querySelector('.skill-text').textContent;
    if (button.dataset.copy === 'citation') return citation;
    if (!edition) {
      var response = await fetch('index.md');
      if (!response.ok) throw new Error('Edition unavailable');
      edition = await response.text();
    }
    if (button.dataset.copy === 'page') return edition;
    var heading = button.closest('section').querySelector('.sec-title');
    var pieces = edition.split(/^## (?=\[)/m);
    if (pieces.length !== sections.length + 1) throw new Error('Mismatched edition');
    var piece = pieces[sections.indexOf(heading) + 1];
    if (!piece?.split('\n')[0].endsWith('](' + canonical + '#' + heading.id + ')')) throw new Error('Section changed');
    var sources = document.querySelector('.sec-sources .sec-title');
    var reference = sources && sources !== heading ? '\n\n[Lesson sources](' + canonical + '#' + sources.id + ')' : '';
    return citation + '#' + heading.id + '\n\n## ' + piece.trim() + reference;
  }
  if (navigator.clipboard?.writeText) {
    document.querySelectorAll('[data-copy]').forEach(function (button) {
      var container = button.closest('.copy-section,.exports,.skill-copy,.prompt-copy');
      container.hidden = false;
      button.hidden = false;
      var status = container.querySelector('[role=status]');
      button.addEventListener('click', async function () {
        status.textContent = '';
        try {
          // Safari needs the clipboard request during the original click.
          if (window.ClipboardItem && navigator.clipboard.write) {
            var data = copyText(button).then(function (text) {
              return new Blob([text], { type: 'text/plain' });
            });
            await navigator.clipboard.write([new ClipboardItem({ 'text/plain': data })]);
          } else await navigator.clipboard.writeText(await copyText(button));
          status.textContent = 'Copied';
        } catch {
          status.textContent = 'Could not copy. Select the text manually or open View Markdown.';
        }
      });
    });
  }

  // Native disclosures keep the examples readable without script or clipboard access.
  document.querySelectorAll('.assignment').forEach(function (example) {
    example.addEventListener('toggle', followSoon);
    if (!navigator.clipboard || !navigator.clipboard.writeText) return;
    var button = example.querySelector('button');
    var status = example.querySelector('[role="status"]');
    button.hidden = false;
    button.addEventListener('click', async function () {
      status.textContent = '';
      try {
        var paragraphs = Array.from(example.querySelectorAll('.brief p'), function (p) {
          return p.textContent;
        });
        await navigator.clipboard.writeText(paragraphs.join('\n\n'));
        status.textContent = 'Copied';
      } catch {
        status.textContent = 'Select the brief and copy it manually.';
      }
    });
    example.addEventListener('toggle', function () {
      status.textContent = '';
    });
  });

  var workflowSearch = document.querySelector('.workflow-search');
  if (workflowSearch) {
    var query = workflowSearch.querySelector('input');
    var category = 'All';
    var tabs = workflowSearch.querySelectorAll('button');
    function filterWorkflows() {
      var words = query.value.trim().toLowerCase().split(/\s+/);
      var total = 0;
      tabs.forEach(function (tab) {
        tab.setAttribute('aria-pressed', String(tab.textContent === category));
      });
      document.querySelectorAll('.workflow-section').forEach(function (group) {
        var count = 0;
        group.querySelectorAll('.workflow').forEach(function (item) {
          var text = (group.dataset.category + ' ' + item.textContent).toLowerCase();
          item.hidden =
            (category !== 'All' && category !== group.dataset.category) ||
            !words.every(function (word) {
              return text.includes(word);
            });
          if (!item.hidden) count++;
        });
        total += count;
        group.hidden = !count;
      });
      workflowSearch.querySelector('[role=status]').textContent = total
        ? total + (total === 1 ? ' result' : ' results')
        : 'No matches. Try another word or category.';
    }
    workflowSearch.hidden = false;
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        category = tab.textContent;
        filterWorkflows();
      });
    });
    query.addEventListener('input', filterWorkflows);
    workflowSearch.addEventListener('submit', function (event) {
      event.preventDefault();
    });
    filterWorkflows();
  }

  // ---- The model directory's search and filters. The table is whole in the
  // HTML, so this only hides rows: a reader without JavaScript still has every
  // model, and a reader with it gets a way through them. The count is a live
  // region, because hiding rows is silent otherwise.
  var filterForm = document.getElementById('model-filters');
  if (filterForm) {
    // Each model's details are open in the markup, so a reader without this
    // script gets them all. With it they start shut and the row's own button
    // opens one. Shut is its own attribute rather than `hidden`, which the
    // filters use, so a model hidden by a filter comes back as it was.
    var toggles = [].slice.call(document.querySelectorAll('.model-toggle'));
    toggles.forEach(function (button) {
      var area = document.getElementById(button.getAttribute('aria-controls'));
      if (!area) return;
      area.setAttribute('data-shut', '');
      button.setAttribute('aria-expanded', 'false');
      button.addEventListener('click', function () {
        var shut = area.hasAttribute('data-shut');
        if (shut) area.removeAttribute('data-shut');
        else area.setAttribute('data-shut', '');
        button.setAttribute('aria-expanded', shut ? 'true' : 'false');
      });
    });
    // The stylesheet keeps every panel shut until this says each has its own
    // answer, so that none is laid out only to be put away.
    var modelTable = document.querySelector('table.models');
    if (modelTable) modelTable.setAttribute('data-ready', '');

    // The filters are open in the markup so that they are there without this
    // script, and start folded with it, so what a reader meets is the table.
    var panel = filterForm.closest('details.filter-panel');
    if (panel) panel.open = false;
    var modelRows = [].slice.call(document.querySelectorAll('.model-row'));
    var count = document.querySelector('.model-count');
    var none = document.querySelector('.model-none');
    var total = Number(count.getAttribute('data-total'));
    var search = document.getElementById('model-search');

    var ticked = function (name) {
      var on = [];
      var boxes = filterForm.querySelectorAll('input[name="' + name + '"]:checked');
      for (var i = 0; i < boxes.length; i++) on.push(boxes[i].value);
      return on;
    };

    var sift = function () {
      var words = (search.value || '').trim().toLowerCase();
      var kinds = ticked('access');
      var does = ticked('does');
      var providers = ticked('provider');
      var states = ticked('status');
      var shown = 0;
      year = picked('year') === 'all' ? '' : picked('year');
      for (var i = 0; i < modelRows.length; i++) {
        var row = modelRows[i];
        var name = row.getAttribute('data-name');
        var provider = row.getAttribute('data-provider');
        var can = row.getAttribute('data-does').split(' ');
        var slug = provider.replace(/[^a-z0-9]+/g, '-');
        var ok =
          (!words || name.indexOf(words) !== -1 || provider.indexOf(words) !== -1) &&
          (!kinds.length || kinds.indexOf(row.getAttribute('data-access')) !== -1) &&
          (!providers.length || providers.indexOf(slug) !== -1) &&
          (!states.length || states.indexOf(row.getAttribute('data-status')) !== -1) &&
          (!year || row.getAttribute('data-released').indexOf(year) === 0);
        // Every capability ticked has to be present, not just one of them:
        // asking for chat and vision means a model that does both.
        for (var d = 0; ok && d < does.length; d++) if (can.indexOf(does[d]) === -1) ok = false;
        row.hidden = !ok;
        // The details sit in a row of their own beneath, which has to go with
        // it or a hidden model leaves its panel behind.
        var extra = row.nextElementSibling;
        if (extra && extra.className.indexOf('model-extra') !== -1) extra.hidden = !ok;
        if (ok) shown++;
      }
      count.textContent =
        shown === total ? 'Showing all ' + total + ' models.' : 'Showing ' + shown + ' of ' + total + ' models.';
      none.hidden = shown !== 0;
      // One ability alone has pictures and words of its own. With none, or
      // with several at once, the pictures are the ones of every model.
      ability = does.length === 1 ? does[0] : 'all';
      abilities.forEach(function (choice) {
        choice.checked = does.length < 2 && choice.value === ability;
      });
      show(view ? view.getAttribute('data-view') : 'size');
    };

    // ---- The timeline: the same models drawn against time, in three views,
    // with the list as a fourth. The build draws the pictures the page opens
    // with, and window.TIMELINE, the same code, draws the rest as they are
    // asked for: one ability, one year, or another scale. It is given what the
    // list says, so the page holds no second copy of the data, and a mark says
    // which model it is by its place in that list.
    var models = modelRows.map(function (row, i) {
      return {
        i: i,
        name: row.querySelector('.model-name-text').textContent,
        provider: row.querySelector('.model-provider').lastChild.textContent,
        released: row.getAttribute('data-released'),
        count: Number(row.getAttribute('data-count')) || null,
        hosted: row.getAttribute('data-access') === 'hosted',
        does: row.getAttribute('data-does').split(' '),
        flagship: row.hasAttribute('data-flagship'),
      };
    });
    // What each view shows now. The picture by ability is not one of them: its
    // names lead somewhere once there is a script, so it is drawn again.
    var drawn = { size: 'all  tenfold', lab: 'all  ' };
    var views = [].slice.call(document.querySelectorAll('.model-view'));
    var picker = document.querySelector('.view-picker');
    var readout = document.querySelector('.tl-readout');
    var slider = document.getElementById('tl-slider');
    var open = document.querySelector('.tl-open');
    var hint = [readout.querySelector('.tl-model').textContent, readout.querySelector('.tl-facts').textContent];
    var marks = [];
    var abilityPicker = document.querySelector('.ability-picker');
    var abilities = [].slice.call(abilityPicker.querySelectorAll('input'));
    var yearPicker = document.querySelector('.year-picker');
    var scalePicker = document.querySelector('.scale-picker');
    var pictures = document.querySelector('.tl-views');
    var year = '';
    var ability = 'all';
    var view = null;
    var walk = [];
    var chosen = null;
    // A click holds a model still, so that the pointer can cross other marks
    // on its way to the button that opens it.
    var held = false;

    // The value of a row of buttons, and pressing one of them.
    var picked = function (name) {
      var on = document.querySelector('input[name="' + name + '"]:checked');
      return on ? on.value : 'all';
    };
    var press = function (name, value) {
      [].slice.call(document.querySelectorAll('input[name="' + name + '"]')).forEach(function (choice) {
        choice.checked = choice.value === value;
      });
    };

    var cellText = function (row, name) {
      var cell = row.querySelector(name).cloneNode(true);
      var label = cell.querySelector('.cell-label');
      if (label) label.remove();
      return cell.textContent.trim();
    };

    var tell = function (m) {
      if (m === chosen) return;
      if (chosen > -1 && chosen !== null && marks[chosen])
        marks[chosen].forEach(function (mark) {
          mark.classList.remove('is-on');
        });
      chosen = m;
      var name = hint[0];
      var facts = hint[1];
      if (m !== -1) {
        var row = modelRows[m];
        name = row.querySelector('.model-name-text').textContent;
        var size = cellText(row, '.model-size');
        facts = [
          cellText(row, '.model-provider'),
          cellText(row, '.model-released'),
          size === 'Not published' ? 'size not published' : size,
          cellText(row, '.model-access').toLowerCase(),
        ].join(' · ');
        marks[m].forEach(function (mark) {
          mark.classList.add('is-on');
        });
        slider.value = walk.indexOf(m) + 1;
        slider.setAttribute('aria-valuetext', name + ', ' + facts.split(' · ').join(', '));
      } else {
        held = false;
        slider.value = slider.max;
        slider.setAttribute('aria-valuetext', 'No model chosen');
      }
      readout.querySelector('.tl-model').textContent = name;
      readout.querySelector('.tl-facts').textContent = facts;
      open.hidden = m === -1;
      readout.classList.toggle('is-live', m !== -1);
    };

    // What the slider walks through: every model that the filters allow and
    // this view draws, oldest first. The list runs newest first, so it is
    // read from the end.
    var retell = function () {
      walk = [];
      marks = modelRows.map(function () {
        return [];
      });
      [].slice.call(view.querySelectorAll('.tl-plot [data-m]')).forEach(function (mark) {
        var m = Number(mark.getAttribute('data-m'));
        marks[m].push(mark);
        mark.classList.toggle('is-out', modelRows[m].hidden);
        mark.classList.toggle('is-on', m === chosen && !modelRows[m].hidden);
      });
      for (var i = modelRows.length - 1; i >= 0; i--) if (!modelRows[i].hidden && marks[i].length) walk.push(i);
      // A lab with nothing left to show gives up its row.
      [].slice.call(view.querySelectorAll(':is(.tl-labs, .tl-own) .tl-lane')).forEach(function (lane) {
        lane.hidden = !lane.querySelector('[data-m]:not(.is-out)');
      });
      slider.max = Math.max(1, walk.length);
      slider.disabled = !walk.length;
      if (walk.indexOf(chosen) === -1) tell(-1);
      else slider.value = walk.indexOf(chosen) + 1;
    };

    var show = function (key) {
      views.forEach(function (section) {
        section.hidden = section.getAttribute('data-view') !== key;
        if (!section.hidden) view = section;
      });
      press('view', key);
      scalePicker.hidden = key !== 'size';
      readout.hidden = key === 'list';
      var scale = key === 'size' ? picked('scale') : '';
      var wanted = [ability, year, scale].join(' ');
      if (key !== 'list' && drawn[key] !== wanted) {
        view.innerHTML = window.TIMELINE.picture(models, {
          view: key,
          ability: ability,
          year: Number(year) || null,
          scale: scale,
          live: true,
        });
        drawn[key] = wanted;
      }
      retell();
    };

    // Choosing an ability ticks it alone in the filters, which do the rest.
    var choose = function (key) {
      var boxes = filterForm.querySelectorAll('input[name="does"]');
      for (var i = 0; i < boxes.length; i++) boxes[i].checked = boxes[i].value === key;
      sift();
    };

    // The address says what is being looked at, so that it can be shared:
    // #by-size-images-2025-even. What is not chosen is left out of it.
    var SCALES = ['tenfold', 'even', 'middle'];
    var sayWhere = function () {
      var scale = view.id === 'by-size' ? picked('scale') : SCALES[0];
      var parts = [view.id, ability === 'all' ? '' : ability, year, scale === SCALES[0] ? '' : scale];
      history.replaceState(null, '', '#' + parts.filter(Boolean).join('-'));
    };

    // An address can name a view and what it shows, or a model in the list, as
    // search and the rest of the guide do.
    var goToHash = function () {
      var id = decodeURIComponent(location.hash.slice(1));
      var row = id && document.getElementById(id);
      if (row && row.matches('.model-row')) {
        if (row.hidden) {
          filterForm.reset();
          sift();
        }
        show('list');
        row.scrollIntoView();
        return true;
      }
      var parts = id.split('-');
      var section = parts.shift() === 'by' && document.getElementById('by-' + parts.shift());
      if (!section) return false;
      var asked = { does: 'all', year: 'all', scale: SCALES[0] };
      for (var i = 0; i < parts.length; i++) {
        var name = SCALES.indexOf(parts[i]) !== -1 ? 'scale' : /^\d+$/.test(parts[i]) ? 'year' : 'does';
        var known = document.querySelector('input[name="' + name + '"][value="' + CSS.escape(parts[i]) + '"]');
        if (!known) return false;
        asked[name] = parts[i];
      }
      press('year', asked.year);
      press('scale', asked.scale);
      choose(asked.does);
      show(section.getAttribute('data-view'));
      section.scrollIntoView();
      return true;
    };

    picker.hidden = false;
    picker.addEventListener('change', function (event) {
      show(event.target.value);
      sayWhere();
    });
    abilityPicker.hidden = false;
    abilityPicker.addEventListener('change', function (event) {
      choose(event.target.value);
      sayWhere();
    });
    yearPicker.hidden = false;
    yearPicker.addEventListener('change', function () {
      sift();
      sayWhere();
    });
    scalePicker.addEventListener('change', function () {
      show(view.getAttribute('data-view'));
      sayWhere();
    });
    // Going somewhere by a link in a picture takes away the link, so the focus
    // moves to the heading of what it led to, and is not lost.
    window.addEventListener('hashchange', function () {
      if (goToHash() && view.getAttribute('data-view') !== 'list')
        view.querySelector('.tl-heading').focus({ preventScroll: true });
    });

    // Reaching the slider by keyboard names the model it rests on, or the
    // first press of an arrow would pass over that one unread.
    slider.addEventListener('focus', function () {
      if (chosen === -1 && walk.length) tell(walk[slider.value - 1]);
    });
    slider.addEventListener('input', function () {
      held = false;
      if (walk.length) tell(walk[slider.value - 1]);
    });

    // The mark nearest the pointer, so that nobody has to land on one a few
    // pixels wide.
    var nearest = function (event, reach) {
      var best = -1;
      var least = reach * reach;
      var plot = event.target.closest('.tl-plot');
      if (!plot) return best;
      var all = plot.querySelectorAll('i:not(.is-out)');
      for (var i = 0; i < all.length; i++) {
        var box = all[i].getBoundingClientRect();
        var x = Math.max(box.left - event.clientX, 0, event.clientX - box.right);
        var y = Math.max(box.top - event.clientY, 0, event.clientY - box.bottom);
        var away = x * x + y * y;
        if (away < least) {
          least = away;
          best = Number(all[i].getAttribute('data-m'));
        }
      }
      return best;
    };
    pictures.addEventListener('pointermove', function (event) {
      if (held || event.pointerType !== 'mouse') return;
      var m = nearest(event, 24);
      if (m !== -1) tell(m);
    });
    pictures.addEventListener('click', function (event) {
      if (!event.target.closest('.tl-plot')) return;
      var m = nearest(event, 40);
      if (m === -1) return tell(-1);
      held = !(held && m === chosen);
      tell(m);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !readout.hidden) tell(-1);
    });

    // From a mark to everything known about it.
    open.addEventListener('click', function () {
      var row = modelRows[chosen];
      var button = row.querySelector('.model-toggle');
      show('list');
      history.replaceState(null, '', '#' + row.id);
      if (button.getAttribute('aria-expanded') !== 'true') button.click();
      row.scrollIntoView();
      button.focus({ preventScroll: true });
    });

    if (!goToHash()) show('size');

    // The filters change what an address in use should say.
    var resift = function () {
      sift();
      if (/^#by-/.test(location.hash)) sayWhere();
    };
    filterForm.addEventListener('input', resift);
    filterForm.addEventListener('change', resift);
    // A reset empties the fields after this event, so the sift waits a tick.
    filterForm.addEventListener('reset', function () {
      window.setTimeout(resift, 0);
    });
    // The form does nothing on its own; filtering happens as you type.
    filterForm.addEventListener('submit', function (event) {
      event.preventDefault();
    });
  }

  // Search is local. Load the index only when the reader opens the dialog.
  const dialog = document.querySelector('.site-search');
  if (dialog && dialog.showModal) {
    const opener = document.querySelector('.search-toggle');
    const root = document.querySelector('.wordmark').href;
    const input = dialog.querySelector('input');
    const scope = dialog.querySelector('select');
    const results = dialog.querySelector('.search-results');
    const status = dialog.querySelector('[role=status]');
    const prefer = document.createElement('input');
    if (reading) {
      const label = document.createElement('label');
      label.className = 'path-search';
      prefer.type = 'checkbox';
      prefer.checked = true;
      label.append(prefer, 'Show route matches first');
      dialog.querySelector('.search-fields').after(label);
      prefer.addEventListener('change', showResults);
    }
    let entries;
    let loading = false;

    function normalise(text) {
      return text
        .toLowerCase()
        .normalize('NFD')
        .replace(/\p{M}/gu, '')
        .replace(/[^\p{L}\p{N}]+/gu, ' ')
        .trim();
    }

    function rank(entry, phrase, words) {
      const { heading, label, body } = entry;
      let score = heading === phrase ? 100 : heading.includes(phrase) ? 40 : body.includes(phrase) ? 8 : 0;
      for (const word of words) {
        if (heading.includes(word)) score += 12;
        else if (label.includes(word)) score += 4;
        else if (!body.includes(word)) return 0;
      }
      return score + (entry.type === 'Lesson' ? 3 : 1);
    }

    function showResults() {
      if (!entries) return;
      const phrase = normalise(input.value);
      results.replaceChildren();
      if (!phrase) {
        status.textContent = 'Search lessons, workflows, models and resources.';
        return;
      }
      const words = phrase.split(' ').map((w) => (w.length > 4 ? w.replace(/(?<!s)s$/, '') : w));
      const matches = [];
      for (const entry of entries) {
        if (scope.value && scope.value !== entry.group) continue;
        const score = rank(entry, phrase, words);
        if (score) matches.push({ entry, score });
      }
      matches.sort((a, b) => (prefer.checked && Number(b.entry.inPath) - Number(a.entry.inPath)) || b.score - a.score);
      const total = matches.length;
      status.textContent = total
        ? total + (total === 1 ? ' result' : ' results')
        : 'No matches. Try fewer words or another result type.';
      let offset = 0;
      function more() {
        const previous = offset;
        const batch = matches.slice(offset, offset + 12);
        for (const { entry } of batch) {
          const link = document.createElement('a');
          link.href = reading ? reading.to(entry.url) : new URL(entry.url, root);
          const label = document.createElement('span');
          label.className = 'label';
          label.textContent = [entry.inPath ? 'On your route' : '', entry.type, entry.context]
            .filter(Boolean)
            .join(' · ');
          const title = document.createElement('strong');
          title.textContent = entry.title;
          const excerpt = document.createElement('span');
          const hit = entry.text.toLowerCase().indexOf(words[0]);
          const start = hit > 45 ? entry.text.lastIndexOf(' ', hit - 45) + 1 : 0;
          const end = entry.text.length > start + 155 ? entry.text.lastIndexOf(' ', start + 155) : entry.text.length;
          const stop = end > start ? end : start + 155;
          excerpt.textContent =
            (start ? '…' : '') + entry.text.slice(start, stop) + (entry.text.length > stop ? '…' : '');
          link.append(label, title, excerpt);
          results.append(link);
          if (previous && offset === previous) link.focus();
          offset++;
        }
        if (offset < total) {
          const button = document.createElement('button');
          button.className = 'btn-line';
          button.textContent = 'Show more results';
          button.onclick = () => {
            button.remove();
            more();
          };
          results.append(button);
        }
      }
      more();
    }

    async function openSearch() {
      if (!dialog.open) dialog.showModal();
      input.focus();
      input.select();
      if (entries || loading) return;
      loading = true;
      status.textContent = 'Loading search…';
      try {
        const response = await fetch(new URL('search.json', root));
        if (!response.ok) throw Error('Search unavailable');
        const groups = { Workflow: 'Workflows', Skill: 'Workflows', Model: 'Models', Resource: 'Resources' };
        entries = (await response.json()).map((entry) => ({
          ...entry,
          inPath: reading?.matches(entry.url),
          group: groups[entry.type] || 'Guide',
          heading: normalise(entry.title),
          label: normalise(entry.type + ' ' + entry.context),
          body: normalise(entry.text),
        }));
      } catch {
        status.textContent = 'Search could not load. Check your connection and reopen search to retry.';
      } finally {
        loading = false;
      }
      showResults();
    }

    dialog.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || event.isComposing) return;
      event.preventDefault();
      event.stopPropagation();
      dialog.close();
    });
    opener.hidden = false;
    opener.addEventListener('click', openSearch);
    dialog.querySelector('.search-close').onclick = () => dialog.close();
    input.addEventListener('input', showResults);
    scope.addEventListener('change', showResults);
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' && !event.isComposing) results.querySelector('a')?.click();
    });
    results.addEventListener('click', (event) => {
      const link = event.target.closest('a');
      if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
      dialog.close();
      // A same-page fragment keeps the current directory filters in place.
      if (link.pathname !== location.pathname || !link.hash) return;
      const target = document.getElementById(link.hash.slice(1));
      if (target?.hidden && target.matches('.workflow')) {
        query.value = '';
        workflowSearch.querySelector('button').click();
      }
      if (target?.matches('.model-row')) {
        if (target.hidden) {
          filterForm.reset();
          sift();
        }
        show('list');
      }
    });
    document.addEventListener('keydown', (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        openSearch();
      }
    });
  }

  // ---- The lifecycle calculator. Its arithmetic is written in below the
  // build, from calculator.mjs, so the page and this work from one rule.
  var calc = document.querySelector('.calc');
  if (calc && window.CALC_RULE) {
    var rows = [].slice.call(calc.querySelectorAll('.calc-row'));
    var unit = calc.getAttribute('data-unit') || 'days';
    var starting = rows.map(function (row) {
      return Number(row.querySelector('.calc-days').value);
    });

    var draw = function () {
      var stages = rows.map(function (row) {
        return {
          days: window.CALC_RULE.cleanDays(row.querySelector('.calc-days').value),
          saved: window.CALC_RULE.cleanSaving(row.querySelector('.calc-saved').value),
        };
      });
      var d = window.CALC_RULE.delivery(stages);
      var longest = Math.max.apply(
        null,
        [1].concat(
          d.rows.map(function (r) {
            return r.days;
          }),
        ),
      );
      d.rows.forEach(function (r, i) {
        var row = rows[i];
        row.querySelector('.calc-pct').textContent = r.saved + '%';
        row
          .querySelector('.calc-saved')
          .setAttribute('aria-valuetext', r.saved + '% of ' + r.days + ' ' + unit + ' saved');
        row.querySelector('.calc-after-n span').textContent = r.after + ' ' + unit;
        row.querySelector('.calc-bar-now').style.width = Math.round((r.days / longest) * 1000) / 10 + '%';
        row.querySelector('.calc-bar-after').style.width = Math.round((r.after / longest) * 1000) / 10 + '%';
      });
      var any = d.rows.some(function (r) {
        return r.saved > 0;
      });
      var helped = d.rows.filter(function (r) {
        return r.saved > 0;
      }).length;
      var faster =
        d.faster === null
          ? d.before > 0 && any
            ? 'takes no time at all'
            : 'is unchanged'
          : d.faster === 0
            ? any
              ? 'is less than 1% faster'
              : 'is unchanged'
            : 'is ' + d.faster + '% faster';
      var note = !any
        ? 'Move a slider, or try an example, to see what a saving in one stage does to the whole.'
        : helped === 1
          ? 'One stage of ' +
            d.rows.length +
            ' is faster. The other ' +
            (d.rows.length - 1) +
            ' take as long as they did, so they set the pace.'
          : helped === d.rows.length
            ? 'Every stage is faster, so the whole line moves.'
            : helped + ' stages of ' + d.rows.length + ' are faster. The rest take as long as they did.';
      var totals = calc.querySelectorAll('.calc-total strong');
      totals[0].textContent = d.before + ' ' + unit;
      totals[1].textContent = d.after + ' ' + unit;
      totals[2].textContent = faster;
      calc.querySelector('.calc-note').textContent = note;
    };

    calc.addEventListener('input', draw);
    calc.addEventListener('change', draw);

    var presets = [].slice.call(calc.querySelectorAll('.calc-preset:not(.calc-reset)'));
    presets.forEach(function (button) {
      button.addEventListener('click', function () {
        var saving = (button.getAttribute('data-saved') || '').split(',').map(Number);
        rows.forEach(function (row, i) {
          row.querySelector('.calc-saved').value = saving[i];
        });
        draw();
      });
    });
    var startAgain = calc.querySelector('.calc-reset');
    if (startAgain)
      startAgain.addEventListener('click', function () {
        rows.forEach(function (row, i) {
          row.querySelector('.calc-days').value = starting[i];
          row.querySelector('.calc-saved').value = 0;
        });
        draw();
      });
    draw();
  }
})();
