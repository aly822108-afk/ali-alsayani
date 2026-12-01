const $=(s,r=document)=>r.querySelector(s);
const KEY='aura.v1';
const def={lang:'ar',theme:'obsidian',pin:'',pins:['tasks','focus','habits','notes'],tasks:[],habits:[],goals:[],notes:[],journal:{},pad:'',events:[],tv:'l',tx:[],bud:{},debts:[],vaults:[],subs:[],base:'USD',rates:{USD:1,SAR:.2667,EUR:1.08,YER:.004},loc:{c:'sanaa',m:'umq',a:1,lat:15.3694,lng:44.191,tz:3},tsb:{n:0,t:33,p:0,x:0,tot:0},adh:{d:'',c:{},w:'m'},kh:{pages:0,days:30,start:''},qi:0};
let S={...def,...JSON.parse(localStorage.getItem(KEY)||'{}')};
const save=()=>localStorage.setItem(KEY,JSON.stringify(S));
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,9);
const ds=o=>{const d=new Date();d.setDate(d.getDate()-o);return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};

/* ---------- i18n ---------- */
const D={ar:{dash:'الرئيسية',tasks:'المهام',matrix:'مصفوفة الأولويات',focus:'استوديو التركيز',habits:'العادات',goals:'الأهداف',notes:'الملاحظات',journal:'اليوميات',pad:'المسودة السريعة',settings:'الإعدادات',search:'ابحث عن أداة…',add:'إضافة',title:'العنوان',imp:'مهم',urg:'عاجل',empty:'لا شيء هنا بعد. أضف أول عنصر.',start:'ابدأ',pause:'إيقاف مؤقت',reset:'إعادة',min:'دقيقة',sound:'الصوت المحيط',off:'بدون',rain:'مطر',brown:'ضجيج بني',drone:'درون هادئ',streak:'يوم متتالٍ',newHabit:'عادة جديدة',newGoal:'هدف جديد',milestone:'مرحلة جديدة',newNote:'ملاحظة جديدة',pin:'تثبيت',mood:'كيف كان يومك؟',saveEntry:'حفظ اليوميات',lang:'اللغة',theme:'المظهر',lock:'قفل التطبيق',setPin:'تعيين رمز (4 أرقام)',clearPin:'إزالة الرمز',export:'تصدير نسخة احتياطية',import:'استعادة نسخة',enterPin:'أدخل الرمز',wrong:'رمز غير صحيح',saved:'تم الحفظ',gm:'صباح الخير',ga:'مساء الخير',ge:'مساء النور',open:'مهام مفتوحة',best:'أفضل سلسلة',goalsAvg:'تقدم الأهداف',pinned:'أدواتك المثبتة',q1:'افعل الآن',q2:'خطّط له',q3:'فوّض',q4:'تخلّص',obs:'أوبسيديان',ala:'ألاباستر',sap:'ياقوت ليلي',hint:'اضغط على مهمة لنقلها بين الأربعة',tracked:'متابَع',del:'حذف',preview:'معاينة',body:'اكتب بصيغة Markdown…',sig:'عمل المهندس علي أحمد السياني',trend:'اتجاه المزاج',restored:'تمت الاستعادة',bad:'ملف غير صالح'},
en:{dash:'Dashboard',tasks:'Tasks',matrix:'Priority Matrix',focus:'Focus Studio',habits:'Habits',goals:'Goals',notes:'Notes Vault',journal:'Journal',pad:'Scratchpad',settings:'Settings',search:'Search tools…',add:'Add',title:'Title',imp:'Important',urg:'Urgent',empty:'Nothing here yet. Add your first item.',start:'Start',pause:'Pause',reset:'Reset',min:'min',sound:'Ambient sound',off:'Off',rain:'Rain',brown:'Brown noise',drone:'Calm drone',streak:'day streak',newHabit:'New habit',newGoal:'New goal',milestone:'New milestone',newNote:'New note',pin:'Pin',mood:'How was your day?',saveEntry:'Save entry',lang:'Language',theme:'Theme',lock:'App lock',setPin:'Set a 4-digit PIN',clearPin:'Remove PIN',export:'Export backup',import:'Restore backup',enterPin:'Enter PIN',wrong:'Wrong PIN',saved:'Saved',gm:'Good morning',ga:'Good afternoon',ge:'Good evening',open:'Open tasks',best:'Best streak',goalsAvg:'Goal progress',pinned:'Pinned tools',q1:'Do now',q2:'Schedule',q3:'Delegate',q4:'Drop',obs:'Obsidian Luxe',ala:'Alabaster Studio',sap:'Midnight Sapphire',hint:'Tap a task to move it between quadrants',tracked:'Tracked',del:'Delete',preview:'Preview',body:'Write in Markdown…',sig:'Crafted by Eng. Ali Ahmed Al-Sayani',trend:'Mood trend',restored:'Backup restored',bad:'Invalid file'}};
Object.assign(D.ar,{sub:'مهمة فرعية',todo:'للتنفيذ',doing:'قيد التنفيذ',done:'منجز',list:'قائمة',kanban:'كانبان',pdrawer:'مسودة'});Object.assign(D.en,{sub:'subtask',todo:'To do',doing:'In progress',done:'Done',list:'List',kanban:'Kanban',pdrawer:'Scratch'});
const t=k=>D[S.lang][k]??k;
const sig=()=>`<footer class="sig">${t('sig')}</footer>`;

/* ---------- icons ---------- */
const P={dash:'M3 11l9-8 9 8M5 10v10h14V10',tasks:'M9 11l3 3 8-8M20 12v7a2 2 0 01-2 2H6a2 2 0 01-2-2V5a2 2 0 012-2h9',matrix:'M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z',focus:'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2',habits:'M3 12h4l3-8 4 16 3-8h4',goals:'M12 21a9 9 0 100-18 9 9 0 000 18zM12 17a5 5 0 100-10 5 5 0 000 10zM12 13a1 1 0 100-2 1 1 0 000 2z',notes:'M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9zM14 3v6h6M8 13h8M8 17h5',journal:'M4 4h13a3 3 0 013 3v13H7a3 3 0 01-3-3zM8 8h8',pad:'M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z',settings:'M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M14 4v4M8 10v4M16 16v4',search:'M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.3-4.3',trash:'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',plus:'M12 5v14M5 12h14',pin:'M12 17v5M9 3h6l-1 6 3 3H7l3-3z',check:'M5 12l5 5 9-10'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24"><path d="${P[n]}"/></svg>`;

/* ---------- ui helpers ---------- */
let tt;const toast=m=>{const e=$('#toast');e.innerHTML=`<div>${esc(m)}</div>`;clearTimeout(tt);tt=setTimeout(()=>e.innerHTML='',1800)};
const buzz=()=>navigator.vibrate?.(12);
const ring=p=>`<svg class="ring" viewBox="0 0 64 64"><circle class="b" cx="32" cy="32" r="26"/><circle class="f" cx="32" cy="32" r="26" stroke-dasharray="${p*1.634} 163.4"/></svg>`;
const empty=()=>`<p class="mu" style="padding:14px 4px">${t('empty')}</p>`;
const val=id=>$('#'+id).value.trim();

/* ---------- tools ---------- */
let clk,cur='dash';
const T={};

T.dash={ic:'dash',v(){
 const h=new Date().getHours(),g=h<12?'gm':h<18?'ga':'ge',L=S.lang==='ar'?'ar-SA':'en-GB';
 const open=S.tasks.filter(x=>!x.d).length,best=Math.max(0,...S.habits.map(streak));
 const gp=S.goals.length?Math.round(S.goals.reduce((a,x)=>a+gpct(x),0)/S.goals.length):0;
 const hij=new Intl.DateTimeFormat(S.lang==='ar'?'ar-SA-u-ca-islamic':'en-u-ca-islamic',{dateStyle:'long'}).format(new Date());
 const gre=new Intl.DateTimeFormat(L+'-u-ca-gregory',{dateStyle:'full'}).format(new Date());
 return `<h1>${t(g)}</h1>
 <div class="card"><div class="big" id="clk"></div><p class="mu" style="text-align:center">${gre}<br>${hij}</p></div>
 <div class="grid"><div class="card"><div class="stat">${open}</div><div class="mu">${t('open')}</div></div>
 <div class="card"><div class="stat">${best}</div><div class="mu">${t('best')}</div></div>
 <div class="card"><div class="stat">${gp}%</div><div class="mu">${t('goalsAvg')}</div></div></div>
 <h3 style="margin-top:18px">${t('pinned')}</h3><div class="grid">${S.pins.filter(p=>T[p]).map(p=>`<button class="card nv" data-a="go" data-id="${p}">${ic(T[p].ic)}${t(p)}</button>`).join('')}</div>`},
 b(){const u=()=>{const e=$('#clk');if(e)e.textContent=new Date().toLocaleTimeString('en-GB')};u();clk=setInterval(u,1000)}};

const ST=['todo','doing','done'],stOf=x=>x.d?2:x.st==='doing'?1:0;
const subs=x=>`<div style="flex:1 0 100%;padding-inline-start:36px">${(x.s||[]).map((s,i)=>`<label class="chk"><input type="checkbox" data-a="stog" data-id="${x.id}" data-i="${i}" ${s.d?'checked':''}>${esc(s.t)}</label>`).join('')}<input class="sub" data-id="${x.id}" placeholder="+ ${t('sub')}" style="width:100%;margin-top:4px"></div>`;
const tlist=()=>{const q=(window._tq||'').toLowerCase(),L=S.tasks.filter(x=>x.t.toLowerCase().includes(q));if(!L.length)return empty();
 const pr=x=>x.s?.length?`<span class="tag mono">${x.s.filter(s=>s.d).length}/${x.s.length}</span>`:'';
 if(S.tv==='k')return `<div class="kb">${[0,1,2].map(c=>`<div><h3>${t(ST[c])}</h3>${L.filter(x=>stOf(x)===c).map(x=>`<div class="card kc" data-a="kcyc" data-id="${x.id}">${esc(x.t)} ${pr(x)}</div>`).join('')}</div>`).join('')}</div>`;
 return L.map(x=>`<div class="item ${x.d?'done':''}" style="flex-wrap:wrap"><button class="ck" data-a="tog" data-id="${x.id}">${ic('check')}</button><span class="tt">${esc(x.t)}</span>${pr(x)}${x.i?`<span class="tag a">${t('imp')}</span>`:''}${x.u?`<span class="tag">${t('urg')}</span>`:''}${x.due?`<span class="tag mono">${x.due}</span>`:''}<button class="ib" data-a="delTask" data-id="${x.id}" aria-label="${t('del')}">${ic('trash')}</button>${subs(x)}</div>`).join('')};
T.tasks={ic:'tasks',v(){const p=S.tasks.length?Math.round(S.tasks.filter(x=>x.d).length/S.tasks.length*100):0;
 return `<h1>${t('tasks')}</h1><div class="card"><div class="row"><input id="nt" placeholder="${t('title')}"><input id="nd" type="date"><label class="chk"><input type="checkbox" id="ni">${t('imp')}</label><label class="chk"><input type="checkbox" id="nu">${t('urg')}</label><button class="btn" data-a="addTask">${ic('plus')}${t('add')}</button></div></div>
 <div class="bar"><i style="width:${p}%"></i></div><div class="row" style="margin-bottom:10px"><input id="tq" style="flex:1" placeholder="${t('search')}" value="${esc(window._tq||'')}"><button class="btn ${S.tv==='k'?'g':''}" data-a="tv" data-i="l">${t('list')}</button><button class="btn ${S.tv==='k'?'':'g'}" data-a="tv" data-i="k">${t('kanban')}</button></div><div class="card" id="tl">${tlist()}</div>`},
 b(){$('#tq').oninput=e=>{window._tq=e.target.value;$('#tl').innerHTML=tlist()};$('#nt').onkeydown=e=>e.key==='Enter'&&A.addTask();
 $('#tl').onkeydown=e=>{const i=e.target;if(e.key==='Enter'&&i.classList.contains('sub')&&i.value.trim()){const x=S.tasks.find(x=>x.id===i.dataset.id);(x.s=x.s||[]).push({t:i.value.trim(),d:false});save();R()}}}};

const QS=[[1,1,'q1'],[1,0,'q2'],[0,1,'q3'],[0,0,'q4']];
T.matrix={ic:'matrix',v(){return `<h1>${t('matrix')}</h1><p class="mu" style="margin-bottom:12px">${t('hint')}</p><div class="q">${QS.map(([i,u,k])=>`<div class="card"><h3>${t(k)}</h3>${S.tasks.filter(x=>!x.d&&!!x.i===!!i&&!!x.u===!!u).map(x=>`<span class="tag" data-a="cyc" data-id="${x.id}">${esc(x.t)}</span>`).join('')}</div>`).join('')}</div>`}};

/* focus */
let ft={len:25,left:1500,iv:null},ac,nodes=[];
const mmss=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
const stopSnd=()=>{nodes.forEach(n=>{try{n.stop?.()}catch{}n.disconnect()});nodes=[]};
const beep=()=>{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=880;g.gain.setValueAtTime(.3,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.8);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+.8)};
const snd=k=>{stopSnd();if(k==='off')return;ac=ac||new AudioContext();ac.resume();const g=ac.createGain();g.gain.value=.25;g.connect(ac.destination);nodes=[g];
 if(k==='drone'){const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=500;f.connect(g);nodes.push(f);[110,164.8,220.5].forEach(fr=>{const o=ac.createOscillator();o.type='sawtooth';o.frequency.value=fr;o.connect(f);o.start();nodes.push(o)});return}
 const n=ac.sampleRate*4,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);let l=0;
 for(let i=0;i<n;i++){const w=Math.random()*2-1;if(k==='brown'){l=(l+.02*w)/1.02;d[i]=l*3.5}else d[i]=w}
 const s=ac.createBufferSource();s.buffer=b;s.loop=true;
 if(k==='rain'){const h=ac.createBiquadFilter();h.type='highpass';h.frequency.value=900;const p=ac.createBiquadFilter();p.type='lowpass';p.frequency.value=7000;s.connect(h);h.connect(p);p.connect(g);nodes.push(h,p)}else s.connect(g);
 s.start();nodes.push(s)};
const tick=()=>{ft.left--;const e=$('#ft');if(e)e.textContent=mmss(ft.left);if(ft.left<=0){clearInterval(ft.iv);ft.iv=null;beep();toast('✓ '+t('focus'));ft.left=ft.len*60;const b=$('#fgo');if(b)b.textContent=t('start')}};
T.focus={ic:'focus',v(){return `<h1>${t('focus')}</h1><div class="card"><div class="big" id="ft">${mmss(ft.left)}</div>
 <div class="row" style="justify-content:center"><button class="btn" id="fgo" data-a="fgo">${ft.iv?t('pause'):t('start')}</button><button class="btn g" data-a="frs">${t('reset')}</button></div></div>
 <div class="card row"><label>${t('min')}</label><input id="fl" type="number" min="1" max="180" value="${ft.len}" style="width:90px"><label style="margin-inline-start:18px">${t('sound')}</label><select id="fs">${['off','rain','brown','drone'].map(k=>`<option value="${k}">${t(k)}</option>`).join('')}</select></div>`},
 b(){$('#fl').onchange=e=>{ft.len=Math.max(1,+e.target.value||25);if(!ft.iv){ft.left=ft.len*60;$('#ft').textContent=mmss(ft.left)}};$('#fs').onchange=e=>{window._snd=e.target.value;snd(e.target.value)};if(nodes.length)$('#fs').value=window._snd||'off'}};

/* habits */
const streak=h=>{let n=0,o=h.days.includes(ds(0))?0:1;while(h.days.includes(ds(o))){n++;o++}return n};
T.habits={ic:'habits',v(){return `<h1>${t('habits')}</h1><div class="card"><div class="row"><input id="nh" placeholder="${t('newHabit')}"><button class="btn" data-a="addHabit">${ic('plus')}${t('add')}</button></div></div>
 ${S.habits.length?S.habits.map(h=>`<div class="card"><div class="item ${h.days.includes(ds(0))?'done':''}" style="border:0"><button class="ck" data-a="hab" data-id="${h.id}">${ic('check')}</button><span class="tt">${esc(h.n)}</span><span class="tag a mono">${streak(h)} ${t('streak')}</span><button class="ib" data-a="delHabit" data-id="${h.id}">${ic('trash')}</button></div>
 <div class="hm">${Array.from({length:90},(_,k)=>`<i class="${h.days.includes(ds(89-k))?'on':''}" title="${ds(89-k)}"></i>`).join('')}</div></div>`).join(''):empty()}`},
 b(){$('#nh').onkeydown=e=>e.key==='Enter'&&A.addHabit()}};

/* goals */
const gpct=g=>g.m.length?Math.round(g.m.filter(x=>x.d).length/g.m.length*100):0;
T.goals={ic:'goals',v(){return `<h1>${t('goals')}</h1><div class="card"><div class="row"><input id="ng" placeholder="${t('newGoal')}"><button class="btn" data-a="addGoal">${ic('plus')}${t('add')}</button></div></div>
 ${S.goals.length?S.goals.map(g=>`<div class="card"><div class="row"><div style="position:relative">${ring(gpct(g))}</div><h3 style="flex:1;margin:0">${esc(g.n)}</h3><span class="stat">${gpct(g)}%</span><button class="ib" data-a="delGoal" data-id="${g.id}">${ic('trash')}</button></div>
 ${g.m.map((m,i)=>`<div class="item ${m.d?'done':''}"><button class="ck" data-a="ms" data-id="${g.id}" data-i="${i}">${ic('check')}</button><span class="tt">${esc(m.t)}</span></div>`).join('')}
 <div class="row" style="margin-top:8px"><input id="m${g.id}" placeholder="${t('milestone')}"><button class="btn g" data-a="addMs" data-id="${g.id}">${ic('plus')}</button></div></div>`).join(''):empty()}`}};

/* notes */
const CL=['#D4AF37','#34d399','#7DD3FC','#f472b6','#a78bfa'];let sel=null;
const md=s=>esc(s).replace(/^### (.*)$/gm,'<h4>$1</h4>').replace(/^## (.*)$/gm,'<h3>$1</h3>').replace(/^# (.*)$/gm,'<h2>$1</h2>').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\*(.+?)\*/g,'<i>$1</i>').replace(/`(.+?)`/g,'<code>$1</code>').replace(/^[-*] (.*)$/gm,'• $1').replace(/\n/g,'<br>');
const nlist=()=>{const q=(window._nq||'').toLowerCase();return [...S.notes].filter(n=>(n.t+n.b).toLowerCase().includes(q)).sort((a,b)=>b.p-a.p).map(n=>`<button class="nv ${n.id===sel?'on':''}" data-a="selNote" data-id="${n.id}"><i style="width:10px;height:10px;border-radius:50%;background:${CL[n.c]};flex:none"></i><span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(n.t||'—')}</span>${n.p?ic('pin'):''}</button>`).join('')||empty()};
T.notes={ic:'notes',v(){const n=S.notes.find(x=>x.id===sel);return `<h1>${t('notes')}</h1><div class="notes"><div><div class="row" style="margin-bottom:10px"><input id="nq" placeholder="${t('search')}"><button class="btn" data-a="addNote" aria-label="${t('newNote')}">${ic('plus')}</button></div><div id="nl">${nlist()}</div></div>
 <div>${n?`<div class="card"><div class="row" style="margin-bottom:10px"><input id="nti" value="${esc(n.t)}" placeholder="${t('title')}"><button class="ib" data-a="pinNote">${ic('pin')}</button><button class="ib" data-a="delNote">${ic('trash')}</button></div>
 <div class="dots" style="margin-bottom:10px">${CL.map((c,i)=>`<i data-a="colNote" data-i="${i}" style="background:${c}" class="${n.c===i?'on':''}"></i>`).join('')}</div>
 <textarea id="nb" placeholder="${t('body')}">${esc(n.b)}</textarea><div class="pv" id="pv">${md(n.b)}</div></div>`:empty()}</div></div>`},
 b(){$('#nq').oninput=e=>{window._nq=e.target.value;$('#nl').innerHTML=nlist()};const n=S.notes.find(x=>x.id===sel);if(!n)return;
 $('#nti').oninput=e=>{n.t=e.target.value;save();$('#nl').innerHTML=nlist()};$('#nb').oninput=e=>{n.b=e.target.value;save();$('#pv').innerHTML=md(n.b)}}};

/* journal */
T.journal={ic:'journal',v(){const e=S.journal[ds(0)]||{m:0,t:''},days=Array.from({length:14},(_,k)=>ds(13-k)),pts=days.map((d,k)=>S.journal[d]?.m?`${k*(300/13)},${95-S.journal[d].m*18}`:null).filter(Boolean).join(' ');
 return `<h1>${t('journal')}</h1><div class="card"><h3>${t('mood')}</h3><div class="mood">${[1,2,3,4,5].map(n=>`<button data-a="mood" data-i="${n}" class="${e.m===n?'on':''}">${n}</button>`).join('')}</div><textarea id="jt" style="margin-top:12px;min-height:140px">${esc(e.t)}</textarea><button class="btn" style="margin-top:12px" data-a="saveJ">${t('saveEntry')}</button></div>
 <div class="card"><h3>${t('trend')}</h3><svg viewBox="0 0 300 100" style="width:100%;direction:ltr"><polyline fill="none" stroke="var(--ac)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${pts}"/></svg></div>`}};

T.pad={ic:'pad',v(){return `<h1>${t('pad')}</h1><textarea id="pd" style="min-height:55vh">${esc(S.pad)}</textarea>`},b(){$('#pd').oninput=e=>{S.pad=e.target.value;save()}}};

T.settings={ic:'settings',v(){return `<h1>${t('settings')}</h1><div class="card row"><label>${t('lang')}</label><select id="sl"><option value="ar">العربية</option><option value="en">English</option></select><label style="margin-inline-start:18px">${t('theme')}</label><select id="st"><option value="obsidian">${t('obs')}</option><option value="alabaster">${t('ala')}</option><option value="sapphire">${t('sap')}</option></select></div>
 <div class="card"><h3>${t('lock')}</h3><div class="row"><input id="pn" inputmode="numeric" maxlength="4" placeholder="${t('setPin')}" type="password"><button class="btn" data-a="setPin">${t('add')}</button>${S.pin?`<button class="btn g" data-a="clrPin">${t('clearPin')}</button>`:''}</div></div>
 <div class="card row"><button class="btn" data-a="exp">${t('export')}</button><label class="btn g" style="cursor:pointer">${t('import')}<input id="imp" type="file" accept=".json,application/json" hidden></label></div>`},
 b(){$('#sl').value=S.lang;$('#st').value=S.theme;$('#sl').onchange=e=>{S.lang=e.target.value;save();apply();build();R()};$('#st').onchange=e=>{S.theme=e.target.value;save();apply()};
 $('#imp').onchange=async e=>{try{const j=JSON.parse(await e.target.files[0].text());if(typeof j!=='object'||Array.isArray(j))throw 0;S={...def,...j};save();apply();build();R();toast(t('restored'))}catch{toast(t('bad'))}}}};

/* ---------- actions ---------- */
const A={
 go:a=>go(a.dataset.id),
 addTask(){const x=val('nt');if(!x)return;S.tasks.unshift({id:uid(),t:x,due:$('#nd').value,i:$('#ni').checked,u:$('#nu').checked,d:false});save();R()},
 tog:a=>{const x=S.tasks.find(x=>x.id===a.dataset.id);x.d=!x.d;buzz();save();R()},
 delTask:a=>{S.tasks=S.tasks.filter(x=>x.id!==a.dataset.id);save();R()},
 cyc:a=>{const x=S.tasks.find(x=>x.id===a.dataset.id),k=QS.findIndex(q=>!!q[0]===!!x.i&&!!q[1]===!!x.u),n=QS[(k+1)%4];x.i=!!n[0];x.u=!!n[1];save();R()},
 fgo(){if(ft.iv){clearInterval(ft.iv);ft.iv=null}else ft.iv=setInterval(tick,1000);$('#fgo').textContent=ft.iv?t('pause'):t('start')},
 frs(){clearInterval(ft.iv);ft.iv=null;ft.left=ft.len*60;R()},
 addHabit(){const x=val('nh');if(!x)return;S.habits.push({id:uid(),n:x,days:[]});save();R()},
 hab:a=>{const h=S.habits.find(x=>x.id===a.dataset.id),d=ds(0);h.days=h.days.includes(d)?h.days.filter(x=>x!==d):[...h.days,d];buzz();save();R()},
 delHabit:a=>{S.habits=S.habits.filter(x=>x.id!==a.dataset.id);save();R()},
 addGoal(){const x=val('ng');if(!x)return;S.goals.push({id:uid(),n:x,m:[]});save();R()},
 delGoal:a=>{S.goals=S.goals.filter(x=>x.id!==a.dataset.id);save();R()},
 addMs:a=>{const x=val('m'+a.dataset.id);if(!x)return;S.goals.find(g=>g.id===a.dataset.id).m.push({t:x,d:false});save();R()},
 ms:a=>{const m=S.goals.find(g=>g.id===a.dataset.id).m[+a.dataset.i];m.d=!m.d;save();R()},
 addNote(){const n={id:uid(),t:'',b:'',p:0,c:0};S.notes.unshift(n);sel=n.id;save();R()},
 selNote:a=>{sel=a.dataset.id;R()},
 pinNote(){const n=S.notes.find(x=>x.id===sel);n.p=n.p?0:1;save();R()},
 delNote(){S.notes=S.notes.filter(x=>x.id!==sel);sel=null;save();R()},
 colNote:a=>{S.notes.find(x=>x.id===sel).c=+a.dataset.i;save();R()},
 mood:a=>{const d=ds(0),e=S.journal[d]||(S.journal[d]={m:0,t:''});e.m=+a.dataset.i;e.t=$('#jt').value;save();R()},
 saveJ(){const d=ds(0),e=S.journal[d]||(S.journal[d]={m:0,t:''});e.t=$('#jt').value;save();toast(t('saved'))},
 setPin(){const p=val('pn');if(!/^\d{4}$/.test(p))return toast(t('setPin'));S.pin=p;save();toast(t('saved'));R()},
 clrPin(){S.pin='';save();R()},
 exp(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,2)],{type:'application/json'}));a.download=`aura-backup-${ds(0)}.json`;a.click()},
 sp:()=>openSp(),
 tv:a=>{S.tv=a.dataset.i;save();R()},
 kcyc:a=>{const x=S.tasks.find(x=>x.id===a.dataset.id),c=(stOf(x)+1)%3;x.d=c===2;x.st=c===1?'doing':'';save();R()},
 stog:a=>{const s=S.tasks.find(x=>x.id===a.dataset.id).s[+a.dataset.i];s.d=!s.d;save();R()},
 pdr:()=>{$('#pdr').hidden=!$('#pdr').hidden}
};
document.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(a&&A[a.dataset.a]){A[a.dataset.a](a,e);if(a.dataset.a==='go'||a.dataset.a==='sp')closeSp()}});

/* ---------- shell: router, nav, spotlight, lock ---------- */
const go=id=>{location.hash=id};
function R(){clearInterval(clk);clearInterval(window._iv);const id=location.hash.slice(1);cur=T[id]?id:'dash';$('#view').innerHTML=(window._banner?.()||'')+T[cur].v()+sig();T[cur].b?.();document.querySelectorAll('.nv[data-id]').forEach(b=>b.classList.toggle('on',b.dataset.id===cur&&b.closest('#side,#dock')));scrollTo(0,0)}
function apply(){const h=document.documentElement;h.lang=S.lang;h.dir=S.lang==='ar'?'rtl':'ltr';h.dataset.theme=S.theme;$('meta[name=theme-color]').content={obsidian:'#09090B',alabaster:'#FAF9F6',sapphire:'#0B1120'}[S.theme]}
function build(){const nv=id=>`<button class="nv" data-a="go" data-id="${id}">${ic(T[id].ic)}<span>${t(id)}</span></button>`;
 $('#side').innerHTML=`<div class="brand">AURA OS</div><button class="nv" data-a="sp">${ic('search')}<span>${t('search')}</span><span class="mono mu" style="margin-inline-start:auto;font-size:11px">⌘K</span></button>`+Object.keys(T).filter(k=>k!=='settings').concat('settings').map(nv).join('');
 $('#dock').innerHTML=['dash','tasks','focus'].map(nv).join('')+`<button class="nv" data-a="sp">${ic('search')}<span>${t('search').replace('…','')}</span></button>`+nv('settings');drawer()}
function drawer(){document.querySelectorAll('.pbtn,.pdr').forEach(e=>e.remove());document.body.insertAdjacentHTML('beforeend',`<button class="pbtn" data-a="pdr" aria-label="${t('pad')}">${ic('pad')}</button><div class="pdr" id="pdr" hidden><div class="row"><h3 style="flex:1;margin:0">${t('pad')}</h3><button class="ib" data-a="pdr" aria-label="close">✕</button></div><textarea id="pdt">${esc(S.pad)}</textarea>${sig()}</div>`);$('#pdt').oninput=e=>{S.pad=e.target.value;save()}}
function openSp(){const o=$('#sp');o.hidden=false;const draw=q=>{$('#spl').innerHTML=Object.keys(T).filter(k=>t(k).toLowerCase().includes(q.toLowerCase())).map(k=>`<button class="nv" data-a="go" data-id="${k}">${ic(T[k].ic)}${t(k)}</button>`).join('')};
 o.innerHTML=`<div class="sp"><input id="spi" placeholder="${t('search')}" autocomplete="off"><div id="spl" style="margin-top:8px"></div>${sig()}</div>`;draw('');
 $('#spi').focus();$('#spi').oninput=e=>draw(e.target.value);$('#spi').onkeydown=e=>{if(e.key==='Enter'){const f=$('#spl .nv');f&&f.click()}};o.onclick=e=>e.target===o&&closeSp()}
const closeSp=()=>{$('#sp').hidden=true};
addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#sp').hidden?openSp():closeSp()}if(e.key==='Escape')closeSp()});

function lock(){if(!S.pin)return;const o=$('#lock');o.hidden=false;let b='';
 const draw=()=>{o.innerHTML=`<h2>AURA OS</h2><p class="mu">${t('enterPin')}</p><div class="pins">${[0,1,2,3].map(i=>`<i class="${i<b.length?'on':''}"></i>`).join('')}</div><div class="pad">${[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map(k=>`<button ${k===''?'style="visibility:hidden"':''} data-k="${k}">${k}</button>`).join('')}</div>${sig()}`;
  o.querySelectorAll('[data-k]').forEach(x=>x.onclick=()=>{const k=x.dataset.k;buzz();if(k==='⌫')b=b.slice(0,-1);else if(b.length<4)b+=k;if(b.length===4){if(b===S.pin){o.hidden=true;return}b='';toast(t('wrong'))}draw()})};draw()}

const api={S,save,t,D,esc,uid,ds,ic,P,toast,val,R,T,A,ring,empty,buzz,sig,L:(a,e)=>S.lang==='ar'?a:e,inp:(id,ph,ty='text',v='')=>`<input id="${id}" type="${ty}" placeholder="${esc(ph)}" value="${esc(v)}" ${ty==='number'?'step="any" inputmode="decimal"':''}>`,reg:(id,i,ar,en,o)=>{D.ar[id]=ar;D.en[id]=en;T[id]={ic:i,...o}}};
for(const m of ['calendar','finance','islamic','tech','media','health','utilities','games','mindset'])try{(await import('./'+m+'.js')).default(api)}catch(e){console.error(m,e)}
apply();build();addEventListener('hashchange',R);R();lock();
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('service-worker.js').catch(()=>{}));
