/**
 * Product slider (source home.css .slider + slick infinite, main.js #slider-products):
 * one row per product — icon | h4 (linked) | description (linked) | "Saiba mais" link.
 * 4 / 3 / 1 per view at ≥ 992 / ≥ 768 / smaller, scrolling 2 / 2 / 1, 500 ms ease.
 */
function cloneOf(el) {
  const c = el.cloneNode(true);
  c.classList.add('is-clone');
  c.setAttribute('aria-hidden', 'true');
  c.querySelectorAll('a').forEach((a) => a.setAttribute('tabindex', '-1'));
  c.querySelectorAll('[data-prose-index], [data-image-index]').forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
  });
  return c;
}

export default function decorate(block) {
  const track = document.createElement('ul');
  track.className = 'products-track';
  [...block.children].forEach((row) => {
    const [iconCell, ...cells] = [...row.children];
    const li = document.createElement('li');
    li.className = 'product';
    const href = row.querySelector('a')?.href;
    const icon = document.createElement('a');
    icon.className = 'product-icon';
    if (href) icon.href = href;
    const pic = iconCell?.querySelector('picture, img');
    if (pic) icon.append(pic);
    li.append(icon);
    cells.forEach((cell) => {
      const heading = cell.querySelector('h1, h2, h3, h4, h5, h6');
      const nodes = [...cell.children];
      if (heading) {
        li.append(...nodes);
      } else if (nodes.length === 1 && nodes[0].tagName === 'P' && nodes[0].querySelector('a')
        && cell === cells[cells.length - 1]) {
        const wrap = document.createElement('div');
        wrap.className = 'product-link';
        wrap.append(...nodes);
        li.append(wrap);
      } else if (nodes.length) {
        li.append(...nodes);
      } else if (cell.querySelector('a')) {
        const wrap = document.createElement('div');
        wrap.className = 'product-link';
        wrap.append(...cell.childNodes);
        li.append(wrap);
      }
    });
    track.append(li);
  });

  const prev = document.createElement('button');
  prev.className = 'products-arrow products-arrow-prev';
  prev.type = 'button';
  prev.setAttribute('aria-label', 'Previous');
  prev.textContent = 'Previous';
  const next = document.createElement('button');
  next.className = 'products-arrow products-arrow-next';
  next.type = 'button';
  next.setAttribute('aria-label', 'Next');
  next.textContent = 'Next';
  const viewport = document.createElement('div');
  viewport.className = 'products-viewport';
  viewport.append(track);
  block.textContent = '';
  block.append(prev, viewport, next);

  const items = [...track.children];
  const n = items.length;
  const perView = () => {
    if (window.innerWidth >= 992) return 4;
    if (window.innerWidth >= 768) return 3;
    return 1;
  };
  const step = () => (window.innerWidth >= 768 ? 2 : 1);
  let pv = 0;
  let index = 0;
  const place = (animate) => {
    track.style.transition = animate ? '' : 'none';
    track.style.transform = `translateX(${-((pv + index) * 100) / pv}%)`;
    [...track.children].forEach((el, k) => {
      el.classList.toggle('slick-current', k === pv + index);
      el.classList.toggle('slick-active', k >= pv + index && k < pv + index + pv);
    });
  };
  const build = () => {
    const want = perView();
    if (want === pv) return;
    pv = want;
    track.querySelectorAll('.is-clone').forEach((c) => c.remove());
    items.slice(-pv).forEach((el) => track.insertBefore(cloneOf(el), items[0]));
    items.forEach((el) => track.append(cloneOf(el)));
    [...track.children].forEach((el) => { el.style.flexBasis = `${100 / pv}%`; });
    place(false);
  };
  const move = (delta) => {
    index += delta;
    place(true);
    if (index >= n || index < 0) {
      track.addEventListener('transitionend', () => {
        index = (index + n) % n;
        place(false);
      }, { once: true });
    }
  };
  prev.addEventListener('click', () => move(-step()));
  next.addEventListener('click', () => move(step()));
  window.addEventListener('resize', build);
  build();
}
