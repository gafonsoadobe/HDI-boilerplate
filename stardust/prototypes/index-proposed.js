/* HDI Seguros home — behaviour observed on the source (main.js, carousel.js, quickAccessModal.js,
   cookie-alert.js, chatbot.js, float widgets), re-implemented without jQuery/slick. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // header shrinks after 300px of scroll (main.js $(window).scroll)
  const header = $('.site-header');
  const onScroll = () => header.classList.toggle('min', window.scrollY >= 300);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // menu overlay: fadeToggle(400), body.lock
  const menuBtn = $('.site-header__menu');
  const nav = $('#site-nav');
  menuBtn.addEventListener('click', () => {
    const open = menuBtn.getAttribute('aria-expanded') !== 'true';
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.classList.toggle('open', !open);
    menuBtn.classList.toggle('close', open);
    header.classList.remove('min');
    document.body.classList.toggle('lock', open);
    nav.classList.toggle('is-open', open);
    if (open) nav.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400 });
  });
  $$('.menu-category', nav).forEach((cat) => cat.addEventListener('click', (e) => {
    e.preventDefault();
    cat.classList.toggle('open');
  }));

  // hero: fade carousel, autoplay 20 s, 500 ms linear fade, dots
  const hero = $('.hero');
  if (hero) {
    const slides = $$('.hero__slide', hero);
    const dots = $$('.hero__dots button', hero);
    let current = 0;
    let timer;
    const go = (i) => {
      slides[current].classList.remove('slick-current', 'slick-active');
      dots[current].removeAttribute('aria-current');
      dots[current].parentElement.classList.remove('slick-active');
      current = (i + slides.length) % slides.length;
      slides[current].classList.add('slick-current', 'slick-active');
      dots[current].setAttribute('aria-current', 'true');
      dots[current].parentElement.classList.add('slick-active');
    };
    const arm = () => { clearInterval(timer); timer = setInterval(() => go(current + 1), 20000); };
    dots.forEach((d, i) => d.addEventListener('click', () => { go(i); arm(); }));
    arm();
  }

  // products: infinite slider, 4/3/1 visible, scroll 2/2/1 (main.js #slider-products, slick infinite:
  // the last `perView` items cloned before the list and every item cloned after it)
  const products = $('.products');
  if (products) {
    const track = $('.products__track', products);
    const items = $$('.product', track);
    const n = items.length;
    const perView = () => (window.innerWidth >= 992 ? 4 : window.innerWidth >= 768 ? 3 : 1);
    const step = () => (window.innerWidth >= 768 ? 2 : 1);
    let pv = 0;
    let index = 0;
    const cloneOf = (el) => {
      const c = el.cloneNode(true);
      c.classList.add('is-clone');
      c.setAttribute('aria-hidden', 'true');
      $$('a', c).forEach((a) => a.setAttribute('tabindex', '-1'));
      return c;
    };
    const place = (animate) => {
      track.style.transition = animate ? '' : 'none';
      track.style.transform = `translateX(${-((pv + index) * 100) / pv}%)`;
      $$('.product', track).forEach((el, k) => {
        el.classList.toggle('slick-current', k === pv + index);
        el.classList.toggle('slick-active', k >= pv + index && k < pv + index + pv);
      });
    };
    const build = () => {
      const next = perView();
      if (next === pv) return;
      pv = next;
      $$('.is-clone', track).forEach((c) => c.remove());
      items.slice(-pv).forEach((el) => track.insertBefore(cloneOf(el), items[0]));
      items.forEach((el) => track.appendChild(cloneOf(el)));
      $$('.product', track).forEach((el) => { el.style.flexBasis = `${100 / pv}%`; });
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
    $('.products__arrow--prev', products).addEventListener('click', () => move(-step()));
    $('.products__arrow--next', products).addEventListener('click', () => move(step()));
    window.addEventListener('resize', build);
    build();
  }

  // dialogs
  const openDialog = (el) => { el.hidden = false; el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 }); };
  const closeDialog = (el) => { el.hidden = true; document.body.classList.remove('lock'); };
  $$('.modal-layer').forEach((layer) => $$('[data-close]', layer).forEach((c) => c.addEventListener('click', () => closeDialog(layer))));
  const qa = $('#acionar-seguro');
  $('#quickAccessModal').addEventListener('click', (e) => { e.preventDefault(); qa.hidden = false; });
  const sofia = $('#modalSofia');
  $$('a[data-sofia="true"]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    document.body.classList.add('lock');
    openDialog(sofia);
  }));
  $('#mensagem').addEventListener('submit', (e) => {
    e.preventDefault();
    $('.chat-status', sofia).hidden = false;
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    $$('.modal-layer').forEach((layer) => { if (!layer.hidden) closeDialog(layer); });
  });

  // floating WhatsApp card
  const qrFloat = $('#qrcode-float');
  const qrCard = $('#qrcode-expanded');
  const toggleQr = (open) => {
    qrCard.hidden = !open;
    qrFloat.hidden = open;
    qrFloat.setAttribute('aria-expanded', String(open));
  };
  qrFloat.addEventListener('click', () => toggleQr(true));
  qrFloat.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleQr(true); } });
  $('#qrcode-close').addEventListener('click', (e) => { e.stopPropagation(); toggleQr(false); });

  // first-party cookie notice (cookie-alert.js: acceptCookiesHdi, 60 days)
  const alertBox = $('.cookie-alert');
  if (document.cookie.split('; ').some((c) => c.startsWith('acceptCookiesHdi='))) alertBox.classList.remove('cookie-alert-show');
  $('.acceptcookies').addEventListener('click', () => {
    const d = new Date(Date.now() + 60 * 864e5);
    document.cookie = `acceptCookiesHdi=true;expires=${d.toUTCString()};path=/`;
    alertBox.classList.remove('cookie-alert-show');
  });
})();
