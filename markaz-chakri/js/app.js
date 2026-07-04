/* ── NAV ITEMS ── */
const NAV = [
  {s:'Overview'},
  {h:'summary.html',    i:'📊', l:'Summary Dashboard'},
  {s:'Staff & Attendance'},
  {h:'attendance.html', i:'📋', l:'Daily Attendance'},
  {h:'staff.html',      i:'👥', l:'Staff Statement'},
  {h:'vacancy.html',    i:'🪑', l:'Vacancy Position'},
  {s:'Schools'},
  {h:'development.html',i:'🏗️', l:'Development Schemes'},
  {h:'outsourced.html', i:'🤝', l:'Outsourced Schools'},
  {h:'private.html',    i:'📝', l:'Private Schools Reg.'},
  {s:'Information'},
  {h:'gallery.html',    i:'🖼️', l:'Gallery'},
  {h:'about.html',      i:'ℹ️', l:'About'},
  {h:'contact.html',    i:'📞', l:'Contact'},
];

/* ── BUILD SIDEBAR NAV ── */
function buildNav(){
  const el = document.getElementById('sidebarNav');
  if(!el) return;
  const page = location.pathname.split('/').pop() || 'summary.html';
  let html='';
  NAV.forEach(n=>{
    if(n.s){ html+=`<div class="nav-section">${n.s}</div>`; return; }
    const a = n.h===page?'active':'';
    html+=`<a href="${n.h}" class="nav-link ${a}"><span class="nav-icon">${n.i}</span>${n.l}</a>`;
  });
  el.innerHTML=html;
}

/* ── SIDEBAR TOGGLE ── */
function initMenu(){
  const btn=document.getElementById('menuBtn');
  const sb=document.getElementById('sb');
  const ov=document.getElementById('sbOv');
  if(!btn||!sb) return;
  btn.onclick=()=>{ sb.classList.toggle('open'); ov.style.display=sb.classList.contains('open')?'block':'none'; };
  if(ov) ov.onclick=()=>{ sb.classList.remove('open'); ov.style.display='none'; };
}

/* ── TOAST ── */
function toast(msg, type='info'){
  let c=document.querySelector('.toasts');
  if(!c){c=document.createElement('div');c.className='toasts';document.body.appendChild(c);}
  const icons={ok:'✅',err:'❌',info:'ℹ️',warn:'⚠️'};
  const t=document.createElement('div');
  t.className=`toast ${type}`;
  t.innerHTML=`<span>${icons[type]||'ℹ️'}</span>${msg}`;
  c.appendChild(t);
  setTimeout(()=>{t.style.opacity='0';t.style.transform='translateX(36px)';t.style.transition='.25s ease';setTimeout(()=>t.remove(),280);},3000);
}

/* ── MODAL ── */
function openMo(id){const e=document.getElementById(id);if(e)e.classList.add('open');}
function closeMo(id){const e=document.getElementById(id);if(e)e.classList.remove('open');}
document.addEventListener('click',e=>{if(e.target.classList.contains('mo'))e.target.classList.remove('open');});

/* ── TABLE SEARCH ── */
function initSearch(inputId, tableId){
  const inp=document.getElementById(inputId);
  const tbl=document.getElementById(tableId);
  if(!inp||!tbl) return;
  inp.addEventListener('input',()=>{
    const q=inp.value.toLowerCase();
    tbl.querySelectorAll('tbody tr').forEach(r=>{r.style.display=r.textContent.toLowerCase().includes(q)?'':'none';});
  });
}

/* ── TABLE FILTER ── */
function filterCol(tableId, val){
  document.querySelectorAll(`#${tableId} tbody tr`).forEach(r=>{
    r.style.display=(!val||r.textContent.includes(val))?'':'none';
  });
}

/* ── AUTH ── */
function authGuard(){
  const exempt=['login.html'];
  const page=location.pathname.split('/').pop()||'summary.html';
  if(exempt.includes(page)) return;
  if(!sessionStorage.getItem('mee')){window.location.href='login.html';}
}

function logout(){
  if(confirm('Sign out?')){sessionStorage.removeItem('mee');window.location.href='login.html';}
}

function setUser(){
  let u={name:'Admin Officer',role:'AEO M-EE'};
  try{u=JSON.parse(sessionStorage.getItem('mee'))||u;}catch(e){}
  const av=document.getElementById('userAv');
  const nm=document.getElementById('userName');
  const rl=document.getElementById('userRole');
  if(av) av.textContent=u.name.charAt(0);
  if(nm) nm.textContent=u.name;
  if(rl) rl.textContent=u.role+' · Logout';
}

function printPage(){window.print();}

/* ── INIT ── */
document.addEventListener('DOMContentLoaded',()=>{
  authGuard();
  buildNav();
  initMenu();
  setUser();
});
