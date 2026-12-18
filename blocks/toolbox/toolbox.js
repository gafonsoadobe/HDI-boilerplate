/**
 * Toolbox band (source home.css #toolbox): one row, three cells —
 * Sofia card (h3, text, "Iniciar Chat") | Portal do Segurado (h4, text, CTA) |
 * Acesso rápido (h4, list).
 * "Iniciar Chat" opens the Sofia dialog (sofia-chat block).
 */
export default function decorate(block) {
  const row = block.firstElementChild;
  const [sofiaCell, portalCell, linksCell] = row ? [...row.children] : [];
  const grid = document.createElement('div');
  grid.className = 'container toolbox-grid';

  const sofiaCol = document.createElement('div');
  sofiaCol.className = 'toolbox-sofia';
  const sofia = document.createElement('div');
  sofia.className = 'sofia';
  sofia.id = 'sofia';
  const float = document.createElement('div');
  float.className = 'float';
  if (sofiaCell) float.append(...sofiaCell.children);
  float.querySelectorAll('a').forEach((a) => {
    a.classList.add('button', 'lg');
    a.dataset.sofia = 'true';
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const dialog = document.getElementById('modalSofia');
      if (!dialog) return;
      document.body.classList.add('lock');
      dialog.hidden = false;
      dialog.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
    });
  });
  sofia.append(float);
  sofiaCol.append(sofia);

  const portal = document.createElement('div');
  portal.className = 'safe toolbox-portal';
  if (portalCell) portal.append(...portalCell.children);
  portal.querySelectorAll('a').forEach((a) => {
    a.classList.add('button', 'white');
    a.target = '_blank';
  });

  const links = document.createElement('div');
  links.className = 'safe toolbox-links';
  if (linksCell) links.append(...linksCell.children);
  links.querySelectorAll('ul').forEach((ul) => ul.classList.add('list-links'));

  grid.append(sofiaCol, portal, links);
  block.textContent = '';
  block.append(grid);
}
