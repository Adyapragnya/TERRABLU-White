import { icon } from './icons.js';
import { demo, searchAll } from '../data.js';
import { escapeHtml, qs } from '../utils/dom.js';
import { toast } from './toast.js';

export function headerView(meta){
  return `
  <header class="header" role="banner">
    <div class="h-left">
      <button class="btn btn-blue btn-icon" id="btnHamburger" title="Menu" aria-label="Toggle menu">
        ${icon('menu')}
      </button>

      <div class="h-title" title="${escapeHtml(meta.title)}">
        <div class="top">${escapeHtml(meta.title)}</div>
        <div class="sub">${escapeHtml(meta.sub)}</div>
      </div>
    </div>

    <div class="h-search" title="Global search (press Enter)">
      <span class="h-ico">${icon('search')}</span>
      <input id="globalSearch" placeholder="Search users, custodians, projects, plots..." />
      <span class="kbd">Enter</span>
    </div>

    <div class="h-actions">
      <button class="btn btn-blue btn-icon" id="btnFullscreen" title="Fullscreen" aria-label="Fullscreen">
        ${icon('expand')}
      </button>

      <div class="dropdown" id="ddNotif">
        <button class="btn btn-blue btn-icon" id="btnNotif" title="Notifications" aria-label="Notifications">
          ${icon('bell')}
        </button>
        <div class="dropdown-panel" id="notifPanel" role="menu" aria-label="Notifications">
          <div class="dp-head">Notifications</div>
          ${demo.notifications.map(n=>`
            <div class="dp-item">
              <div class="t">${escapeHtml(n.title)}</div>
              <div class="s">${escapeHtml(n.sub)}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="dropdown" id="ddProfile">
        <button class="btn btn-blue btn-profile" id="btnProfile" title="Profile" aria-label="Profile">
          <span class="avatar-ico">${icon('user')}</span>
          <span class="pname">${escapeHtml(demo.me.name)}</span>
        </button>

        <div class="dropdown-panel" id="profilePanel" role="menu" aria-label="Profile menu">
          <div class="dp-head">Account</div>
          <div class="dp-item">
            <div class="t">${escapeHtml(demo.me.name)}</div>
            <div class="s">${escapeHtml(demo.me.role)} · ${escapeHtml(demo.me.email)}</div>
          </div>
          <div class="dp-item dp-row">
            <div>
              <div class="t">Keyboard</div>
              <div class="s">Use <strong>/</strong> to focus search</div>
            </div>
            <span class="chip chip-ghost">Demo</span>
          </div>
          <div class="dp-item dp-actions">
            <a class="btn btn-outline" href="index.html" data-action="logout">Logout</a>
          </div>
        </div>
      </div>
    </div>
  </header>
  `;
}

export function bindHeader(root, onToggleSidebar){
  const btnHamburger = qs('#btnHamburger', root);
  btnHamburger?.addEventListener('click', onToggleSidebar);

  // Fullscreen
  qs('#btnFullscreen', root)?.addEventListener('click', async () => {
    try{
      if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
      else await document.exitFullscreen();
    }catch{ toast('Fullscreen', 'Your browser blocked fullscreen.'); }
  });

  // Dropdown toggles
  const closeAll = () => {
    qs('#notifPanel')?.classList.remove('show');
    qs('#profilePanel')?.classList.remove('show');
  };

  qs('#btnNotif', root)?.addEventListener('click', (e) => {
    e.stopPropagation();
    const p = qs('#notifPanel');
    const willShow = !p.classList.contains('show');
    closeAll();
    if (willShow) p.classList.add('show');
  });

  qs('#btnProfile', root)?.addEventListener('click', (e) => {
    e.stopPropagation();
    const p = qs('#profilePanel');
    const willShow = !p.classList.contains('show');
    closeAll();
    if (willShow) p.classList.add('show');
  });

  document.addEventListener('click', () => closeAll());

  // Search
  const inp = qs('#globalSearch', root);
  inp?.addEventListener('keydown', (e)=>{
    if (e.key !== 'Enter') return;
    const q = inp.value;
    const res = searchAll(q);
    if (!q.trim()) return;
    if (!res.length){ toast('Search', 'No results found in demo data.'); return; }
    const html = `
      <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
        <span class="chip chip-blue">Results: ${res.length}</span>
        <span class="chip chip-ghost">Query: ${escapeHtml(q)}</span>
      </div>
      <div style="margin-top:12px" class="panel">
        <div class="table-wrap">
          <table class="table" style="min-width: 520px">
            <thead><tr><th>Type</th><th>ID</th><th>Title</th><th>Meta</th></tr></thead>
            <tbody>
              ${res.map(r=>`<tr><td><strong>${escapeHtml(r.type)}</strong></td><td>${escapeHtml(r.id)}</td><td>${escapeHtml(r.title)}</td><td class="u-muted">${escapeHtml(r.meta)}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
    document.dispatchEvent(new CustomEvent('tb:openModal', { detail: { title: 'Global Search', bodyHtml: html }}));
  });

  // Shortcut: '/' to focus search
  document.addEventListener('keydown', (e)=>{
    if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA'){
      e.preventDefault();
      if (inp) inp.focus();
    }
  });
}
