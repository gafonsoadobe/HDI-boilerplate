/**
 * "Veja também" cards (source home.css #highlights .see-too): one row per card —
 * image | h5 (linked) | text | "Saiba mais" link (the red corner tile).
 * @ew-exempt the corner tile keeps its label off-screen (source text-indent)
 */
export default function decorate(block) {
  const ul = document.createElement('ul');
  ul.className = 'see-too-list';
  [...block.children].forEach((row) => {
    const [imgCell, ...cells] = [...row.children];
    const nodes = cells.flatMap((c) => [...c.children]);
    const more = nodes.length > 1 ? nodes[nodes.length - 1] : null;
    const first = row.querySelector('a');
    const href = first?.href;
    const thumb = document.createElement('div');
    thumb.className = 'thumb';
    const thumbLink = document.createElement('a');
    if (href) thumbLink.href = href;
    if (first?.title) thumbLink.title = first.title;
    const pic = imgCell?.querySelector('picture, img');
    if (pic) thumbLink.append(pic);
    thumb.append(thumbLink);
    const box = document.createElement('div');
    box.className = 'box';
    box.append(...nodes.filter((n) => n !== more));
    const item = document.createElement('div');
    item.className = 'item';
    item.append(thumb, box);
    if (more) {
      const wrap = document.createElement('div');
      wrap.className = 'mais';
      wrap.append(more);
      item.append(wrap);
    }
    const li = document.createElement('li');
    li.append(item);
    ul.append(li);
  });
  block.textContent = '';
  block.append(ul);
}
