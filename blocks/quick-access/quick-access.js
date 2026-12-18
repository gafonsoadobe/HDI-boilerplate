/**
 * "Direto ao ponto" quick access (source home.css .home-quick-access).
 * Row 1: the section head (h1 + h3). Other rows: icon | link (or plain label: opens the
 * "Como quer acionar o seu seguro?" dialog) | tag-manager class kept from the source.
 * @ew-exempt the class cell is configuration (GTM click triggers key on it)
 */
export default function decorate(block) {
  const [head, ...rows] = [...block.children];
  const box = document.createElement('div');
  box.className = 'home-quick-access';
  if (head) box.append(...head.firstElementChild.children);
  const items = document.createElement('div');
  items.className = 'home-quick-access-items';
  rows.forEach((row) => {
    const [iconCell, labelCell, classCell] = [...row.children];
    const link = labelCell?.querySelector('a');
    const opensDialog = link && link.getAttribute('href') === '#acionar-seguro';
    const authored = opensDialog ? null : link;
    const a = authored || document.createElement('a');
    if (opensDialog && link.title) a.title = link.title;
    const title = document.createElement('p');
    title.className = 'home-quick-access-title';
    if (authored) {
      while (authored.firstChild) title.append(authored.firstChild);
      a.target = '_blank';
    } else if (labelCell) {
      const src = link || labelCell.querySelector('p') || labelCell;
      while (src.firstChild) title.append(src.firstChild);
      a.id = 'quickAccessModal';
      a.setAttribute('role', 'button');
      a.setAttribute('tabindex', '0');
      a.setAttribute('aria-haspopup', 'dialog');
      a.setAttribute('aria-controls', 'acionar-seguro');
      const open = (e) => {
        e.preventDefault();
        const dialog = document.getElementById('acionar-seguro');
        if (dialog) dialog.hidden = false;
      };
      a.addEventListener('click', open);
      a.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') open(e);
      });
    }
    const cls = classCell?.textContent.trim();
    if (cls) a.classList.add(...cls.split(/\s+/));
    const item = document.createElement('div');
    item.className = 'home-quick-access-item';
    const pic = iconCell?.querySelector('picture, img');
    if (pic) item.append(pic);
    item.append(title);
    a.append(item);
    items.append(a);
  });
  box.append(items);
  block.textContent = '';
  block.append(box);
}
