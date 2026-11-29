(() => {
  'use strict';
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const groups = $$('.menu-group');
  const filters = $$('.filter');
  const search = $('#menu-search');
  let lang = 'nl';
  let active = 'all';
  try { lang = localStorage.getItem('kratiam-language') === 'en' ? 'en' : 'nl'; } catch (_) {}
  const normalize = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  function updateMenu() {
    const terms = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
    let total = 0;
    for (const group of groups) {
      let visible = 0;
      const allowed = active === 'all' || group.dataset.category === active;
      for (const dish of $$('.dish', group)) {
        const translations = $$('[data-en]', dish).map(el => `${el.dataset.en} ${el.dataset.nl}`).join(' ');
        const haystack = normalize(`${dish.textContent} ${translations} ${group.querySelector('h3').textContent}`);
        dish.hidden = !allowed || !terms.every(term => haystack.includes(term));
        if (!dish.hidden) visible++;
      }
      group.hidden = visible === 0;
      total += visible;
    }
    $('#result-count').textContent = `${total} ${lang === 'nl' ? 'gerechten & dranken' : 'dishes & drinks'}`;
    $('#no-results').hidden = total !== 0;
  }
  function setCategory(category, reset = false) {
    active = category;
    if (reset) search.value = '';
    filters.forEach(btn => {
      const selected = btn.dataset.filter === category;
      btn.classList.toggle('active', selected);
      btn.setAttribute('aria-pressed', String(selected));
    });
    updateMenu();
  }
  function setLanguage(next) {
    lang = next;
    document.documentElement.lang = lang;
    $$('[data-nl][data-en]').forEach(el => {el.textContent = el.dataset[lang];});
    $$('[data-lang]').forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang)));
    search.placeholder = lang === 'nl' ? 'Zoek een gerecht…' : 'Search dishes…';
    document.title = lang === 'nl' ? 'Kratiam Thai | Thais restaurant in Amsterdam' : 'Kratiam Thai | Thai restaurant in Amsterdam';
    try { localStorage.setItem('kratiam-language', lang); } catch (_) {}
    updateMenu();
  }
  filters.forEach(btn => btn.addEventListener('click', () => setCategory(btn.dataset.filter)));
  search.addEventListener('input', updateMenu);
  $$('[data-lang]').forEach(btn => btn.addEventListener('click', () => setLanguage(btn.dataset.lang)));
  $$('[data-show-category]').forEach(link => link.addEventListener('click', () => setCategory(link.dataset.showCategory, true)));
  $$('a[href="#menu"]').forEach(link => link.addEventListener('click', () => setCategory('all', true)));
  const toggle = $('.nav-toggle');
  const nav = $('#main-nav');
  function closeNav() {nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}
  toggle.addEventListener('click', () => {const open = nav.classList.toggle('open');toggle.setAttribute('aria-expanded', String(open));});
  $$('a',nav).forEach(link => link.addEventListener('click',closeNav));
  document.addEventListener('keydown', e => {if(e.key==='Escape')closeNav();});
  // Keep the decorative artwork visible unless an optional source image actually loads.
  $$('[data-optional-photo]').forEach(img => {
    const hero = img.closest('.hero-photo');
    const show = () => {if(img.naturalWidth > 0) {img.hidden=false;if(hero)hero.hidden=false;}};
    img.addEventListener('load',show);
    img.addEventListener('error', () => {img.hidden=true;if(hero)hero.hidden=true;});
    if(img.complete)show();
  });
  $('#year').textContent = new Date().getFullYear();
  setLanguage(lang);
})();
