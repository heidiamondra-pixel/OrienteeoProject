
/* ══ DONNÉES ══ */
const UNIS=[
  {id:1,nom:"Université d'Antananarivo",emoji:"⚖️",ville:"Antananarivo",filiere:"Droit & Sciences Politiques",cat:"droit",type:"universitaire",budget:1250000,desc:"La plus grande université publique de Madagascar. Reconnue pour l'excellence de sa faculté de droit, idéale pour les futurs juristes, magistrats et diplomates malgaches et internationaux.",filieres:["Droit Privé","Droit Public","Sciences Politiques","Relations Internationales","Criminologie","Notariat"],contact:"contact@univ-antananarivo.mg",site:"www.univ-antananarivo.mg",bg:"#1A1A2E"},
  {id:2,nom:"ESIG",emoji:"💻",ville:"Antananarivo",filiere:"Informatique & Gestion",cat:"informatique",type:"professionnelle",budget:2350000,desc:"L'École Supérieure d'Informatique de Gestion forme les développeurs et data scientists de demain. Partenariats tech locaux et internationaux, stage garanti dès la 3e année.",filieres:["Développement Logiciel","Data Science & IA","Cybersécurité","Réseaux & Systèmes","Génie Logiciel"],contact:"admission@esig.mg",site:"www.esig.mg",bg:"#0D1B2A"},
  {id:3,nom:"CNTEMAD",emoji:"🌐",ville:"Antananarivo",filiere:"Enseignement à Distance",cat:"commerce",type:"universitaire",budget:850000,desc:"Le Centre National de Télé-Enseignement rend l'université accessible partout dans l'île. Formation flexible, idéale pour les professionnels en activité ou ceux en région isolée.",filieres:["Gestion & Administration","Droit","Sciences de l'Éducation","Communication","Économie","Langues"],contact:"info@cntemad.mg",site:"www.cntemad.mg",bg:"#0D2A1E"},
  {id:4,nom:"IST Antananarivo",emoji:"⚙️",ville:"Antananarivo",filiere:"Technologies & Ingénierie",cat:"ingenierie",type:"universitaire",budget:1650000,desc:"L'IST est la référence nationale pour les ingénieurs. Laboratoires modernes, corps professoral international et un taux d'insertion professionnelle supérieur à 85%.",filieres:["Génie Mécanique","Génie Électrique","Génie Industriel","Informatique Industrielle","Automatisme","Énergies Renouvelables"],contact:"ist@ist-tana.mg",site:"www.ist-tana.mg",bg:"#1A2A0D"},
  {id:5,nom:"Université de Mahajanga",emoji:"🐠",ville:"Mahajanga",filiere:"Biologie Marine",cat:"sciences",type:"universitaire",budget:980000,desc:"Implantée au bord du Canal de Mozambique, unique pour les écosystèmes marins malgaches. Plongée scientifique, récifs coralliens et mangroves comme terrain d'étude.",filieres:["Biologie Marine","Océanographie","Halieutique","Gestion des Ressources Côtières","Environnement & Écologie"],contact:"biologie@univ-mahajanga.mg",site:"www.univ-mahajanga.mg",bg:"#0D1E2A"},
  {id:6,nom:"HEI Madagascar",emoji:"🚀",ville:"Antananarivo",filiere:"Dev Web & Mobile",cat:"informatique",type:"professionnelle",budget:2850000,desc:"La formation tech premium de Madagascar. Bootcamp intensif, mentorat par des professionnels en activité, réseau d'alumni actif en Europe, Asie et Amérique.",filieres:["Web Full-Stack","Mobile React Native/Flutter","DevOps & Cloud","UX/UI Design","Product Management"],contact:"hello@hei.school",site:"www.hei.school",bg:"#1A0D2A"},
  {id:7,nom:"Université de Fianarantsoa",emoji:"🌾",ville:"Fianarantsoa",filiere:"Agronomie & Développement Rural",cat:"agriculture",type:"universitaire",budget:750000,desc:"Nichée dans les Hautes Terres, elle forme l'agronomie de demain. Exploitation agricole modèle sur le campus, partenariats FAO et ONG internationales.",filieres:["Agronomie Tropicale","Agroécologie","Gestion des Eaux","Développement Rural","Agriculture Biologique","Zootechnie"],contact:"agro@univ-fianarantsoa.mg",site:"www.univ-fianarantsoa.mg",bg:"#1A2A0D"},
  {id:8,nom:"INSC",emoji:"📊",ville:"Antananarivo",filiere:"Finance & Comptabilité",cat:"finance",type:"professionnelle",budget:1950000,desc:"L'Institut National des Sciences Comptables forme experts-comptables, auditeurs et directeurs financiers avec une préparation aux certifications CIMA et ACCA.",filieres:["Comptabilité & Audit","Finance d'Entreprise","Contrôle de Gestion","Fiscalité","Finance de Marché"],contact:"inscription@insc.mg",site:"www.insc.mg",bg:"#2A1A0D"},
  {id:9,nom:"Université de Toamasina",emoji:"🛳️",ville:"Toamasina",filiere:"Commerce International",cat:"commerce",type:"universitaire",budget:880000,desc:"Première ville portuaire de Madagascar, cadre idéal pour le commerce maritime. Simulations de négociations commerciales, accès direct au port franc pour les stages.",filieres:["Commerce International","Logistique & Supply Chain","Droit Maritime","Gestion Portuaire","Langue des Affaires"],contact:"commerce@univ-toamasina.mg",site:"www.univ-toamasina.mg",bg:"#0D1A2A"},
  {id:10,nom:"ISPM",emoji:"🏗️",ville:"Antananarivo",filiere:"Génie Civil & Architecture",cat:"ingenierie",type:"universitaire",budget:1750000,desc:"L'Institut Supérieur Polytechnique forme les ingénieurs civils qui bâtissent l'infrastructure de Madagascar de demain. BIM, construction durable, grands partenaires BTP.",filieres:["Génie Civil & Structures","Géotechnique","Urbanisme & Aménagement","BTP & Construction Durable","Hydraulique","Routes & Transports"],contact:"infos@ispm.mg",site:"www.ispm.mg",bg:"#1A1A1A"}
];

const CATS=[
  {id:'tous',label:'Toutes',icon:'◈'},
  {id:'informatique',label:'Informatique',icon:'◎'},
  {id:'finance',label:'Finance',icon:'◇'},
  {id:'droit',label:'Droit',icon:'⊕'},
  {id:'ingenierie',label:'Ingénierie',icon:'⊗'},
  {id:'sciences',label:'Sciences',icon:'◉'},
  {id:'commerce',label:'Commerce',icon:'◈'},
  {id:'agriculture',label:'Agriculture',icon:'◐'},
];

/* ══ STATE ══ */
let S={budget:0,cat:'tous',ville:'',type:'',saved:[],mode:'none',detail:null};

/* ══ CURSEUR MAGNÉTIQUE ══ */
const cur=document.getElementById('cursor');
const curR=document.getElementById('cursor-ring');
let cx=0,cy=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{
  cx=e.clientX;cy=e.clientY;
  cur.style.left=cx+'px';cur.style.top=cy+'px';
});
function animRing(){
  rx+=(cx-rx)*.12;ry+=(cy-ry)*.12;
  curR.style.left=rx+'px';curR.style.top=ry+'px';
  requestAnimationFrame(animRing);
}
animRing();
document.querySelectorAll('button,a,select,.uni-card,.bw-chip,.cat,.sf').forEach(el=>{
  el.addEventListener('mouseenter',()=>{cur.classList.add('big');curR.classList.add('big');});
  el.addEventListener('mouseleave',()=>{cur.classList.remove('big');curR.classList.remove('big');});
});

/* ══ INIT ══ */
document.addEventListener('DOMContentLoaded',()=>{
  S.saved=JSON.parse(localStorage.getItem('orienta_v3')||'[]');
  buildMarquee();buildCats();buildVilles();
  updateSavedUI();

  document.querySelectorAll('.bw-chip').forEach(c=>{
    c.addEventListener('click',()=>{
      document.querySelectorAll('.bw-chip').forEach(x=>x.classList.remove('on'));
      c.classList.add('on');
      document.getElementById('bw-input').value=c.dataset.v;
    });
  });

  document.getElementById('sf-ville').addEventListener('change',e=>{S.ville=e.target.value;refilter();});
  document.getElementById('sf-type').addEventListener('change',e=>{S.type=e.target.value;refilter();});
  document.getElementById('btn-suggest').addEventListener('click',()=>{S.mode='proche';showMain();});
  document.getElementById('btn-skip').addEventListener('click',()=>{
    document.getElementById('main').style.display='none';
    window.scrollTo({top:0,behavior:'smooth'});
    document.getElementById('bw-input').focus();
  });
});

function buildMarquee(){
  const items=[
    'Antananarivo','Mahajanga','Toamasina','Fianarantsoa',
    'Droit','Informatique','Ingénierie','Finance',
    'Sciences','Commerce','Agriculture',
    '10 formations','Madagascar 2025'
  ];
  const doubled=[...items,...items];
  const t=document.getElementById('marquee-track');
  t.innerHTML=doubled.map(i=>`<span class="marquee-item"><span class="dot"></span>${i}</span>`).join('');
}

function buildCats(){
  const row=document.getElementById('cats-row');
  CATS.forEach(c=>{
    const b=document.createElement('button');
    b.className='cat'+(c.id==='tous'?' on':'');
    b.dataset.cat=c.id;
    b.innerHTML=`${c.icon} ${c.label}`;
    b.addEventListener('click',()=>{
      document.querySelectorAll('.cat').forEach(x=>x.classList.remove('on'));
      b.classList.add('on');
      S.cat=c.id;refilter();
    });
    row.appendChild(b);
  });
}

function buildVilles(){
  const villes=[...new Set(UNIS.map(u=>u.ville))].sort();
  const sel=document.getElementById('sf-ville');
  villes.forEach(v=>sel.add(new Option(v,v)));
}

function scrollToMain(){
  document.getElementById('main').style.display='';
  S.budget=0;S.mode='all';
  showMain();
  setTimeout(()=>document.getElementById('main').scrollIntoView({behavior:'smooth'}),100);
}

/* ══ APPLY BUDGET ══ */
function applyBudget(){
  const raw=parseInt(document.getElementById('bw-input').value)||0;
  S.budget=raw;
  S.cat='tous';S.ville='';S.type='';
  document.querySelectorAll('.cat').forEach(b=>b.classList.toggle('on',b.dataset.cat==='tous'));
  document.getElementById('sf-ville').value='';
  document.getElementById('sf-type').value='';
  document.getElementById('main').style.display='';

  if(raw===0){S.mode='all';showMain();}
  else{
    const ok=UNIS.filter(u=>u.budget<=raw);
    if(ok.length>0){S.mode='exact';showMain();}
    else{S.mode='ask';showMain();}
  }
  setTimeout(()=>document.getElementById('main').scrollIntoView({behavior:'smooth'}),80);
}

function refilter(){if(S.mode==='ask')return;showMain();}

/* ══ SHOW MAIN ══ */
function showMain(){
  const empty=document.getElementById('state-empty');
  const grid=document.getElementById('cards-grid');
  const proxBanner=document.getElementById('prox-banner');

  if(S.mode==='ask'){
    empty.style.display='flex';
    grid.innerHTML='';
    proxBanner.classList.remove('on');
    document.getElementById('se-bdg').textContent=ariary(S.budget);
    document.getElementById('res-title').innerHTML='Formations <em>disponibles</em>';
    document.getElementById('res-ct').innerHTML='';
    return;
  }
  empty.style.display='none';

  let pool=[...UNIS];
  if(S.budget>0){
    if(S.mode==='exact'||S.mode==='all'){
      pool=S.budget>0?pool.filter(u=>u.budget<=S.budget):pool;
    }else{
      pool.sort((a,b)=>Math.abs(a.budget-S.budget)-Math.abs(b.budget-S.budget));
      pool=pool.slice(0,6);
    }
  }
  if(S.cat!=='tous')pool=pool.filter(u=>u.cat===S.cat);
  if(S.ville)pool=pool.filter(u=>u.ville===S.ville);
  if(S.type)pool=pool.filter(u=>u.type===S.type);

  if(S.mode==='proche'&&S.budget>0){
    proxBanner.classList.add('on');
    document.getElementById('prox-txt').innerHTML=
      `Budget saisi : <strong>${ariary(S.budget)}</strong> — aucune formation exacte. Voici les <strong>${pool.length}</strong> plus proches avec l'écart affiché sur chaque carte.`;
    document.getElementById('res-title').innerHTML='Les plus <em>proches</em>';
  }else{
    proxBanner.classList.remove('on');
    document.getElementById('res-title').innerHTML=
      S.budget>0?'Dans ton <em>budget</em>':'Toutes les <em>formations</em>';
  }

  const n=pool.length;
  document.getElementById('res-ct').innerHTML=
    n>0?`<strong>${n}</strong> formation${n>1?'s':''} trouvée${n>1?'s':''}`:'';

  renderCards(pool);
}

/* ══ RENDER ══ */
function renderCards(pool){
  const grid=document.getElementById('cards-grid');
  const count=Math.min(pool.length||4,6);
  grid.innerHTML=Array.from({length:count}).map((_,i)=>`
    <div class="skel" style="animation-delay:${i*50}ms">
      <div class="sk" style="width:52px;height:52px;border-radius:14px;margin-bottom:20px;"></div>
      <div class="sk" style="width:60%;height:9px;"></div>
      <div class="sk" style="width:40%;height:8px;"></div>
    </div>
  `).join('');

  setTimeout(()=>{
    if(pool.length===0){
      grid.innerHTML=`<div class="no-res">
        <div style="font-size:2.5rem;margin-bottom:16px;">🔭</div>
        <p>Aucune formation pour ces critères.<br>Essaie d'élargir les filtres.</p>
      </div>`;
      return;
    }
    grid.innerHTML='';
    pool.forEach((u,i)=>{
      const card=document.createElement('div');
      card.className='uni-card';
      card.style.animationDelay=i*55+'ms';
      card.dataset.id=u.id;

      const {tagClass,tagTxt,diffTxt,diffClass}=budgetMeta(u);
      const typeClass=u.type==='universitaire'?'tag-u':'tag-p';
      const typeLabel=u.type==='universitaire'?'Universitaire':'Pro';
      const isSaved=S.saved.includes(u.id);
      const num=String(i+1).padStart(2,'0');

      card.innerHTML=`
        <div class="card-accent"></div>
        <div class="card-top">
          <div class="card-emoji">${u.emoji}</div>
          <div class="card-tags">
            <span class="tag ${typeClass}">${typeLabel}</span>
            <span class="tag ${tagClass}">${tagTxt}</span>
          </div>
        </div>
        <div class="card-num">${num}</div>
        <div class="card-name">${u.nom}</div>
        <div class="card-filiere">${u.filiere}</div>
        <div class="card-loc">
          <svg width="10" height="10" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>
          ${u.ville}
        </div>
        <div class="card-price-row">
          <div class="card-price">${ariary(u.budget)}<small style="font-size:.7rem;color:var(--txt3);font-family:var(--ff-sans);font-weight:400;"> / an</small></div>
          ${diffTxt?`<span class="card-price-diff ${diffClass}">${diffTxt}</span>`:''}
        </div>
        <div class="card-actions">
          <button class="ca-detail" data-id="${u.id}">
            <svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="m7 7 10 10M7 7h10V17"/></svg>
            Voir
          </button>
          <button class="ca-save ${isSaved?'saved':''}" id="bs-${u.id}" data-id="${u.id}">
            ${isSaved?'✓ Sauvegardé':'+ Sauvegarder'}
          </button>
        </div>
      `;

      // Effet magnétique curseur
      card.addEventListener('mousemove',e=>{
        const r=card.getBoundingClientRect();
        const x=((e.clientX-r.left)/r.width*100).toFixed(1);
        const y=((e.clientY-r.top)/r.height*100).toFixed(1);
        card.style.setProperty('--mx',x+'%');
        card.style.setProperty('--my',y+'%');
      });

      card.addEventListener('click',e=>{
        if(e.target.closest('.ca-detail')||e.target.closest('.ca-save'))return;
        openDetail(u.id);
      });
      card.querySelector('.ca-detail').addEventListener('click',e=>{e.stopPropagation();openDetail(u.id);});
      card.querySelector('.ca-save').addEventListener('click',e=>{e.stopPropagation();toggleSave(u.id);});

      grid.appendChild(card);
    });
  },550);
}

/* ══ BUDGET META ══ */
function budgetMeta(u){
  if(S.budget===0)return{tagClass:'tag-neutral',tagTxt:ariary(u.budget),diffTxt:'',diffClass:''};
  const diff=u.budget-S.budget;
  const pct=Math.round(Math.abs(diff)/S.budget*100);
  if(diff<=0)return{tagClass:'tag-ok',tagTxt:'✓ Budget OK',diffTxt:diff<0?`économise ${ariary(Math.abs(diff))}`:'',diffClass:'diff-ok'};
  if(pct<=35)return{tagClass:'tag-close',tagTxt:`+${pct}%`,diffTxt:`+${ariary(diff)}`,diffClass:'diff-close'};
  return{tagClass:'tag-over',tagTxt:`+${pct}%`,diffTxt:`+${ariary(diff)}`,diffClass:'diff-over'};
}

/* ══ DETAIL ══ */
function openDetail(id){
  const u=UNIS.find(x=>x.id===id);if(!u)return;
  S.detail=id;
  document.getElementById('dwr-det-title').textContent=u.nom;
  const isSaved=S.saved.includes(id);
  const {tagClass,tagTxt}=budgetMeta(u);
  const typeLabel=u.type==='universitaire'?'Universitaire':'Professionnelle';
  const typeClass=u.type==='universitaire'?'tag-u':'tag-p';

  document.getElementById('dwr-det-body').innerHTML=`
    <div class="detail-cover" style="background:${u.bg};">
      <span style="position:relative;z-index:1;">${u.emoji}</span>
      <div class="dc-fade"></div>
    </div>
    <div class="det-body">
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px;">
        <span class="tag ${typeClass}">${typeLabel}</span>
        <span class="tag ${tagClass}">${tagTxt}</span>
      </div>
      <h2 class="det-name">${u.nom}</h2>
      <p class="det-sub">${u.desc}</p>
      <div class="det-grid">
        <div class="det-st"><div class="det-st-l">Budget</div><div class="det-st-v" style="color:var(--lime);">${ariary(u.budget)}</div></div>
        <div class="det-st"><div class="det-st-l">Type</div><div class="det-st-v">${u.type==='universitaire'?'🎓 Univ.':'💼 Pro'}</div></div>
        <div class="det-st"><div class="det-st-l">Ville</div><div class="det-st-v">📍 ${u.ville}</div></div>
        <div class="det-st"><div class="det-st-l">Domaine</div><div class="det-st-v" style="font-size:.8rem;">${u.filiere}</div></div>
      </div>
      <div style="margin-bottom:24px;">
        <div class="det-sec">Filières</div>
        ${u.filieres.map(f=>`<div class="fil"><span class="fil-dot"></span>${f}</div>`).join('')}
      </div>
      <div style="margin-bottom:28px;">
        <div class="det-sec">Contact</div>
        <a href="mailto:${u.contact}" class="contact-l">
          <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 7L2 7"/></svg>
          ${u.contact}
        </a>
        <a href="https://${u.site}" target="_blank" class="contact-l">
          <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
          ${u.site}
        </a>
      </div>
    </div>
  `;

  const cta=document.getElementById('det-cta');
  cta.className='det-cta '+(isSaved?'saved':'');
  cta.textContent=isSaved?'✓ Déjà sauvegardée':'Sauvegarder cette formation';
  cta.onclick=()=>toggleSave(id);

  document.getElementById('dwr-detail').classList.add('on');
  document.getElementById('overlay').classList.add('on');
}

function closeDetail(){
  document.getElementById('dwr-detail').classList.remove('on');
  if(!document.getElementById('dwr-save').classList.contains('on'))
    document.getElementById('overlay').classList.remove('on');
  S.detail=null;
}

/* ══ SAVED ══ */
function openSaved(){
  renderSaved();
  document.getElementById('dwr-save').classList.add('on');
  document.getElementById('overlay').classList.add('on');
}
function closeSaved(){
  document.getElementById('dwr-save').classList.remove('on');
  if(!document.getElementById('dwr-detail').classList.contains('on'))
    document.getElementById('overlay').classList.remove('on');
}
function closeAll(){
  document.getElementById('dwr-save').classList.remove('on');
  document.getElementById('dwr-detail').classList.remove('on');
  document.getElementById('overlay').classList.remove('on');
}

function toggleSave(id){
  const u=UNIS.find(x=>x.id===id);
  const idx=S.saved.indexOf(id);
  if(idx===-1){S.saved.push(id);toast(`${u.emoji} ${u.nom} sauvegardée`,'ok');}
  else{S.saved.splice(idx,1);toast(`Retirée de tes formations`,'warn');}
  localStorage.setItem('orienta_v3',JSON.stringify(S.saved));
  updateSavedUI();
  // update card btn
  const btn=document.getElementById('bs-'+id);
  if(btn){
    const on=S.saved.includes(id);
    btn.className='ca-save '+(on?'saved':'');
    btn.textContent=on?'✓ Sauvegardé':'+ Sauvegarder';
  }
  // update detail cta
  if(S.detail===id){
    const cta=document.getElementById('det-cta');
    const on=S.saved.includes(id);
    cta.className='det-cta '+(on?'saved':'');
    cta.textContent=on?'✓ Déjà sauvegardée':'Sauvegarder cette formation';
  }
  renderSaved();
}

function renderSaved(){
  const body=document.getElementById('dwr-save-body');
  const ft=document.getElementById('dwr-save-ft');
  if(S.saved.length===0){
    body.innerHTML=`<div class="saved-empty"><div class="se-ico">🔖</div><p>Aucune formation sauvegardée.<br>Explore et garde celles qui t'attirent.</p></div>`;
    ft.style.display='none';return;
  }
  ft.style.display='';
  body.innerHTML=S.saved.map(id=>{
    const u=UNIS.find(x=>x.id===id);if(!u)return'';
    return`<div class="saved-item" id="si-${u.id}">
      <div class="si-em">${u.emoji}</div>
      <div class="si-info">
        <div class="si-n">${u.nom}</div>
        <div class="si-d">${u.filiere} · ${u.ville}</div>
        <div class="si-p">${ariary(u.budget)} / an</div>
      </div>
      <button class="si-rm" onclick="toggleSave(${u.id})">✕</button>
    </div>`;
  }).join('');
}

function clearAll(){
  S.saved=[];localStorage.setItem('orienta_v3','[]');
  document.querySelectorAll('.ca-save.saved').forEach(b=>{b.className='ca-save';b.textContent='+ Sauvegarder';});
  updateSavedUI();renderSaved();toast('Tout effacé','info');
}

function updateSavedUI(){
  const n=S.saved.length;
  document.getElementById('hdr-dot').className='dot'+(n>0?' on':'');
  document.getElementById('hdr-txt').textContent=n>0?`${n} sauvegardée${n>1?'s':''}`:'Mes formations';
  const fb=document.getElementById('fab-badge');
  fb.textContent=n;fb.className='fab-badge'+(n>0?' on':'');
}

/* ══ TOAST ══ */
function toast(msg,type){
  const icons={ok:'✓',warn:'⊗',info:'◎'};
  const el=document.createElement('div');
  el.className='toast';
  el.innerHTML=`<span style="color:${type==='ok'?'var(--lime)':type==='warn'?'var(--amber)':'var(--sky)'}">${icons[type]||'◎'}</span><span>${msg}</span>`;
  document.getElementById('toasts').appendChild(el);
  setTimeout(()=>{el.classList.add('out');el.addEventListener('animationend',()=>el.remove(),{once:true});},3200);
}

/* ══ FORMAT ══ */
function ariary(n){return new Intl.NumberFormat('fr-MG').format(n)+' Ar';}
