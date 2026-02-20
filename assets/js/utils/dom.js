export const qs = (sel, root=document) => root.querySelector(sel);
export const qsa = (sel, root=document) => Array.from(root.querySelectorAll(sel));

export function on(el, ev, fn){
  el.addEventListener(ev, fn);
  return () => el.removeEventListener(ev, fn);
}

export function delegate(root, sel, ev, handler){
  root.addEventListener(ev, (e) => {
    const t = e.target.closest(sel);
    if (!t || !root.contains(t)) return;
    handler(e, t);
  });
}

export function escapeHtml(s){
  return String(s)
    .replaceAll('&','&amp;')
    .replaceAll('<','&lt;')
    .replaceAll('>','&gt;')
    .replaceAll('"','&quot;')
    .replaceAll("'",'&#39;');
}
