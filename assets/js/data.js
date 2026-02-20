/* TerraBlue — Dummy datasets (client demo) */
import { uid } from './utils/format.js';

const AUTH_KEY = "tb_demo_auth";
function authUser(){
  try{
    const a = JSON.parse(localStorage.getItem(AUTH_KEY) || sessionStorage.getItem(AUTH_KEY) || "null");
    return a?.user || null;
  }catch{
    return null;
  }
}


export const demo = {
  me: {
    name: 'Demo Admin',
    role: 'SUPER ADMIN',
    org: 'TerraBlue Demo Org',
    email: 'demo@terrablue.io'
  },

  kpis: [
    { label: 'Total Projects', value: 42, delta: '+6% this month' },
    { label: 'Active Cycles', value: 18, delta: '+2 new cycles' },
    { label: 'Plots Mapped', value: 1248, delta: '+83 this week' },
    { label: 'Custodians', value: 312, delta: '+12 onboarded' },
  ],

  notifications: [
    { id: uid('NTF'), title: 'Cycle audit submitted', sub: 'Agriculture Cycle AC-209 moved to Review', ts: '2026-02-18T10:12:00Z' },
    { id: uid('NTF'), title: 'New custodian request', sub: 'Kaveri Farmers Collective requested onboarding', ts: '2026-02-18T07:10:00Z' },
    { id: uid('NTF'), title: 'Plot boundary updated', sub: 'Plot PL-778 boundary edited by GIS Team', ts: '2026-02-17T15:36:00Z' },
  ],

  users: Array.from({length: 18}).map((_,i)=>({
    id: `USR-${(1000+i)}`,
    name: [
      'Akhil Rao','Ananya Iyer','Sanjay Kumar','Meera Menon','Ritesh Jain','Priya Nair',
      'Vikram Singh','Divya Sharma','Karthik S','Neha Gupta','Rahul Das','Nandini B',
      'Ishaan Patel','Varsha P','Arjun R','Lavanya K','Gautam K','Sushmita D'
    ][i],
    email: `user${i+1}@terrablue.demo`,
    role: ['ADMIN','MANAGER','GIS','AUDITOR','VIEWER'][i%5],
    status: ['ACTIVE','ACTIVE','PENDING','ACTIVE','SUSPENDED'][i%5],
    created_at: `2026-02-${String((i%12)+1).padStart(2,'0')}T08:00:00Z`
  })),

  custodians: Array.from({length: 12}).map((_,i)=>({
    id: `CST-${(200+i)}`,
    name: [
      'Kaveri Farmers Collective','GreenRoots Cooperative','Sahyadri Growers','Coastal Agro Trust',
      'Deccan Land Group','Nandi Hills Farms','Krishna Valley Association','Mysuru Plantation Board',
      'Western Ghats Producers','Hassan Horticulture Circle','Kodagu Coffee Union','Bengaluru Urban Farms'
    ][i],
    type: ['Cooperative','Trust','Association','Board'][i%4],
    state: ['KA','TN','MH','AP'][i%4],
    contact: ['98450 11111','90080 22222','99860 33333','97410 44444'][i%4],
    status: ['VERIFIED','PENDING','VERIFIED','UNDER REVIEW'][i%4]
  })),

  projects: Array.from({length: 10}).map((_,i)=>({
    id: `PRJ-${(500+i)}`,
    name: [
      'Regenerative Agriculture Program','Soil Carbon Boost Initiative','Agroforestry Expansion',
      'Watershed Restoration','Biochar Deployment Pilot','Mangrove Protection Program',
      'Crop Residue Management','Organic Transition Support','Community Nurseries','Precision Fertility Plan'
    ][i],
    method: ['Agri','Plantation','Agri','Plantation','Agri','Plantation'][i%4],
    region: ['Bengaluru Rural','Mandya','Mysuru','Hassan','Tumakuru'][i%5],
    stage: ['DRAFT','ACTIVE','REVIEW','ACTIVE','ON HOLD'][i%5],
    updated_at: `2026-02-${String((i%14)+1).padStart(2,'0')}T12:00:00Z`
  })),

  plots: Array.from({length: 16}).map((_,i)=>({
    id: `PL-${(700+i)}`,
    custodian: ['Kaveri Farmers Collective','GreenRoots Cooperative','Sahyadri Growers','Coastal Agro Trust'][i%4],
    village: ['Kanakapura','Ramanagara','Srirangapatna','Hunsur','Channapatna','Magadi'][i%6],
    area_ha: Number((2.4 + (i%7)*0.7).toFixed(1)),
    crop: ['Ragi','Paddy','Sugarcane','Coffee','Coconut','Banana'][i%6],
    status: ['MAPPED','MAPPED','PENDING','MAPPED','DISPUTED'][i%5]
  })),

  masters: [
    { key: 'States', desc: 'Supported states and geo partitions', count: 9 },
    { key: 'Roles', desc: 'RBAC roles for console access', count: 7 },
    { key: 'Methods', desc: 'Carbon methodologies and tags', count: 6 },
    { key: 'Crops', desc: 'Crop master for cycles and plots', count: 28 },
    { key: 'Villages', desc: 'Village directory mapping', count: 214 },
    { key: 'Units', desc: 'Units and conversions', count: 12 },
  ],

  cycles: Array.from({length: 8}).map((_,i)=>({
    id: `AC-${(200+i)}`,
    season: ['Kharif','Rabi','Zaid'][i%3],
    year: 2025 + (i%2),
    project: ['Regenerative Agriculture Program','Soil Carbon Boost Initiative','Agroforestry Expansion'][i%3],
    status: ['DRAFT','ACTIVE','REVIEW','ACTIVE'][i%4],
    owner: ['Field Ops','GIS Team','Audit Desk'][i%3]
  })),
};

export function searchAll(query){
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const rows = [];
  const push = (type, id, title, meta) => rows.push({ type, id, title, meta });

  for (const u of demo.users){
    const hay = `${u.id} ${u.name} ${u.email} ${u.role} ${u.status}`.toLowerCase();
    if (hay.includes(q)) push('User', u.id, u.name, `${u.role} · ${u.status}`);
  }
  for (const c of demo.custodians){
    const hay = `${c.id} ${c.name} ${c.type} ${c.state} ${c.status}`.toLowerCase();
    if (hay.includes(q)) push('Custodian', c.id, c.name, `${c.type} · ${c.state} · ${c.status}`);
  }
  for (const p of demo.projects){
    const hay = `${p.id} ${p.name} ${p.method} ${p.region} ${p.stage}`.toLowerCase();
    if (hay.includes(q)) push('Project', p.id, p.name, `${p.method} · ${p.stage}`);
  }
  for (const pl of demo.plots){
    const hay = `${pl.id} ${pl.custodian} ${pl.village} ${pl.crop} ${pl.status}`.toLowerCase();
    if (hay.includes(q)) push('Plot', pl.id, pl.id, `${pl.village} · ${pl.area_ha} ha · ${pl.status}`);
  }
  for (const cy of demo.cycles){
    const hay = `${cy.id} ${cy.project} ${cy.season} ${cy.year} ${cy.status}`.toLowerCase();
    if (hay.includes(q)) push('Cycle', cy.id, cy.id, `${cy.project} · ${cy.status}`);
  }

  return rows.slice(0, 18);
}


// Apply signed-in user to header/profile (demo only)
try {
  const u = authUser();
  if (u) {
    demo.me = { ...demo.me, ...u };
  }
} catch {}
