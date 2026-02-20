import { demo } from '../data.js';

export function Settings(){
  return `
  <section class="page pg-settings">
    <div class="page-head">
      <div>
        <div class="ph-title">Settings</div>
        <div class="ph-meta">Organization preferences and security (demo)</div>
      </div>
      <div class="u-right" style="display:flex;gap:10px;align-items:center">
        <button class="btn btn-outline" data-action="reset">Reset</button>
        <button class="btn btn-primary" data-action="save">Save</button>
      </div>
    </div>

    <div class="settings-grid">
      <div class="panel form">
        <div class="card-head"><div><div class="card-title">Organization</div><div class="card-sub">Branding and defaults</div></div></div>
        <div class="form-grid">
          <div class="f-field" style="grid-column:1/-1"><div class="f-label">Organization Name</div><input class="f-input" value="${demo.me.org}" /></div>
          <div class="f-field"><div class="f-label">Primary Color</div><input class="f-input" value="#17479D" /></div>
          <div class="f-field"><div class="f-label">Accent Color</div><input class="f-input" value="#FF6B0F" /></div>
          <div class="f-field"><div class="f-label">Timezone</div><select class="f-select"><option>Asia/Kolkata</option><option>UTC</option></select></div>
          <div class="f-field" style="grid-column:1/-1"><div class="f-label">Address</div><textarea class="f-textarea">TerraBlue HQ, Bengaluru, India</textarea></div>
        </div>
      </div>

      <div class="panel form">
        <div class="card-head"><div><div class="card-title">Security</div><div class="card-sub">Access controls (UI-only)</div></div></div>
        <div style="display:grid;gap:10px">
          <label class="f-check"><input type="checkbox" checked> <span>Require strong passwords</span></label>
          <label class="f-check"><input type="checkbox" checked> <span>Enable session timeout</span></label>
          <label class="f-check"><input type="checkbox"> <span>Require 2FA (future)</span></label>
          <label class="f-check"><input type="checkbox" checked> <span>Audit log enabled</span></label>
        </div>
        <div style="margin-top:12px" class="panel" >
          <div class="t-toolbar"><div class="title">API Notes</div></div>
          <div style="padding:14px" class="u-muted">Wire these toggles to backend settings later. Structure is already isolated in a single page module.</div>
        </div>
      </div>
    </div>
  </section>
  `;
}

export function bindSettings(root, { toast }){
  root.addEventListener('click', (e)=>{
    const b = e.target.closest('[data-action]');
    if (!b) return;
    const a = b.getAttribute('data-action');
    if (a==='save') toast('Settings', 'Saved (demo).');
    if (a==='reset') toast('Settings', 'Reset (demo).');
  });
}
