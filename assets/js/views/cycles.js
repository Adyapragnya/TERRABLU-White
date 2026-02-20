import { demo } from '../data.js';

export function Cycles(){
  return `
  <section class="page pg-cycles">
    <div class="page-head">
      <div>
        <div class="ph-title">Cycles</div>
        <div class="ph-meta">Seasonal cycles for monitoring and audit</div>
      </div>
      <div class="u-right" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
        <button class="btn btn-outline" data-action="download">Download</button>
        <button class="btn btn-primary" data-nav="cycles_wizard">Agriculture Wizard</button>
      </div>
    </div>

    <div class="panel">
      <div class="t-toolbar">
        <div class="title">Cycle List</div>
        <div class="right"><span class="chip chip-ghost">${demo.cycles.length} cycles</span></div>
      </div>
      <div class="table-wrap">
        <table class="table">
          <thead><tr><th>ID</th><th>Season</th><th>Year</th><th>Project</th><th>Owner</th><th>Status</th></tr></thead>
          <tbody>
            ${demo.cycles.map(c=>{
              const cls = c.status==='ACTIVE' ? 'ok' : (c.status==='REVIEW' ? 'warn' : 'warn');
              return `
                <tr>
                  <td><strong>${c.id}</strong></td>
                  <td>${c.season}</td>
                  <td>${c.year}</td>
                  <td>${c.project}</td>
                  <td>${c.owner}</td>
                  <td><span class="status ${cls}">${c.status}</span></td>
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
