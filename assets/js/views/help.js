export function Help(){
  return `
  <section class="page pg-help">
    <div class="page-head">
      <div>
        <div class="ph-title">Help & Shortcuts</div>
        <div class="ph-meta">Quick guide for demo navigation</div>
      </div>
      <div class="u-right" style="display:flex;gap:10px;align-items:center">
        <span class="chip chip-ghost">Press <strong>/</strong> for search</span>
      </div>
    </div>

    <div class="panel faq">
      <div class="q">How is the UI structured?</div>
      <div class="a">Each page is an isolated view module under <strong>assets/js/views</strong>, and each page has its own CSS file under <strong>assets/css/pages</strong>.</div>
      <hr style="border:0;border-top:1px solid var(--line);margin:14px 0" />

      <div class="q">How do I add a new page?</div>
      <div class="a">Create <strong>assets/js/views/your_page.js</strong>, add a route in <strong>assets/js/app.js</strong>, and create <strong>assets/css/pages/your_page.css</strong>. Then add a sidebar entry in <strong>assets/js/ui/sidebar.js</strong>.</div>
      <hr style="border:0;border-top:1px solid var(--line);margin:14px 0" />

      <div class="q">Is this responsive?</div>
      <div class="a">Yes. Sidebar collapses on desktop and becomes a slide-in drawer on mobile. Tables become horizontally scrollable.</div>
      <hr style="border:0;border-top:1px solid var(--line);margin:14px 0" />

      <div class="q">Where is the dummy data?</div>
      <div class="a">All demo records are in <strong>assets/js/data.js</strong>. Replace with API calls later.</div>
    </div>
  </section>
  `;
}
