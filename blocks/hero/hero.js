/**
 * Hero carousel (source carousel.js / slick fade): one row per slide —
 * desktop image | mobile image (≤ 768 px) | link (its text is the slide title).
 * Fade 500 ms linear, autoplay 20 s, dots.
 * @ew-exempt the slide link text is kept as its accessible name (visually hidden)
 */
export default function decorate(block) {
  const slides = document.createElement('ul');
  slides.className = 'hero-slides';
  const dots = document.createElement('ul');
  dots.className = 'hero-dots';
  const rows = [...block.children];
  rows.forEach((row, i) => {
    const [desk, mob, linkCell] = [...row.children];
    let picture = desk?.querySelector('picture');
    const lone = !picture && desk?.querySelector('img');
    if (lone) {
      picture = document.createElement('picture');
      lone.replaceWith(picture);
      picture.append(lone);
    }
    const mobileImg = mob?.querySelector('img');
    if (picture && mobileImg) {
      const source = document.createElement('source');
      source.media = '(width <= 768px)';
      source.srcset = mobileImg.currentSrc || mobileImg.src;
      picture.prepend(source);
    }
    const img = picture?.querySelector('img');
    if (img && i === 0) {
      img.loading = 'eager';
      img.fetchPriority = 'high';
    }
    const authored = linkCell?.querySelector('a');
    const a = authored || document.createElement('a');
    const label = document.createElement('span');
    label.className = 'hero-label';
    while (a.firstChild) label.append(a.firstChild);
    if (picture) a.append(picture);
    a.append(label);
    const li = document.createElement('li');
    li.className = `hero-slide${i === 0 ? ' slick-current slick-active' : ''}`;
    li.append(a);
    slides.append(li);

    const dot = document.createElement('li');
    if (i === 0) dot.className = 'slick-active';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = String(i + 1);
    btn.setAttribute('aria-label', `${i + 1} of ${rows.length}`);
    if (i === 0) btn.setAttribute('aria-current', 'true');
    dot.append(btn);
    dots.append(dot);
  });
  block.textContent = '';
  block.setAttribute('aria-roledescription', 'carousel');
  block.append(slides, dots);

  const items = [...slides.children];
  const buttons = [...dots.querySelectorAll('button')];
  let current = 0;
  let timer;
  const go = (n) => {
    items[current].classList.remove('slick-current', 'slick-active');
    buttons[current].removeAttribute('aria-current');
    buttons[current].parentElement.classList.remove('slick-active');
    current = (n + items.length) % items.length;
    items[current].classList.add('slick-current', 'slick-active');
    buttons[current].setAttribute('aria-current', 'true');
    buttons[current].parentElement.classList.add('slick-active');
  };
  const arm = () => {
    clearInterval(timer);
    timer = setInterval(() => go(current + 1), 20000);
  };
  buttons.forEach((b, n) => b.addEventListener('click', () => {
    go(n);
    arm();
  }));
  if (items.length > 1) arm();
}
