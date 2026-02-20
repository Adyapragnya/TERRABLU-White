// src/pages/users/users_new.js
// Wizard-style "Create User" with permissions (RBAC) — UI-only demo
// Brand colors assumed in global CSS: #17479D (blue) #FF6B0F (orange)

const PERMISSIONS = [
  {
    group: "Operations",
    items: [
      { key: "dashboard", label: "Dashboard" },
      { key: "analytics", label: "Analytics Dashboard" },
      { key: "reports", label: "Reports" },
    ],
  },
  {
    group: "User Management",
    items: [
      { key: "users", label: "Users" },
      { key: "roles", label: "Roles & Permissions" },
      { key: "teams", label: "Teams" },
      { key: "invites", label: "Invites / Onboarding" },
    ],
  },
  {
    group: "Projects & GIS",
    items: [
      { key: "projects", label: "Projects" },
      { key: "plots", label: "Plots" },
      { key: "maps", label: "GIS Maps" },
      { key: "assets", label: "Assets / Inventory" },
    ],
  },
  {
    group: "System",
    items: [
      { key: "settings", label: "General Settings" },
      { key: "audit", label: "Audit Logs" },
      { key: "apikeys", label: "API Keys" },
      { key: "backups", label: "Backup & Restore" },
    ],
  },
];

// default role templates (you can tweak)
const ROLE_TEMPLATES = {
  ADMIN: { all: true },
  MANAGER: { allow: ["dashboard", "analytics", "reports", "projects", "plots", "maps", "users"] },
  GIS: { allow: ["dashboard", "projects", "plots", "maps"] },
  AUDITOR: { allow: ["dashboard", "reports", "audit"] },
  VIEWER: { allow: ["dashboard", "projects", "plots"] },
};

export function UsersNew() {
  return `
  <section class="page pg-users pg-users-new">

    <div class="page-head">
      <div>
        <div class="ph-title">Create User</div>
        <div class="ph-meta">Guided setup — profile, access, and permissions (UI-only demo)</div>
      </div>

      <div class="u-right">
        <button class="btn btn-outline" data-nav="users">Back</button>
        <button class="btn btn-primary" data-action="finish">Create User</button>
      </div>
    </div>

    <div class="panel wizard">
      <div class="wiz-top">
        <div class="wiz-steps" role="tablist" aria-label="Create user steps">
          ${wizStep(1, "Profile", "Basic details", true)}
          ${wizStep(2, "Access", "Role & status", false)}
          ${wizStep(3, "Permissions", "Module access", false)}
          ${wizStep(4, "Review", "Confirm", false)}
        </div>

        <div class="wiz-progress">
          <div class="bar"><div class="fill" style="width:25%"></div></div>
          <div class="pct"><span id="wizPct">25%</span> completed</div>
        </div>
      </div>

      <div class="wiz-body">

        <!-- STEP 1 -->
        <div class="wiz-step is-active" data-step="1">
          <div class="wiz-card">
            <div class="wiz-title">Personal Information</div>
            <div class="wiz-sub">Enter the user's identity and contact details.</div>

            <div class="form-grid">
              <div class="f-field">
                <div class="f-label">First Name *</div>
                <input class="f-input" id="firstName" placeholder="Enter first name" />
              </div>

              <div class="f-field">
                <div class="f-label">Last Name</div>
                <input class="f-input" id="lastName" placeholder="Enter last name" />
              </div>

              <div class="f-field" style="grid-column:1/-1">
                <div class="f-label">Email Address *</div>
                <input class="f-input" id="email" placeholder="name@terrablue.io" />
              </div>

              <div class="f-field">
                <div class="f-label">Phone</div>
                <input class="f-input" id="phone" placeholder="+91 90080 00000" />
              </div>

              <div class="f-field">
                <div class="f-label">Upload Photo</div>
                <div class="upload">
                  <div class="upload-avatar" id="avatarPreview">TB</div>
                  <div class="upload-meta">
                    <div class="u-muted">JPG/PNG/WEBP • max 2MB</div>
                    <button class="btn btn-outline" data-action="uploadPhoto">Choose File</button>
                  </div>
                </div>
              </div>

              <div class="f-field" style="grid-column:1/-1">
                <div class="f-label">Notes</div>
                <textarea class="f-textarea" id="notes" placeholder="Optional notes for onboarding"></textarea>
              </div>
            </div>
          </div>
        </div>

        <!-- STEP 2 -->
        <div class="wiz-step" data-step="2">
          <div class="wiz-card">
            <div class="wiz-title">Access Setup</div>
            <div class="wiz-sub">Choose role, status, organization/assignment, and sign-in preferences.</div>

            <div class="form-grid">
              <div class="f-field">
                <div class="f-label">Role *</div>
                <select class="f-select" id="role">
                  <option value="ADMIN">Admin</option>
                  <option value="MANAGER">Manager</option>
                  <option value="GIS">GIS</option>
                  <option value="AUDITOR">Auditor</option>
                  <option value="VIEWER" selected>Viewer</option>
                </select>
                <div class="f-hint">Role templates can pre-fill permissions (you can customize next step).</div>
              </div>

              <div class="f-field">
                <div class="f-label">Status *</div>
                <select class="f-select" id="status">
                  <option value="ACTIVE" selected>Active</option>
                  <option value="PENDING">Pending</option>
                  <option value="SUSPENDED">Suspended</option>
                </select>
              </div>

              <div class="f-field">
                <div class="f-label">Assign To *</div>
                <select class="f-select" id="org">
                  <option>TerraBlue Demo Org</option>
                  <option>Field Ops</option>
                  <option>GIS Team</option>
                </select>
              </div>

              <div class="f-field">
                <div class="f-label">Send Welcome Email</div>
                <div class="toggle">
                  <label class="switch">
                    <input type="checkbox" id="welcomeEmail" checked />
                    <span class="slider"></span>
                  </label>
                  <div class="u-muted">Email login instructions to the user</div>
                </div>
              </div>

              <div class="f-field" style="grid-column:1/-1">
                <div class="wiz-divider"></div>
              </div>

              <div class="f-field">
                <div class="f-label">Password *</div>
                <input class="f-input" id="password" type="password" placeholder="Enter password" />
              </div>

              <div class="f-field">
                <div class="f-label">Confirm Password *</div>
                <input class="f-input" id="confirmPassword" type="password" placeholder="Confirm password" />
              </div>

              <div class="f-field" style="grid-column:1/-1">
                <div class="toggle">
                  <label class="switch">
                    <input type="checkbox" id="forcePwd" />
                    <span class="slider"></span>
                  </label>
                  <div class="u-muted">Force password change on first login</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- STEP 3 -->
        <div class="wiz-step" data-step="3">
          <div class="wiz-card">
            <div class="wiz-title">Permissions</div>
            <div class="wiz-sub">Customize module access for this user. Use presets or fine-tune.</div>

            <div class="perm-toolbar">
              <div class="perm-left">
                <div class="chip chip-blue" id="permRoleHint">Template: Viewer</div>
                <span class="u-muted" id="permCount">0 modules enabled</span>
              </div>
              <div class="perm-right">
                <button class="btn btn-outline" data-action="permSelectAll">Select all</button>
                <button class="btn btn-outline" data-action="permClearAll">Clear</button>
              </div>
            </div>

            <div class="perm-grid">
              ${PERMISSIONS.map(groupCard).join("")}
            </div>

            <div class="perm-foot u-muted">
              Tip: Changing the role will re-apply the role template once (you can still customize after).
            </div>
          </div>
        </div>

        <!-- STEP 4 -->
        <div class="wiz-step" data-step="4">
          <div class="wiz-card">
            <div class="wiz-title">Review & Confirm</div>
            <div class="wiz-sub">Verify details before creating the user.</div>

            <div class="review-grid">
              <div class="review-card">
                <div class="review-h">Profile</div>
                <div class="review-row"><span>Name</span><strong id="rvName">—</strong></div>
                <div class="review-row"><span>Email</span><strong id="rvEmail">—</strong></div>
                <div class="review-row"><span>Phone</span><strong id="rvPhone">—</strong></div>
              </div>

              <div class="review-card">
                <div class="review-h">Access</div>
                <div class="review-row"><span>Role</span><strong id="rvRole">—</strong></div>
                <div class="review-row"><span>Status</span><strong id="rvStatus">—</strong></div>
                <div class="review-row"><span>Assigned To</span><strong id="rvOrg">—</strong></div>
              </div>

              <div class="review-card" style="grid-column:1/-1">
                <div class="review-h">Permissions</div>
                <div class="review-pillwrap" id="rvPerms"></div>
              </div>
            </div>

            <div class="warnbox">
              <div class="warn-ic">⚠</div>
              <div>
                <div style="font-weight:900">Demo Notice</div>
                <div class="u-muted">This wizard is UI-only. Hook it to your API later for real creation and RBAC persistence.</div>
              </div>
            </div>
          </div>
        </div>

      </div>

      <div class="wiz-actions">
        <div class="left">
          <button class="btn btn-outline" data-action="prev">Back</button>
        </div>
        <div class="right">
          <button class="btn btn-outline" data-action="skip">Skip</button>
          <button class="btn btn-primary" data-action="next">Next</button>
        </div>
      </div>
    </div>

  </section>
  `;
}

export function bindUsersNew(root, { toast }) {
  const $ = (sel) => root.querySelector(sel);
  const $$ = (sel) => Array.from(root.querySelectorAll(sel));

  let step = 1;
  let templateApplied = false;

  const stepsEl = () => $$(`.wiz-step`);
  const stepTabs = () => $$(`.wiz-stepbtn`);
  const progressFill = () => $(".wiz-progress .fill");
  const pctEl = () => $("#wizPct");

  // permissions state
  const permChecks = () => $$(`.perm-grid input[type="checkbox"][data-perm]`);

  const setStep = (n) => {
    step = Math.max(1, Math.min(4, n));
    stepsEl().forEach((el) => el.classList.toggle("is-active", +el.dataset.step === step));
    stepTabs().forEach((el) => el.classList.toggle("is-active", +el.dataset.step === step));

    const pct = step * 25;
    progressFill().style.width = `${pct}%`;
    pctEl().textContent = `${pct}%`;

    // button states
    const prev = $(`[data-action="prev"]`);
    const next = $(`[data-action="next"]`);
    const skip = $(`[data-action="skip"]`);

    if (step === 1) prev.disabled = true;
    else prev.disabled = false;

    if (step === 4) {
      next.textContent = "Finish";
      skip.style.display = "none";
    } else {
      next.textContent = "Next";
      skip.style.display = "";
    }

    if (step === 4) buildReview();
  };

  const validateStep = () => {
    if (step === 1) {
      const fn = ($("#firstName").value || "").trim();
      const em = ($("#email").value || "").trim();
      if (!fn || !em) {
        toast?.("Create User", "First name and email are required.");
        return false;
      }
    }
    if (step === 2) {
      const pwd = $("#password").value || "";
      const cp = $("#confirmPassword").value || "";
      const role = $("#role").value || "";
      if (!role) {
        toast?.("Create User", "Please select a role.");
        return false;
      }
      if (!pwd || !cp) {
        toast?.("Create User", "Password and confirm password are required.");
        return false;
      }
      if (pwd !== cp) {
        toast?.("Create User", "Passwords do not match.");
        return false;
      }
    }
    return true;
  };

  const enabledPerms = () => permChecks().filter((c) => c.checked).map((c) => c.dataset.perm);

  const updatePermCounter = () => {
    const n = enabledPerms().length;
    $("#permCount").textContent = `${n} module${n === 1 ? "" : "s"} enabled`;
  };

  const applyRoleTemplate = (role) => {
    const hint = $("#permRoleHint");
    hint.textContent = `Template: ${prettyRole(role)}`;

    // apply template exactly once by default; allow re-apply on explicit role change before customization
    const t = ROLE_TEMPLATES[role] || ROLE_TEMPLATES.VIEWER;
    if (t.all) {
      permChecks().forEach((c) => (c.checked = true));
    } else {
      const allow = new Set(t.allow || []);
      permChecks().forEach((c) => (c.checked = allow.has(c.dataset.perm)));
    }
    updatePermCounter();
  };

  const buildReview = () => {
    const fn = ($("#firstName").value || "").trim();
    const ln = ($("#lastName").value || "").trim();
    const em = ($("#email").value || "").trim();
    const ph = ($("#phone").value || "").trim();
    const role = $("#role").value || "";
    const status = $("#status").value || "";
    const org = ($("#org").value || "").trim();

    $("#rvName").textContent = [fn, ln].filter(Boolean).join(" ") || "—";
    $("#rvEmail").textContent = em || "—";
    $("#rvPhone").textContent = ph || "—";
    $("#rvRole").textContent = prettyRole(role);
    $("#rvStatus").textContent = prettyStatus(status);
    $("#rvOrg").textContent = org || "—";

    const perms = enabledPerms();
    const wrap = $("#rvPerms");
    if (!perms.length) {
      wrap.innerHTML = `<span class="u-muted">No permissions selected</span>`;
      return;
    }
    // map keys to labels
    const labelMap = new Map();
    PERMISSIONS.forEach((g) => g.items.forEach((it) => labelMap.set(it.key, it.label)));
    wrap.innerHTML = perms
      .slice(0, 18)
      .map((k) => `<span class="review-pill">${escapeHtml(labelMap.get(k) || k)}</span>`)
      .join("") + (perms.length > 18 ? `<span class="u-muted">+${perms.length - 18} more</span>` : "");
  };

  // events
  root.addEventListener("click", (e) => {
    const a = e.target.closest("[data-action]");
    if (!a) return;

    const action = a.dataset.action;

    if (action === "prev") {
      setStep(step - 1);
      return;
    }
    if (action === "skip") {
      setStep(step + 1);
      return;
    }
    if (action === "next") {
      if (!validateStep()) return;
      if (step === 4) {
        // finish
        const fn = ($("#firstName").value || "").trim();
        toast?.("User", `Created ${fn} (demo). Connect backend later.`);
        return;
      }
      setStep(step + 1);
      return;
    }
    if (action === "finish") {
      // top-right Create User
      if (!validateStep()) return;
      setStep(4);
      const fn = ($("#firstName").value || "").trim();
      toast?.("User", `Created ${fn} (demo). Connect backend later.`);
      return;
    }

    if (action === "permSelectAll") {
      permChecks().forEach((c) => (c.checked = true));
      updatePermCounter();
      return;
    }
    if (action === "permClearAll") {
      permChecks().forEach((c) => (c.checked = false));
      updatePermCounter();
      return;
    }

    if (action === "uploadPhoto") {
      toast?.("Photo", "Demo upload. Wire to storage later.");
      return;
    }
  });

  // step tab click
  root.addEventListener("click", (e) => {
    const t = e.target.closest(".wiz-stepbtn");
    if (!t) return;
    const n = +t.dataset.step;
    // allow forward navigation only if current step valid
    if (n > step && !validateStep()) return;
    setStep(n);
  });

  // role changes => (re)apply template if user hasn't customized yet OR if template not applied yet
  $("#role").addEventListener("change", () => {
    const role = $("#role").value;
    // if user has already toggled perms, don't override silently
    if (!templateApplied) {
      applyRoleTemplate(role);
      templateApplied = true;
    } else {
      // keep hint updated but do not override checkboxes
      $("#permRoleHint").textContent = `Template: ${prettyRole(role)} (customized)`;
    }
  });

  // once user touches any permission checkbox => considered customized
  root.addEventListener("change", (e) => {
    const chk = e.target.closest(`input[type="checkbox"][data-perm]`);
    if (!chk) return;
    templateApplied = true;
    updatePermCounter();
  });

  // avatar initials live
  const updateAvatar = () => {
    const fn = ($("#firstName").value || "").trim();
    const ln = ($("#lastName").value || "").trim();
    const a = (fn[0] || "T").toUpperCase();
    const b = (ln[0] || "B").toUpperCase();
    $("#avatarPreview").textContent = a + b;
  };
  $("#firstName").addEventListener("input", updateAvatar);
  $("#lastName").addEventListener("input", updateAvatar);

  // init
  applyRoleTemplate($("#role").value); // prefill perms for default role
  templateApplied = true;
  updateAvatar();
  setStep(1);

  // helpers
  function prettyRole(r) {
    if (r === "ADMIN") return "Admin";
    if (r === "MANAGER") return "Manager";
    if (r === "GIS") return "GIS";
    if (r === "AUDITOR") return "Auditor";
    if (r === "VIEWER") return "Viewer";
    return r || "—";
  }
  function prettyStatus(s) {
    if (s === "ACTIVE") return "Active";
    if (s === "PENDING") return "Pending";
    if (s === "SUSPENDED") return "Suspended";
    return s || "—";
  }
}

/* ---------------- UI builders ---------------- */

function wizStep(n, title, sub, active) {
  return `
    <button class="wiz-stepbtn ${active ? "is-active" : ""}" data-step="${n}">
      <div class="dot">${n}</div>
      <div class="meta">
        <div class="t">${title}</div>
        <div class="s">${sub}</div>
      </div>
    </button>
  `;
}

function groupCard(g) {
  return `
    <div class="perm-card">
      <div class="perm-head">
        <div class="perm-title">${escapeHtml(g.group)}</div>
      </div>
      <div class="perm-list">
        ${g.items.map(permRow).join("")}
      </div>
    </div>
  `;
}

function permRow(it) {
  return `
    <label class="perm-row">
      <input type="checkbox" data-perm="${escapeAttr(it.key)}" />
      <span class="perm-name">${escapeHtml(it.label)}</span>
    </label>
  `;
}

/* ---------------- escape ---------------- */
function escapeHtml(s = "") {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
function escapeAttr(s = "") {
  return escapeHtml(s).replaceAll("`", "&#096;");
}