/**
 * "Como quer acionar o seu seguro?" dialog (source quickAccessModal.js / quick-access-modal.css),
 * opened from the quick-access block. Row 1: the h2 title. Other rows: icon | h3, text, links
 * (a link holding an image is the WhatsApp variant).
 */
export default function decorate(block) {
  const [head, ...rows] = [...block.children];
  const layer = document.createElement('div');
  layer.className = 'modal-layer quick-access-layer';
  layer.id = 'acionar-seguro';
  layer.setAttribute('role', 'dialog');
  layer.setAttribute('aria-labelledby', 'qa-title');
  layer.hidden = true;
  const overlay = document.createElement('div');
  overlay.className = 'overlay';
  const modal = document.createElement('div');
  modal.className = 'modal';
  const close = document.createElement('button');
  close.className = 'modal-close';
  close.type = 'button';
  close.setAttribute('aria-label', 'Fechar');
  const x = document.createElement('img');
  x.src = '/img/hdi/popup/x.png';
  x.alt = '';
  close.append(x);
  const content = document.createElement('div');
  content.className = 'modal-content';
  const title = head?.querySelector('h1, h2, h3');
  if (title) {
    title.id = 'qa-title';
    content.append(title);
  }
  const columns = document.createElement('div');
  columns.className = 'modal-columns';
  rows.forEach((row) => {
    const [iconCell, bodyCell] = [...row.children];
    const col = document.createElement('div');
    col.className = 'modal-column';
    const icon = iconCell?.querySelector('picture, img');
    if (icon) {
      const wrap = document.createElement('div');
      wrap.className = 'modal-icon';
      wrap.append(icon);
      col.append(wrap);
    }
    if (bodyCell) {
      [...bodyCell.children].forEach((n) => {
        const a = n.querySelector?.('a');
        if (a) {
          const wrap = document.createElement('div');
          wrap.className = 'column-button-wrap';
          a.classList.add('column-button');
          a.target = '_blank';
          if (a.querySelector('img')) {
            a.classList.add('whatsapp-button');
            wrap.classList.add('is-whatsapp');
          }
          wrap.append(n);
          col.append(wrap);
        } else {
          col.append(n);
        }
      });
    }
    columns.append(col);
  });
  content.append(columns);
  modal.append(close, content);
  layer.append(overlay, modal);
  block.textContent = '';
  block.append(layer);

  // aria-modal only while the dialog is shown (a hidden layer is not a modal)
  const syncModal = () => {
    if (layer.hidden) layer.removeAttribute('aria-modal');
    else layer.setAttribute('aria-modal', 'true');
  };
  new MutationObserver(syncModal).observe(layer, { attributes: true, attributeFilter: ['hidden'] });
  syncModal();

  const hide = () => {
    layer.hidden = true;
    document.body.classList.remove('lock');
  };
  overlay.addEventListener('click', hide);
  close.addEventListener('click', hide);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !layer.hidden) hide();
  });
}
