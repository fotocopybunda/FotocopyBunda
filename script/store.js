(function(){
const IC={"printer": "<path d=\"M6 9V3h12v6\"/><rect x=\"3\" y=\"9\" width=\"18\" height=\"9\" rx=\"2\"/><path d=\"M7 14h10v7H7z\"/>", "palette": "<path d=\"M12 3a9 9 0 1 0 0 18c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.3A3.7 3.7 0 0 0 21 11c0-4.4-4-8-9-8z\"/><circle cx=\"7.5\" cy=\"11\" r=\"1\"/><circle cx=\"10.5\" cy=\"7\" r=\"1\"/><circle cx=\"15.5\" cy=\"7.5\" r=\"1\"/>", "copy": "<rect x=\"9\" y=\"9\" width=\"13\" height=\"13\" rx=\"2\"/><path d=\"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1\"/>", "layers": "<path d=\"M12 3 2 8l10 5 10-5-10-5z\"/><path d=\"m2 13 10 5 10-5\"/>", "scan": "<path d=\"M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2\"/><path d=\"M7 12h10\"/>", "book": "<path d=\"M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5v-17z\"/><path d=\"M4 21.5A2.5 2.5 0 0 1 6.5 19H20\"/>", "shield": "<path d=\"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z\"/><path d=\"m9 12 2 2 4-4\"/>", "camera": "<path d=\"M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z\"/><circle cx=\"12\" cy=\"13\" r=\"4\"/>", "tag": "<path d=\"M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z\"/><circle cx=\"7\" cy=\"7\" r=\"1.2\"/>", "zap": "<path d=\"M13 2 3 14h9l-1 8 10-12h-9l1-8z\"/>", "timer": "<circle cx=\"12\" cy=\"13\" r=\"8\"/><path d=\"M12 9v4l2 2M9 2h6\"/>", "calc": "<rect x=\"4\" y=\"2\" width=\"16\" height=\"20\" rx=\"2\"/><path d=\"M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h.01M16 19h.01\"/>", "pin": "<path d=\"M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>", "phone": "<path d=\"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/>", "search": "<circle cx=\"11\" cy=\"11\" r=\"8\"/><path d=\"m21 21-4.3-4.3\"/>", "card": "<rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"2\"/><path d=\"M2 10h20\"/>", "mobile": "<rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"2\"/><path d=\"M11 18h2\"/>", "box": "<path d=\"M21 8 12 3 3 8v8l9 5 9-5V8z\"/><path d=\"m3 8 9 5 9-5M12 13v8\"/>", "receipt": "<path d=\"M5 3v18l2-1.5L9 21l3-1.5 3 1.5 2-1.5L19 21V3l-2 1.5L15 3l-3 1.5L9 3 7 4.5 5 3z\"/><path d=\"M9 8h6M9 12h6\"/>", "arrowup": "<path d=\"M12 19V5M5 12l7-7 7 7\"/>", "mail": "<rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/><path d=\"m22 7-10 6L2 7\"/>", "lock": "<rect x=\"3\" y=\"11\" width=\"18\" height=\"11\" rx=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/>", "eye": "<path d=\"M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "eyeoff": "<path d=\"M17.9 17.9A10.9 10.9 0 0 1 12 20C5 20 1 12 1 12a18.5 18.5 0 0 1 5.1-5.9M9.9 4.2A9.1 9.1 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.2 3.2M14.1 14.1a3 3 0 1 1-4.2-4.2\"/><path d=\"m1 1 22 22\"/>", "menu": "<path d=\"M3 6h18M3 12h18M3 18h18\"/>", "x": "<path d=\"M18 6 6 18M6 6l12 12\"/>", "chat": "<path d=\"M21 11.5a8.4 8.4 0 0 1-12.5 7.3L3 20.5l1.7-5A8.4 8.4 0 1 1 21 11.5z\"/>", "home": "<path d=\"M3 10.5 12 3l9 7.5V21H3z\"/><path d=\"M9 21v-7h6v7\"/>", "clip": "<rect x=\"8\" y=\"2\" width=\"8\" height=\"4\" rx=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/>", "help": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01\"/>", "chev": "<path d=\"m6 9 6 6 6-6\"/>", "chevr": "<path d=\"m9 18 6-6-6-6\"/>"};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;
import('./prices.js').then(PM=>{
const{CATALOG,PAPER,loadCached,fetchPrices,applyPrices,saveCache}=PM;
const ICN={'Fotocopy / Printcopy':'printer','Print Warna':'palette','Fotocopy Warna':'copy','Scan':'scan','Jilid':'book','Laminating':'shield','Cetak Foto':'camera'};
const SVC=CATALOG;Object.keys(SVC).forEach(n=>SVC[n].icon=ic(ICN[n]));applyPrices(CATALOG,PAPER,loadCached());
const ready=f=>document.readyState==='loading'?document.addEventListener('DOMContentLoaded',f):f();
const SLUG={printcopy:'Fotocopy / Printcopy',printwarna:'Print Warna',fcwarna:'Fotocopy Warna',scan:'Scan',jilid:'Jilid',laminating:'Laminating',foto:'Cetak Foto'};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rp=n=>'Rp '+n.toLocaleString('id-ID'),rg=(a,b)=>a===b?rp(a):rp(a)+' – '+rp(b);
const range=s=>{const l=SVC[s].lines;return rg(Math.min(...l.map(x=>x.min)),Math.max(...l.map(x=>x.max)))+' / '+SVC[s].unit};
let ST={qty:{},pick:[],paper:{}};try{ST=Object.assign(ST,JSON.parse(sessionStorage.getItem('fcb')))}catch(e){}
const save=()=>{try{sessionStorage.setItem('fcb',JSON.stringify(ST))}catch(e){}};
const Q=(s,k)=>ST.qty[s+'|'+k]||0,mounts=[];
const pk=(s,l)=>l.paper?(ST.paper[s+'|'+l.k]||'a70'):null;
const up=(s,l)=>{const p=pk(s,l),ad=p?PAPER[p].add:0;return[l.min+ad,l.max+ad]};
const opt=(s,l)=>{const q=Q(s,l.k),u=SVC[s].unit,p=pk(s,l),[a,b]=up(s,l);return `<div class="opt${q?' on':''}" data-s="${s}" data-k="${l.k}"><div class="opt-i"><b>${l.t}</b>${l.d?`<small>${l.d}</small>`:''}<em>${rg(a,b)} / ${u}</em></div><div class="step"><button type="button" data-d="-1" aria-label="Kurangi">−</button><input type="number" min="0" inputmode="numeric" value="${q||''}" placeholder="0" aria-label="Jumlah ${u}"><button type="button" data-d="1" aria-label="Tambah">+</button><span class="u">${u}</span></div>${p?`<div class="paper-sel"><span>${ic('scan')} Pilih kertas (per lembar):</span>${Object.entries(PAPER).map(([k,v])=>`<button type="button" class="pp${k===p?' on':''}" data-p="${k}">${v.t}<small>${v.add?'+'+rp(v.add):v.d}</small></button>`).join('')}</div>`:''}</div>`};
function summary(sv){const items=[];let a=0,b=0;sv.forEach(s=>SVC[s].lines.forEach(l=>{const q=Q(s,l.k);if(q>0){const[ua,ub]=up(s,l);items.push({s,l,q,u:SVC[s].unit,ua,ub,lo:ua*q,hi:ub*q,pp:pk(s,l)});a+=ua*q;b+=ub*q}}));return{items,a,b}}
function rcpt(m){if(!m.rc)return;const r=summary(m.get());
 m.rc.innerHTML='<div class="rcpt"><h4>'+ic('receipt')+' Rincian Estimasi</h4>'+(r.items.length?r.items.map(i=>`<div class="r-row"><span>${i.s}<small>${i.l.t}${i.pp?' · '+PAPER[i.pp].t:''} · ${i.q} ${i.u} × ${rg(i.ua,i.ub)}</small></span><b>${rg(i.lo,i.hi)}</b></div>`).join('')+`<div class="r-total"><span>Total estimasi</span><b>${rg(r.a,r.b)}</b></div><p class="r-note">${r.a!==r.b?'Kisaran harga tergantung besar kecil gambar. ':''}Harga final dikonfirmasi via WhatsApp.</p>`:'<p class="cs-empty">Isi jumlah untuk mulai menghitung.</p>')+'</div>'}
function render(m){const sv=m.get();m.root.innerHTML=sv.length?sv.map(s=>`<div class="cs"><div class="cs-h"><span>${SVC[s].icon}</span><b>${s}</b></div><div class="cs-opts">${SVC[s].lines.map(l=>opt(s,l)).join('')}</div></div>`).join(''):'<p class="cs-empty">Pilih layanan dulu di atas</p>';rcpt(m)}
function refresh(skip){mounts.forEach(m=>{$$('.opt',m.root).forEach(o=>{const s=o.dataset.s,l=SVC[s].lines.find(x=>x.k===o.dataset.k),q=Q(s,l.k),i=$('input',o);o.classList.toggle('on',q>0);if(i!==skip)i.value=q||'';const p=pk(s,l);if(p){$$('.pp',o).forEach(x=>x.classList.toggle('on',x.dataset.p===p));const[a,b]=up(s,l);$('em',o).textContent=rg(a,b)+' / '+SVC[s].unit}});rcpt(m)})}
function setQ(o,v,skip){ST.qty[o.dataset.s+'|'+o.dataset.k]=v;save();refresh(skip)}
function mount(root,rc,get){const m={root,rc,get};mounts.push(m);render(m);
 root.addEventListener('click',e=>{const pp=e.target.closest('.pp');if(pp){const o=pp.closest('.opt');ST.paper[o.dataset.s+'|'+o.dataset.k]=pp.dataset.p;save();refresh();return}const b=e.target.closest('.step button');if(!b)return;const o=b.closest('.opt');setQ(o,Math.max(0,Q(o.dataset.s,o.dataset.k)+ +b.dataset.d))});
 root.addEventListener('input',e=>{if(e.target.matches('.step input'))setQ(e.target.closest('.opt'),Math.max(0,parseInt(e.target.value)||0),e.target)});return m}
let om;
window.StoreCalc={summary(){const r=summary(om?om.get():[]);return{items:r.items,text:r.items.map(i=>`- ${i.s} (${i.l.t}${i.pp?', kertas '+PAPER[i.pp].t:''}): ${i.q} ${i.u} = ${rg(i.lo,i.hi)}`).join('\n')+(r.items.length?`\nEstimasi total: ${rg(r.a,r.b)}`:'')}},reset(){ST.qty={};ST.paper={};ST.pick=[];save();refresh();$$('.tile').forEach(t=>t.classList.remove('on'))}};
ready(()=>{
 const bar=$('.topbar');
 const pre=location.pathname.includes('/global/')?'../':'',path=location.pathname;
 const L=[['Beranda','index.html'],['Tentang','index.html#tentang'],['Tentang','index.html#tentang'],['Layanan','layanan.html'],['Hitung Biaya','index.html#estimator'],['Pesan','layanan.html#pesan'],['Tools PDF','index.html#tools'],['Kritik & Saran','index.html#kritik'],['Kontak','index.html#kontak']];
 const act=n=>(n==='Layanan'&&(path.endsWith('layanan.html')||path.includes('/global/')))||(n==='Beranda'&&!path.endsWith('layanan.html')&&!path.includes('/global/'));
 if(bar){const tl=$('.topbar-left');const nav=document.createElement('nav');nav.className='top-nav';
  nav.innerHTML=[['Beranda','index.html'],['Tentang','index.html#tentang'],['Layanan','layanan.html'],['Hitung Biaya','index.html#estimator'],['Kontak','index.html#kontak']].map(([n,h])=>`<a href="${pre}${h}" class="${act(n)?'cur':''}">${n}</a>`).join('');tl.after(nav)}
 const lg=$('.logo-mini');if(lg){const a=document.createElement('a');a.href=pre+'index.html';a.className='logo-3d';a.setAttribute('aria-label','Beranda');lg.replaceWith(a);a.append(lg)}
 const lo=$('#loginOverlay');
 if(lo){const op=window.openLogin;window.openLogin=()=>{op();const m=$('#loginMsg');if(m)m.className='lg-msg';setTimeout(()=>$('#email')&&$('#email').focus(),60)};
  lo.addEventListener('click',e=>{if(e.target===lo)window.closeLogin();const b=e.target.closest('.lg-eye');if(b){const i=$('#password');i.type=i.type==='password'?'text':'password';b.innerHTML=ic(i.type==='password'?'eye':'eyeoff')}});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&lo.style.display==='flex')window.closeLogin()})}
 let sb=$('#fbSidebar'),ov=$('#fbOverlay');
 if(!sb&&$('#fbMenuBtn')){sb=document.createElement('nav');sb.id='fbSidebar';sb.className='fb-sidebar';ov=document.createElement('div');ov.id='fbOverlay';ov.className='fb-overlay';document.body.append(ov,sb);
  const tg=o=>{sb.classList.toggle('active',o);ov.classList.toggle('active',o)};$('#fbMenuBtn').onclick=()=>tg(true);ov.onclick=()=>tg(false)}
 if(sb){sb.innerHTML='<h2>Fotocopy Bunda</h2><div class="sb-hours">'+ic('clock')+' Buka 07:00 – 18:00</div>'+L.map(([n,h])=>`<a href="${pre}${h}">${n}</a>`).join('')}
 const ob=$('#openBadge');
 if(ob){const [h,m]=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date()).split(':').map(Number),t=(h%24)*60+m,op=t>=420&&t<1080;ob.className='open-badge '+(op?'on':'off');ob.textContent=op?'Buka sekarang · tutup 18:00':'Sedang tutup · buka 07:00'}
 const wa=document.createElement('a');wa.className='fab-wa';wa.href='https://wa.me/6285176896476';wa.target='_blank';wa.rel='noopener';wa.setAttribute('aria-label','Chat WhatsApp');wa.innerHTML=ic('chat');
 const up=document.createElement('button');up.className='fab-top';up.setAttribute('aria-label','Ke atas');up.innerHTML=ic('arrowup');up.onclick=()=>scrollTo({top:0,behavior:'smooth'});document.body.append(wa,up);
 addEventListener('scroll',()=>{bar&&bar.classList.toggle('scrolled',scrollY>8);up.classList.toggle('show',scrollY>500)},{passive:true});
 const order=names=>{names.forEach(n=>{window.chooseLayanan(n);window.addLayanan()});window.openOrder()};
 // DETAIL
 const name=SLUG[location.pathname.split('/').pop().replace('.html','')],dp=$('.detail-page');
 if(dp&&name){const h=$('h1',dp),pr=range(name);
  bar&&(bar.insertAdjacentHTML('beforeend',`<nav class="crumb-bar"><a href="../index.html">Beranda</a><i>›</i><a href="../layanan.html">Layanan</a><i>›</i><b>${name}</b></nav>`),document.body.classList.add('has-crumb'));
  h.insertAdjacentHTML('afterend',`<div class="price-pill">${ic('tag')} ${pr}</div>`);
  const anim=$('[class*="anim"],.jilid-showcase',dp);if(anim)anim.classList.add('stage');
  const sec=document.createElement('section');sec.className='calc-sec';
  sec.innerHTML=`<h2>${ic('calc')} Hitung Biaya ${name}</h2><p class="tools-desc">Isi jumlah, total estimasi langsung terhitung.</p><div class="calc-wrap"><div id="dCalc"></div><aside class="rcpt-wrap"><div id="dRcpt"></div><a class="cta-big" href="../layanan.html?pesan=${encodeURIComponent(name)}">Lanjut Pesan →</a></aside></div>
  <h2>${ic('clip')} Cara Pesan</h2><div class="steps"><div><i>1</i><b>Hitung</b><span>Pilih jumlah &amp; lihat estimasi</span></div><div><i>2</i><b>Pesan</b><span>Isi form, lanjut ke WhatsApp</span></div><div><i>3</i><b>Kirim file</b><span>Kirim file / datang langsung</span></div><div><i>4</i><b>Ambil</b><span>Bayar tunai atau QRIS</span></div></div>
  <h2>${ic('help')} Pertanyaan Umum</h2><details><summary>Harga pasti berapa?</summary><p>Angka di atas adalah estimasi. Harga final dikonfirmasi lewat WhatsApp setelah file dicek.</p></details><details><summary>File dikirim ke mana?</summary><p>Kirim lewat WhatsApp ke +62 851-7689-6476.</p></details><details><summary>Bisa bayar pakai QRIS?</summary><p>Bisa, kami menerima QRIS untuk semua e-wallet dan mobile banking.</p></details>`;
  ($('.buttons',dp)||dp.lastElementChild).before(sec);mount($('#dCalc'),$('#dRcpt'),()=>[name]);
  const c=document.createElement('div');c.className='cta-bar';c.innerHTML=`<div><b>${name}</b><span>${pr}</span></div><a href="../layanan.html?pesan=${encodeURIComponent(name)}">Pesan Sekarang</a>`;document.body.append(c);document.body.classList.add('has-cta')}
 // KATALOG
 const list=$('.service-list');
 if(list){const cards=$$('.card',list),orig=[...cards];let f='all';const q=$('#svcSearch'),s=$('#svcSort'),em=$('#svcEmpty');
  const run=()=>{const t=q.value.toLowerCase().trim();let n=0;(s.value==='cheap'?[...cards].sort((a,b)=>a.dataset.min-b.dataset.min):orig).forEach(c=>list.append(c));
   cards.forEach(c=>{const ok=(f==='all'||c.dataset.cat===f)&&(!t||(c.dataset.name+' '+c.dataset.keys).toLowerCase().includes(t));c.style.display=ok?'':'none';n+=ok});em.hidden=n>0};
  q.oninput=s.onchange=run;$$('.chip').forEach(b=>b.onclick=()=>{$$('.chip').forEach(x=>x.classList.remove('on'));b.classList.add('on');f=b.dataset.f;run()});
  const u=new URLSearchParams(location.search);if(u.get('q')){q.value=u.get('q');run()}
  $$('.buy-btn').forEach(b=>b.onclick=()=>order([b.dataset.order]));
  const p=(u.get('pesan')||'').split(',').filter(n=>SVC[n]);if(p.length)setTimeout(()=>order(p),250)}
 // KALKULATOR DI FORM PESAN
 const oc=$('#orderCalc'),ll=$('#layananList');
 if(oc&&ll){oc.innerHTML='<div id="ocBody"></div><div id="ocRcpt"></div>';om=mount($('#ocBody'),$('#ocRcpt'),()=>$$('.layanan-item',ll).map(e=>e.textContent.trim()).filter(n=>SVC[n]));
  new MutationObserver(()=>render(om)).observe(ll,{childList:true})}
 // ESTIMATOR BERANDA
 const tl=$('#estTiles');
 if(tl){const btn=$('#estBtn');const draw=window.__draw=()=>{tl.innerHTML=Object.keys(SVC).map(n=>`<button type="button" class="tile${ST.pick.includes(n)?' on':''}" data-s="${n}"><span>${SVC[n].icon}</span><b>${n}</b><small>${range(n)}</small></button>`).join('');btn.href='layanan.html?pesan='+encodeURIComponent(ST.pick.join(','))};
  const em=mount($('#estCalc'),$('#estRcpt'),()=>ST.pick.filter(n=>SVC[n]));draw();
  tl.onclick=e=>{const t=e.target.closest('.tile');if(!t)return;const n=t.dataset.s;ST.pick=ST.pick.includes(n)?ST.pick.filter(x=>x!==n):[...ST.pick,n];save();draw();render(em)}}
 // REVEAL
 const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.1});
 $$('.unggulan-card,.tool-card,.service-list .card,.info,.tutorial-card,.cat,.contact,.order-section,.stage,.calc-sec').forEach((e,i)=>{e.classList.add('reveal');e.style.transitionDelay=(i%4)*60+'ms';io.observe(e)})
 const paint=()=>{
  $$('.service-list .card').forEach(c=>{const s=SVC[c.dataset.name];if(!s)return;const a=Math.min(...s.lines.map(l=>l.min));c.dataset.min=a;const p=$('.price',c);if(p)p.innerHTML='<small>mulai dari</small>'+rp(a)+'<span>/'+s.unit+'</span>'});
  mounts.forEach(m=>render(m));if(window.__draw)window.__draw();
  if(dp&&name){const pr=range(name),pp=$('.price-pill'),cs=$('.cta-bar span');if(pp)pp.innerHTML=ic('tag')+' '+pr;if(cs)cs.textContent=pr;
   const inf=$$('.info',dp).find(e=>/Harga/.test((($('h3',e)||{}).textContent)||'')),ip=inf&&$('p',inf),S=SVC[name];
   if(ip)ip.textContent=S.lines.map(l=>(S.lines.length>1?l.t+' ':'')+rg(l.min,l.max)).join(' · ')+' / '+S.unit}};
 paint();
 fetchPrices().then(d=>{if(!d)return;const b=JSON.stringify([CATALOG,PAPER]);applyPrices(CATALOG,PAPER,d);saveCache(d);if(JSON.stringify([CATALOG,PAPER])!==b)paint()});
 import('./track.js').then(m=>m.track()).catch(()=>{});
});
}).catch(e=>console.error('store.js',e));})();