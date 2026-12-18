export const CATALOG={
'Fotocopy / Printcopy':{unit:'lembar',lines:[{k:'fc',t:'Fotocopy / Printcopy',d:'Dari hardfile atau kirim file',min:300,max:300}]},
'Print Warna':{unit:'lembar',lines:[{k:'pt',t:'Print teks',d:'Hitam putih',min:450,max:450,paper:1},{k:'pw',t:'Print warna',d:'Tergantung besar kecil gambar',min:550,max:2500,paper:1}]},
'Fotocopy Warna':{unit:'lembar',lines:[{k:'fw',t:'Fotocopy warna',min:1500,max:2500}]},
'Scan':{unit:'lembar',lines:[{k:'sc',t:'Scan dokumen',min:1000,max:1500}]},
'Jilid':{unit:'buku',lines:[{k:'mika',t:'Mika',min:3000,max:3000},{k:'tekuk',t:'Tekuk biasa',min:6000,max:6000},{k:'soft',t:'Softcover',min:13000,max:13000},{k:'hard',t:'Hardcover',min:35000,max:35000}]},
'Laminating':{unit:'lembar',lines:[{k:'lm',t:'Laminating glossy',min:3500,max:3500}]},
'Cetak Foto':{unit:'lembar',lines:[{k:'ft',t:'Cetak foto',min:2000,max:5000}]}};
export const PAPER={a70:{t:'A4 70',add:0,d:'Harga normal'},a80:{t:'A4 80',add:100,d:'+Rp100'},buf:{t:'Buffalo',add:200,d:'+Rp200'}};
const KEY='fcb_prices_v1';
export const loadCached=()=>{try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}};
export const saveCache=d=>{try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}};
export function applyPrices(cat,paper,d){
 if(!d)return;const ok=n=>Number.isFinite(n)&&n>=0;
 for(const s in cat)cat[s].lines.forEach(l=>{const v=d.lines&&d.lines[s+'|'+l.k];if(v){const a=+v.min,b=+(v.max||v.min);if(ok(a)&&ok(b)&&b>=a){l.min=a;l.max=b}}});
 if(d.paper)for(const k in paper){const a=+d.paper[k];if(d.paper[k]!=null&&ok(a))paper[k].add=a}}
export async function fetchPrices(){
 try{const{db}=await import('./firebase.js');const{doc,getDoc}=await import('https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js');
  const s=await getDoc(doc(db,'config','prices'));return s.exists()?s.data():null}catch(e){return null}}
