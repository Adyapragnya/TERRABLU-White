// src/pages/Custodians.js
import { demo } from "../data.js";

/**
 * Custodians — “People Directory”-style page:
 * - KPI summary cards
 * - Tabs (All / Verified / Pending / Under Review)
 * - Search + filters
 * - Responsive, datatable-like table with sticky header
 * - Demo-only actions (View/Edit) via modal
 */

const STATUS = {
  VERIFIED: { label: "Verified", tone: "ok" },
  PENDING: { label: "Pending", tone: "warn" },
  "UNDER REVIEW": { label: "Under Review", tone: "ghost" },
};

const TYPE_TONES = {
  Cooperative: "blue",
  Trust: "purple",
  Association: "orange",
  Board: "ghost",
};

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}
function escapeHtml(s = "") {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
function initials(name = "") {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  const a = (parts[0] || "?")[0] || "?";
  const b = (parts[1] || "")[0] || "";
  return (a + b).toUpperCase();
}
function chipToneForType(type = "") {
  return TYPE_TONES[type] || "ghost";
}
function statusMeta(s = "") {
  return STATUS[s] || { label: s || "—", tone: "ghost" };
}
function uniq(arr) {
  return [...new Set(arr)];
}

function computeStats(list) {
  const total = list.length;
  const verified = list.filter((x) => x.status === "VERIFIED").length;
  const pending = list.filter((x) => x.status === "PENDING").length;
  const review = list.filter((x) => x.status === "UNDER REVIEW").length;
  return { total, verified, pending, review };
}

function buildOptions(values, placeholder = "All") {
  const opts = uniq(values.filter(Boolean)).sort();
  return [`<option value="">${escapeHtml(placeholder)}</option>`]
    .concat(opts.map((v) => `<option value="${escapeHtml(v)}">${escapeHtml(v)}</option>`))
    .join("");
}

export function Custodians() {
  const list = demo.custodians || [];
  const stats = computeStats(list);

  const types = list.map((x) => x.type);
  const states = list.map((x) => x.state);

  return `
  <section class="page pg-custodians" data-page="custodians">
    <div class="page-head">
      <div>
        <div class="ph-title">Custodians</div>
        <div class="ph-meta">Organizations and groups responsible for land parcels</div>
      </div>
      <div class="u-right" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
        <button class="btn btn-outline" data-action="download">Export</button>
        <button class="btn btn-primary" data-nav="custodians_new">Create Custodian</button>
      </div>
    </div>

    <!-- KPI Cards -->
    <div class="cd-kpis">
      <div class="cd-kpi cd-kpi--blue">
        <div class="cd-kpi__top">
          <div class="cd-kpi__label">Total</div>
          <div class="cd-kpi__icon">👥</div>
        </div>
        <div class="cd-kpi__value" data-kpi="total">${stats.total}</div>
        <div class="cd-kpi__sub">Registry size</div>
      </div>

      <div class="cd-kpi cd-kpi--green">
        <div class="cd-kpi__top">
          <div class="cd-kpi__label">Verified</div>
          <div class="cd-kpi__icon">✅</div>
        </div>
        <div class="cd-kpi__value" data-kpi="verified">${stats.verified}</div>
        <div class="cd-kpi__sub">Eligible to manage plots</div>
      </div>

      <div class="cd-kpi cd-kpi--orange">
        <div class="cd-kpi__top">
          <div class="cd-kpi__label">Pending</div>
          <div class="cd-kpi__icon">⏳</div>
        </div>
        <div class="cd-kpi__value" data-kpi="pending">${stats.pending}</div>
        <div class="cd-kpi__sub">Needs onboarding</div>
      </div>

      <div class="cd-kpi cd-kpi--purple">
        <div class="cd-kpi__top">
          <div class="cd-kpi__label">Under Review</div>
          <div class="cd-kpi__icon">🧾</div>
        </div>
        <div class="cd-kpi__value" data-kpi="review">${stats.review}</div>
        <div class="cd-kpi__sub">Audit queue</div>
      </div>
    </div>

    <div class="panel cd-panel">
      <!-- Tabs -->
      <div class="cd-tabs" role="tablist">
        <button class="cd-tab is-active" data-tab="ALL" role="tab">
          All <span class="cd-count" data-count="all">${stats.total}</span>
        </button>
        <button class="cd-tab" data-tab="VERIFIED" role="tab">
          Verified <span class="cd-count" data-count="verified">${stats.verified}</span>
        </button>
        <button class="cd-tab" data-tab="PENDING" role="tab">
          Pending <span class="cd-count" data-count="pending">${stats.pending}</span>
        </button>
        <button class="cd-tab" data-tab="UNDER REVIEW" role="tab">
          Under Review <span class="cd-count" data-count="review">${stats.review}</span>
        </button>
      </div>

      <!-- Filters -->
      <div class="cd-filters">
        <div class="cd-search">
          <span class="cd-search__dot"></span>
          <input class="cd-input" id="cdSearch" placeholder="Search name, state, contact..." />
        </div>

        <div class="cd-filter">
          <label class="cd-filter__label">Type</label>
          <select class="cd-select" id="cdType">
            ${buildOptions(types, "All types")}
          </select>
        </div>

        <div class="cd-filter">
          <label class="cd-filter__label">State</label>
          <select class="cd-select" id="cdState">
            ${buildOptions(states, "All states")}
          </select>
        </div>

        <div class="cd-filter">
          <label class="cd-filter__label">Status</label>
          <select class="cd-select" id="cdStatus">
            <option value="">All status</option>
            <option value="VERIFIED">VERIFIED</option>
            <option value="PENDING">PENDING</option>
            <option value="UNDER REVIEW">UNDER REVIEW</option>
          </select>
        </div>

        <div class="cd-actions">
          <span class="cd-pill" id="cdCountPill">${stats.total} records</span>
          <button class="btn btn-outline" data-action="reset">Reset</button>
        </div>
      </div>

      <!-- Table -->
      <div class="cd-tableWrap" role="region" aria-label="Custodian table">
        <table class="cd-table">
          <thead>
            <tr>
              <th class="cd-th-check"><input type="checkbox" id="cdCheckAll" /></th>
              <th>Custodian</th>
              <th>Type</th>
              <th>Status</th>
              <th>State</th>
              <th>Contact</th>
              <th class="cd-th-right">Actions</th>
            </tr>
          </thead>
          <tbody id="cdTbody">
            ${renderRows(list)}
          </tbody>
        </table>
      </div>
    </div>
  </section>
  `;
}

function renderRows(list) {
  return (list || [])
    .map((c) => {
      const st = statusMeta(c.status);
      const tone = st.tone;
      const typeTone = chipToneForType(c.type);
      return `
      <tr data-id="${escapeHtml(c.id)}" data-status="${escapeHtml(c.status)}" data-type="${escapeHtml(
        c.type
      )}" data-state="${escapeHtml(c.state)}">
        <td class="cd-td-check">
          <input type="checkbox" class="cd-rowcheck" />
        </td>

        <td>
          <div class="cd-person">
            <div class="cd-avatar">${escapeHtml(initials(c.name))}</div>
            <div class="cd-person__meta">
              <div class="cd-person__name">${escapeHtml(c.name)}</div>
              <div class="cd-person__sub">
                <span class="cd-id">${escapeHtml(c.id)}</span>
              </div>
            </div>
          </div>
        </td>

        <td>
          <span class="cd-badge cd-badge--${typeTone}">${escapeHtml(c.type)}</span>
        </td>

        <td>
          <span class="cd-status cd-status--${tone}">
            <span class="cd-status__dot"></span>
            ${escapeHtml(st.label)}
          </span>
        </td>

        <td class="cd-muted">${escapeHtml(c.state || "—")}</td>
        <td class="cd-muted">${escapeHtml(c.contact || "—")}</td>

        <td class="cd-td-actions">
          <div class="cd-actionsRow">
            <button class="btn btn-ghost btn-icon" title="View" data-action="view" data-id="${escapeHtml(
        c.id
      )}">👁</button>
            <button class="btn btn-ghost btn-icon" title="Edit" data-action="edit" data-id="${escapeHtml(
        c.id
      )}">✎</button>
            <button class="btn btn-ghost btn-icon" title="More" data-action="more" data-id="${escapeHtml(
        c.id
      )}">⋯</button>
          </div>
        </td>
      </tr>`;
    })
    .join("");
}

export function bindCustodians(root, { openModal, toast }) {
  const page = root.querySelector('[data-page="custodians"]');
  if (!page) return;

  const list = demo.custodians || [];

  const tbody = page.querySelector("#cdTbody");
  const searchEl = page.querySelector("#cdSearch");
  const typeEl = page.querySelector("#cdType");
  const stateEl = page.querySelector("#cdState");
  const statusEl = page.querySelector("#cdStatus");
  const countPill = page.querySelector("#cdCountPill");
  const tabs = [...page.querySelectorAll(".cd-tab")];
  const checkAll = page.querySelector("#cdCheckAll");

  let tab = "ALL";

  function apply() {
    const q = (searchEl.value || "").trim().toLowerCase();
    const type = typeEl.value || "";
    const st = statusEl.value || "";
    const state = stateEl.value || "";

    let filtered = list.slice();

    // tab filter
    if (tab !== "ALL") filtered = filtered.filter((x) => x.status === tab);

    // dropdown filters
    if (type) filtered = filtered.filter((x) => x.type === type);
    if (st) filtered = filtered.filter((x) => x.status === st);
    if (state) filtered = filtered.filter((x) => x.state === state);

    // search
    if (q) {
      filtered = filtered.filter((x) => {
        const hay = `${x.id} ${x.name} ${x.type} ${x.state} ${x.contact} ${x.status}`.toLowerCase();
        return hay.includes(q);
      });
    }

    tbody.innerHTML = renderRows(filtered);
    countPill.textContent = `${filtered.length} records`;

    // reset header checkbox whenever list rerenders
    if (checkAll) checkAll.checked = false;
  }

  function setTab(next) {
    tab = next;
    tabs.forEach((t) => t.classList.toggle("is-active", t.getAttribute("data-tab") === next));
    apply();
  }

  // reactive filters
  ["input", "change"].forEach((evt) => {
    searchEl.addEventListener(evt, apply);
  });
  typeEl.addEventListener("change", apply);
  stateEl.addEventListener("change", apply);
  statusEl.addEventListener("change", apply);

  // tabs
  tabs.forEach((t) => t.addEventListener("click", () => setTab(t.getAttribute("data-tab"))));

  // check all
  if (checkAll) {
    checkAll.addEventListener("change", () => {
      const checks = [...page.querySelectorAll(".cd-rowcheck")];
      checks.forEach((c) => (c.checked = checkAll.checked));
    });
  }

  // actions
  page.addEventListener("click", (e) => {
    const a = e.target.closest("[data-action]");
    if (!a) return;

    const action = a.getAttribute("data-action");

    if (action === "reset") {
      searchEl.value = "";
      typeEl.value = "";
      stateEl.value = "";
      statusEl.value = "";
      setTab("ALL");
      toast?.("Custodians", "Filters reset (demo).");
      return;
    }

    if (action === "download") {
      toast?.("Export", "Export prepared (demo).");
      return;
    }

    const id = a.getAttribute("data-id");
    const c = (demo.custodians || []).find((x) => x.id === id);
    if (!c) return;

    if (action === "view") {
      openModal?.(
        "Custodian Details",
        `
        <div class="panel form">
          <div class="form-grid">
            <div class="f-field"><div class="f-label">Custodian ID</div><input class="f-input" value="${escapeHtml(
          c.id
        )}" disabled></div>
            <div class="f-field"><div class="f-label">Name</div><input class="f-input" value="${escapeHtml(
          c.name
        )}" disabled></div>
            <div class="f-field"><div class="f-label">Type</div><input class="f-input" value="${escapeHtml(
          c.type
        )}" disabled></div>
            <div class="f-field"><div class="f-label">State</div><input class="f-input" value="${escapeHtml(
          c.state
        )}" disabled></div>
            <div class="f-field"><div class="f-label">Contact</div><input class="f-input" value="${escapeHtml(
          c.contact
        )}" disabled></div>
            <div class="f-field"><div class="f-label">Status</div><input class="f-input" value="${escapeHtml(
          c.status
        )}" disabled></div>
            <div class="f-field" style="grid-column:1/-1">
              <div class="f-label">Notes</div>
              <textarea class="f-textarea" disabled>Demo record for client presentation. Wire to backend later.</textarea>
            </div>
          </div>
        </div>
        `,
        `<button class="btn btn-primary" data-modal-close>Close</button>`
      );
      return;
    }

    if (action === "edit") {
      openModal?.(
        "Edit Custodian (Demo)",
        `
        <p class="u-muted">Edit UI is demo-only. No changes persist.</p>
        <div class="panel form">
          <div class="form-grid">
            <div class="f-field"><div class="f-label">Name</div><input class="f-input" value="${escapeHtml(
          c.name
        )}"></div>
            <div class="f-field"><div class="f-label">Type</div>
              <select class="f-select">
                <option ${c.type === "Cooperative" ? "selected" : ""}>Cooperative</option>
                <option ${c.type === "Trust" ? "selected" : ""}>Trust</option>
                <option ${c.type === "Association" ? "selected" : ""}>Association</option>
                <option ${c.type === "Board" ? "selected" : ""}>Board</option>
              </select>
            </div>
            <div class="f-field"><div class="f-label">Status</div>
              <select class="f-select">
                <option ${c.status === "VERIFIED" ? "selected" : ""}>VERIFIED</option>
                <option ${c.status === "PENDING" ? "selected" : ""}>PENDING</option>
                <option ${c.status === "UNDER REVIEW" ? "selected" : ""}>UNDER REVIEW</option>
              </select>
            </div>
          </div>
        </div>
        `,
        `<button class="btn btn-outline" data-modal-close>Cancel</button><button class="btn btn-primary" data-modal-close>Save</button>`
      );
      return;
    }

    if (action === "more") {
      toast?.("Custodian", `More actions for ${c.id} (demo).`);
      return;
    }
  });

  // initial render
  apply();
}

export function CustodiansNew() {
  return `
  <section class="page pg-custodians">
    <div class="page-head">
      <div>
        <div class="ph-title">Create Custodian</div>
        <div class="ph-meta">Demo form — matches the console look & feel</div>
      </div>
      <div class="u-right" style="display:flex;gap:10px;align-items:center">
        <button class="btn btn-outline" data-nav="custodians">Back</button>
        <button class="btn btn-primary" data-action="save">Save</button>
      </div>
    </div>

    <div class="cd-split">
      <div class="panel form">
        <div class="form-grid">
          <div class="f-field"><div class="f-label">Custodian Name</div><input class="f-input" placeholder="e.g., GreenRoots Cooperative" /></div>
          <div class="f-field"><div class="f-label">Type</div>
            <select class="f-select">
              <option>Cooperative</option><option>Trust</option><option>Association</option><option>Board</option>
            </select>
          </div>
          <div class="f-field"><div class="f-label">State</div>
            <select class="f-select"><option>KA</option><option>TN</option><option>MH</option><option>AP</option></select>
          </div>
          <div class="f-field"><div class="f-label">Primary Contact</div><input class="f-input" placeholder="Phone number" /></div>
          <div class="f-field"><div class="f-label">Email</div><input class="f-input" placeholder="contact@org.example" /></div>
          <div class="f-field"><div class="f-label">Status</div>
            <select class="f-select"><option>PENDING</option><option>VERIFIED</option><option>UNDER REVIEW</option></select>
          </div>
          <div class="f-field" style="grid-column:1/-1"><div class="f-label">Address</div><textarea class="f-textarea" placeholder="Address line, district, pincode"></textarea></div>
          <div class="f-field" style="grid-column:1/-1"><div class="f-label">Notes</div><textarea class="f-textarea" placeholder="Onboarding notes"></textarea></div>
        </div>
        <div class="f-actions">
          <button class="btn btn-outline" data-nav="custodians">Cancel</button>
          <button class="btn btn-primary" data-action="save">Create Custodian</button>
        </div>
      </div>

      <div class="panel cd-note">
        <h3>Client walkthrough</h3>
        <p>
          Explain onboarding → verification → mapping custodians to plots/cycles.
          This is UI-only today; wire it to API later without changing the layout.
        </p>
        <div class="cd-noteCards">
          <div class="cd-noteCard cd-noteCard--green">
            <div class="cd-noteCard__t">Verified</div>
            <div class="cd-noteCard__s">Can create & manage plots</div>
          </div>
          <div class="cd-noteCard cd-noteCard--orange">
            <div class="cd-noteCard__t">Pending</div>
            <div class="cd-noteCard__s">Requires review & KYC</div>
          </div>
          <div class="cd-noteCard cd-noteCard--purple">
            <div class="cd-noteCard__t">Under Review</div>
            <div class="cd-noteCard__s">Audit/QA queue</div>
          </div>
        </div>
      </div>
    </div>
  </section>
  `;
}

export function bindCustodiansNew(root, { toast }) {
  root.addEventListener("click", (e) => {
    if (e.target.closest('[data-action="save"]')) toast?.("Custodian", "Saved (demo).");
  });
}