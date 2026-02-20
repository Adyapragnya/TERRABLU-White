export function PlotsNew() {
  return `
  <section class="page pg-plots">
    <div class="page-head">
      <div>
        <div class="ph-title">Create Plot</div>
        <div class="ph-meta">Register a plot with boundary + crop metadata (demo wizard)</div>
      </div>
      <div class="u-right" style="display:flex;gap:10px;align-items:center">
        <button class="btn btn-outline" data-nav="plots">Back</button>
        <button class="btn btn-primary" data-action="save">Save</button>
      </div>
    </div>

    <div class="panel" style="padding:14px">
      <div style="display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap">
        <div class="wizard-steps" aria-label="Create plot steps">
          <div class="wiz-step active" data-step-ind="1"><span class="wiz-dot"></span><span class="chip chip-ghost">1 • Basics</span></div>
          <div class="wiz-step" data-step-ind="2"><span class="wiz-dot"></span><span class="chip chip-ghost">2 • Boundary</span></div>
          <div class="wiz-step" data-step-ind="3"><span class="wiz-dot"></span><span class="chip chip-ghost">3 • Review</span></div>
        </div>

        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <button class="btn btn-outline" data-action="prev">Previous</button>
          <button class="btn btn-primary" data-action="next">Next</button>
        </div>
      </div>
    </div>

    <!-- Step 1 -->
    <div class="panel form" data-step="1">
      <div class="form-grid">
        <div class="f-field"><div class="f-label">Custodian</div>
          <select class="f-select" id="custodian">
            <option>Kaveri Farmers Collective</option>
            <option>GreenRoots Cooperative</option>
            <option>Sahyadri Growers</option>
          </select>
        </div>
        <div class="f-field"><div class="f-label">Village</div><input class="f-input" id="village" placeholder="e.g., Kanakapura" /></div>
        <div class="f-field"><div class="f-label">Crop</div>
          <select class="f-select" id="crop">
            <option>Ragi</option><option>Paddy</option><option>Sugarcane</option><option>Coconut</option>
          </select>
        </div>
        <div class="f-field"><div class="f-label">Status</div>
          <select class="f-select" id="status">
            <option>PENDING</option><option>MAPPED</option><option>DISPUTED</option>
          </select>
        </div>
        <div class="f-field"><div class="f-label">Area (hectares)</div><input class="f-input" id="area" placeholder="Auto from boundary (demo)" /></div>
        <div class="f-field"><div class="f-label">Boundary File</div><input class="f-input" placeholder="Upload KML/GeoJSON (demo)" /></div>
        <div class="f-field" style="grid-column:1/-1"><div class="f-label">Notes</div><textarea class="f-textarea" id="notes" placeholder="Boundary source, survey notes"></textarea></div>
      </div>
    </div>

    <!-- Step 2 -->
    <div class="panel" data-step="2" style="padding:14px; display:none">
      <div class="card-head" style="margin-bottom:10px">
        <div>
          <div class="card-title">Draw Boundary</div>
          <div class="card-sub">Use the draw tool to sketch a polygon (demo). Area will auto-fill.</div>
        </div>
        <div class="u-right" style="display:flex;gap:10px;flex-wrap:wrap">
          <span class="chip chip-ghost">Tip: draw a simple rectangle</span>
        </div>
      </div>

      <div class="map-shell">
        <div class="map-tools">
          <div class="map-pill" id="drawHint">Draw a polygon → area updates</div>
        </div>
        <div id="leafletDrawMap" class="leaflet-map"></div>
      </div>
    </div>

    <!-- Step 3 -->
    <div class="panel" data-step="3" style="padding:14px; display:none">
      <div class="card-head">
        <div>
          <div class="card-title">Review</div>
          <div class="card-sub">Confirm details before saving (demo-only)</div>
        </div>
      </div>

      <div class="grid" style="grid-template-columns: 1fr 1fr">
        <div class="panel" style="padding:14px">
          <div class="title" style="font-weight:900;margin-bottom:10px">Summary</div>
          <div id="reviewBox" style="display:grid; gap:10px"></div>
          <div style="margin-top:12px;color:var(--muted);font-weight:700">
            Note: This is a UI-only wizard. Save triggers toast only.
          </div>
        </div>

        <div class="panel" style="padding:14px">
          <div class="title" style="font-weight:900;margin-bottom:10px">Boundary Snapshot</div>
          <div class="map-shell">
            <div id="leafletReviewMap" class="leaflet-map" style="height:300px"></div>
          </div>
        </div>
      </div>

      <div class="f-actions" style="margin-top:12px">
        <button class="btn btn-outline" data-nav="plots">Cancel</button>
        <button class="btn btn-primary" data-action="save">Create Plot</button>
      </div>
    </div>
  </section>
  `;
}

// ---- helpers ----
function setStepUI(root, step) {
  const panels = Array.from(root.querySelectorAll('[data-step]'));
  panels.forEach(p => p.style.display = (p.getAttribute('data-step') === String(step)) ? '' : 'none');

  const inds = Array.from(root.querySelectorAll('[data-step-ind]'));
  inds.forEach(i => {
    const s = Number(i.getAttribute('data-step-ind'));
    i.classList.toggle('active', s === step);
    i.classList.toggle('done', s < step);
  });

  const prev = root.querySelector('[data-action="prev"]');
  const next = root.querySelector('[data-action="next"]');
  if (prev) prev.style.visibility = step === 1 ? 'hidden' : 'visible';
  if (next) next.textContent = step === 3 ? 'Finish' : 'Next';
}

function approxAreaHaFromLatLng(latlngs) {
  // Quick demo estimate: project to meters using equirectangular approximation (fine for small polygons)
  // Returns hectares.
  if (!latlngs || latlngs.length < 3) return 0;

  const toRad = (d) => d * Math.PI / 180;
  const R = 6378137; // meters
  const pts = latlngs.map(p => {
    const lat = p.lat, lng = p.lng;
    const x = toRad(lng) * R * Math.cos(toRad(lat));
    const y = toRad(lat) * R;
    return { x, y };
  });

  let area = 0;
  for (let i = 0; i < pts.length; i++) {
    const j = (i + 1) % pts.length;
    area += pts[i].x * pts[j].y - pts[j].x * pts[i].y;
  }
  area = Math.abs(area) / 2; // m^2
  return area / 10000; // hectares (1 ha = 10,000 m2)
}

export function bindPlotsNew(root, { toast }) {
  let step = 1;
  setStepUI(root, step);

  const getForm = () => ({
    custodian: root.querySelector('#custodian')?.value || '',
    village: root.querySelector('#village')?.value || '',
    crop: root.querySelector('#crop')?.value || '',
    status: root.querySelector('#status')?.value || '',
    area_ha: root.querySelector('#area')?.value || '',
    notes: root.querySelector('#notes')?.value || '',
  });

  // ---- Step 2: Leaflet draw ----
  let drawMap, reviewMap;
  let drawnLayer = null;

  function initDrawMap() {
    const el = root.querySelector('#leafletDrawMap');
    if (!window.L || !el || drawMap) return;

    drawMap = L.map(el, { attributionControl: false }).setView([12.75, 77.35], 9);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(drawMap);

    // No tiles: pure demo surface.
    // Optional later: add a tile layer.

    const editable = new L.FeatureGroup();
    drawMap.addLayer(editable);

    if (L.Control && L.Control.Draw) {
      const drawControl = new L.Control.Draw({
        edit: { featureGroup: editable },
        draw: {
          polygon: { allowIntersection: false, showArea: false },
          rectangle: true,
          circle: false,
          polyline: false,
          marker: false,
          circlemarker: false
        }
      });
      drawMap.addControl(drawControl);

      drawMap.on(L.Draw.Event.CREATED, (e) => {
        editable.clearLayers();
        drawnLayer = e.layer;
        editable.addLayer(drawnLayer);

        const latlngs = drawnLayer.getLatLngs?.()?.[0] || [];
        const ha = approxAreaHaFromLatLng(latlngs);
        const area = root.querySelector('#area');
        if (area) area.value = ha ? ha.toFixed(2) : '';

        const hint = root.querySelector('#drawHint');
        if (hint) hint.textContent = ha ? `Boundary captured • ~${ha.toFixed(2)} ha` : 'Boundary captured';

      });

      drawMap.on(L.Draw.Event.EDITED, () => {
        if (!drawnLayer) return;
        const latlngs = drawnLayer.getLatLngs?.()?.[0] || [];
        const ha = approxAreaHaFromLatLng(latlngs);
        const area = root.querySelector('#area');
        if (area) area.value = ha ? ha.toFixed(2) : '';
      });
    } else {
      toast?.('Map', 'Leaflet.draw not loaded. Add CDN links to enable drawing.');
    }
  }

  function initReviewMap() {
    const el = root.querySelector('#leafletReviewMap');
    if (!window.L || !el || reviewMap) return;

    reviewMap = L.map(el, { attributionControl: false, zoomControl: true }).setView([12.75, 77.35], 9);

    // ✅ ADD THIS (missing)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(reviewMap);

    // ✅ IMPORTANT when panel was hidden
    setTimeout(() => reviewMap.invalidateSize(true), 0);
  }

  function renderReview() {
    const data = getForm();
    const box = root.querySelector('#reviewBox');
    if (!box) return;

    box.innerHTML = `
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <span class="chip chip-ghost"><strong>Custodian:</strong> ${data.custodian}</span>
        <span class="chip chip-ghost"><strong>Village:</strong> ${data.village || '—'}</span>
        <span class="chip chip-blue"><strong>Crop:</strong> ${data.crop}</span>
        <span class="chip chip-ghost"><strong>Area:</strong> ${data.area_ha || '—'} ha</span>
        <span class="status ${data.status === 'MAPPED' ? 'ok' : (data.status === 'PENDING' ? 'warn' : 'bad')}">${data.status}</span>
      </div>
      <div style="color:var(--muted);font-weight:700">Notes: ${data.notes ? data.notes : '—'}</div>
    `;

    initReviewMap();
    if (reviewMap) {
      // draw snapshot
      reviewMap.eachLayer(l => {
        // avoid removing controls
        if (l instanceof L.Polygon || l instanceof L.Polyline || l instanceof L.Marker) reviewMap.removeLayer(l);
      });

      if (drawnLayer) {
        const latlngs = drawnLayer.getLatLngs?.();
        const poly = L.polygon(latlngs, {
          color: 'rgba(23,71,157,.85)',
          weight: 3,
          fillColor: 'rgba(23,71,157,.85)',
          fillOpacity: 0.18
        }).addTo(reviewMap);

        reviewMap.fitBounds(poly.getBounds().pad(0.25));
      }
    }
  }

  // ---- Navigation ----
  root.addEventListener('click', (e) => {
    const btn = e.target.closest?.('[data-action]');
    if (!btn) return;

    const action = btn.getAttribute('data-action');

    if (action === 'prev') {
      step = Math.max(1, step - 1);
      setStepUI(root, step);
      if (step === 2) initDrawMap();
      if (step === 3) renderReview();
    }

    if (action === 'next') {
      if (step === 1) {
        step = 2;
        setStepUI(root, step);
        initDrawMap();
        return;
      }
      if (step === 2) {
        step = 3;
        setStepUI(root, step);
        renderReview();
        return;
      }
      if (step === 3) {
        toast?.('Plot', 'Created (demo).');
      }
    }

    if (action === 'save') {
      toast?.('Plot', 'Saved (demo).');
    }
  });
}