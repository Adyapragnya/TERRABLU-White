import { demo } from '../data.js';
import { fmtDate } from '../utils/format.js';

export function Projects(){
  return `
  <section class="page pg-projects">
    <div class="page-head">
      <div>
        <div class="ph-title">Carbon Projects</div>
        <div class="ph-meta">Programs, methodologies and baselines (dummy)</div>
      </div>
      <div class="u-right" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
        <button class="btn btn-outline" data-action="export">Export</button>
        <button class="btn btn-primary" data-nav="projects_new">Create Project</button>
      </div>
    </div>

    <div class="panel">
      <div class="t-toolbar">
        <div class="title">Project List</div>
        <div class="right"><span class="chip chip-ghost">${demo.projects.length} projects</span></div>
      </div>
      <div class="table-wrap">
        <table class="table">
          <thead><tr><th>ID</th><th>Name</th><th>Project Type</th><th>Region</th><th>Stage</th><th>Updated</th><th style="text-align:right">Actions</th></tr></thead>
          <tbody>
            ${demo.projects.map(p=>{
              const cls = p.stage==='ACTIVE' ? 'ok' : (p.stage==='REVIEW' ? 'warn' : (p.stage==='DRAFT'?'warn':'bad'));
              return `
                <tr>
                  <td><strong>${p.id}</strong></td>
                  <td>${p.name}</td>
                  <td><span class="chip chip-blue">${p.method}</span></td>
                  <td>${p.region}</td>
                  <td><span class="status ${cls}">${p.stage}</span></td>
                  <td class="u-muted">${fmtDate(p.updated_at)}</td>
                  <td><div class="table-actions"><button class="btn btn-ghost btn-icon" data-action="view" data-id="${p.id}">👁</button><button class="btn btn-ghost btn-icon" data-action="edit" data-id="${p.id}">✎</button></div></td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </section>
  `;
}

export function bindProjects(root, { openModal }){
  root.addEventListener('click', (e)=>{
    const b = e.target.closest('[data-action]');
    if (!b) return;
    const id = b.getAttribute('data-id');
    const p = demo.projects.find(x=>x.id===id);
    if (!p) return;
    if (b.getAttribute('data-action')==='view'){
      openModal('Project Overview', `
        <div class="panel form">
          <div class="form-grid">
            <div class="f-field"><div class="f-label">Project ID</div><input class="f-input" value="${p.id}" disabled></div>
            <div class="f-field"><div class="f-label">Project Type</div><input class="f-input" value="${p.method}" disabled></div>
            <div class="f-field"><div class="f-label">Stage</div><input class="f-input" value="${p.stage}" disabled></div>
            <div class="f-field" style="grid-column:1/-1"><div class="f-label">Name</div><input class="f-input" value="${p.name}" disabled></div>
            <div class="f-field"><div class="f-label">Region</div><input class="f-input" value="${p.region}" disabled></div>
            <div class="f-field"><div class="f-label">Updated</div><input class="f-input" value="${fmtDate(p.updated_at)}" disabled></div>
            <div class="f-field" style="grid-column:1/-1"><div class="f-label">Description</div><textarea class="f-textarea" disabled>Demo description for client presentation. Baselines, monitoring plan and verification workflow would be attached here.</textarea></div>
          </div>
        </div>
      `, `<button class="btn btn-primary" data-modal-close>Close</button>`);
    }

    if (b.getAttribute('data-action')==='edit'){
      openModal('Edit Project (Demo)', `<p class="u-muted">This is a demo editor.</p>`, `<button class="btn btn-primary" data-modal-close>Ok</button>`);
    }
  });
}
