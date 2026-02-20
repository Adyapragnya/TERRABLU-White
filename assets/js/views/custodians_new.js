// CustodiansNew.js (drop-in replacement)
export function CustodiansNew() {
  return `
  <section class="page pg-custodians pg-custodians-new" data-page="custodians_new">
    <div class="page-head">
      <div>
        <div class="ph-title">Create Custodian</div>
        <div class="ph-meta">Demo form — matches the console look & feel</div>
      </div>
      <div class="u-right" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
        <button class="btn btn-outline" data-nav="custodians">Back</button>
        <button class="btn btn-primary" data-action="save">Save</button>
      </div>
    </div>

    <!-- Hero header strip -->
    <div class="cdn-hero">
      <div class="cdn-hero__left">
        <div class="cdn-hero__kicker">Custodian onboarding</div>
        <div class="cdn-hero__title">Create a new custodian record</div>
        <div class="cdn-hero__sub">Capture org details, verification state, and primary contact. UI-only for demo.</div>
      </div>
      <div class="cdn-hero__right">
        <div class="cdn-steps">
          <div class="cdn-step is-on"><span class="dot"></span><span class="txt">Basics</span></div>
          <div class="cdn-step"><span class="dot"></span><span class="txt">Contact</span></div>
          <div class="cdn-step"><span class="dot"></span><span class="txt">Compliance</span></div>
        </div>
      </div>
    </div>

    <div class="cdn-split">
      <!-- Form -->
      <div class="panel form cdn-formPanel">
        <div class="cdn-formHead">
          <div class="cdn-formHead__title">Custodian Details</div>
          <div class="cdn-formHead__meta">Fields marked <span class="cdn-req">*</span> recommended for onboarding</div>
        </div>

        <div class="form-grid cdn-grid">
          <div class="f-field">
            <div class="f-label">Custodian Name <span class="cdn-req">*</span></div>
            <input class="f-input" placeholder="e.g., GreenRoots Cooperative" />
          </div>

          <div class="f-field">
            <div class="f-label">Type <span class="cdn-req">*</span></div>
            <select class="f-select">
              <option>Cooperative</option>
              <option>Trust</option>
              <option>Association</option>
              <option>Board</option>
            </select>
          </div>

          <div class="f-field">
            <div class="f-label">State <span class="cdn-req">*</span></div>
            <select class="f-select">
              <option>KA</option><option>TN</option><option>MH</option><option>AP</option>
            </select>
          </div>

          <div class="f-field">
            <div class="f-label">Status <span class="cdn-req">*</span></div>
            <select class="f-select">
              <option>PENDING</option>
              <option>VERIFIED</option>
              <option>UNDER REVIEW</option>
            </select>
          </div>

          <div class="f-field">
            <div class="f-label">Primary Contact <span class="cdn-req">*</span></div>
            <input class="f-input" placeholder="Phone number" />
          </div>

          <div class="f-field">
            <div class="f-label">Email</div>
            <input class="f-input" placeholder="contact@org.example" />
          </div>

          <div class="f-field cdn-span">
            <div class="f-label">Address</div>
            <textarea class="f-textarea" placeholder="Address line, district, pincode"></textarea>
          </div>

          <div class="f-field cdn-span">
            <div class="f-label">Notes</div>
            <textarea class="f-textarea" placeholder="Onboarding notes"></textarea>
          </div>
        </div>

        <div class="cdn-actions">
          <div class="cdn-actions__left">
            <span class="cdn-hint">
              <span class="cdn-hint__dot"></span>
              Demo-only: data doesn’t persist
            </span>
          </div>
          <div class="cdn-actions__right">
            <button class="btn btn-outline" data-nav="custodians">Cancel</button>
            <button class="btn btn-primary" data-action="save">Create Custodian</button>
          </div>
        </div>
      </div>

      <!-- Side note / help -->
      <div class="panel side-note cdn-side">
        <div class="cdn-sideHead">
          <div class="cdn-sideIcon">💡</div>
          <div>
            <div class="cdn-sideTitle">Demo tips for client walkthrough</div>
            <div class="cdn-sideSub">Use this to explain onboarding → verification → plot/cycle mapping.</div>
          </div>
        </div>

        <div class="cdn-sideCards">
          <div class="cdn-card cdn-card--blue">
            <div class="t">Verified</div>
            <div class="s">Can create plots and manage cycles</div>
          </div>
          <div class="cdn-card cdn-card--orange">
            <div class="t">Pending</div>
            <div class="s">Requires review, documents & approval</div>
          </div>
          <div class="cdn-card cdn-card--ghost">
            <div class="t">Under Review</div>
            <div class="s">Audit queue and QA verification</div>
          </div>
        </div>

        <div class="cdn-mini">
          <div class="cdn-miniRow">
            <span class="k">Suggested checks</span>
            <span class="v">KYC • Contact validation • Address proof</span>
          </div>
          <div class="cdn-miniRow">
            <span class="k">Next step</span>
            <span class="v">Assign plots after verification</span>
          </div>
        </div>
      </div>
    </div>
  </section>
  `;
}

export function bindCustodiansNew(root, { toast }) {
  root.addEventListener('click', (e) => {
    if (e.target.closest('[data-action="save"]')) toast('Custodian', 'Saved (demo).');
  });
}