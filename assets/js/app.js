import { store } from './store.js';
import { nav, resolve, getRoute, registerRoute, routeMeta } from './router.js';
import { sidebarView, bindSidebar } from './ui/sidebar.js';
import { headerView, bindHeader } from './ui/header.js';
import { mountModalSystem } from './ui/modals.js';
import { toast } from './ui/toast.js';

import { Dashboard, bindDashboard } from './views/dashboard.js';
import { Users, bindUsers } from './views/users.js';
import { UsersNew, bindUsersNew } from './views/users_new.js';
import { Custodians, bindCustodians } from './views/custodians.js';
import { CustodiansNew, bindCustodiansNew } from './views/custodians_new.js';
import { Projects, bindProjects } from './views/projects.js';
import { ProjectsNew, bindProjectsNew } from './views/projects_new.js';
import { Plots } from './views/plots.js';
import { PlotsNew, bindPlotsNew } from './views/plots_new.js';
import { Masters, bindMasters } from './views/masters.js';
import { Cycles } from './views/cycles.js';
import { CyclesWizard, bindCyclesWizard } from './views/cycles_wizard.js';
import { Reports, bindReports } from './views/reports.js';
import { Settings, bindSettings } from './views/settings.js';
import { Help } from './views/help.js';

const AUTH_KEY = "tb_demo_auth";
function authGet(){
  try{
    return JSON.parse(localStorage.getItem(AUTH_KEY) || sessionStorage.getItem(AUTH_KEY) || "null");
  }catch{
    return null;
  }
}
function authClear(){
  try{ localStorage.removeItem(AUTH_KEY); }catch{}
  try{ sessionStorage.removeItem(AUTH_KEY); }catch{}
}

// Guard: app requires login
if(!authGet()){
  const next = encodeURIComponent("app.html" + (location.hash || "#/dashboard"));
  location.replace("index.html?next=" + next);
}

// Logout handler (delegated)
document.addEventListener("click", (e)=>{
  const el = e.target?.closest?.("[data-action='logout']");
  if(!el) return;
  e.preventDefault();
  authClear();
  location.replace("index.html");
});


// Routes
registerRoute('dashboard', { render: Dashboard, bind: bindDashboard });
registerRoute('users', { render: Users, bind: bindUsers });
registerRoute('users_new', { render: UsersNew, bind: bindUsersNew });
registerRoute('custodians', { render: Custodians, bind: bindCustodians });
registerRoute('custodians_new', { render: CustodiansNew, bind: bindCustodiansNew });
registerRoute('projects', { render: Projects, bind: bindProjects });
registerRoute('projects_new', { render: ProjectsNew, bind: bindProjectsNew });
registerRoute('plots', { render: Plots });
registerRoute('plots_new', { render: PlotsNew, bind: bindPlotsNew });
// registerRoute('masters', { render: Masters, bind: bindMasters });
registerRoute('cycles', { render: Cycles });
registerRoute('cycles_wizard', { render: CyclesWizard, bind: bindCyclesWizard });
registerRoute('reports', { render: Reports, bind: bindReports });
registerRoute('settings', { render: Settings, bind: bindSettings });
registerRoute('help', { render: Help });

const app = document.getElementById('app');

// Modal system
const modal = mountModalSystem(app);

// global event for search modal
document.addEventListener('tb:openModal', (e)=>{
  const d = e.detail || {};
  modal.showModal(d.title || 'Modal', d.bodyHtml || '', d.footerHtml || '');
});

function setBodyFlags(){
  document.body.classList.toggle('sb-collapsed', store.state.sidebarCollapsed);
  document.body.classList.toggle('sb-open', store.state.sidebarOpenMobile);
}

function render(){
  const route = getRoute();
  store.set({ route });
  setBodyFlags();

  const meta = routeMeta(route);
  const view = resolve();

  app.innerHTML = `
    ${sidebarView(route)}
    ${headerView(meta)}
    <main class="main" role="main">${view.render()}</main>
  `;

  // Bind sidebar
  bindSidebar(app, {
    onNav: (key) => {
      store.set({ sidebarOpenMobile:false });
      setBodyFlags();
      nav(key);
    },
    onToggleCollapse: () => {
      store.set({ sidebarCollapsed: !store.state.sidebarCollapsed });
      setBodyFlags();
      toast('Sidebar', store.state.sidebarCollapsed ? 'Collapsed' : 'Expanded');
    },
    onCloseMobile: () => {
      store.set({ sidebarOpenMobile:false });
      setBodyFlags();
    }
  });

  // Bind header
  bindHeader(app, () => {
    const isMobile = window.matchMedia('(max-width: 960px)').matches;
    if (isMobile){
      store.set({ sidebarOpenMobile: !store.state.sidebarOpenMobile });
      setBodyFlags();
    }else{
      store.set({ sidebarCollapsed: !store.state.sidebarCollapsed });
      setBodyFlags();
    }
  });

  // Bind page view
  const main = app.querySelector('main');
  view.bind?.(main, {
    openModal: (title, bodyHtml, footerHtml='') => modal.showModal(title, bodyHtml, footerHtml),
    toast,
  });

  // generic nav buttons
  main.addEventListener('click', (e)=>{
    const n = e.target.closest('[data-nav]');
    if (!n) return;
    const key = n.getAttribute('data-nav');
    if (key) nav(key);
  });
}

window.addEventListener('hashchange', render);
window.addEventListener('resize', ()=>{
  // Close mobile drawer if switching to desktop
  const isMobile = window.matchMedia('(max-width: 960px)').matches;
  if (!isMobile && store.state.sidebarOpenMobile){
    store.set({ sidebarOpenMobile:false });
    setBodyFlags();
  }
});

// Start
if (!location.hash) location.hash = '#/dashboard';
render();
