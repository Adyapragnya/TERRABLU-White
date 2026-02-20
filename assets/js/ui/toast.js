let host;
export function ensureToastHost(){
  if (host) return host;
  host = document.createElement('div');
  host.className = 'toast-host';
  document.body.appendChild(host);
  return host;
}

export function toast(title, msg){
  const h = ensureToastHost();
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<div class="t">${title}</div><div class="s">${msg}</div>`;
  h.appendChild(el);
  setTimeout(()=>{ el.style.opacity='0'; el.style.transform='translateY(6px)'; }, 2600);
  setTimeout(()=> el.remove(), 3200);
}
