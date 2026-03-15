/* UniLibrary UI helpers */
const Toast={
  show(title,msg,type='info',ms=3600){
    let z=document.getElementById('toasts');
    if(!z){z=document.createElement('div');z.id='toasts';document.body.appendChild(z)}
    const icons={ok:'✓',err:'✕',warn:'!',info:'i'};
    const t=document.createElement('div');
    t.className=`toast ${type}`;
    t.innerHTML=`<div class="t-ic">${icons[type]||'i'}</div><div class="f1"><div class="t-ttl">${title}</div>${msg?`<div class="t-msg">${msg}</div>`:''}</div><button class="t-cls" onclick="this.closest('.toast').remove()">✕</button>`;
    z.appendChild(t);
    setTimeout(()=>{t.classList.add('toast-out');setTimeout(()=>t.remove(),250)},ms);
  },
  ok(t,m){this.show(t,m,'ok')},
  err(t,m){this.show(t,m,'err')},
  warn(t,m){this.show(t,m,'warn')},
  info(t,m){this.show(t,m,'info')},
};

const Modal={
  el(){return document.getElementById('app-modal')},
  show(title,body,footer,lg=false){
    const m=this.el();if(!m)return;
    m.querySelector('.modal-hd h3').textContent=title;
    m.querySelector('.modal-bd').innerHTML=body;
    m.querySelector('.modal-ft').innerHTML=footer||`<button class="btn btn-o" onclick="Modal.hide()">Close</button>`;
    m.querySelector('.modal').classList.toggle('lg',lg);
    m.classList.add('on');
  },
  hide(){this.el()?.classList.remove('on')},
  confirm(title,msg,cb,okTxt='Confirm',okCls='btn-red'){
    this.show(title,`<p style="font-size:13.5px;color:var(--tm);line-height:1.7">${msg}</p>`,
      `<button class="btn btn-o" onclick="Modal.hide()">Cancel</button>
       <button class="btn ${okCls}" onclick="Modal.hide();(${cb.toString()})()">${okTxt}</button>`);
  }
};

const Sidebar={
  toggle(){document.getElementById('app-sb')?.classList.toggle('open');document.getElementById('sb-ov')?.classList.toggle('on')},
  close(){document.getElementById('app-sb')?.classList.remove('open');document.getElementById('sb-ov')?.classList.remove('on')},
};

function setupPage(role){
  const s=DB.auth.guard(role);
  if(!s)return null;
  document.documentElement.setAttribute('data-role',s.role);
  // sidebar user
  const initials=s.name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
  ['sb-uname','tb-uname'].forEach(id=>{const el=document.getElementById(id);if(el)el.textContent=s.name});
  ['sb-init','tb-init'].forEach(id=>{const el=document.getElementById(id);if(el)el.textContent=initials});
  return s;
}

function logout(){
  Modal.confirm('Sign Out','Are you sure you want to sign out?',
    ()=>{DB.auth.logout();location.href=DB.rp()+'auth/login.html'},'Sign Out','btn-red');
}

// Modal init
document.addEventListener('DOMContentLoaded',()=>{
  if(!document.getElementById('app-modal')){
    const m=document.createElement('div');m.id='app-modal';m.className='modal-bg';
    m.innerHTML=`<div class="modal"><div class="modal-hd"><h3></h3><button class="modal-x" onclick="Modal.hide()">✕</button></div><div class="modal-bd"></div><div class="modal-ft"></div></div>`;
    m.addEventListener('click',e=>{if(e.target===m)Modal.hide()});
    document.body.appendChild(m);
  }
  document.getElementById('sb-ov')?.addEventListener('click',()=>Sidebar.close());
});

// SVG icons helper
const ICONS={
  dashboard:`<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>`,
  search:`<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>`,
  book:`<svg viewBox="0 0 24 24"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>`,
  borrowed:`<svg viewBox="0 0 24 24"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M8 7h6M8 11h8"/></svg>`,
  reservation:`<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/></svg>`,
  catalog:`<svg viewBox="0 0 24 24"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  students:`<svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  reports:`<svg viewBox="0 0 24 24"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>`,
  settings:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/></svg>`,
  issue:`<svg viewBox="0 0 24 24"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
  return:`<svg viewBox="0 0 24 24"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.67"/></svg>`,
  overdue:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  logout:`<svg viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
  bell:`<svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
  user:`<svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  volumes:`<svg viewBox="0 0 24 24"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
  people:`<svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  alert:`<svg viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  trend:`<svg viewBox="0 0 24 24"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`,
  plus:`<svg viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  download:`<svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  upload:`<svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`,
  edit:`<svg viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  trash:`<svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
  filter:`<svg viewBox="0 0 24 24"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>`,
  menu:`<svg viewBox="0 0 24 24"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
  panel:`<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/></svg>`,
};

/* ── BOOK TOOLTIP (1s hover delay) ──────────── */
const BookTooltip = {
  _timer: null,
  _el: null,

  attach(cardEl, book, imgSrc) {
    const st = book.available > 0
      ? `<span class="badge b-green">AVAILABLE</span>`
      : `<span class="badge b-slate">BORROWED</span>`;

    const tt = document.createElement('div');
    tt.className = 'bk-tooltip';
    tt.innerHTML = `
      <img class="bk-tt-img" src="${imgSrc}" alt="${book.title}" loading="lazy"
           onerror="this.src='https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=280&fit=crop'">
      <div class="bk-tt-body">
        <div class="bk-tt-title">${book.title}</div>
        <div class="bk-tt-author">by ${book.author} · ${book.year||''}</div>
        <div class="bk-tt-desc">${book.desc || 'No description available.'}</div>
        <div class="bk-tt-meta">
          ${st}
          <span class="bk-tt-shelf">Shelf: ${book.shelf||'—'}</span>
          <span class="bk-tt-shelf">${book.copies} copies</span>
        </div>
      </div>
      <div class="bk-tt-arrow"></div>`;
    cardEl.appendChild(tt);

    // position tooltip above if card is near bottom
    cardEl.addEventListener('mouseenter', () => {
      this._timer = setTimeout(() => {
        const rect = cardEl.getBoundingClientRect();
        const spaceBelow = window.innerHeight - rect.top;
        if (spaceBelow < 380) {
          cardEl.classList.add('tt-above');
        } else {
          cardEl.classList.remove('tt-above');
        }
      }, 900);
    });

    cardEl.addEventListener('mouseleave', () => {
      clearTimeout(this._timer);
    });
  }
};

/* ── PROFILE HELPERS ─────────────────────────── */
function initials(name) {
  return (name || '').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
}

function avatarColor(name) {
  const cols = ['#1E3A8A','#065F46','#7C3AED','#B45309','#0F766E','#BE185D','#1D4ED8'];
  let h = 0;
  for (const c of (name||'')) h = c.charCodeAt(0) + ((h << 5) - h);
  return cols[Math.abs(h) % cols.length];
}
