/**
 * WhatsApp / app banners (source home.css #resources): one row per banner —
 * image | the links laid over its buttons (WhatsApp; Google Play, App Store).
 * @ew-exempt the hit-area link labels are kept as accessible names (visually hidden)
 */
const HITS = [['whatsapp'], ['play', 'apple']];

export default function decorate(block) {
  [...block.children].forEach((row, r) => {
    row.className = 'resources-item';
    const [imgCell, linkCell] = [...row.children];
    const pic = imgCell?.querySelector('picture, img');
    const links = linkCell ? [...linkCell.querySelectorAll('a')] : [];
    row.textContent = '';
    if (pic) row.append(pic);
    links.forEach((a, i) => {
      const kind = (HITS[r] || [])[i] || 'whatsapp';
      a.className = `resources-hit resources-hit-${kind}`;
      a.target = '_blank';
      const label = document.createElement('span');
      label.className = 'resources-label';
      while (a.firstChild) label.append(a.firstChild);
      a.append(label);
      row.append(a);
    });
  });
}
