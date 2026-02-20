export function fmtDate(iso){
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(undefined, {year:'numeric', month:'short', day:'2-digit'});
}

export function fmtNum(n){
  try{ return new Intl.NumberFormat().format(n); }
  catch{ return String(n); }
}

export function uid(prefix='TB'){
  return `${prefix}-${Math.random().toString(16).slice(2,8).toUpperCase()}${Math.random().toString(16).slice(2,6).toUpperCase()}`;
}
