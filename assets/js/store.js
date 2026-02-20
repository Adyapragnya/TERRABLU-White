/* Minimal state store */
export const store = {
  state: {
    route: 'dashboard',
    sidebarCollapsed: false,
    sidebarOpenMobile: false,
  },
  listeners: new Set(),
  set(patch){
    this.state = { ...this.state, ...patch };
    for (const fn of this.listeners) fn(this.state);
  },
  subscribe(fn){
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }
};
