export function Reports(){
  return `
  <section class="page pg-reports">
    <div class="page-head">
      <div>
        <div class="ph-title">Reports</div>
        <div class="ph-meta">Exports and presentable summaries</div>
      </div>
      <div class="u-right" style="display:flex;gap:10px;align-items:center">
        <button class="btn btn-outline" data-action="schedule">Schedule</button>
        <button class="btn btn-primary" data-action="download">Download PDF</button>
      </div>
    </div>

    <div class="report-grid">
      <div class="panel form">
        <div class="form-grid">
          <div class="f-field"><div class="f-label">Report Type</div><select class="f-select"><option>Project Summary</option><option>Custodian Registry</option><option>Plot Mapping Status</option><option>Cycle Audit</option></select></div>
          <div class="f-field"><div class="f-label">From</div><input class="f-input" placeholder="2026-01-01" /></div>
          <div class="f-field"><div class="f-label">To</div><input class="f-input" placeholder="2026-02-20" /></div>
          <div class="f-field"><div class="f-label">Format</div><select class="f-select"><option>PDF</option><option>CSV</option><option>XLSX</option></select></div>
          <div class="f-field"><div class="f-label">Scope</div><select class="f-select"><option>All</option><option>Active Only</option><option>Under Review</option></select></div>
          <div class="f-field"><div class="f-label">Include Charts</div><select class="f-select"><option>Yes</option><option>No</option></select></div>
        </div>
        <div class="f-actions">
          <button class="btn btn-outline" data-action="reset">Reset</button>
          <button class="btn btn-primary" data-action="generate">Generate Preview</button>
        </div>
      </div>

      <div class="panel preview">
        <div class="card-title">Preview</div>
        <div class="card-sub">This is a UI-only preview panel (demo)</div>
        <div style="margin-top:12px" class="panel" >
          <div style="padding:14px">
            <div class="chip chip-blue">Executive Summary</div>
            <p class="u-muted" style="margin:10px 0 0;line-height:1.65">
              TerraBlue enables structured monitoring across projects, custodians, plots and cycles.
              This demo preview simulates a PDF-ready layout.
            </p>
            <div style="margin-top:12px;display:grid;gap:8px">
              <div class="status ok">Data integrity: GOOD</div>
              <div class="status warn">Items requiring review: 7</div>
              <div class="status ok">Export readiness: READY</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  `;
}

export function bindReports(root, { toast }){
  root.addEventListener('click', (e)=>{
    const b = e.target.closest('[data-action]');
    if (!b) return;
    const a = b.getAttribute('data-action');
    const msg = {
      generate: 'Preview generated (demo).',
      download: 'Download started (demo).',
      schedule: 'Scheduled (demo).',
      reset: 'Reset (demo).'
    }[a];
    if (msg) toast('Reports', msg);
  });
}
