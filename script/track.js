export async function track(){
 const p=location.pathname;if(p.includes('/admin'))return;
 try{
  const day=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Jakarta'}).format(new Date());
  const page=(p.split('/').pop().replace('.html','')||'index').replace(/[^a-z0-9_-]/gi,'').slice(0,30)||'index';
  if(sessionStorage.getItem('fcb_p_'+page))return;sessionStorage.setItem('fcb_p_'+page,'1');
  const newDay=localStorage.getItem('fcb_day')!==day,newVisitor=!localStorage.getItem('fcb_vid');
  const{db}=await import('./firebase.js');
  const{doc,setDoc,increment}=await import('https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js');
  await setDoc(doc(db,'stats','d_'+day),{date:day,views:increment(1),visitors:increment(newDay?1:0),pages:{[page]:increment(1)}},{merge:true});
  await setDoc(doc(db,'stats','total'),{views:increment(1),visitors:increment(newVisitor?1:0)},{merge:true});
  localStorage.setItem('fcb_day',day);localStorage.setItem('fcb_vid','1');
 }catch(e){}
}
