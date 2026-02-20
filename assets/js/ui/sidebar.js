import { icon } from './icons.js';
import { escapeHtml, qs, delegate } from '../utils/dom.js';

const nav = [
  { key: 'dashboard', label: 'Dashboard', icon: 'dash' },

  { section: 'Create' },

  {
    key: 'users', label: 'Users', icon: 'users', children: [
      { key: 'users', label: 'All Users' },
      { key: 'users_new', label: 'Create User' },
    ]
  },

  {
    key: 'custodians', label: 'Custodians', icon: 'folder', children: [
      { key: 'custodians', label: 'All Custodians' },
      { key: 'custodians_new', label: 'Create Custodian' },
    ]
  },

  {
    key: 'projects', label: 'Carbon Projects', icon: 'layers', children: [
      { key: 'projects', label: 'All Projects' },
      { key: 'projects_new', label: 'Create Project' },
    ]
  },

  {
    key: 'plots', label: 'Plots', icon: 'map', children: [
      { key: 'plots', label: 'All Plots' },
      { key: 'plots_new', label: 'Create Plot' },
    ]
  },

  { section: 'Manage' },

  { key: 'masters', label: 'Masters', icon: 'layers' },

  {
    key: 'cycles', label: 'Cycles', icon: 'cycle', children: [
      { key: 'cycles', label: 'All Cycles' },
      { key: 'cycles_wizard', label: 'Agriculture Wizard' },
    ]
  },

  // { key: 'reports', label: 'Reports', icon: 'report' },
  // { key: 'settings', label: 'Settings', icon: 'settings' },
  // { key: 'help', label: 'Help', icon: 'help' },
];

/**
 * Keeps track of user-toggled open groups.
 * This prevents "all open always" and gives correct toggle behavior.
 */
const openGroups = new Set();

/** Find parent key for a given child key */
function parentOf(key) {
  for (const item of nav) {
    if (!item || item.section) continue;
    if (Array.isArray(item.children) && item.children.some(c => c.key === key)) return item.key;
  }
  return null;
}

/** Is parent group open? (either user toggled, or active child belongs to it) */
function isGroupOpen(item, activeKey) {
  if (!item?.children?.length) return false;
  if (openGroups.has(item.key)) return true;
  return item.children.some(c => c.key === activeKey);
}

export function sidebarView(activeKey) {
  const activeParent = parentOf(activeKey);

  return `
  <aside class="sidebar" role="navigation" aria-label="TerraBlue navigation">
    <a class="sb-brand" href="#/dashboard" aria-label="TerraBlue Home">
      <img src="assets/img/terrablue-logo.png" alt="TerraBlue" />
    </a>

    <div class="sb-nav" id="sbNav">
      ${nav.map(item => {
    if (item.section) return `<div class="sb-section">${escapeHtml(item.section)}</div>`;

    const hasChildren = Array.isArray(item.children) && item.children.length;
    const activeExact = activeKey === item.key;

    // ✅ if a child is active, parent can have a subtle highlight (not "active")
    const parentActive = !activeExact && hasChildren && item.key === activeParent;

    const open = isGroupOpen(item, activeKey);

    return `
          <div class="nav-group ${open ? 'open' : ''}" data-group="${escapeHtml(item.key)}">
            <div
              class="nav-item ${activeExact ? 'active' : ''} ${parentActive ? 'parent-active' : ''}"
              data-nav="${escapeHtml(item.key)}"
              data-has-children="${hasChildren ? '1' : '0'}"
            >
              <span class="nav-icon">${icon(item.icon || 'dash')}</span>
              <span class="nav-text">${escapeHtml(item.label)}</span>
              ${hasChildren ? `<span class="nav-badge">${item.children.length}</span>` : ''}
            </div>

            ${hasChildren ? `
              <div class="nav-children">
                ${item.children.map(c => `
                  <div
                    class="nav-item nav-child ${activeKey === c.key ? 'active' : ''}"
                    data-nav="${escapeHtml(c.key)}"
                    data-child="1"
                  >
                    <span class="nav-text">${escapeHtml(c.label)}</span>
                  </div>
                `).join('')}
              </div>
            ` : ''}
          </div>
        `;
  }).join('')}
    </div>

    <div class="sb-footer">
      <div style="display:flex;align-items:center;gap:10px">
        <span class="chip chip-orange">Demo</span>
        <span class="u-muted" style="font-size:12px">UI only · Dummy data</span>
      </div>
      <a class="btn btn-blue" href="index.html" data-action="logout">${icon('logout')} <span class="nav-text">Logout</span></a>
    </div>
  </aside>

  <div class="sb-overlay" id="sbOverlay"></div>
  `;
}

export function bindSidebar(root, { onNav, onToggleCollapse, onCloseMobile }) {
  // Collapse
  qs('#btnCollapse', root)?.addEventListener('click', onToggleCollapse);

  // Quick create
  qs('#btnQuickCreate', root)?.addEventListener('click', () => onNav('users_new'));

  // Overlay closes drawer
  qs('#sbOverlay', root)?.addEventListener('click', onCloseMobile);

  /**
   * ✅ Behavior:
   * - Clicking a parent with children => toggle open/close ONLY (no navigation)
   * - Clicking a leaf item => navigate
   * - Clicking a child => navigate
   */
  delegate(qs('#sbNav', root), '[data-nav]', 'click', (e, el) => {
    const key = el.getAttribute('data-nav');
    if (!key) return;

    const isChild = el.getAttribute('data-child') === '1';
    const hasChildren = el.getAttribute('data-has-children') === '1';

    // Parent group toggler
    if (!isChild && hasChildren) {
      const groupKey = key;
      if (openGroups.has(groupKey)) openGroups.delete(groupKey);
      else openGroups.add(groupKey);

      // Toggle DOM class instantly (no rerender needed)
      const group = el.closest('.nav-group');
      if (group) group.classList.toggle('open');

      return; // ✅ stop here (no navigation)
    }

    // Navigate for leaf/child
    onNav(key);
  });
}