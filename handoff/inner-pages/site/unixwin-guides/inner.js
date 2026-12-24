(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const all = s => [...document.querySelectorAll(s)];
  const root = document.documentElement;
  const query = new URL(location.href).searchParams;
  const get = key => { try { return localStorage.getItem(key) } catch { return null } };
  const save = (key, value) => { try { localStorage.setItem(key, value) } catch {} };
  const preference = (key, stored, options, fallback) =>
    [query.get(key),get(stored)].find(v => options.includes(v)) || fallback;
  let lang = preference('lang', 'unixwin-lang', ['en','zh'], 'en');
  let theme = preference('theme', 'theme', ['dark','light'],
    matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const say = (en,zh) => lang === 'zh' ? zh : en;
  function param(key,value) {
    const next = new URL(location.href);
    if (value) next.searchParams.set(key,value);
    else next.searchParams.delete(key);
    history.replaceState(null,'',next);
  }
  function apply() {
    root.lang = lang === 'zh' ? 'zh-CN' : 'en';
    root.dataset.theme = theme;
    $('#theme').setAttribute('aria-pressed',String(theme === 'dark'));
    for (const el of all('[data-lang]')) el.setAttribute('aria-pressed',String(el.dataset.lang === lang));
    for (const el of all('meta[data-en]')) el.content = el.dataset[lang];
    document.title = $('title').dataset[lang];
    for (const el of all('[data-zh-label]')) {
      el.dataset.enLabel ||= el.getAttribute('aria-label');
      el.setAttribute('aria-label',el.dataset[lang+'Label']);
    }
    for (const el of all('a[href^="/"]')) {
      const target = new URL(el.href);
      if (target.origin !== location.origin) continue;
      for (const [key,value] of [['lang',lang],['theme',theme]]) {
        if (new URL(location.href).searchParams.has(key) || key === 'lang' && lang === 'zh') {
          target.searchParams.set(key,value);
        }
      }
      el.href = target.pathname + target.search + target.hash;
    }
  }
  apply();
  for (const btn of all('[data-lang]')) btn.onclick = () => {
    const anchor = Array.from(document.querySelectorAll('section,details[id],h3[id]'))
      .filter(s => s.getBoundingClientRect().top <= 105).pop();
    const top = anchor?.getBoundingClientRect().top;
    lang = btn.dataset.lang;
    save('unixwin-lang',lang);
    param('lang',lang);
    apply();
    if (anchor) window.scrollBy(0,anchor.getBoundingClientRect().top-top);
  };
  $('#theme').onclick = () => {
    theme = theme === 'light' ? 'dark' : 'light';
    save('theme',theme);
    param('theme',theme);
    apply();
  };
  const menu = $('#menu'), rail = $('#directory');
  const toggle = open => {
    menu.setAttribute('aria-expanded',String(open));
    rail.classList.toggle('open',open);
    if (open) rail.querySelector('a').focus();
  };
  menu.onclick = () => toggle(!rail.classList.contains('open'));
  rail.addEventListener('click',e => { if (e.target.closest('a')) toggle(false) });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && rail.classList.contains('open')) { toggle(false); menu.focus() }
  });
  document.addEventListener('focusin',e => {
    if (rail.classList.contains('open') && !rail.contains(e.target) && !e.target.closest('header')) toggle(false);
  });
  matchMedia('(max-width:860px)').addEventListener('change',() => toggle(false));
  let timer;
  for (const button of all('[data-copy]')) button.onclick = async () => {
    const code = button.closest('.terminal').querySelector('code');
    const target = $('#notice');
    try {
      await navigator.clipboard.writeText(code.textContent);
      target.textContent = say('Copied','已复制');
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const sel = getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      target.textContent = say('Text selected. Copy it manually.','已选中文本，请手动复制');
    }
    clearTimeout(timer);
    timer = setTimeout(() => { target.textContent = '' },2400);
  };
  const panels = all('[data-panel]');
  function selectPanel(value) {
    if (!panels.some(el => el.dataset.panel === value)) return;
    for (const el of panels) el.hidden = el.dataset.panel !== value;
    for (const el of all('[data-show]')) el.setAttribute('aria-pressed',String(el.dataset.show === value));
  }
  for (const button of all('[data-show]')) button.onclick = () => {
    selectPanel(button.dataset.show);
    history.replaceState(null,'','#'+button.dataset.show);
  };
  const entries = all('[data-status]');
  function filter(status) {
    for (const entry of entries) entry.hidden = status !== 'all' && entry.dataset.status !== status;
    for (const btn of all('[data-filter]')) btn.setAttribute('aria-pressed',String(btn.dataset.filter === status));
  }
  for (const btn of all('[data-filter]')) {
    btn.onclick = () => {
      filter(btn.dataset.filter);
      if (entries.some(el => '#'+el.id === location.hash && el.hidden)) history.replaceState(null,'',location.pathname+location.search);
    };
  }
  const list = all('[data-repo]');
  if (list.some(el=>el.dataset.repo===query.get('repo'))) {
    for (const el of list) el.hidden = el.dataset.repo !== query.get('repo');
  }
  const toc = all('.toc a');
  function mark() {
    const active = toc.filter(el => document.getElementById(el.hash.slice(1)).getBoundingClientRect().top <= 140).pop();
    for (const el of toc) {
      if (el === active) el.setAttribute('aria-current','location');
      else el.removeAttribute('aria-current');
    }
  }
  function locate() {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)) } catch { return }
    const el = id && document.getElementById(id);
    if (panels.length) selectPanel(el?.closest?.('[data-panel]')?.dataset.panel || panels[0].dataset.panel);
    if (el) {
      if (el.matches('[data-status]') && el.hidden) filter('all');
      if (el.matches('details')) el.open = true;
      requestAnimationFrame(() => el.scrollIntoView());
    }
    mark();
  }
  window.addEventListener('hashchange',locate);
  window.addEventListener('scroll',mark,{passive:true});
  locate();

  // Only Quickstart requests release metadata. Keep working release-page links on failure.
  const downloads = all('[data-asset]');
  if (!downloads.length) return;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(),6500);
  fetch('https://api.github.com/repos/unixwin/niubash/releases/latest',
    {signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer'})
    .then(response => {
      if (!response.ok) throw new Error('release lookup');
      return response.json();
    }).then(release => {
      const tag = release.tag_name;
      if (release.prerelease || release.draft || !/^v[0-9]+(?:\.[0-9]+){1,3}$/.test(tag)) return;
      for (const anchor of downloads) {
        const name = 'niubash-'+tag+'-'+anchor.dataset.asset;
        const expected = 'https://github.com/unixwin/niubash/releases/download/'+tag+'/'+name;
        const asset = release.assets.find(item => item.name === name && item.browser_download_url === expected);
        if (asset) {
          anchor.href = expected;
          anchor.querySelector('small').hidden = true;
        }
      }
    }).catch(() => {}).finally(() => clearTimeout(timeout));
})();
