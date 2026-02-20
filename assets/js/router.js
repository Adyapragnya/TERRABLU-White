const routes = new Map();

export function registerRoute(key, view){
  routes.set(key, view);
}

export function getRoute(){
  const hash = (location.hash || '#/dashboard').replace('#/','');
  return hash.split('?')[0] || 'dashboard';
}

export function nav(to){
  if (!to.startsWith('#/')) location.hash = `#/${to}`;
  else location.hash = to;
}

export function resolve(){
  const key = getRoute();
  return routes.get(key) || routes.get('dashboard');
}

export function routeMeta(key){
  const m = {
    dashboard: { title: 'Dashboard', sub: 'Overview & activity' },
    users: { title: 'Users', sub: 'Manage console access and roles' },
    users_new: { title: 'Create User', sub: 'Onboard a new user' },
    custodians: { title: 'Custodians', sub: 'Groups and land custodians' },
    custodians_new: { title: 'Create Custodian', sub: 'Register custodian profile' },
    projects: { title: 'Carbon Projects', sub: 'Programs, methodologies, baselines' },
    projects_new: { title: 'Create Project', sub: 'Project wizard (demo)' },
    plots: { title: 'Plots', sub: 'Mapping, boundaries, crops' },
    plots_new: { title: 'Create Plot', sub: 'Add plot metadata' },
    // masters: { title: 'Masters', sub: 'Reference data & configurations' },
    cycles: { title: 'Cycles', sub: 'Seasonal cycles & audits' },
    cycles_wizard: { title: 'Agriculture Cycle', sub: 'Step-by-step wizard (demo)' },
    // reports: { title: 'Reports', sub: 'Exports and analytics' },
    // settings: { title: 'Settings', sub: 'Organization and security' },
    // help: { title: 'Help', sub: 'FAQs and shortcuts' },
  };
  return m[key] || { title: 'TerraBlue', sub: 'Demo' };
}
