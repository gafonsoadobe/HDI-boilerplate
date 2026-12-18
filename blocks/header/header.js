import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * HDI Seguros chrome (source header.css / nav.css / main.js), template-slotted:
 * - section 1: logo link, "Menu" and "Fechar" labels
 * - section 2: accessibility bar — social list, "Contraste:", "Tamanho do texto:"
 * - section 3: menu overlay social list, search placeholder, search link (form action)
 * - section 4: menu columns — h3 + list, or h3 + (category label + list)…
 * @ew-exempt search placeholder and "+"/"-" text-size glyphs are configuration of controls
 */

const ICONS = {
  facebook: 'fa-facebook-f',
  twitter: 'fa-twitter',
  instagram: 'fa-instagram',
  linkedin: 'fa-linkedin-in',
  youtube: 'fa-youtube',
  spotify: 'fa-spotify',
};

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  node.append(...children);
  return node;
}

function sectionNodes(section) {
  const wrapper = section?.querySelector('.default-content-wrapper') || section;
  return wrapper ? [...wrapper.children] : [];
}

/** moves an authored social list in, adding the icon glyph per network */
function decorateSocial(ul) {
  if (!ul) return el('ul', { class: 'social' });
  ul.classList.add('social');
  ul.querySelectorAll('a').forEach((a) => {
    const key = Object.keys(ICONS).find((k) => a.hostname.includes(k));
    a.title = a.textContent.trim();
    a.target = '_blank';
    const span = document.createElement('span');
    while (a.firstChild) span.append(a.firstChild);
    a.append(el('i', { class: `fab ${ICONS[key] || ''}`.trim(), 'aria-hidden': 'true' }), span);
  });
  return ul;
}

function buildAccessibility(nodes) {
  const ul = nodes.find((n) => n.tagName === 'UL');
  const [contrast, size] = nodes.filter((n) => n.tagName === 'P');
  const container = el('div', { class: 'container' }, decorateSocial(ul));
  if (contrast) {
    const opt = el('div', { class: 'option' }, el('div', { class: 'hidden-xs' }, contrast));
    ['a selected', 'b', 'c'].forEach((c) => opt.append(el('span', { class: `contrast ${c}` })));
    container.append(opt);
  }
  if (size) {
    const opt = el('div', { class: 'option' }, el('div', { class: 'hidden-xs' }, size));
    opt.append(el('span', { class: 'text' }, '+'), el('span', { class: 'text selected' }, '-'));
    container.append(opt);
  }
  return el('div', { id: 'accessibility' }, container);
}

function buildSearch(nodes) {
  const [placeholder] = nodes.filter((n) => n.tagName === 'P' && !n.querySelector('a'));
  const link = nodes.map((n) => n.querySelector?.('a')).find(Boolean);
  const action = link ? link.href : 'https://www.hdiseguros.com.br/busca';
  const input = el('input', {
    type: 'text',
    name: 'q',
    placeholder: placeholder ? placeholder.textContent.trim() : '',
    'aria-label': link ? link.textContent.trim() : 'Buscar',
  });
  const button = el('button', { type: 'submit', class: 'button' }, link ? link.textContent.trim() : '');
  const form = el('form', { action, role: 'search' }, el('div', { class: 'search-console' }, input, button));
  return el('div', { id: 'searchbox' }, form);
}

function buildMenu(nodes) {
  const row = el('div', { class: 'row' });
  let col;
  let group;
  nodes.forEach((n) => {
    if (n.tagName === 'H3') {
      col = el('div', { class: 'menu-col' }, n);
      group = null;
      row.append(col);
    } else if (col && n.tagName === 'P') {
      group = el('div', { class: 'menu-category-container' });
      const cat = el('a', { class: 'menu-category', href: '#', role: 'button' }, n);
      cat.addEventListener('click', (e) => {
        e.preventDefault();
        cat.classList.toggle('open');
      });
      group.append(cat);
      col.append(group);
    } else if (col && n.tagName === 'UL') {
      n.classList.add('list-areas');
      (group || col).append(n);
      group = null;
    }
  });
  row.querySelectorAll('.list-areas a').forEach((a) => {
    if (a.hostname && !a.hostname.endsWith('hdiseguros.com.br') && a.hostname !== window.location.hostname) {
      a.target = '_blank';
    }
  });
  return el('div', { id: 'containerbox' }, row);
}

export default async function decorate(block) {
  const navMeta = getMetadata('nav');
  const navPath = navMeta ? new URL(navMeta, window.location).pathname : '/nav';
  const fragment = await loadFragment(navPath);
  const sections = fragment ? [...fragment.querySelectorAll(':scope > .section')] : [];
  const [brand, access, tools, menu] = sections.map(sectionNodes);

  block.textContent = '';
  const brandNodes = brand || [];
  const logoP = brandNodes.find((n) => n.querySelector?.('a'));
  const [openLabel, closeLabel] = brandNodes.filter((n) => n !== logoP && n.tagName === 'P');

  const logo = el('div', { class: 'site-header-logo' });
  if (logoP) {
    const a = logoP.querySelector('a');
    logo.title = a.title || a.textContent.trim();
    logo.append(logoP);
  }
  const menuBtn = el('div', {
    class: 'site-header-menu open',
    role: 'button',
    tabindex: '0',
    title: 'Abrir o Menu',
    'aria-expanded': 'false',
    'aria-controls': 'site-nav',
  });
  if (openLabel) menuBtn.append(el('div', { class: 'label open' }, openLabel));
  if (closeLabel) menuBtn.append(el('div', { class: 'label close' }, closeLabel));
  menuBtn.append(el('span', { class: 'line' }));
  const siteHeader = el('div', { class: 'site-header' }, logo, menuBtn);

  const toolNodes = tools || [];
  const navSocial = decorateSocial(toolNodes.find((n) => n.tagName === 'UL'));
  const nav = el(
    'nav',
    { id: 'site-nav', class: 'site-nav', 'aria-label': 'Menu' },
    navSocial,
    buildSearch(toolNodes.filter((n) => n.tagName !== 'UL')),
    buildMenu(menu || []),
  );

  block.append(buildAccessibility(access || []), siteHeader, nav);

  // header shrinks after 300px of scroll (main.js $(window).scroll)
  const onScroll = () => siteHeader.classList.toggle('min', window.scrollY >= 300);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // menu overlay: fadeToggle(400), body.lock
  const toggle = () => {
    const open = menuBtn.getAttribute('aria-expanded') !== 'true';
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.classList.toggle('open', !open);
    menuBtn.classList.toggle('close', open);
    siteHeader.classList.remove('min');
    document.body.classList.toggle('lock', open);
    nav.classList.toggle('is-open', open);
    if (open) nav.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400 });
  };
  menuBtn.addEventListener('click', toggle);
  menuBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) toggle();
  });
}
