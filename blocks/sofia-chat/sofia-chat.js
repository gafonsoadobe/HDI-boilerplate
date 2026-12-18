/**
 * Sofia virtual assistant dialog (source chatbot.js / chatbot.css), opened by the toolbox
 * "Iniciar Chat" button. Row 1: the greeting. Row 2: the interim status shown on send
 * (no chat backend is connected on this host — stardust/dynamic-features.md row 5).
 * @ew-exempt the dialog chrome (close, textarea, send) carries no authored text
 */
export default function decorate(block) {
  const [greetRow, statusRow] = [...block.children];
  const layer = document.createElement('div');
  layer.className = 'modal-layer sofia-chat';
  layer.id = 'modalSofia';
  layer.setAttribute('role', 'dialog');
  layer.setAttribute('aria-label', 'Sofia');
  layer.hidden = true;
  layer.innerHTML = `<div class="chat-container"><div id="watson" class="watson">
    <button id="btn-close-sofia" type="button" aria-label="Fechar"></button>
    <div class="image-container"><img src="/img/hdi/sofia/logo-hdi.png" class="logo-hdi" alt="">
    <img src="/img/hdi/sofia/sofia-modal.png" alt=""></div>
    <div class="mensagens"><div id="chat"><div class="conversation-container">
    <div class="texto chatbot"></div></div></div></div>
    <div class="mensagem-container"><form id="mensagem" class="mensagem">
    <textarea id="texto" rows="5" cols="5" aria-label="Mensagem"></textarea>
    <button type="submit" title="Enviar Mensagem"></button></form>
    <div class="chat-status" role="status" hidden></div></div></div></div>`;
  const greet = layer.querySelector('.texto.chatbot');
  const greetCell = greetRow?.firstElementChild;
  if (greetCell) greet.append(...greetCell.childNodes);
  const status = layer.querySelector('.chat-status');
  const statusCell = statusRow?.firstElementChild;
  if (statusCell) status.append(...statusCell.childNodes);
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
  layer.querySelector('#btn-close-sofia').addEventListener('click', hide);
  layer.querySelector('#mensagem').addEventListener('submit', (e) => {
    e.preventDefault();
    status.hidden = false;
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !layer.hidden) hide();
  });
}
