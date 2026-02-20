import { fmtNum } from '../utils/format.js';
import { escapeHtml } from '../utils/dom.js';

/**
 * Self-contained demo data for Plots.
 * If you already keep demo in ../data.js, you can swap to use that.
 */
const plotsDemo = [
  {
    id: "P001", custodian: "Kaveri Farmers Collective", village: "Kanakapura", area_ha: 3.8, crop: "Ragi", status: "MAPPED",
    coords: [[12.6678, 77.4505], [12.6678, 77.4630], [12.6766, 77.4630], [12.6766, 77.4505]]
  },
  {
    id: "P002", custodian: "Kaveri Farmers Collective", village: "Sathanur", area_ha: 2.2, crop: "Paddy", status: "MAPPED",
    coords: [[12.6582, 77.4740], [12.6582, 77.4838], [12.6658, 77.4838], [12.6658, 77.4740]]
  },
  {
    id: "P003", custodian: "GreenRoots Cooperative", village: "Harohalli", area_ha: 1.6, crop: "Coconut", status: "PENDING",
    coords: [[12.7162, 77.4292], [12.7162, 77.4388], [12.7228, 77.4388], [12.7228, 77.4292]]
  },
  {
    id: "P004", custodian: "GreenRoots Cooperative", village: "Ramanagara", area_ha: 4.4, crop: "Sugarcane", status: "DISPUTED",
    coords: [[12.7270, 77.2665], [12.7270, 77.2792], [12.7365, 77.2792], [12.7365, 77.2665]]
  },
  {
    id: "P005", custodian: "Sahyadri Growers", village: "Channapatna", area_ha: 2.9, crop: "Paddy", status: "MAPPED",
    coords: [[12.6475, 77.2042], [12.6475, 77.2156], [12.6560, 77.2156], [12.6560, 77.2042]]
  },
  {
    id: "P006", custodian: "Sahyadri Growers", village: "Bidadi", area_ha: 1.2, crop: "Ragi", status: "PENDING",
    coords: [[12.7978, 77.3832], [12.7978, 77.3912], [12.8036, 77.3912], [12.8036, 77.3832]]
  },
  {
    id: "P007", custodian: "Kaveri Farmers Collective", village: "Kabbal", area_ha: 3.1, crop: "Sugarcane", status: "MAPPED",
    coords: [[12.6218, 77.5120], [12.6218, 77.5248], [12.6312, 77.5248], [12.6312, 77.5120]]
  },
  {
    id: "P008", custodian: "GreenRoots Cooperative", village: "Magadi", area_ha: 2.5, crop: "Coconut", status: "PENDING",
    coords: [[12.9574, 77.2242], [12.9574, 77.2346], [12.9655, 77.2346], [12.9655, 77.2242]]
  },
  {
    id: "P009", custodian: "Sahyadri Growers", village: "Kengeri", area_ha: 1.9, crop: "Ragi", status: "MAPPED",
    coords: [[12.9092, 77.4778], [12.9092, 77.4876], [12.9164, 77.4876], [12.9164, 77.4778]]
  },
  {
    id: "P010", custodian: "Kaveri Farmers Collective", village: "Anekal", area_ha: 2.0, crop: "Paddy", status: "DISPUTED",
    coords: [[12.7130, 77.7012], [12.7130, 77.7120], [12.7210, 77.7120], [12.7210, 77.7012]]
  },
  {
    id: "P011", custodian: "GreenRoots Cooperative", village: "Nelamangala", area_ha: 3.6, crop: "Sugarcane", status: "MAPPED",
    coords: [[13.0995, 77.3824], [13.0995, 77.3956], [13.1092, 77.3956], [13.1092, 77.3824]]
  },
  {
    id: "P012", custodian: "Sahyadri Growers", village: "Doddaballapura", area_ha: 2.8, crop: "Coconut", status: "PENDING",
    coords: [[13.2964, 77.5360], [13.2964, 77.5482], [13.3056, 77.5482], [13.3056, 77.5360]]
  },
];

function statusCls(status) {
  return status === 'MAPPED' ? 'ok' : (status === 'PENDING' ? 'warn' : 'bad');
}

function cropChipClass(crop) {
  // you can map to different chip styles if you have them; else keep chip-blue
  return 'chip chip-blue';
}

function counts(plots) {
  const c = { ALL: plots.length, MAPPED: 0, PENDING: 0, DISPUTED: 0 };
  plots.forEach(p => { if (c[p.status] != null) c[p.status]++; });
  return c;
}

export function Plots() {
  const c = counts(plotsDemo);

  return `
  <section class="page pg-plots">
    <div class="page-head">
      <div>
        <div class="ph-title">Plots</div>
        <div class="ph-meta">Boundaries, crop metadata, and mapping status</div>
      </div>
      <div class="u-right" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
        <button class="btn btn-outline" data-action="upload">Upload KML</button>
        <button class="btn btn-outline" data-action="export">
          <span class="txt">Export</span>
          <span class="spin" style="display:none;margin-left:8px">⏳</span>
        </button>
        <button class="btn btn-primary" data-nav="plots_new">Create Plot</button>
      </div>
    </div>

    <!-- LIST VIEW -->
    <div class="panel" data-view="list">
      <div class="t-toolbar">
        <div class="title">Plot Registry</div>
        <div class="right" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
          <div class="filters" aria-label="Filters">
            <button class="chip chip-ghost is-on" data-filter="ALL">All <span class="mini">(${c.ALL})</span></button>
            <button class="chip chip-ghost" data-filter="MAPPED">Mapped <span class="mini">(${c.MAPPED})</span></button>
            <button class="chip chip-ghost" data-filter="PENDING">Pending <span class="mini">(${c.PENDING})</span></button>
            <button class="chip chip-ghost" data-filter="DISPUTED">Disputed <span class="mini">(${c.DISPUTED})</span></button>
          </div>
          <span class="chip chip-ghost"><span data-count>${c.ALL}</span> plots</span>
        </div>
      </div>

      <div class="table-wrap">
        <table class="table" id="plotsTable">
          <thead>
            <tr><th>ID</th><th>Custodian</th><th>Village</th><th>Area (ha)</th><th>Crop</th><th>Status</th></tr>
          </thead>
          <tbody>
            ${plotsDemo.map(p => {
    const cls = statusCls(p.status);
    return `
                <tr class="plot-row" data-id="${p.id}" data-status="${p.status}">
                  <td>
                    <button class="btn btn-outline" style="padding:6px 10px" data-action="open" data-id="${p.id}">
                      ${p.id}
                    </button>
                  </td>
                  <td>${escapeHtml ? escapeHtml(p.custodian) : p.custodian}</td>
                  <td>${escapeHtml ? escapeHtml(p.village) : p.village}</td>
                  <td>${fmtNum ? fmtNum(p.area_ha) : p.area_ha}</td>
                  <td><span class="${cropChipClass(p.crop)}">${p.crop}</span></td>
                  <td><span class="status ${cls}">${p.status}</span></td>
                </tr>
              `;
  }).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <!-- DETAILS VIEW -->
    <div class="panel" data-view="details" style="display:none; padding:14px">
      <div class="details-head">
        <div>
          <div class="card-title">Plot Details</div>
          <div class="card-sub">ID: <span id="d_id">—</span></div>
        </div>
        <div class="details-actions">
          <button class="btn btn-outline" data-action="back">Back to List</button>
          <button class="btn btn-primary" data-action="edit">Edit (demo)</button>
        </div>
      </div>

      <div class="grid details-grid">
        <div class="panel details-card">
          <div class="title">Overview</div>
          <div id="detailsBox" class="details-box"></div>

          <div class="details-cta">
            <button class="btn btn-outline" data-action="focus">Focus on Map</button>
            <button class="btn btn-outline" data-action="export_one">Export Plot</button>
          </div>

          <div class="details-note">
            Demo-only view. Save/export actions are simulated via toast.
          </div>
        </div>

        <div class="panel details-map">
          <div class="title">Boundary Map</div>
          <div class="map-shell">
            <div class="map-tools">
              <div class="map-pill"><span id="mapHint">Selected plot boundary</span></div>
            </div>
            <div id="leafletDetailMap" class="leaflet-map" style="height:360px"></div>
          </div>
        </div>
      </div>
    </div>

  </section>
  `;
}

export function bindPlots(root, { toast }) {
  const viewList = root.querySelector('[data-view="list"]');
  const viewDetails = root.querySelector('[data-view="details"]');

  const dId = root.querySelector('#d_id');
  const detailsBox = root.querySelector('#detailsBox');
  const mapHint = root.querySelector('#mapHint');
  const mapEl = root.querySelector('#leafletDetailMap');

  let activeFilter = 'ALL';

  // Leaflet state
  let detailMap = null;
  let detailPoly = null;
  let selectedPlot = null;

  function showList() {
    if (viewDetails) viewDetails.style.display = 'none';
    if (viewList) viewList.style.display = '';
    selectedPlot = null;
  }

  function showDetails(p) {
    selectedPlot = p;

    if (viewList) viewList.style.display = 'none';
    if (viewDetails) viewDetails.style.display = '';

    if (dId) dId.textContent = p.id;

    if (detailsBox) {
      const cls = statusCls(p.status);
      detailsBox.innerHTML = `
        <div class="details-chips">
          <span class="chip chip-ghost"><strong>Custodian:</strong> ${escapeHtml ? escapeHtml(p.custodian) : p.custodian}</span>
          <span class="chip chip-ghost"><strong>Village:</strong> ${escapeHtml ? escapeHtml(p.village) : p.village}</span>
          <span class="${cropChipClass(p.crop)}"><strong>Crop:</strong> ${p.crop}</span>
          <span class="chip chip-ghost"><strong>Area:</strong> ${fmtNum ? fmtNum(p.area_ha) : p.area_ha} ha</span>
          <span class="status ${cls}">${p.status}</span>
        </div>
        <div class="details-meta">
          Boundary points: <strong>${p.coords?.length || 0}</strong> • Last update: <strong>Today</strong> • Source: <strong>Survey (demo)</strong>
        </div>
        <div class="details-meta">
          Notes: <strong>Verified crop metadata and boundary digitization.</strong>
        </div>
      `;
    }

    initOrUpdateMap(p);
  }

  function initOrUpdateMap(p) {
    if (!window.L || !mapEl) {
      toast?.('Map', 'Leaflet not loaded. Check CDN in index.html');
      return;
    }

    if (!detailMap) {
      detailMap = L.map(mapEl, { attributionControl: false, zoomControl: true }).setView([12.75, 77.35], 9);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(detailMap);
    }

    // panel was hidden before, so size must be recalculated
    setTimeout(() => detailMap.invalidateSize(true), 0);
    setTimeout(() => detailMap.invalidateSize(true), 150);

    if (detailPoly) {
      detailMap.removeLayer(detailPoly);
      detailPoly = null;
    }

    detailPoly = L.polygon(p.coords, {
      color: 'rgba(23,71,157,.95)',
      weight: 3,
      fillColor: 'rgba(23,71,157,.85)',
      fillOpacity: 0.18
    }).addTo(detailMap);

    if (mapHint) mapHint.textContent = `Selected: ${p.id} • ${p.crop}`;

    detailMap.fitBounds(detailPoly.getBounds().pad(0.25), { animate: true });
  }

  // Filters
  function applyFilter() {
    const rows = Array.from(root.querySelectorAll('tr.plot-row'));
    let visible = 0;

    rows.forEach(r => {
      const st = r.getAttribute('data-status');
      const ok = (activeFilter === 'ALL') || (st === activeFilter);
      r.style.display = ok ? '' : 'none';
      if (ok) visible++;
    });

    const countEl = root.querySelector('[data-count]');
    if (countEl) countEl.textContent = String(visible);

    Array.from(root.querySelectorAll('[data-filter]')).forEach(btn => {
      btn.classList.toggle('is-on', btn.getAttribute('data-filter') === activeFilter);
    });
  }

  root.addEventListener('click', (e) => {
    const btn = e.target.closest?.('[data-action],[data-filter]');
    if (!btn) return;

    // Filter chip
    if (btn.hasAttribute('data-filter')) {
      activeFilter = btn.getAttribute('data-filter') || 'ALL';
      applyFilter();
      return;
    }

    const action = btn.getAttribute('data-action');

    if (action === 'open') {
      const id = btn.getAttribute('data-id');
      const p = plotsDemo.find(x => x.id === id);
      if (!p) return;
      showDetails(p);
      return;
    }

    if (action === 'back') {
      showList();
      return;
    }

    if (action === 'focus') {
      if (detailMap && detailPoly) detailMap.fitBounds(detailPoly.getBounds().pad(0.25), { animate: true });
      return;
    }

    if (action === 'export_one') {
      toast?.('Export', `Exported ${selectedPlot?.id || 'plot'} (demo).`);
      return;
    }

    if (action === 'edit') {
      toast?.('Edit', `Edit ${selectedPlot?.id || ''} (demo).`);
      return;
    }

    if (action === 'upload') {
      toast?.('Upload', 'KML upload (demo-only).');
      return;
    }

    if (action === 'export') {
      const spin = root.querySelector('.btn[data-action="export"] .spin');
      const txt = root.querySelector('.btn[data-action="export"] .txt');
      if (spin && txt) {
        spin.style.display = '';
        txt.textContent = 'Exporting…';
        setTimeout(() => {
          spin.style.display = 'none';
          txt.textContent = 'Export';
          toast?.('Export', 'CSV exported (demo).');
        }, 900);
      } else {
        toast?.('Export', 'CSV exported (demo).');
      }
      return;
    }
  });

  // start state
  showList();
  applyFilter();
}