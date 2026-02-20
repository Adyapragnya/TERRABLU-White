// assets/js/pages/cycles_wizard.js
// Premium demo wizard for Cycles — keeps your design tokens/classes

export function CyclesWizard() {
  return `
  <section class="page pg-cycles">
    <div class="page-head">
      <div>
        <div class="ph-title">Agriculture Cycle Wizard</div>
        <div class="ph-meta">Step-by-step cycle creation for client demo</div>
      </div>
      <div class="u-right" style="display:flex;gap:10px;align-items:center">
        <button class="btn btn-outline" data-nav="cycles">Back</button>
        <button class="btn btn-primary" data-action="finish">Finish</button>
      </div>
    </div>

    <div class="panel cycle-body">
      <!-- Sticky wizard header -->
      <div class="cycle-top">
        <div>
          <div class="card-title" style="font-weight:950">Create Cycle</div>
          <div class="card-sub" style="color:var(--muted);font-weight:800">Guided setup • Draft by default</div>
        </div>

        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
          <span class="chip chip-orange">Demo Wizard</span>
          <span class="chip chip-ghost" id="wizMeta">Step 1 of 4</span>
        </div>
      </div>

      <div class="wiz-sticky">
        <div class="stepper" id="wizSteps">
          <div class="step active" data-step="1">
            <div class="num">1</div><div class="label">Basics</div>
          </div>
          <div class="step" data-step="2">
            <div class="num">2</div><div class="label">Plots</div>
          </div>
          <div class="step" data-step="3">
            <div class="num">3</div><div class="label">Inputs</div>
          </div>
          <div class="step" data-step="4">
            <div class="num">4</div><div class="label">Review</div>
          </div>
        </div>

        <div class="wiz-progress" aria-hidden="true">
          <div class="bar" id="wizBar"></div>
        </div>
      </div>

      <div id="wizBody" class="wiz-body"></div>

      <div class="f-actions wiz-actions">
        <button class="btn btn-outline" id="btnPrev">Previous</button>
        <button class="btn btn-primary" id="btnNext">Next</button>
      </div>
    </div>
  </section>
  `;
}

// ----- Demo plot registry (for step 2) -----
const PLOTS = [
  { id: 'PL-700', village: 'Kanakapura', area: 3.1, crop: 'Ragi' },
  { id: 'PL-701', village: 'Ramanagara', area: 3.8, crop: 'Paddy' },
  { id: 'PL-702', village: 'Magadi', area: 4.5, crop: 'Coconut' },
  { id: 'PL-703', village: 'Hunsur', area: 2.4, crop: 'Sugarcane' },
  { id: 'PL-704', village: 'Kanakapura', area: 5.2, crop: 'Ragi' },
  { id: 'PL-705', village: 'Channapatna', area: 3.1, crop: 'Paddy' },
  { id: 'PL-706', village: 'Bidadi', area: 1.7, crop: 'Ragi' },
  { id: 'PL-707', village: 'Nelamangala', area: 2.9, crop: 'Coconut' },
];

// ----- Step templates (render from state) -----
function step1(state) {
  return `
  <div class="panel form wiz-panel">
    <div class="wiz-section-head">
      <div>
        <div class="card-title">Basics</div>
        <div class="card-sub">Season, year, project and owner</div>
      </div>
      <span class="chip chip-ghost">Required</span>
    </div>

    <div class="form-grid">
      <div class="f-field">
        <div class="f-label">Season</div>
        <select class="f-select" id="season">
          ${['Kharif', 'Rabi', 'Zaid'].map(x => `<option ${state.season === x ? 'selected' : ''}>${x}</option>`).join('')}
        </select>
      </div>

      <div class="f-field">
        <div class="f-label">Year</div>
        <select class="f-select" id="year">
          ${['2026', '2025', '2024'].map(x => `<option ${String(state.year) === x ? 'selected' : ''}>${x}</option>`).join('')}
        </select>
      </div>

      <div class="f-field">
        <div class="f-label">Project</div>
        <select class="f-select" id="project">
          ${[
      'Regenerative Agriculture Program',
      'Soil Carbon Boost Initiative',
      'Agroforestry Expansion',
      'Watershed Recovery Plan'
    ].map(x => `<option ${state.project === x ? 'selected' : ''}>${x}</option>`).join('')}
        </select>
      </div>

      <div class="f-field">
        <div class="f-label">Owner</div>
        <select class="f-select" id="owner">
          ${['Field Ops', 'GIS Team', 'Audit Desk', 'Program Lead'].map(x => `<option ${state.owner === x ? 'selected' : ''}>${x}</option>`).join('')}
        </select>
      </div>

      <div class="f-field" style="grid-column:1/-1">
        <div class="f-label">Notes</div>
        <textarea class="f-textarea" id="notes" placeholder="Cycle purpose and notes">${state.notes || ''}</textarea>
        <div class="f-hint">Tip: mention baseline practice and expected interventions (demo).</div>
      </div>

      <div class="wiz-inline-kpis" style="grid-column:1/-1">
        <div class="kpi">
          <div class="k">Default status</div>
          <div class="v"><span class="chip chip-ghost">DRAFT</span></div>
        </div>
        <div class="kpi">
          <div class="k">Compliance</div>
          <div class="v"><span class="chip chip-orange">Requires review</span></div>
        </div>
        <div class="kpi">
          <div class="k">Estimate</div>
          <div class="v"><span class="chip chip-blue">Carbon cycle</span></div>
        </div>
      </div>
    </div>
  </div>
  `;
}

function step2(state) {
  const q = (state.plotQuery || '').toLowerCase();
  const filtered = PLOTS.filter(p => {
    const s = `${p.id} ${p.village} ${p.crop} ${p.area}`.toLowerCase();
    return s.includes(q);
  });

  return `
  <div class="panel wiz-panel" style="padding:14px">
    <div class="wiz-section-head">
      <div>
        <div class="card-title">Select Plots</div>
        <div class="card-sub">Choose plots included in this cycle (demo)</div>
      </div>
      <span class="chip chip-blue">${state.selectedPlots.length} selected</span>
    </div>

    <div class="wiz-plot-top">
      <div class="wiz-search">
        <span class="icon">🔎</span>
        <input class="f-input" id="plotSearch" placeholder="Search PL-700, Kanakapura, Ragi..." value="${state.plotQuery || ''}">
      </div>

      <div class="wiz-chiprow" id="selChips">
        ${state.selectedPlots.length ? state.selectedPlots.map(id => {
    const p = PLOTS.find(x => x.id === id);
    return `<button class="chip chip-ghost" data-action="removePlot" data-id="${id}" title="Remove">
            <strong>${id}</strong> · ${p?.village || ''} ✕
          </button>`;
  }).join('') : `<span class="f-hint">No plots selected yet. Click rows to add.</span>`}
      </div>
    </div>

    <div class="wiz-plot-list">
      ${filtered.map(p => {
    const on = state.selectedPlots.includes(p.id);
    return `
        <button class="wiz-plot-row ${on ? 'on' : ''}" data-action="togglePlot" data-id="${p.id}">
          <div class="l">
            <div class="id">${p.id}</div>
            <div class="meta">${p.village} • ${p.area.toFixed(1)} ha</div>
          </div>
          <div class="r">
            <span class="chip chip-blue">${p.crop}</span>
            <span class="status ${on ? 'ok' : 'warn'}">${on ? 'SELECTED' : 'ADD'}</span>
          </div>
        </button>
        `;
  }).join('')}
    </div>

    <div class="wiz-footnote">
      <span class="chip chip-ghost">Demo</span>
      <span class="f-hint">In real system: search by custodian, geo, crop, mapping status.</span>
    </div>
  </div>
  `;
}

function step3(state) {
  return `
  <div class="panel form wiz-panel">
    <div class="wiz-section-head">
      <div>
        <div class="card-title">Inputs & Practices</div>
        <div class="card-sub">Capture interventions for MRV (demo)</div>
      </div>
      <span class="chip chip-ghost">Optional</span>
    </div>

    <div class="form-grid">
      <div class="f-field">
        <div class="f-label">Fertilizer (kg/ha)</div>
        <input class="f-input" id="fert" placeholder="e.g., 22" value="${state.fert || ''}" />
        <div class="f-hint">Demo: numeric input (no strict validation)</div>
      </div>

      <div class="f-field">
        <div class="f-label">Irrigation</div>
        <select class="f-select" id="irr">
          ${['Rainfed', 'Canal', 'Borewell', 'Drip'].map(x => `<option ${state.irr === x ? 'selected' : ''}>${x}</option>`).join('')}
        </select>
      </div>

      <div class="f-field">
        <div class="f-label">Residue handling</div>
        <select class="f-select" id="residue">
          ${['Mulch', 'Removed', 'Burning (avoid)'].map(x => `<option ${state.residue === x ? 'selected' : ''}>${x}</option>`).join('')}
        </select>
      </div>

      <div class="f-field">
        <div class="f-label">Soil sampling</div>
        <select class="f-select" id="sampling">
          ${['Planned', 'Completed', 'Not required'].map(x => `<option ${state.sampling === x ? 'selected' : ''}>${x}</option>`).join('')}
        </select>
      </div>

      <div class="f-field" style="grid-column:1/-1">
        <div class="f-label">Interventions</div>
        <textarea class="f-textarea" id="interventions" placeholder="Biochar, compost, cover crops...">${state.interventions || ''}</textarea>
      </div>

      <div class="wiz-badges" style="grid-column:1/-1">
        <span class="chip chip-ghost">MRV ready</span>
        <span class="chip chip-blue">Practice logging</span>
        <span class="chip chip-orange">Audit friendly</span>
      </div>
    </div>
  </div>
  `;
}

function step4(state) {
  const selected = state.selectedPlots.map(id => PLOTS.find(p => p.id === id)).filter(Boolean);
  const totalArea = selected.reduce((a, p) => a + p.area, 0);

  return `
  <div class="panel wiz-panel" style="padding:14px">
    <div class="wiz-section-head">
      <div>
        <div class="card-title">Review</div>
        <div class="card-sub">Confirm inputs before submitting (demo)</div>
      </div>
      <span class="chip chip-orange">Ready</span>
    </div>

    <div class="grid" style="grid-template-columns:1fr 1fr; gap:12px">
      <div class="panel" style="padding:14px">
        <div class="title" style="font-weight:900;margin-bottom:10px">Summary</div>

        <div class="wiz-review-grid">
          <div class="item"><div class="k">Season</div><div class="v">${state.season || '—'}</div></div>
          <div class="item"><div class="k">Year</div><div class="v">${state.year || '—'}</div></div>
          <div class="item" style="grid-column:1/-1"><div class="k">Project</div><div class="v">${state.project || '—'}</div></div>
          <div class="item"><div class="k">Owner</div><div class="v">${state.owner || '—'}</div></div>
          <div class="item"><div class="k">Status</div><div class="v"><span class="chip chip-ghost">DRAFT</span></div></div>
          <div class="item" style="grid-column:1/-1"><div class="k">Notes</div><div class="v">${state.notes ? esc(state.notes) : '—'}</div></div>
        </div>

        <div class="wiz-mini-cards">
          <div class="mini">
            <div class="k">Plots selected</div>
            <div class="v">${selected.length}</div>
          </div>
          <div class="mini">
            <div class="k">Total area</div>
            <div class="v">${totalArea.toFixed(1)} ha</div>
          </div>
          <div class="mini">
            <div class="k">Irrigation</div>
            <div class="v">${state.irr || '—'}</div>
          </div>
        </div>
      </div>

      <div class="panel" style="padding:14px">
        <div class="t-toolbar">
          <div class="title">Checklist</div>
          <div class="right"><span class="chip chip-orange">Ready</span></div>
        </div>

        <div style="padding:14px;display:grid;gap:10px">
          <label class="f-check"><input type="checkbox" checked> <span>Season, year and owner set</span></label>
          <label class="f-check"><input type="checkbox" ${selected.length ? 'checked' : ''}> <span>Plots selected</span></label>
          <label class="f-check"><input type="checkbox" checked> <span>Input interventions recorded</span></label>
          <label class="f-check"><input type="checkbox" checked> <span>Cycle status defaults to DRAFT</span></label>
        </div>

        <div class="wiz-selected-list">
          <div class="title" style="font-weight:900;margin-top:6px">Selected plots</div>
          ${selected.length ? selected.map(p => `
            <div class="row">
              <div class="l"><strong>${p.id}</strong> • ${p.village}</div>
              <div class="r"><span class="chip chip-blue">${p.crop}</span> <span class="chip chip-ghost">${p.area.toFixed(1)} ha</span></div>
            </div>
          `).join('') : `<div class="f-hint" style="padding:10px 0">No plots selected.</div>`}
        </div>
      </div>
    </div>
  </div>
  `;
}

// ----- helpers -----
function esc(s) {
  const v = String(s ?? '');
  return v.replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }

export function bindCyclesWizard(root, { toast }) {
  let step = 1;

  // wizard state (demo)
  const state = {
    season: 'Kharif',
    year: '2026',
    project: 'Regenerative Agriculture Program',
    owner: 'Field Ops',
    notes: '',
    selectedPlots: ['PL-700', 'PL-701'],
    plotQuery: '',
    fert: '',
    irr: 'Rainfed',
    residue: 'Mulch',
    sampling: 'Planned',
    interventions: '',
  };

  const body = root.querySelector('#wizBody');
  const stepsEl = root.querySelector('#wizSteps');
  const meta = root.querySelector('#wizMeta');
  const bar = root.querySelector('#wizBar');

  const btnPrev = root.querySelector('#btnPrev');
  const btnNext = root.querySelector('#btnNext');

  const render = () => {
    // render step body
    const tmpl = [null, step1, step2, step3, step4][step];
    body.innerHTML = tmpl(state);

    // update stepper state
    stepsEl.querySelectorAll('.step').forEach(s => {
      const n = Number(s.getAttribute('data-step'));
      s.classList.toggle('active', n === step);
      s.classList.toggle('done', n < step);
    });

    if (meta) meta.textContent = `Step ${step} of 4`;
    if (bar) bar.style.width = `${((step - 1) / 3) * 100}%`;

    // buttons
    if (btnPrev) btnPrev.disabled = step === 1;
    if (btnNext) btnNext.textContent = step === 4 ? 'Finish' : 'Next';

    // focus first input (polish)
    setTimeout(() => {
      const first = body.querySelector('input,select,textarea,button');
      first?.focus?.();
    }, 10);
  };

  const syncStepState = () => {
    // Step 1
    const season = body.querySelector('#season')?.value;
    const year = body.querySelector('#year')?.value;
    const project = body.querySelector('#project')?.value;
    const owner = body.querySelector('#owner')?.value;
    const notes = body.querySelector('#notes')?.value;

    if (season) state.season = season;
    if (year) state.year = year;
    if (project) state.project = project;
    if (owner) state.owner = owner;
    if (notes != null) state.notes = notes;

    // Step 2
    const q = body.querySelector('#plotSearch')?.value;
    if (q != null) state.plotQuery = q;

    // Step 3
    const fert = body.querySelector('#fert')?.value;
    const irr = body.querySelector('#irr')?.value;
    const residue = body.querySelector('#residue')?.value;
    const sampling = body.querySelector('#sampling')?.value;
    const interventions = body.querySelector('#interventions')?.value;

    if (fert != null) state.fert = fert;
    if (irr) state.irr = irr;
    if (residue) state.residue = residue;
    if (sampling) state.sampling = sampling;
    if (interventions != null) state.interventions = interventions;
  };

  const validateStep = () => {
    // minimal required validation for demo polish
    if (step === 1) {
      const ok = !!(state.season && state.year && state.project && state.owner);
      if (!ok) toast?.('Cycle', 'Please complete Season, Year, Project and Owner.');
      return ok;
    }
    if (step === 2) {
      const ok = state.selectedPlots.length > 0;
      if (!ok) toast?.('Cycle', 'Select at least one plot to continue (demo).');
      return ok;
    }
    return true;
  };

  // Events: prev/next
  btnPrev?.addEventListener('click', () => {
    syncStepState();
    step = clamp(step - 1, 1, 4);
    render();
  });

  btnNext?.addEventListener('click', () => {
    syncStepState();

    // if last step, finish
    if (step === 4) {
      toast?.('Cycle', 'Submitted (demo).');
      return;
    }

    if (!validateStep()) return;
    step = clamp(step + 1, 1, 4);
    render();
  });

  // click on stepper
  stepsEl?.addEventListener('click', (e) => {
    const s = e.target.closest('.step');
    if (!s) return;
    syncStepState();
    const target = Number(s.getAttribute('data-step')) || 1;

    // prevent jumping forward past validation
    if (target > step) {
      if (!validateStep()) return;
    }
    step = clamp(target, 1, 4);
    render();
  });

  // delegated actions inside body (plots step)
  body?.addEventListener('input', (e) => {
    if (e.target?.id === 'plotSearch') {
      syncStepState();
      render();
    }
  });

  body?.addEventListener('click', (e) => {
    const a = e.target.closest?.('[data-action]');
    if (!a) return;

    const action = a.getAttribute('data-action');
    const id = a.getAttribute('data-id');

    if (action === 'togglePlot' && id) {
      const idx = state.selectedPlots.indexOf(id);
      if (idx >= 0) state.selectedPlots.splice(idx, 1);
      else state.selectedPlots.push(id);
      render();
      return;
    }

    if (action === 'removePlot' && id) {
      state.selectedPlots = state.selectedPlots.filter(x => x !== id);
      render();
      return;
    }
  });

  // finish button (top right)
  root.addEventListener('click', (e) => {
    if (e.target.closest('[data-action="finish"]')) {
      syncStepState();
      if (step !== 4) {
        toast?.('Cycle', 'Please complete the wizard before finishing.');
        return;
      }
      toast?.('Cycle', 'Submitted (demo).');
    }
  });

  render();
}