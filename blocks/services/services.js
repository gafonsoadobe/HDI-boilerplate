/**
 * Service tiles (source home.css #highlights .services): one row per service —
 * image | link (its text is the caption) | tag-manager class kept from the source.
 * @ew-exempt the class cell is configuration (GTM click triggers key on it)
 */
export default function decorate(block) {
  const ul = document.createElement('ul');
  ul.className = 'services-list';
  [...block.children].forEach((row) => {
    const [imgCell, linkCell, classCell] = [...row.children];
    const a = linkCell?.querySelector('a') || document.createElement('a');
    const title = document.createElement('p');
    title.className = 'home-highlight-service-title';
    while (a.firstChild) title.append(a.firstChild);
    const cls = classCell?.textContent.trim();
    if (cls) a.classList.add(...cls.split(/\s+/));
    const media = document.createElement('div');
    media.className = 'home-highlight-service--img';
    const pic = imgCell?.querySelector('picture, img');
    if (pic) media.append(pic);
    a.append(media, title);
    const li = document.createElement('li');
    li.className = 'home-highlight-service';
    li.append(a);
    ul.append(li);
  });
  block.textContent = '';
  block.append(ul);
}
