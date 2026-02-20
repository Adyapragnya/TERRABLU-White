// src/pages/users/users.js
import { demo } from "../data.js";
import { fmtDate } from "../utils/format.js";

/* -------------------------------------------------------
   USERS: People Directory (table + Add User modal)
------------------------------------------------------- */

export function Users() {
  // quick counts (dummy)
  const total = demo.users.length;
  const active = demo.users.filter((u) => u.status === "ACTIVE").length;
  const pending = demo.users.filter((u) => u.status === "PENDING").length;
  const inactive = demo.users.filter((u) => u.status !== "ACTIVE").length;

  return `
  <section class="page pg-users">

    <div class="page-head">
      <div>
        <div class="ph-title">People Directory</div>
        <div class="ph-meta">Centralized user operations, access status, and lifecycle management.</div>
      </div>

      <div class="u-right">
        <button class="btn btn-outline" data-action="export">
          <span class="i">⬇</span> Export
        </button>
        
      </div>
    </div>

    <div class="user-kpis">
      ${kpiCard("TOTAL USERS", total, "+18 this month", "kpi-blue")}
      ${kpiCard("ACTIVE", active, "75% engagement", "kpi-green")}
      ${kpiCard("PENDING", pending, "Needs onboarding", "kpi-orange")}
      ${kpiCard("INACTIVE", inactive, "Follow-up required", "kpi-red")}
    </div>

    <div class="panel">
      <div class="tabs" role="tablist" aria-label="User filters">
        ${tabBtn("All", total, true, "")}
        ${tabBtn("Active", active, false, "ACTIVE")}
        ${tabBtn("Pending", pending, false, "PENDING")}
        ${tabBtn("Inactive", inactive, false, "INACTIVE")}
      </div>

      <div class="filters">
        <div class="searchwrap" style="flex:1 1 320px;">
          <input class="f-input" id="qUser" placeholder="Search users, email, role..." />
        </div>

        <select class="f-select" id="roleUser" style="max-width:200px">
          <option value="">Role</option>
          ${roleOptions()}
        </select>

        <select class="f-select" id="statusUser" style="max-width:200px">
          <option value="">Status</option>
          <option value="ACTIVE">Active</option>
          <option value="PENDING">Pending</option>
          <option value="SUSPENDED">Suspended</option>
          <option value="INACTIVE">Inactive</option>
        </select>

        <div class="u-right" style="display:flex;gap:10px;align-items:center">
          <span class="chip chip-ghost" id="userCount">${total} users</span>
          <button class="btn btn-outline" id="btnResetUsers">Reset</button>
        </div>
      </div>

      <div class="table-wrap">
        <table class="table" id="usersTable">
          <thead>
            <tr>
              <th style="width:44px"><input type="checkbox" id="chkAllUsers" aria-label="Select all"></th>
              <th>USER</th>
              <th>ROLE</th>
              <th>STATUS</th>
              <th>LAST ACTIVE</th>
              <th>JOINED</th>
              <th style="text-align:right">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            ${demo.users.map((u) => rowDirectory(u)).join("")}
          </tbody>
        </table>
      </div>

      <div class="pager">
        <span class="u-muted">Showing 1–${Math.min(8, total)} of ${total} users</span>
        <div class="right">
          <button class="page-pill is-active">1</button>
          <button class="page-pill">2</button>
          <button class="page-pill">3</button>
          <span class="u-muted">…</span>
          <button class="page-pill">31</button>
          <button class="page-pill">›</button>
        </div>
      </div>
    </div>

  </section>
  `;
}

export function bindUsers(root, { openModal, toast, navTo }) {
  const q = root.querySelector("#qUser");
  const role = root.querySelector("#roleUser");
  const st = root.querySelector("#statusUser");
  const tbody = root.querySelector("#usersTable tbody");
  const count = root.querySelector("#userCount");

  // tabs
  let tabStatus = ""; // "", "ACTIVE", "PENDING", "INACTIVE"

  const apply = () => {
    const qq = (q.value || "").trim().toLowerCase();
    const rr = role.value || "";
    const ss = st.value || "";
    const filtered = demo.users.filter((u) => {
      const hay = `${u.id} ${u.name} ${u.email} ${u.role} ${u.status}`.toLowerCase();

      if (tabStatus) {
        if (tabStatus === "INACTIVE") {
          if (u.status === "ACTIVE") return false;
        } else {
          if (u.status !== tabStatus) return false;
        }
      }
      if (qq && !hay.includes(qq)) return false;
      if (rr && u.role !== rr) return false;
      if (ss && u.status !== ss) return false;
      return true;
    });

    tbody.innerHTML = filtered.map((u) => rowDirectory(u)).join("");
    count.textContent = `${filtered.length} users`;
  };

  [q, role, st].forEach((el) => el?.addEventListener("input", apply));
  root.querySelector("#btnResetUsers")?.addEventListener("click", () => {
    q.value = "";
    role.value = "";
    st.value = "";
    tabStatus = "";
    setActiveTab(root, "");
    apply();
  });

  root.addEventListener("click", (e) => {
    const tab = e.target.closest("[data-tab]");
    if (tab) {
      tabStatus = tab.getAttribute("data-tab") || "";
      setActiveTab(root, tabStatus);
      apply();
      return;
    }

    const btn = e.target.closest("[data-action]");
    if (!btn) return;

    const action = btn.getAttribute("data-action");
    const id = btn.getAttribute("data-id");
    const user = demo.users.find((x) => x.id === id);

    if (action === "export") {
      toast?.("Export", "Demo export. Wire to CSV/XLSX later.");
      return;
    }

    if (action === "add-user") {
      openModal(
        "Add New User",
        addUserFormHtml(),
        `<button class="btn btn-outline" data-modal-close>Cancel</button>
         <button class="btn btn-primary" data-action="modal-add-user">Add User</button>`
      );
      return;
    }

    if (action === "edit") {
      // Prefer full edit page (like screenshot)
      navTo?.(`users_edit:${id}`); // if your router supports params style
      // fallback modal if navTo not present
      if (!navTo) {
        openModal(
          "Edit User (Demo)",
          editUserMiniFormHtml(user),
          `<button class="btn btn-outline" data-modal-close>Cancel</button>
           <button class="btn btn-primary" data-modal-close>Save</button>`
        );
      }
      return;
    }

    if (action === "view") {
      openModal(
        "View Profile (Demo)",
        viewUserHtml(user),
        `<button class="btn btn-primary" data-modal-close>Close</button>`
      );
      return;
    }

    if (action === "delete") {
      openModal(
        "Delete User",
        `<p>Delete <strong>${escapeHtml(id)}</strong>?</p>
         <p class="u-muted">No data is removed in this demo build.</p>`,
        `<button class="btn btn-outline" data-modal-close>Cancel</button>
         <button class="btn btn-primary" data-modal-close>Confirm</button>`
      );
      return;
    }

    if (action === "modal-add-user") {
      // demo only (read fields quickly)
      const modal = document.querySelector(".modal");
      const first = modal?.querySelector("#au_first")?.value?.trim() || "";
      const last = modal?.querySelector("#au_last")?.value?.trim() || "";
      const email = modal?.querySelector("#au_email")?.value?.trim() || "";
      const r = modal?.querySelector("#au_role")?.value || "USER";
      const pwd = modal?.querySelector("#au_pwd")?.value || "";
      const cpwd = modal?.querySelector("#au_cpwd")?.value || "";

      if (!first || !email || !pwd) {
        toast?.("Add User", "Please fill required fields (demo).");
        return;
      }
      if (pwd !== cpwd) {
        toast?.("Add User", "Passwords do not match (demo).");
        return;
      }

      toast?.("User", `Added ${first} ${last} (demo). Connect backend later.`);
      // close modal if your modal close is data-modal-close only
      modal?.querySelector("[data-modal-close]")?.click?.();
      return;
    }
  });

  // initial
  setActiveTab(root, "");
  apply();
}

/* -------------------------------------------------------
   USERS_NEW: Create User (full page form)
   (If you still want a dedicated page route)
------------------------------------------------------- */

export function UsersNew() {
  return `
  <section class="page pg-users">

    <div class="page-head">
      <div>
        <div class="ph-title">Create User</div>
        <div class="ph-meta">Demo form — no backend</div>
      </div>
      <div class="u-right">
        <button class="btn btn-outline" data-nav="users">Back</button>
        <button class="btn btn-primary" data-action="save">Create User</button>
      </div>
    </div>

    <div class="panel form">
      <div class="form-grid">

        <div class="f-field">
          <div class="f-label">First Name *</div>
          <input class="f-input" id="nu_first" placeholder="Enter first name" />
        </div>

        <div class="f-field">
          <div class="f-label">Last Name</div>
          <input class="f-input" id="nu_last" placeholder="Enter last name" />
        </div>

        <div class="f-field" style="grid-column:1/-1">
          <div class="f-label">Email Address *</div>
          <input class="f-input" id="nu_email" placeholder="Enter email address" />
        </div>

        <div class="f-field" style="grid-column:1/-1">
          <div class="f-label">Role *</div>
          <select class="f-select" id="nu_role">
            ${roleOptionsHtml()}
          </select>
          <div class="f-hint">Role controls module visibility (later via RBAC).</div>
        </div>

        <div class="f-field">
          <div class="f-label">Password *</div>
          <input class="f-input" id="nu_pwd" type="password" placeholder="Enter password" />
        </div>

        <div class="f-field">
          <div class="f-label">Confirm Password *</div>
          <input class="f-input" id="nu_cpwd" type="password" placeholder="Confirm password" />
        </div>

        <div class="f-field" style="grid-column:1/-1;display:flex;align-items:center;gap:10px;margin-top:2px">
          <input type="checkbox" id="nu_welcome" checked />
          <label for="nu_welcome" class="u-muted" style="font-size:13px">Send welcome email with login details</label>
        </div>

      </div>

      <div class="f-actions">
        <button class="btn btn-outline" data-nav="users">Cancel</button>
        <button class="btn btn-primary" data-action="save">Create User</button>
      </div>
    </div>

  </section>
  `;
}

export function bindUsersNew(root, { toast }) {
  root.addEventListener("click", (e) => {
    const btn = e.target.closest('[data-action="save"]');
    if (!btn) return;

    const first = root.querySelector("#nu_first")?.value?.trim() || "";
    const email = root.querySelector("#nu_email")?.value?.trim() || "";
    const pwd = root.querySelector("#nu_pwd")?.value || "";
    const cpwd = root.querySelector("#nu_cpwd")?.value || "";

    if (!first || !email || !pwd) {
      toast?.("Create User", "Please fill required fields (demo).");
      return;
    }
    if (pwd !== cpwd) {
      toast?.("Create User", "Passwords do not match (demo).");
      return;
    }

    toast?.("User", "Saved (demo). Connect backend later.");
  });
}

/* -------------------------------------------------------
   USERS_EDIT: Full Edit User Page (matches screenshot layout)
------------------------------------------------------- */

export function UsersEdit(userId) {
  const u = demo.users.find((x) => x.id === userId) || demo.users[0];

  return `
  <section class="page pg-users pg-user-edit">

    <div class="page-head">
      <div>
        <div class="ph-title">Edit User</div>
        <div class="ph-meta">Home / Users / Edit ${escapeHtml(u.id)}</div>
      </div>
      <div class="u-right">
        <button class="btn btn-outline" data-action="view-profile" data-id="${escapeHtml(u.id)}">View Profile</button>
        <button class="btn btn-primary" data-action="save-changes" data-id="${escapeHtml(u.id)}">Save Changes</button>
      </div>
    </div>

    <div class="edit-grid">

      <!-- LEFT COLUMN -->
      <div class="edit-left">

        <div class="panel edit-card">
          <div class="card-head">
            <div class="card-title">Profile Image</div>
          </div>
          <div class="card-body" style="display:grid;place-items:center;gap:10px;padding:18px">
            <div class="avatar-xl">${initials(u.name)}</div>
            <div class="u-muted" style="font-size:12px">JPG, PNG or WEBP. Max 2MB.</div>
            <button class="btn btn-outline" data-action="upload-photo">Upload</button>
          </div>
        </div>

        <div class="panel edit-card">
          <div class="card-head">
            <div class="card-title">Account Status</div>
          </div>
          <div class="card-body" style="padding:14px">
            <div class="f-field">
              <div class="f-label">Status</div>
              <select class="f-select" id="eu_status">
                <option value="ACTIVE" ${u.status === "ACTIVE" ? "selected" : ""}>Active</option>
                <option value="PENDING" ${u.status === "PENDING" ? "selected" : ""}>Pending</option>
                <option value="SUSPENDED" ${u.status === "SUSPENDED" ? "selected" : ""}>Suspended</option>
                <option value="INACTIVE" ${u.status === "INACTIVE" ? "selected" : ""}>Inactive</option>
              </select>
            </div>

            <div class="toggle-list">
              ${toggleRow("Email Verified", "User has verified their email address", true)}
              ${toggleRow("Two-Factor Auth", "Require 2FA on login", true)}
              ${toggleRow("Force Password Change", "Require new password on next login", false)}
            </div>
          </div>
        </div>

        <div class="panel edit-card danger">
          <div class="card-head">
            <div class="card-title">Danger Zone</div>
            <div class="u-muted" style="font-size:12px">Once you delete a user, there is no going back.</div>
          </div>
          <div class="card-body" style="padding:14px">
            <button class="btn btn-outline" style="border-color:rgba(239,68,68,.35);color:#ef4444" data-action="delete" data-id="${escapeHtml(u.id)}">
              🗑 Delete User
            </button>
          </div>
        </div>

      </div>

      <!-- RIGHT COLUMN -->
      <div class="edit-right">

        <div class="panel edit-card">
          <div class="stats-row">
            ${miniStat("USER ID", escapeHtml(u.id))}
            ${miniStat("ROLE", escapeHtml(u.role))}
            ${miniStat("LAST LOGIN", "2 hours ago")}
            ${miniStat("PROFILE SCORE", "92%")}
          </div>
        </div>

        <div class="panel edit-card">
          <div class="card-head">
            <div class="card-title">Personal Information</div>
          </div>
          <div class="card-body">
            <div class="form-grid">
              <div class="f-field">
                <div class="f-label">First Name *</div>
                <input class="f-input" id="eu_first" value="${escapeAttr(firstName(u.name))}" />
              </div>
              <div class="f-field">
                <div class="f-label">Last Name *</div>
                <input class="f-input" id="eu_last" value="${escapeAttr(lastName(u.name))}" />
              </div>

              <div class="f-field">
                <div class="f-label">Email Address *</div>
                <input class="f-input" id="eu_email" value="${escapeAttr(u.email)}" />
              </div>
              <div class="f-field">
                <div class="f-label">Phone Number</div>
                <input class="f-input" id="eu_phone" value="${escapeAttr(u.phone || "+91 90080 00000")}" />
              </div>

              <div class="f-field">
                <div class="f-label">Date of Birth</div>
                <input class="f-input" id="eu_dob" value="${escapeAttr(u.dob || "15/03/1990")}" />
              </div>
              <div class="f-field">
                <div class="f-label">Gender</div>
                <select class="f-select" id="eu_gender">
                  <option>Male</option><option>Female</option><option>Other</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div class="panel edit-card">
          <div class="card-head">
            <div class="card-title">Work Information</div>
          </div>
          <div class="card-body">
            <div class="form-grid">
              <div class="f-field">
                <div class="f-label">Department</div>
                <select class="f-select" id="eu_dept">
                  <option>Engineering</option><option>Operations</option><option>GIS</option><option>Finance</option><option>HR</option>
                </select>
              </div>
              <div class="f-field">
                <div class="f-label">Job Title</div>
                <input class="f-input" id="eu_job" value="${escapeAttr(u.job || "Senior Developer")}" />
              </div>

              <div class="f-field">
                <div class="f-label">Manager</div>
                <select class="f-select" id="eu_mgr">
                  <option>Chris Thompson</option><option>Sarah Johnson</option><option>Michael Chen</option>
                </select>
              </div>
              <div class="f-field">
                <div class="f-label">Office Location</div>
                <select class="f-select" id="eu_loc">
                  <option>New York, USA</option><option>Bengaluru, India</option><option>London, UK</option>
                </select>
              </div>

              <div class="f-field">
                <div class="f-label">Employee ID</div>
                <input class="f-input" id="eu_emp" value="${escapeAttr(u.emp || "EMP-001")}" />
              </div>
              <div class="f-field">
                <div class="f-label">Start Date</div>
                <input class="f-input" id="eu_start" value="${escapeAttr(u.start || "15/01/2024")}" />
              </div>
            </div>
          </div>
        </div>

        <div class="panel edit-card">
          <div class="card-head">
            <div class="card-title">Role & Permissions</div>
          </div>
          <div class="card-body">
            <div class="form-grid">
              <div class="f-field">
                <div class="f-label">Role *</div>
                <select class="f-select" id="eu_role">
                  ${roleOptionsHtml(u.role)}
                </select>
                <div class="f-hint">Admins have full access to all features.</div>
              </div>

              <div class="f-field">
                <div class="f-label">Teams</div>
                <select class="f-select" id="eu_teams" multiple size="5" style="height:auto;padding:10px">
                  <option selected>Engineering</option>
                  <option selected>Product</option>
                  <option>Design</option>
                  <option selected>Leadership</option>
                  <option>Field Ops</option>
                </select>
                <div class="f-hint">Hold Ctrl/Cmd to select multiple.</div>
              </div>
            </div>
          </div>
        </div>

        <div class="panel edit-card">
          <div class="card-head">
            <div class="card-title">Change Password</div>
          </div>
          <div class="card-body">
            <div class="chip chip-ghost" style="margin-bottom:10px">Leave blank to keep the current password.</div>
            <div class="form-grid">
              <div class="f-field">
                <div class="f-label">New Password</div>
                <input class="f-input" type="password" id="eu_pwd" placeholder="Enter new password" />
              </div>
              <div class="f-field">
                <div class="f-label">Confirm Password</div>
                <input class="f-input" type="password" id="eu_cpwd" placeholder="Confirm password" />
              </div>
            </div>

            <div class="f-actions" style="margin-top:14px">
              <button class="btn btn-outline" data-nav="users">Cancel</button>
              <button class="btn btn-primary" data-action="save-changes" data-id="${escapeHtml(u.id)}">Save Changes</button>
            </div>
          </div>
        </div>

      </div>
    </div>

  </section>
  `;
}

export function bindUsersEdit(root, { toast, openModal }) {
  root.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;

    const action = btn.getAttribute("data-action");
    const id = btn.getAttribute("data-id");

    if (action === "save-changes") {
      const pwd = root.querySelector("#eu_pwd")?.value || "";
      const cpwd = root.querySelector("#eu_cpwd")?.value || "";
      if (pwd && pwd !== cpwd) {
        toast?.("Save", "Passwords do not match (demo).");
        return;
      }
      toast?.("User", `Saved ${id} (demo). Wire to backend later.`);
      return;
    }

    if (action === "view-profile") {
      const u = demo.users.find((x) => x.id === id);
      openModal?.(
        "User Profile (Demo)",
        viewUserHtml(u),
        `<button class="btn btn-primary" data-modal-close>Close</button>`
      );
      return;
    }

    if (action === "upload-photo") {
      toast?.("Upload", "Demo upload. Wire to storage later.");
      return;
    }

    if (action === "delete") {
      openModal?.(
        "Delete User",
        `<p>Delete <strong>${escapeHtml(id)}</strong>?</p>
         <p class="u-muted">No data is removed in this demo build.</p>`,
        `<button class="btn btn-outline" data-modal-close>Cancel</button>
         <button class="btn btn-primary" data-modal-close>Confirm</button>`
      );
      return;
    }
  });
}

/* -------------------------------------------------------
   Helpers (HTML builders)
------------------------------------------------------- */

function rowDirectory(u) {
  const roleChip =
    u.role === "ADMIN"
      ? "chip-red"
      : u.role === "MANAGER"
        ? "chip-orange"
        : "chip-blue";

  const stCls =
    u.status === "ACTIVE" ? "ok" : u.status === "PENDING" ? "warn" : "bad";

  return `
    <tr>
      <td><input type="checkbox" aria-label="Select ${escapeAttr(u.name)}"></td>
      <td>
        <div style="display:flex;align-items:center;gap:10px;min-width:260px">
          <div class="avatar">${initials(u.name)}</div>
          <div style="display:flex;flex-direction:column;gap:2px">
            <div style="font-weight:900">${escapeHtml(u.name)}</div>
            <div class="u-muted" style="font-size:12.5px">${escapeHtml(u.email)}</div>
          </div>
        </div>
      </td>
      <td><span class="chip ${roleChip}">${escapeHtml(u.roleLabel || u.role)}</span></td>
      <td><span class="status ${stCls}">${prettyStatus(u.status)}</span></td>
      <td class="u-muted">${escapeHtml(u.last_active || "—")}</td>
      <td class="u-muted">${fmtDate(u.created_at)}</td>
      <td>
        <div class="table-actions">
          <button class="btn btn-ghost btn-icon" title="View" data-action="view" data-id="${escapeAttr(u.id)}">👁</button>
          <button class="btn btn-ghost btn-icon" title="Edit" data-action="edit" data-id="${escapeAttr(u.id)}">✎</button>
          <button class="btn btn-ghost btn-icon" title="More" data-action="delete" data-id="${escapeAttr(u.id)}">⋯</button>
        </div>
      </td>
    </tr>
  `;
}

function addUserFormHtml() {
  return `
  <div class="panel form" style="box-shadow:none;border:none;padding:0">
    <div class="form-grid">
      <div class="f-field">
        <div class="f-label">First Name *</div>
        <input class="f-input" id="au_first" placeholder="Enter first name" />
      </div>

      <div class="f-field">
        <div class="f-label">Last Name</div>
        <input class="f-input" id="au_last" placeholder="Enter last name" />
      </div>

      <div class="f-field" style="grid-column:1/-1">
        <div class="f-label">Email Address *</div>
        <input class="f-input" id="au_email" placeholder="Enter email address" />
      </div>

      <div class="f-field" style="grid-column:1/-1">
        <div class="f-label">Role *</div>
        <select class="f-select" id="au_role">
          ${roleOptionsHtml()}
        </select>
      </div>

      <div class="f-field">
        <div class="f-label">Password *</div>
        <input class="f-input" id="au_pwd" type="password" placeholder="Enter password" />
      </div>

      <div class="f-field">
        <div class="f-label">Confirm Password *</div>
        <input class="f-input" id="au_cpwd" type="password" placeholder="Confirm password" />
      </div>

      <div class="f-field" style="grid-column:1/-1;display:flex;align-items:center;gap:10px;margin-top:2px">
        <input type="checkbox" id="au_welcome" checked />
        <label for="au_welcome" class="u-muted" style="font-size:13px">Send welcome email with login details</label>
      </div>
    </div>
  </div>
  `;
}

function editUserMiniFormHtml(u) {
  if (!u) return `<p class="u-muted">User not found (demo).</p>`;
  return `
    <div class="panel form">
      <div class="form-grid">
        <div class="f-field">
          <div class="f-label">User ID</div>
          <input class="f-input" value="${escapeAttr(u.id)}" disabled />
        </div>
        <div class="f-field">
          <div class="f-label">Role</div>
          <select class="f-select">${roleOptionsHtml(u.role)}</select>
        </div>
        <div class="f-field">
          <div class="f-label">Status</div>
          <select class="f-select">
            <option ${u.status === "ACTIVE" ? "selected" : ""}>ACTIVE</option>
            <option ${u.status === "PENDING" ? "selected" : ""}>PENDING</option>
            <option ${u.status === "SUSPENDED" ? "selected" : ""}>SUSPENDED</option>
            <option ${u.status === "INACTIVE" ? "selected" : ""}>INACTIVE</option>
          </select>
        </div>
      </div>
    </div>
  `;
}

function viewUserHtml(u) {
  if (!u) return `<p class="u-muted">User not found (demo).</p>`;
  return `
    <div class="panel" style="padding:14px">
      <div style="display:flex;gap:12px;align-items:center">
        <div class="avatar-xl">${initials(u.name)}</div>
        <div>
          <div style="font-weight:900;font-size:16px">${escapeHtml(u.name)}</div>
          <div class="u-muted">${escapeHtml(u.email)}</div>
          <div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap">
            <span class="chip chip-blue">${escapeHtml(u.role)}</span>
            <span class="status ${u.status === "ACTIVE" ? "ok" : u.status === "PENDING" ? "warn" : "bad"}">${prettyStatus(u.status)}</span>
          </div>
        </div>
      </div>

      <div style="margin-top:14px;border-top:1px solid var(--line);padding-top:12px" class="u-muted">
        <div><strong>ID:</strong> ${escapeHtml(u.id)}</div>
        <div><strong>Joined:</strong> ${fmtDate(u.created_at)}</div>
        <div><strong>Last Active:</strong> ${escapeHtml(u.last_active || "—")}</div>
      </div>
    </div>
  `;
}

function kpiCard(label, value, sub, cls) {
  return `
    <div class="kpi-card ${cls}">
      <div>
        <div class="k-label">${label}</div>
        <div class="k-value">${value}</div>
        <div class="k-sub">${sub}</div>
      </div>
      <div class="k-icon">👥</div>
    </div>
  `;
}

function tabBtn(label, count, active, tabValue) {
  return `
    <button class="tab ${active ? "is-active" : ""}" data-tab="${tabValue}">
      ${label} <span class="tab-badge">${count}</span>
    </button>
  `;
}

function setActiveTab(root, val) {
  root.querySelectorAll(".tab").forEach((t) => {
    const v = t.getAttribute("data-tab") || "";
    t.classList.toggle("is-active", v === val);
  });
}

function roleOptions() {
  // keep consistent with your app
  const roles = ["ADMIN", "MANAGER", "GIS", "AUDITOR", "VIEWER", "USER"];
  return roles.map((r) => `<option value="${r}">${r}</option>`).join("");
}

function roleOptionsHtml(selected = "USER") {
  const roles = [
    { v: "ADMIN", l: "Admin" },
    { v: "MANAGER", l: "Manager" },
    { v: "GIS", l: "GIS" },
    { v: "AUDITOR", l: "Auditor" },
    { v: "VIEWER", l: "Viewer" },
    { v: "USER", l: "User" },
  ];
  return roles
    .map(
      (r) =>
        `<option value="${r.v}" ${r.v === selected ? "selected" : ""}>${r.l}</option>`
    )
    .join("");
}

function miniStat(k, v) {
  return `
    <div class="mini-stat">
      <div class="ms-k">${k}</div>
      <div class="ms-v">${v}</div>
    </div>
  `;
}

function toggleRow(title, sub, on) {
  return `
    <div class="toggle-row">
      <div>
        <div class="tr-title">${title}</div>
        <div class="tr-sub">${sub}</div>
      </div>
      <label class="switch">
        <input type="checkbox" ${on ? "checked" : ""} />
        <span class="slider"></span>
      </label>
    </div>
  `;
}

function prettyStatus(s) {
  if (s === "ACTIVE") return "Active";
  if (s === "PENDING") return "Pending";
  if (s === "SUSPENDED") return "Suspended";
  if (s === "INACTIVE") return "Inactive";
  return s || "—";
}

function initials(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const a = parts[0]?.[0] || "U";
  const b = parts[1]?.[0] || "";
  return (a + b).toUpperCase();
}

function firstName(full = "") {
  const parts = full.trim().split(/\s+/).filter(Boolean);
  return parts[0] || "";
}
function lastName(full = "") {
  const parts = full.trim().split(/\s+/).filter(Boolean);
  return parts.slice(1).join(" ") || "";
}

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