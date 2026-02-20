export function ProjectsNew() {
  return `
  <section class="page pg-projects">
    <div class="page-head">
      <div>
        <div class="ph-title">Create Project</div>
        <div class="ph-meta">Wizard-style demo (no backend)</div>
      </div>
      <div class="u-right" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
        <button class="btn btn-outline" data-nav="projects">Back</button>
        <button class="btn btn-primary" data-action="save">Save</button>
      </div>
    </div>

    <div class="panel wizard">
      <div class="top">
        <div class="stepper" id="projStepper" aria-label="Project wizard steps">
          <div class="step active" data-step="0">
            <div class="num">1</div>
            <div class="label"><div class="t">Basics</div><div class="s">Identity + scope</div></div>
          </div>
          <div class="step" data-step="1">
            <div class="num">2</div>
            <div class="label"><div class="t">Method</div><div class="s">Approach + boundaries</div></div>
          </div>
          <div class="step" data-step="2">
            <div class="num">3</div>
            <div class="label"><div class="t">Monitoring</div><div class="s">MRV configuration</div></div>
          </div>
          <div class="step" data-step="3">
            <div class="num">4</div>
            <div class="label"><div class="t">Review</div><div class="s">Validate + finalize</div></div>
          </div>
        </div>
        <span class="chip chip-orange">Demo Wizard</span>
      </div>

      <div class="wiz-meta">
        <div class="left">
          <span class="badge blue" id="wizStepBadge">Step 1 of 4</span>
          <div class="wiz-progress" aria-label="Wizard progress">
            <i id="wizProgressBar"></i>
          </div>
        </div>
        <div class="right">
          <span class="badge orange" id="wizHealthBadge">Draft</span>
          <span class="badge green" id="wizAutoSaveBadge" style="display:none">Autosaved</span>
        </div>
      </div>

      <div class="wiz-grid">
        <!-- LEFT: step content -->
        <div class="wiz-step">
          <div class="step-title">
            <div>
              <div class="h" id="wizTitle">Project Basics</div>
              <div class="p" id="wizSubtitle">Name, region, stage and a crisp objective statement.</div>
            </div>
            <span class="badge blue" id="wizPill">Required</span>
          </div>

          <!-- STEP 0 -->
          <div class="wiz-pane" data-pane="0">
            <div class="panel form" style="box-shadow:none; padding:0; border:none; background:transparent">
              <div class="form-grid">
                <div class="f-field" style="grid-column:1/-1" data-key="name">
                  <div class="f-label">Project Name <span class="req">*</span></div>
                  <input class="f-input" id="p_name" placeholder="e.g., Soil Carbon Boost Initiative" />
                  <div class="hint">Use a unique, stakeholder-friendly name (avoid internal codes).</div>
                  <div class="err">Project name is required.</div>
                </div>

                <div class="f-field" data-key="method">
                  <div class="f-label">Methodology <span class="req">*</span></div>
                  <select class="f-select" id="p_method">
                    <option value="">Select</option>
                    <option>ARR</option>
                    <option>ALM</option>
                    <option>REDD+</option>
                    <option>AFOLU</option>
                    <option>Soil Organic Carbon</option>
                  </select>
                  <div class="hint">Pick the primary methodology driving credit issuance.</div>
                  <div class="err">Select a methodology.</div>
                </div>

                <div class="f-field" data-key="region">
                  <div class="f-label">Region <span class="req">*</span></div>
                  <select class="f-select" id="p_region">
                    <option value="">Select</option>
                    <option>Bengaluru Rural</option>
                    <option>Mandya</option>
                    <option>Mysuru</option>
                    <option>Hassan</option>
                    <option>Tumakuru</option>
                  </select>
                  <div class="hint">This drives default sampling templates and reporting context.</div>
                  <div class="err">Select a region.</div>
                </div>

                <div class="f-field" data-key="stage">
                  <div class="f-label">Stage</div>
                  <select class="f-select" id="p_stage">
                    <option>DRAFT</option>
                    <option>ACTIVE</option>
                    <option>REVIEW</option>
                    <option>ON HOLD</option>
                  </select>
                  <div class="hint">Stage is a UI status for demo; no workflow engine.</div>
                </div>

                <div class="f-field" style="grid-column:1/-1" data-key="objective">
                  <div class="f-label">Objective <span class="req">*</span></div>
                  <textarea class="f-textarea" id="p_objective" placeholder="Program objective and summary"></textarea>
                  <div class="hint">What change will this project create? Keep it measurable.</div>
                  <div class="err">Objective is required.</div>
                </div>
              </div>

              <div class="wiz-split"></div>

              <div class="form-grid">
                <div class="f-field" data-key="start">
                  <div class="f-label">Start Date</div>
                  <input class="f-input" id="p_start" type="date" />
                  <div class="hint">Used for baseline/monitoring cycle alignment.</div>
                </div>
                <div class="f-field" data-key="duration">
                  <div class="f-label">Crediting Period (years)</div>
                  <select class="f-select" id="p_years">
                    <option>5</option><option>7</option><option>10</option><option>20</option><option>30</option>
                  </select>
                  <div class="hint">Demo default; adjust later when backend exists.</div>
                </div>
              </div>
            </div>
          </div>

          <!-- STEP 1 -->
          <div class="wiz-pane" data-pane="1" style="display:none">
            <div class="panel form" style="box-shadow:none; padding:0; border:none; background:transparent">
              <div class="form-grid">
                <div class="f-field" style="grid-column:1/-1" data-key="boundary">
                  <div class="f-label">Project Boundary Notes <span class="req">*</span></div>
                  <textarea class="f-textarea" id="p_boundary" placeholder="Describe boundaries, exclusions, and leakage considerations"></textarea>
                  <div class="hint">Capture what’s in/out of scope (plots, villages, land-use types).</div>
                  <div class="err">Boundary notes are required.</div>
                </div>

                <div class="f-field" data-key="baseline">
                  <div class="f-label">Baseline Scenario <span class="req">*</span></div>
                  <select class="f-select" id="p_baseline">
                    <option value="">Select</option>
                    <option>Business as usual</option>
                    <option>Degradation trend</option>
                    <option>Historical land-use baseline</option>
                    <option>Modeled baseline</option>
                  </select>
                  <div class="hint">Determines counterfactual emissions/removals.</div>
                  <div class="err">Select a baseline scenario.</div>
                </div>

                <div class="f-field" data-key="additionality">
                  <div class="f-label">Additionality Evidence</div>
                  <select class="f-select" id="p_additionality">
                    <option>Investment barrier</option>
                    <option>Regulatory surplus</option>
                    <option>Common practice</option>
                    <option>Technology barrier</option>
                  </select>
                  <div class="hint">Demo dropdown; attach evidence docs later.</div>
                </div>

                <div class="f-field" style="grid-column:1/-1" data-key="activities">
                  <div class="f-label">Core Activities <span class="req">*</span></div>
                  <input class="f-input" id="p_activities" placeholder="e.g., cover crops, reduced tillage, compost addition" />
                  <div class="hint">Comma-separated is fine for demo.</div>
                  <div class="err">Add at least one activity.</div>
                </div>
              </div>
            </div>
          </div>

          <!-- STEP 2 -->
          <div class="wiz-pane" data-pane="2" style="display:none">
            <div class="panel form" style="box-shadow:none; padding:0; border:none; background:transparent">
              <div class="form-grid">
                <div class="f-field" data-key="mrv">
                  <div class="f-label">MRV Mode <span class="req">*</span></div>
                  <select class="f-select" id="p_mrv">
                    <option value="">Select</option>
                    <option>Remote sensing + field sampling</option>
                    <option>Field sampling only</option>
                    <option>Model-based + periodic verification</option>
                  </select>
                  <div class="hint">Monitoring approach impacts cost and audit readiness.</div>
                  <div class="err">Select an MRV mode.</div>
                </div>

                <div class="f-field" data-key="frequency">
                  <div class="f-label">Monitoring Frequency</div>
                  <select class="f-select" id="p_frequency">
                    <option>Quarterly</option>
                    <option>Half-yearly</option>
                    <option>Yearly</option>
                  </select>
                  <div class="hint">Use yearly for stable programs; quarterly for intensive pilots.</div>
                </div>

                <div class="f-field" data-key="samples">
                  <div class="f-label">Sampling Intensity</div>
                  <select class="f-select" id="p_samples">
                    <option>Low</option><option>Medium</option><option>High</option>
                  </select>
                  <div class="hint">Demo presets; later convert to statistical plan.</div>
                </div>

                <div class="f-field" data-key="verification">
                  <div class="f-label">Verification Body</div>
                  <select class="f-select" id="p_vvb">
                    <option>— TBD —</option>
                    <option>DNV</option>
                    <option>TÜV SÜD</option>
                    <option>SGS</option>
                    <option>Bureau Veritas</option>
                  </select>
                  <div class="hint">Optional in demo; set during review stage.</div>
                </div>

                <div class="f-field" style="grid-column:1/-1" data-key="risks">
                  <div class="f-label">Key Risks & Mitigation <span class="req">*</span></div>
                  <textarea class="f-textarea" id="p_risks" placeholder="List risks (reversal, leakage, adoption) and mitigation plan"></textarea>
                  <div class="hint">This appears in review summary and future audit pack.</div>
                  <div class="err">Risks & mitigation are required.</div>
                </div>
              </div>
            </div>
          </div>

          <!-- STEP 3: REVIEW -->
          <div class="wiz-pane" data-pane="3" style="display:none">
            <div class="review">
              <div class="box">
                <div class="h">Snapshot</div>
                <div class="kv" id="p_review_kv"></div>
              </div>

              <div class="box">
                <div class="h">Narrative</div>
                <div style="color:rgba(2,6,23,.70); font-size:12.5px; line-height:1.45" id="p_review_text"></div>
              </div>

              <div class="box">
                <div class="h">Ready to save?</div>
                <div style="color:rgba(2,6,23,.62); font-size:12.5px; line-height:1.45">
                  This is a <b>demo wizard</b> — clicking Save will show a toast and keep the UI state.  
                  Later, you can wire this to your API and persist the payload.
                </div>
              </div>
            </div>
          </div>

          <!-- sticky actions -->
          <div class="wiz-actions">
            <div class="left">
              <button class="btn btn-outline" data-action="prev">Prev</button>
              <button class="btn btn-outline" data-action="cancel" data-nav="projects">Cancel</button>
              <span class="small" id="wizTip">Tip: You can click steps to jump.</span>
            </div>
            <div class="right">
              <button class="btn btn-outline" data-action="draft">Save Draft</button>
              <button class="btn btn-primary" data-action="next">Next</button>
            </div>
          </div>
        </div>

        <!-- RIGHT: live summary -->
        <aside class="wiz-summary" aria-label="Project summary">
          <div class="t">Live Summary</div>
          <div class="sum-list">
            <div class="sum-item"><div class="k">Name</div><div class="v" id="s_name">—</div></div>
            <div class="sum-item"><div class="k">Method</div><div class="v" id="s_method">—</div></div>
            <div class="sum-item"><div class="k">Region</div><div class="v" id="s_region">—</div></div>
            <div class="sum-item"><div class="k">Stage</div><div class="v" id="s_stage">DRAFT</div></div>
            <div class="sum-item"><div class="k">MRV</div><div class="v" id="s_mrv">—</div></div>
            <div class="sum-item"><div class="k">Frequency</div><div class="v" id="s_freq">Yearly</div></div>
          </div>
          <div class="sum-mini" id="s_obj">
            Objective will appear here as you type.
          </div>
        </aside>
      </div>
    </div>
  </section>
  `;
}

export function bindProjectsNew(root, { toast }) {
  const $ = (sel) => root.querySelector(sel);
  const $$ = (sel) => Array.from(root.querySelectorAll(sel));

  // --- state ---
  let step = 0;
  const total = 4;

  const state = {
    name: "",
    method: "",
    region: "",
    stage: "DRAFT",
    objective: "",
    start: "",
    years: "5",
    boundary: "",
    baseline: "",
    additionality: "Investment barrier",
    activities: "",
    mrv: "",
    frequency: "Yearly",
    samples: "Low",
    vvb: "— TBD —",
    risks: ""
  };

  // --- elements ---
  const stepper = $("#projStepper");
  const panes = $$(".wiz-pane");
  const steps = $$("#projStepper .step");
  const progressBar = $("#wizProgressBar");
  const stepBadge = $("#wizStepBadge");
  const title = $("#wizTitle");
  const subtitle = $("#wizSubtitle");
  const pill = $("#wizPill");
  const healthBadge = $("#wizHealthBadge");
  const autosaveBadge = $("#wizAutoSaveBadge");

  // inputs
  const bindInput = (id, key, transform) => {
    const el = $(id);
    if (!el) return;
    const read = () => (transform ? transform(el.value) : el.value);
    el.addEventListener("input", () => {
      state[key] = read();
      syncSummary();
      markAutosaved();
      clearInvalidFor(el);
      if (step === 3) renderReview();
    });
    el.addEventListener("change", () => {
      state[key] = read();
      syncSummary();
      markAutosaved();
      clearInvalidFor(el);
      if (step === 3) renderReview();
    });
  };

  bindInput("#p_name", "name", v => v.trim());
  bindInput("#p_method", "method", v => v.trim());
  bindInput("#p_region", "region", v => v.trim());
  bindInput("#p_stage", "stage", v => v.trim());
  bindInput("#p_objective", "objective", v => v.trim());
  bindInput("#p_start", "start", v => v.trim());
  bindInput("#p_years", "years", v => v.trim());

  bindInput("#p_boundary", "boundary", v => v.trim());
  bindInput("#p_baseline", "baseline", v => v.trim());
  bindInput("#p_additionality", "additionality", v => v.trim());
  bindInput("#p_activities", "activities", v => v.trim());

  bindInput("#p_mrv", "mrv", v => v.trim());
  bindInput("#p_frequency", "frequency", v => v.trim());
  bindInput("#p_samples", "samples", v => v.trim());
  bindInput("#p_vvb", "vvb", v => v.trim());
  bindInput("#p_risks", "risks", v => v.trim());

  // --- helpers ---
  function setText(sel, val) {
    const el = $(sel);
    if (el) el.textContent = val;
  }

  function markAutosaved() {
    autosaveBadge.style.display = "inline-flex";
    autosaveBadge.textContent = "Autosaved";
    clearTimeout(markAutosaved._t);
    markAutosaved._t = setTimeout(() => {
      autosaveBadge.style.display = "none";
    }, 900);
  }

  function syncSummary() {
    setText("#s_name", state.name || "—");
    setText("#s_method", state.method || "—");
    setText("#s_region", state.region || "—");
    setText("#s_stage", state.stage || "DRAFT");
    setText("#s_mrv", state.mrv || "—");
    setText("#s_freq", state.frequency || "Yearly");

    const obj = $("#s_obj");
    if (obj) obj.textContent = state.objective ? state.objective : "Objective will appear here as you type.";

    healthBadge.textContent = state.stage === "ACTIVE" ? "Active" : (state.stage === "REVIEW" ? "In Review" : "Draft");
  }

  function clearInvalidFor(inputEl) {
    const field = inputEl.closest(".f-field");
    if (field) field.classList.remove("invalid");
  }

  function setInvalidByKey(key) {
    const field = root.querySelector(`.f-field[data-key="${key}"]`);
    if (field) field.classList.add("invalid");
  }

  function paneTitles(idx) {
    if (idx === 0) return ["Project Basics", "Name, region, stage and a crisp objective statement.", "Required"];
    if (idx === 1) return ["Method & Boundary", "Define the baseline, activities, and project boundaries.", "Required"];
    if (idx === 2) return ["Monitoring Setup", "Configure MRV mode, frequency and risk mitigation.", "Required"];
    return ["Review & Finalize", "Confirm the details before saving the project.", "Ready"];
  }

  function updateUI() {
    panes.forEach((p, i) => p.style.display = (i === step ? "" : "none"));

    steps.forEach((s, i) => {
      s.classList.toggle("active", i === step);
      // mark previous ones as "done" when you move ahead
      s.classList.toggle("done", i < step);
    });

    const pct = Math.round(((step + 1) / total) * 100);
    progressBar.style.width = `${pct}%`;
    stepBadge.textContent = `Step ${step + 1} of ${total}`;

    const [h, p, pillText] = paneTitles(step);
    title.textContent = h;
    subtitle.textContent = p;
    pill.textContent = pillText;
    pill.className = `badge ${step === 3 ? "green" : "blue"}`;

    // button labels
    const nextBtn = root.querySelector('[data-action="next"]');
    if (nextBtn) nextBtn.textContent = step === 3 ? "Save Project" : "Next";

    const prevBtn = root.querySelector('[data-action="prev"]');
    if (prevBtn) prevBtn.disabled = step === 0;

    if (step === 3) renderReview();
  }

  function validateCurrentStep() {
    // clear invalid state for current pane only
    const pane = root.querySelector(`.wiz-pane[data-pane="${step}"]`);
    if (pane) pane.querySelectorAll(".f-field.invalid").forEach(x => x.classList.remove("invalid"));

    if (step === 0) {
      let ok = true;
      if (!state.name) { setInvalidByKey("name"); ok = false; }
      if (!state.method) { setInvalidByKey("method"); ok = false; }
      if (!state.region) { setInvalidByKey("region"); ok = false; }
      if (!state.objective) { setInvalidByKey("objective"); ok = false; }
      if (!ok) toast?.("Validation", "Please fill required fields in Basics.");
      return ok;
    }

    if (step === 1) {
      let ok = true;
      if (!state.boundary) { setInvalidByKey("boundary"); ok = false; }
      if (!state.baseline) { setInvalidByKey("baseline"); ok = false; }
      if (!state.activities) { setInvalidByKey("activities"); ok = false; }
      if (!ok) toast?.("Validation", "Please complete Method requirements.");
      return ok;
    }

    if (step === 2) {
      let ok = true;
      if (!state.mrv) { setInvalidByKey("mrv"); ok = false; }
      if (!state.risks) { setInvalidByKey("risks"); ok = false; }
      if (!ok) toast?.("Validation", "Please complete Monitoring requirements.");
      return ok;
    }

    return true;
  }

  function gotoStep(n) {
    if (n < 0) n = 0;
    if (n > total - 1) n = total - 1;
    step = n;
    updateUI();
  }

  function renderReview() {
    const kv = $("#p_review_kv");
    const narrative = $("#p_review_text");
    if (!kv || !narrative) return;

    const rows = [
      ["Project Name", state.name || "—"],
      ["Methodology", state.method || "—"],
      ["Region", state.region || "—"],
      ["Stage", state.stage || "DRAFT"],
      ["Start Date", state.start || "—"],
      ["Crediting Period", `${state.years || "—"} years`],
      ["Baseline", state.baseline || "—"],
      ["Activities", state.activities || "—"],
      ["MRV Mode", state.mrv || "—"],
      ["Monitoring", state.frequency || "—"],
      ["Sampling", state.samples || "—"],
      ["Verification", state.vvb || "—"],
    ];

    kv.innerHTML = rows.map(([k, v]) => `
      <div class="r"><div class="k">${escapeHtml(k)}</div><div class="v">${escapeHtml(v)}</div></div>
    `).join("");

    const text = `
      <b>Objective:</b> ${escapeHtml(state.objective || "—")}<br/><br/>
      <b>Boundary notes:</b> ${escapeHtml(state.boundary || "—")}<br/><br/>
      <b>Risks & mitigation:</b> ${escapeHtml(state.risks || "—")}
    `;
    narrative.innerHTML = text;
  }

  function escapeHtml(s) {
    return String(s ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  // --- events ---
  root.addEventListener("click", (e) => {
    const stepEl = e.target.closest(".stepper .step");
    if (stepEl) {
      const n = Number(stepEl.getAttribute("data-step") || "0");
      // allow jumping only to completed steps OR next immediate step
      const allowed = (n <= step) || (n === step + 1 && validateCurrentStep());
      if (allowed) gotoStep(n);
      else toast?.("Wizard", "Complete current step before jumping ahead.");
      return;
    }

    const btn = e.target.closest("[data-action]");
    if (!btn) return;

    const act = btn.getAttribute("data-action");

    if (act === "prev") {
      gotoStep(step - 1);
      return;
    }

    if (act === "next") {
      if (!validateCurrentStep()) return;
      if (step < total - 1) gotoStep(step + 1);
      else {
        // final save on review
        toast?.("Project", "Saved (demo).");
      }
      return;
    }

    if (act === "draft") {
      // light validation: none; just mark stage and toast
      state.stage = state.stage || "DRAFT";
      const stageSel = $("#p_stage");
      if (stageSel) stageSel.value = state.stage;
      syncSummary();
      toast?.("Project", "Draft saved (demo).");
      return;
    }

    if (act === "save") {
      // top-right save always works, but validate first for polish
      const ok = (step === 3) ? true : validateCurrentStep();
      if (!ok) return;
      toast?.("Project", "Saved (demo).");
      return;
    }
  });

  // initial
  syncSummary();
  updateUI();
}