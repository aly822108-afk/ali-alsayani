export default ({S,save,t,esc,uid,ic,P,R,A,reg,inp,val,L,toast})=>{
Object.assign(P,{cal:'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4'});
const iso=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
let m=new Date();m.setDate(1);let sd=iso(new Date());
const lc=()=>S.lang==='ar'?'ar':'en',p2=n=>String(n).padStart(2,'0');
reg('calendar','cal','التقويم والعدّ التنازلي','Calendar & Countdowns',{
v(){const y=m.getFullYear(),mo=m.getMonth(),first=new Date(y,mo,1).getDay(),n=new Date(y,mo+1,0).getDate(),td=iso(new Date());
 const wd=Array.from({length:7},(_,i)=>`<b>${new Intl.DateTimeFormat(lc(),{weekday:'narrow'}).format(new Date(2023,0,1+i))}</b>`).join('');
 const cells=Array.from({length:first},()=>'<span></span>').concat(Array.from({length:n},(_,i)=>{const d=`${y}-${p2(mo+1)}-${p2(i+1)}`;return `<button data-a="cday" data-id="${d}" class="${d===td?'td ':''}${d===sd?'on ':''}${S.events.some(e=>e.d===d)?'ev':''}">${i+1}</button>`})).join('');
 const up=S.events.filter(e=>e.d>=td).sort((a,b)=>a.d<b.d?-1:1);
 return `<h1>${t('calendar')}</h1><div class="card"><div class="row" style="justify-content:space-between;margin-bottom:10px"><button class="btn g" data-a="cmv" data-i="-1">‹</button><h3 style="margin:0">${new Intl.DateTimeFormat(lc(),{month:'long',year:'numeric'}).format(m)}</h3><button class="btn g" data-a="cmv" data-i="1">›</button></div><div class="cal">${wd}${cells}</div></div>
 <div class="card"><h3 class="mono">${sd}</h3>${S.events.filter(e=>e.d===sd).map(e=>`<div class="item"><span class="tt">${esc(e.t)}</span><button class="ib" data-a="delEv" data-id="${e.id}">${ic('trash')}</button></div>`).join('')}<div class="row" style="margin-top:8px">${inp('et',L('عنوان الحدث','Event title'))}<button class="btn" data-a="addEv">${ic('plus')}${t('add')}</button></div></div>
 <h3>${L('العدّ التنازلي','Countdowns')}</h3><div class="grid">${up.length?up.slice(0,6).map(e=>`<div class="card"><div class="mu">${esc(e.t)} · ${e.d}</div><div class="stat" data-cd="${e.d}"></div></div>`).join(''):''}</div>${up.length?'':`<p class="mu">${L('لا أحداث قادمة.','No upcoming events.')}</p>`}`},
b(){const u=()=>document.querySelectorAll('[data-cd]').forEach(e=>{const s=Math.max(0,Math.floor((new Date(e.dataset.cd+'T00:00:00')-Date.now())/1e3));e.textContent=`${Math.floor(s/86400)}d ${p2(Math.floor(s%86400/3600))}:${p2(Math.floor(s%3600/60))}:${p2(s%60)}`});u();window._iv=setInterval(u,1000);
 const i=document.getElementById('et');i.onkeydown=e=>e.key==='Enter'&&A.addEv()}});
Object.assign(A,{cmv:a=>{m.setMonth(m.getMonth()+ +a.dataset.i);R()},cday:a=>{sd=a.dataset.id;R()},
 addEv(){const x=val('et');if(!x)return toast(L('أدخل عنوانًا','Enter a title'));S.events.push({id:uid(),t:x,d:sd});save();R()},
 delEv:a=>{S.events=S.events.filter(e=>e.id!==a.dataset.id);save();R()}});
};
