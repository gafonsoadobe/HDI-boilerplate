import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * HDI Seguros footer (source footer.css, float-widgets, cookie-alert.js), template-slotted:
 * - section 1: brand heading, legal lines, WhatsApp button
 * - section 2: legal links
 * - section 3: floating WhatsApp card — icon, title, text, phone, CTA, QR code
 * - section 4: first-party cookie notice — text, button label
 * @ew-exempt the cookie notice and WhatsApp close controls are buttons around authored labels
 */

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

function buildFooter(brand, links) {
  const heading = brand.find((n) => /^H\d$/.test(n.tagName));
  const brandBox = el('div', { class: 'site-footer-brand' });
  if (heading) {
    heading.classList.add('logo');
    brandBox.append(heading);
  }
  const lines = el('div');
  brand.filter((n) => n !== heading).forEach((p) => {
    const a = p.querySelector('a');
    if (a && a.querySelector('img')) {
      a.classList.add('button');
      a.target = '_blank';
    }
    lines.append(p);
  });
  brandBox.append(lines);
  const linksBox = el('div', { class: 'site-footer-links' }, ...links);
  const grid = el('div', { class: 'container site-footer-grid' }, brandBox, linksBox);
  return el('div', { class: 'site-footer' }, grid);
}

function buildWhatsApp(nodes) {
  const pics = nodes.filter((n) => n.querySelector('img, picture'));
  const [iconP, qrP] = pics;
  const texts = nodes.filter((n) => !pics.includes(n));
  const [title, text, phone, cta] = texts;
  const float = el('div', {
    id: 'qrcode-float',
    role: 'button',
    tabindex: '0',
    'aria-label': 'WhatsApp',
    'aria-controls': 'qrcode-expanded',
    'aria-expanded': 'false',
  });
  if (iconP) float.append(iconP);
  const box = el('div', { class: 'qrcode-text' });
  if (title) box.append(el('div', { class: 'qrcode-text-title' }, title));
  if (text) box.append(el('div', { class: 'qrcode-text-body' }, text));
  if (phone) {
    phone.prepend(el('i', { class: 'fab fa-whatsapp', 'aria-hidden': 'true' }), ' ');
    box.append(el('div', { class: 'qrcode-text-phone' }, phone));
  }
  if (cta) {
    const a = cta.querySelector('a');
    if (a) a.target = '_blank';
    box.append(el('div', { class: 'qrcode-cta' }, cta));
  }
  const content = el('div', { class: 'qrcode-content' }, box);
  if (qrP) content.append(el('div', { class: 'qrcode-image' }, qrP));
  const close = el('button', { id: 'qrcode-close', type: 'button', 'aria-label': 'Fechar' }, el('span', {}, '×'));
  const card = el('div', { id: 'qrcode-expanded' }, close, content);
  card.hidden = true;

  const toggle = (open) => {
    card.hidden = !open;
    float.hidden = open;
    float.setAttribute('aria-expanded', String(open));
  };
  float.addEventListener('click', () => toggle(true));
  float.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle(true);
    }
  });
  close.addEventListener('click', (e) => {
    e.stopPropagation();
    toggle(false);
  });
  return [float, card];
}

function buildCookieAlert(nodes) {
  const [text, label] = nodes;
  if (!text) return null;
  const box = el('div', { class: 'cookie-alert cookie-alert-show' }, text);
  const button = el('button', { class: 'cookie-alert-button acceptcookies', type: 'button' });
  if (label) button.append(label);
  box.append(button);
  // cookie-alert.js: acceptCookiesHdi, 60 days
  if (document.cookie.split('; ').some((c) => c.startsWith('acceptCookiesHdi='))) {
    box.classList.remove('cookie-alert-show');
  }
  button.addEventListener('click', () => {
    const d = new Date(Date.now() + 60 * 864e5);
    document.cookie = `acceptCookiesHdi=true;expires=${d.toUTCString()};path=/`;
    box.classList.remove('cookie-alert-show');
  });
  return box;
}

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);
  const sections = fragment ? [...fragment.querySelectorAll(':scope > .section')] : [];
  const [brand, links, whatsapp, cookies] = sections.map(sectionNodes);

  block.textContent = '';
  block.append(buildFooter(brand || [], links || []));
  // fixed widgets sit outside <footer> on the source (body-level siblings)
  const floating = document.createElement('div');
  floating.className = 'floating-widgets';
  if (whatsapp && whatsapp.length) floating.append(...buildWhatsApp(whatsapp));
  const alert = buildCookieAlert(cookies || []);
  if (alert) floating.append(alert);
  document.body.append(floating);
}
