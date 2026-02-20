// src/pages/Dashboard.js  (or wherever your module lives)
import { demo } from "../data.js";
import { fmtNum } from "../utils/format.js";

export function Dashboard() {
  return `
  <section class="page pg-dashboard pg-dashboard-crm">
    <!-- Required global deps (load once in index.html; see below):
      Leaflet  : window.L
      jQuery   : window.jQuery
      DataTable: window.jQuery.fn.DataTable
    -->

    <div class="page-head">
      <div>
        <div class="ph-title">TERRABLU CRM — Operational Overview</div>
        <div class="ph-meta">Projects, cycles, plots, custodians & regional impact (dummy data)</div>
      </div>

      <div class="page-actions">
        <div class="sync">
          <div class="sync-top">
            <span class="chip chip-blue" id="syncLabel">Sync: Ready</span>
            <span class="chip chip-ghost">Last synced: <span id="lastSync">Today 10:05</span></span>
          </div>
          <div class="sync-bar"><span id="syncBar"></span></div>
        </div>
        <button class="btn btn-primary" data-action="export">Export</button>
      </div>
    </div>

    <div class="kpis kpis-premium">
      ${demo.kpis
      .map((k, i) => {
        const up = String(k.delta || "").includes("+");
        return `
        <div class="panel kpi kpi-prem" data-kpi="${i}">
          <div class="kpi-top">
            <div class="label">${k.label}</div>
            <span class="kpi-badge ${up ? "up" : "dn"}">
              <span class="arr">${up ? "▲" : "▼"}</span>
              <span class="pct">${String(k.delta || "").replace(/[()]/g, "")}</span>
            </span>
          </div>

          <div class="kpi-mid">
            <div class="value">${fmtNum(k.value)}</div>
            <canvas class="spark" height="26" width="92"></canvas>
          </div>

          <div class="kpi-foot">
            <span class="mut">vs last cycle</span><span class="mut dotsep">•</span><span class="mut">trend</span>
          </div>
        </div>`;
      })
      .join("")}
    </div>

    <div class="dash4">
      <div class="panel card hero">
        <div class="card-head">
          <div>
            <div class="card-title">Revenue Trend</div>
            <div class="card-sub">Line — 12 months</div>
          </div>
          <div class="u-right" style="display:flex;gap:10px">
            <span class="chip chip-orange">₹</span>
            <span class="chip chip-ghost">Demo</span>
          </div>
        </div>
        <canvas id="revChart" height="230"></canvas>
      </div>

      <div class="panel card hero">
        <div class="card-head">
          <div>
            <div class="card-title">Projects Pipeline</div>
            <div class="card-sub">Bar — stage distribution</div>
          </div>
          <div class="u-right" style="display:flex;gap:10px">
            <span class="chip chip-blue">Active</span>
            <span class="chip chip-ghost">Review</span>
          </div>
        </div>
        <canvas id="pipeChart" height="230"></canvas>
      </div>

      <div class="panel card hero map-wrap">
        <div class="card-head">
          <div>
            <div class="card-title">India Operations Map</div>
            <div class="card-sub">Leaflet — regions, markers, tooltips</div>
          </div>
          <div class="u-right" style="display:flex;gap:10px">
            <span class="chip chip-orange">Live</span>
          </div>
        </div>
        <div id="leafletMap" class="leaflet-map"></div>
      </div>

      <div class="panel card hero">
        <div class="card-head">
          <div>
            <div class="card-title">Activity Timeline</div>
            <div class="card-sub">Step — module actions</div>
          </div>
          <div class="u-right" style="display:flex;gap:10px">
            <span class="chip chip-ghost">Ops</span>
            <span class="chip chip-orange">CRM</span>
          </div>
        </div>
        <canvas id="stepChart" height="230"></canvas>
      </div>
    </div>

    <div class="split split-2">
      <div class="panel">
        <div class="t-toolbar">
          <div class="title">Active Projects</div>
          <div class="right">
            <span class="chip chip-blue">${demo.projects?.length || 0} total</span>
            <span class="chip chip-ghost">DataTable • Search • Sort • Export</span>
          </div>
        </div>

        <div class="table-wrap dt-wrap">
          <table class="table table-crm" id="projTable">
            <thead>
              <tr>
                <th>ID</th><th>Name</th><th>Method</th><th>Region</th><th>Stage</th>
              </tr>
            </thead>
            <tbody>
              ${(demo.projects || [])
      .map(
        (p) => `
                <tr>
                  <td><strong>${p.id}</strong></td>
                  <td>${p.name}</td>
                  <td>${p.method}</td>
                  <td>${p.region}</td>
                  <td><span class="status ${p.stage === "ACTIVE" ? "ok" : p.stage === "REVIEW" ? "warn" : "bad"
          }">${p.stage}</span></td>
                </tr>`
      )
      .join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="panel">
        <div class="t-toolbar">
          <div class="title">Quick Actions</div>
          <div class="right">
            <span class="chip chip-ghost">• Shortcuts</span>
          </div>
        </div>

        <div class="qa-grid">
          ${[
      ["users_new", "Users", "Create & assign roles", "Alt+U"],
      ["custodians_new", "Custodians", "Onboard & verify", "Alt+C"],
      ["projects_new", "Projects", "New program setup", "Alt+P"],
      ["plots_new", "Plots", "Map & tag plots", "Alt+L"],
      ["cycles_wizard", "Cycle Wizard", "Audit-ready cycles", "Alt+W"],
      ["reports", "Reports", "Exports & KPI packs", "Alt+R"],
      ["gis", "GIS Desk", "Layers & region ops", "Alt+G"],
      ["settings", "Settings", "RBAC & org setup", "Alt+S"],
    ]
      .map(
        (x) => `
            <button class="qa qa-glow" data-nav="${x[0]}">
              <div class="qa-ic">${x[1].slice(0, 1)}</div>
              <div class="qa-txt">
                <div class="qa-title">${x[1]}</div>
                <div class="qa-sub">${x[2]}</div>
              </div>
              <div class="qa-kbd">${x[3]}</div>
            </button>`
      )
      .join("")}
        </div>
      </div>
    </div>
  </section>
  `;
}

export function bindDashboard(root) {
  const $ = (s) => root.querySelector(s);

  // ---- KPI sparklines (canvas)
  root.querySelectorAll(".kpi canvas.spark").forEach((c, i) => {
    const ctx = c.getContext("2d");
    const w = (c.width = c.width || 92);
    const h = (c.height = c.height || 26);
    const base = 10 + i * 3;
    const s = Array.from({ length: 14 }, (_, k) => base + ((k * (i + 2)) % 7) + (k % 3 === 0 ? 2 : 0));
    const max = Math.max(...s),
      min = Math.min(...s);
    const pad = 2;
    const xStep = (w - pad * 2) / (s.length - 1);
    const y = (v) => pad + (h - pad * 2) * (1 - (v - min) / (max - min || 1));

    ctx.clearRect(0, 0, w, h);
    ctx.globalAlpha = 0.9;
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(23,71,157,.95)";
    ctx.beginPath();
    s.forEach((v, k) => {
      const x = pad + xStep * k;
      const yy = y(v);
      if (k === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    });
    ctx.stroke();

    ctx.fillStyle = "rgba(255,107,15,.95)";
    ctx.beginPath();
    ctx.arc(w - pad, y(s[s.length - 1]), 2.6, 0, Math.PI * 2);
    ctx.fill();
  });

  // ---- Canvas charts
  const drawLine = (canvas, series) => {
    const ctx = canvas.getContext("2d");
    const parent = canvas.parentElement;
    const w = (canvas.width = Math.max(320, (parent?.clientWidth || 800) - 28));
    const h = (canvas.height = 230);
    const pad = 18;
    const max = Math.max(...series),
      min = Math.min(...series);
    const xStep = (w - 2 * pad) / (series.length - 1);
    const y = (v) => pad + (h - 2 * pad) * (1 - (v - min) / (max - min || 1));

    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(15,23,42,.10)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 5; i++) {
      const yy = pad + (i * (h - 2 * pad)) / 4;
      ctx.beginPath();
      ctx.moveTo(pad, yy);
      ctx.lineTo(w - pad, yy);
      ctx.stroke();
    }

    ctx.strokeStyle = "rgba(23,71,157,.95)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    series.forEach((v, i) => {
      const x = pad + xStep * i;
      const yy = y(v);
      if (i === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    });
    ctx.stroke();

    ctx.fillStyle = "rgba(255,107,15,.95)";
    series.forEach((v, i) => {
      if (i % 3) return;
      const x = pad + xStep * i;
      const yy = y(v);
      ctx.beginPath();
      ctx.arc(x, yy, 4, 0, Math.PI * 2);
      ctx.fill();
    });
  };

  const drawBars = (canvas, labels, values) => {
    const ctx = canvas.getContext("2d");
    const parent = canvas.parentElement;
    const w = (canvas.width = Math.max(320, (parent?.clientWidth || 800) - 28));
    const h = (canvas.height = 230);
    const pad = 18;
    const max = Math.max(...values, 1);
    const gap = 10;
    const bw = (w - 2 * pad - gap * (values.length - 1)) / values.length;

    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(15,23,42,.10)";
    for (let i = 0; i < 5; i++) {
      const yy = pad + (i * (h - 2 * pad)) / 4;
      ctx.beginPath();
      ctx.moveTo(pad, yy);
      ctx.lineTo(w - pad, yy);
      ctx.stroke();
    }

    values.forEach((v, i) => {
      const x = pad + i * (bw + gap);
      const bh = ((h - 2 * pad) * v) / max;
      const y = h - pad - bh;
      ctx.fillStyle = i === 0 ? "rgba(23,71,157,.95)" : i === 1 ? "rgba(255,107,15,.92)" : "rgba(23,71,157,.55)";
      ctx.fillRect(x, y, bw, bh);

      ctx.fillStyle = "rgba(15,23,42,.65)";
      ctx.font = "12px system-ui, -apple-system, Segoe UI, Roboto, Arial";
      ctx.fillText(labels[i], x, h - 6);
    });
  };

  const drawSteps = (canvas, series) => {
    const ctx = canvas.getContext("2d");
    const parent = canvas.parentElement;
    const w = (canvas.width = Math.max(320, (parent?.clientWidth || 800) - 28));
    const h = (canvas.height = 230);
    const pad = 18;
    const max = Math.max(...series),
      min = Math.min(...series);
    const xStep = (w - 2 * pad) / (series.length - 1);
    const y = (v) => pad + (h - 2 * pad) * (1 - (v - min) / (max - min || 1));

    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(15,23,42,.10)";
    for (let i = 0; i < 5; i++) {
      const yy = pad + (i * (h - 2 * pad)) / 4;
      ctx.beginPath();
      ctx.moveTo(pad, yy);
      ctx.lineTo(w - pad, yy);
      ctx.stroke();
    }

    ctx.strokeStyle = "rgba(23,71,157,.95)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    series.forEach((v, i) => {
      const x = pad + xStep * i;
      const yy = y(v);
      if (i === 0) ctx.moveTo(x, yy);
      else {
        const px = pad + xStep * (i - 1);
        const py = y(series[i - 1]);
        ctx.lineTo(x, py);
        ctx.lineTo(x, yy);
      }
    });
    ctx.stroke();

    ctx.fillStyle = "rgba(255,107,15,.95)";
    ctx.beginPath();
    ctx.arc(w - pad, y(series.at(-1)), 4, 0, Math.PI * 2);
    ctx.fill();
  };

  const rev = $("#revChart");
  const pipe = $("#pipeChart");
  const step = $("#stepChart");

  if (rev) drawLine(rev, [42, 48, 55, 53, 60, 66, 64, 70, 75, 74, 82, 88]);
  if (pipe) {
    const stages = { ACTIVE: 0, REVIEW: 0, HOLD: 0 };
    (demo.projects || []).forEach((p) => (stages[p.stage] = (stages[p.stage] || 0) + 1));
    drawBars(pipe, ["ACTIVE", "REVIEW", "HOLD"], [stages.ACTIVE || 0, stages.REVIEW || 0, stages.HOLD || 0]);
  }
  if (step) drawSteps(step, [2, 3, 3, 4, 4, 6, 6, 7, 9, 9, 10, 12]);

  // ---- Leaflet map (India-focused)
  const mapEl = $("#leafletMap");
  if (mapEl && window.L && !mapEl._tbInited) {
    mapEl._tbInited = true;

    const map = window.L.map(mapEl, { zoomControl: true, scrollWheelZoom: false }).setView([12.9716, 77.5946], 6);

    window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap",
    }).addTo(map);

    // Region -> coords (extend as needed)
    const regionLL = {
      Kanakapura: [12.546, 77.419],
      Bengaluru: [12.9716, 77.5946],
      Mysuru: [12.2958, 76.6394],
      Hyderabad: [17.385, 78.4867],
      Pune: [18.5204, 73.8567],
      Mumbai: [19.076, 72.8777],
      Delhi: [28.6139, 77.209],
      Kolkata: [22.5726, 88.3639],
      Ahmedabad: [23.0225, 72.5714],
      Jaipur: [26.9124, 75.7873],
      Chennai: [13.0827, 80.2707],
      Kochi: [9.9312, 76.2673],
      Assam: [26.2006, 92.9376],
      Odisha: [20.9517, 85.0985],
    };

    const pick = (region) => {
      const r = (region || "").toLowerCase();
      const key = Object.keys(regionLL).find((k) => r.includes(k.toLowerCase()));
      return regionLL[key] || [12.9716, 77.5946];
    };

    const mkIcon = (kind) =>
      window.L.divIcon({
        className: `tb-pin ${kind}`,
        html: `<div class="pin"></div>`,
        iconSize: [18, 18],
        iconAnchor: [9, 9],
      });

    // heat-ish circles by region counts
    const counts = {};
    (demo.projects || []).forEach((p) => {
      const key = (p.region || "").split(",")[0].trim() || "Bengaluru";
      counts[key] = (counts[key] || 0) + 1;
    });

    Object.entries(counts).forEach(([r, c]) => {
      const [lat, lng] = pick(r);
      window.L.circle([lat, lng], {
        radius: 22000 + c * 14000,
        color: "#FF6B0F",
        weight: 1,
        fillColor: "#FF6B0F",
        fillOpacity: 0.12,
      })
        .addTo(map)
        .bindTooltip(`${r} • ${c} projects`, { sticky: true, direction: "top" });
    });

    // markers from demo.projects
    (demo.projects || []).slice(0, 40).forEach((p) => {
      const [lat, lng] = pick(p.region);
      const kind = p.stage === "ACTIVE" ? "ok" : p.stage === "REVIEW" ? "warn" : "bad";
      window.L.marker([lat, lng], { icon: mkIcon(kind) })
        .addTo(map)
        .bindPopup(
          `<div class="tb-pop">
            <div class="t">${p.name}</div>
            <div class="s">${p.id} • ${p.region}</div>
            <div class="b ${kind}">${p.stage}</div>
          </div>`
        );
    });

    setTimeout(() => map.invalidateSize(), 60);
    if ("ResizeObserver" in window) new ResizeObserver(() => map.invalidateSize()).observe(mapEl);
  }

  // ---- DataTables for Projects table
  const table = $("#projTable");
  if (table && window.jQuery && window.jQuery.fn?.DataTable && !table._tbDT) {
    table._tbDT = true;
    const $t = window.jQuery(table);
    $t.DataTable({
      pageLength: 6,
      lengthMenu: [6, 10, 15, 25],
      ordering: true,
      dom: '<"dtTop"lf>rt<"dtBot"ip>',
      language: {
        search: "",
        searchPlaceholder: "Search projects, region, method…",
        lengthMenu: "_MENU_",
      },
    });
  }

  // ---- Sync animation
  const syncBar = $("#syncBar");
  const syncLabel = $("#syncLabel");
  const lastSync = $("#lastSync");
  let prog = 0;
  const tickSync = () => {
    prog = (prog + 0.8) % 100;
    if (syncBar) syncBar.style.width = `${prog}%`;
    if (syncLabel) syncLabel.textContent = prog < 5 ? "Sync: Starting" : prog < 95 ? "Sync: In progress" : "Sync: Finalizing";
    if (prog > 98 && lastSync) lastSync.textContent = "Today 10:05";
  };
  const syncTimer = setInterval(tickSync, 900);
  root.addEventListener("DOMNodeRemoved", () => clearInterval(syncTimer), { once: true });

  // ---- responsive redraw of canvases
  let t;
  const redraw = () => {
    clearTimeout(t);
    t = setTimeout(() => {
      if (rev) drawLine(rev, [42, 48, 55, 53, 60, 66, 64, 70, 75, 74, 82, 88]);
      if (pipe) {
        const stages = { ACTIVE: 0, REVIEW: 0, HOLD: 0 };
        (demo.projects || []).forEach((p) => (stages[p.stage] = (stages[p.stage] || 0) + 1));
        drawBars(pipe, ["ACTIVE", "REVIEW", "HOLD"], [stages.ACTIVE || 0, stages.REVIEW || 0, stages.HOLD || 0]);
      }
      if (step) drawSteps(step, [2, 3, 3, 4, 4, 6, 6, 7, 9, 9, 10, 12]);
    }, 120);
  };
  window.addEventListener("resize", redraw);
}