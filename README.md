# TerraBlue Demo Frontend (UI-only)

This is a **static, frontend-only** TerraBlue admin console demo built with plain **HTML/CSS/JS (ES Modules)**.

## Quick start (local)

> ES module imports usually require running via a local web server (not double-clicking the HTML file).

### Option A (Python)
```bash
cd Terrablue-v1
python -m http.server 5173
```
Open:
- `http://localhost:5173/`  (opens **Login**)

### Option B (Node)
```bash
npx serve .
```

## Login

- The login screen is the **first page** (`index.html`).
- On submit, it stores a small demo auth payload in `localStorage/sessionStorage` and redirects to `app.html`.

Default prefilled credentials (demo only):
- Username: `demo@terrablue.io`
- Password: `Demo@123`

## App Shell

After login you land on:
- `app.html#/dashboard`

Logout is available in:
- Sidebar (bottom)
- Profile dropdown (top-right)

## Deploy to GitHub Pages

Because this is static HTML, you can publish it directly.

1. Push this repo to GitHub.
2. GitHub → **Settings** → **Pages**
3. Source: **Deploy from a branch**
4. Branch: `main` (or `master`) / folder: `/ (root)`

The published site will open `index.html` (Login).
