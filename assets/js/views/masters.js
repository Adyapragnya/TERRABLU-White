import { demo } from '../data.js';

export function Masters(){
  return `
  <section class="page pg-masters">
    <div class="page-head">
      <div>
        <div class="ph-title">Masters</div>
        <div class="ph-meta">Reference data used across modules</div>
      </div>
      <div class="u-right" style="display:flex;gap:10px;align-items:center">
        <button class="btn btn-outline" data-action="sync">Sync</button>
        <button class="btn btn-primary" data-action="add">Add Master Item</button>
      </div>
    </div>

    <div class="master-grid">
      ${demo.masters.map(m=>`
        <div class="panel master-tile">
          <div class="t">${m.key}</div>
          <div class="s">${m.desc}</div>
          <div style="margin-top:10px;display:flex;gap:10px;align-items:center;flex-wrap:wrap">
            <span class="chip chip-blue">${m.count} items</span>
            <span class="chip chip-ghost">Editable</span>
          </div>
          <div class="actions">
            <button class="btn btn-outline" data-action="view" data-key="${m.key}">View</button>
            <button class="btn btn-primary" data-action="edit" data-key="${m.key}">Edit</button>
          </div>
        </div>
      `).join('')}
    </div>
  </section>
  `;
}

export function bindMasters(root, { openModal, toast }){
  root.addEventListener('click', (e)=>{
    const b = e.target.closest('[data-action]');
    if (!b) return;
    const a = b.getAttribute('data-action');
    const key = b.getAttribute('data-key') || '';

    if (a==='sync') return toast('Masters', 'Synced (demo).');
    if (a==='add'){
      return openModal('Add Master Item (Demo)', `
        <div class="panel form"><div class="form-grid">
          <div class="f-field" style="grid-column:1/-1"><div class="f-label">Master</div><select class="f-select"><option>States</option><option>Roles</option><option>Methods</option><option>Crops</option><option>Villages</option><option>Units</option></select></div>
          <div class="f-field" style="grid-column:1/-1"><div class="f-label">Value</div><input class="f-input" placeholder="e.g., KA" /></div>
          <div class="f-field" style="grid-column:1/-1"><div class="f-label">Notes</div><textarea class="f-textarea" placeholder="Optional"></textarea></div>
        </div></div>
      `, `<button class="btn btn-outline" data-modal-close>Cancel</button><button class="btn btn-primary" data-modal-close>Add</button>`);
    }

    if (a==='view'){
      return openModal(`${key} — Items (Demo)`, `<p class="u-muted">Showing sample values only.</p><div class="panel" style="padding:12px"><span class="chip chip-blue">Sample A</span> <span class="chip chip-blue">Sample B</span> <span class="chip chip-blue">Sample C</span></div>`, `<button class="btn btn-primary" data-modal-close>Close</button>`);
    }

    if (a==='edit'){
      return openModal(`Edit ${key} (Demo)`, `<p class="u-muted">This editor is demo-only. Persist via backend later.</p>`, `<button class="btn btn-primary" data-modal-close>Ok</button>`);
    }
  });
}
