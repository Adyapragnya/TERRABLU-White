import { qs, delegate } from '../utils/dom.js';

export function mountModalSystem(root){
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.id = 'modalBackdrop';
  document.body.appendChild(backdrop);

  delegate(document.body, '[data-modal-close]', 'click', () => hideModal());
  backdrop.addEventListener('click', () => hideModal());

  function showModal(title, bodyHtml, footerHtml=''){
    hideModal();
    const modal = document.createElement('div');
    modal.className = 'modal show';
    modal.id = 'modal';
    modal.innerHTML = `
      <div class="modal-card" role="dialog" aria-modal="true">
        <div class="modal-head">
          <div class="modal-title">${title}</div>
          <div class="u-right"></div>
          <button class="btn btn-ghost btn-icon" data-modal-close title="Close">✕</button>
        </div>
        <div class="modal-body">${bodyHtml}</div>
        ${footerHtml ? `<div class="modal-foot">${footerHtml}</div>` : ''}
      </div>
    `;
    document.body.appendChild(modal);
    backdrop.classList.add('show');
  }

  function hideModal(){
    const m = qs('#modal');
    if (m) m.remove();
    backdrop.classList.remove('show');
  }

  return { showModal, hideModal };
}
