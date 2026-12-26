'use strict';
/* Public, dependency-free course reader. Keys are stable across exports. */
const $=id=>document.getElementById(id), el=(s,r=document)=>r.querySelector(s), many=(s,r=document)=>Array.from(r.querySelectorAll(s));
const esc=v=>String(v??'').replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k])), fmt=x=>Number(x).toLocaleString('vi-VN'),join=a=>a.join(''),pad=x=>String(x).padStart(2,'0'),pct=(v,m)=>m?Math.round(v/m*100):0;
const fold=t=>String(t??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll('đ','d').trim(), spaced=t=>String(t).replace(/\s+/g,' ').trim();
const langs=Object.keys(COURSES),NAME={en:'IELTS Academic',zh:'Tiếng Trung',ja:'Tiếng Nhật',fr:'Tiếng Pháp',de:'Tiếng Đức'},SUB={en:'B1–B2 đến band 8.5+',zh:'Pinyin đến HSK 7–9',ja:'Kana đến N1 và sau N1',fr:'DELF A1 đến DALF C2',de:'Goethe A1 đến C2'},ORIG={en:'English',zh:'中文',ja:'日本語',fr:'Français',de:'Deutsch'},CODE={en:'en-GB',zh:'zh-CN',ja:'ja-JP',fr:'fr-FR',de:'de-DE'};
const SK={T:'Bài giảng',V:'Từ vựng',R:'Đọc',L:'Nghe',G:'Ngữ pháp và ghép ý',W:'Viết',S:'Nói'},PARTS=Object.keys(SK),SYMS={T:'book',V:'cards',R:'read',L:'head',G:'link',W:'pen',S:'mic'};
const pathsIcon={
 book:'M12 6C9 4 5 3 2 4v15c3-1 7 0 10 2 3-2 7-3 10-2V4c-3-1-7 0-10 2v15',
 read:'M3 4h7a2 2 0 0 1 2 2v15a3 3 0 0 0-3-3H3zM21 4h-6a3 3 0 0 0-3 2M21 4v14h-6a3 3 0 0 0-3 3M6 8h3m-3 4h3m6-4h3m-3 4h3',
 shelf:'M4 4v16M9 4v16M13 4v16M16 5l5 14M2 21h20',user:'M5 20c0-6 14-6 14 0M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',arrow:'M5 12h14m-6-6 6 6-6 6',back:'M19 12H5m6 6-6-6 6-6',chev:'M9 6l6 6-6 6',down:'M6 9l6 6 6-6',up:'M6 15l6-6 6 6',close:'M6 6l12 12M18 6 6 18',menu:'M4 6h16M4 12h16M4 18h16',pin:'M6 3h12a1 1 0 0 1 1 1v17l-7-5-7 5V4a1 1 0 0 1 1-1Z',
 pen:'M14 6l4 4M4 16 16.5 3.5a2.83 2.83 0 0 1 4 4L8 20l-5 1 1-5ZM14 21h7',check:'M4 13l5 5L20 6',target:'M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5 7-7M17 7V3l3-2v3h3l-2 3Z',head:'M3 14v-2a9 9 0 0 1 18 0v2M3 14q0-2 2-2h1q2 0 2 2v5q0 2-2 2H5q-2 0-2-2ZM21 14q0-2-2-2h-1q-2 0-2 2v5q0 2 2 2h1q2 0 2-2Z',mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0zM5 10v2a7 7 0 0 0 14 0v-2m-7 9v3m-3 0h6',
 cards:'M3 8l1 12 15-2M6 5l1 12 14-2-1-12ZM10 9l6-.8m-6 4 4-.5',search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l5 5',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3 2',link:'M9 15 15 9m-6 2 4.7-5a4.25 4.25 0 1 1 6 6l-3 3m-9-6-3 3a4.25 4.25 0 1 0 6 6l4.7-5',chart:'M3 3v18h18M8 17v-5m5 5V7m5 10V4',help:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9 9a3 2.5 0 1 1 5 2c-1 .8-2 .8-2 2.4m0 3.1v.5',
 calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 2v6m10-6v6M3 10h18M7 14h2m3 0h2m3 0h.1M7 17h2m3 0h2',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',external:'M14 4h6v6m-1-5L10 14M9 5H4v15h15v-5',skip:'M15 6l-5 6 5 6M9 6l-5 6 5 6m11-12v12',play:'M6 4v16l14-8Z',pause:'M8 5v14m8-14v14',stop:'M5 5h14v14H5Z',repeat:'M4 11V9a5 5 0 0 1 5-5h10m-3-3 3 3-3 3m4 6v2a5 5 0 0 1-5 5H5m3 3-3-3 3-3',
 sound:'M3 9h4l5-5v16l-5-5H3ZM16 8a5 5 0 0 1 0 8m3-11a9 9 0 0 1 0 14',download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',upload:'M12 16V4m-5 5 5-5 5 5M4 16v5h16v-5',shuffle:'M3 5h2c7 0 6 14 13 14h3m-3-3 3 3-3 3M3 19h2q3 0 5-4m4-7q2-3 4-3h3m-3-3 3 3-3 3',task:'M8 5H5a1 1 0 0 0-1 1v15h16V6a1 1 0 0 0-1-1h-3M9 3h6v4H9ZM8 12l1 1 2-3m2 2h3m-8 5 1 1 2-3m2 2h3',globe:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18M12 3c-5 4-5 14 0 18 5-4 5-14 0-18Z',video:'M4 5h16q2 0 2 3v8q0 3-2 3H4q-2 0-2-3V8q0-3 2-3ZM10 9l5 3-5 3z',star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z',eye:'M2 12q10-16 20 0-10 16-20 0ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',info:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM11 11h1v5m-1 0h3m-2-9v.5',print:'M7 8V3h10v5M6 17H3V8h18v9h-3M6 14h12v7H6Zm11-3h1'
};
const ic=(k,cl='')=>`<svg class="ic ${cl}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${pathsIcon[k]||pathsIcon.book}"/></svg>`;
const brand=`<svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="13" fill="#174b41"/><circle cx="24" cy="13" r="5" fill="#f6bc68"/><path fill="#fff4db" d="M7 15Q16 15 23 22V38Q15 32 7 32ZM41 15Q32 15 25 22V38Q33 32 41 32Z"/><path fill="none" stroke="#bbd3bd" stroke-width="1.5" d="M10 22q6 0 10 4M10 26q6 0 10 4m18-8q-6 0-10 4m10 0q-6 0-10 4"/></svg>`;
const attrs=(action,k='',more='')=>`data-do="${action}" data-k="${esc(k)}" ${more}`;
const btn=(html,action,k='',cls='btn',more='')=>`<button type="button" class="${cls}" ${attrs(action,k,more)}>${html}</button>`;
const ibtn=(icon,label,action,k='',cls='iconbtn',more='')=>btn(ic(icon),action,k,cls,`aria-label="${esc(label)}" title="${esc(label)}" ${more}`);
const to=(h,text,cls='',more='')=>`<a href="#${esc(h)}" class="${cls}" ${more}>${text}</a>`;
const ext=(u,t,cl='inline')=>/^https?:\/\//i.test(u)?`<a class="${cl}" target="_blank" rel="noreferrer noopener" href="${esc(u)}">${esc(t)} ${ic('external','sm')}</a>`:'';
const option=(a,s='',first='')=>(first?`<option value="">${esc(first)}</option>`:'')+join(a.map(o=>{const [v,n]=Array.isArray(o)?o:[o,o];return `<option value="${esc(v)}" ${String(v)===String(s)?'selected':''}>${esc(n)}</option>`}));
const tag=(t,cl='')=>`<span class="chip ${cl}">${esc(t)}</span>`,badge=(name,c='')=>`<span class="badge ${c}">${pathsIcon[name]?ic(name,'big'):esc(name)}</span>`;
const bar=(x,m)=>`<div class="bar" aria-hidden="true"><i style="width:${pct(x,m)}%"></i></div>`;
const rowLink=(route,title,sub='',icon='book',end=ic('chev'),c='')=>to(route,`${icon?badge(icon,c):''}<div class="fill"><strong>${esc(title)}</strong>${sub?`<small>${esc(sub)}</small>`:''}</div>${end}`,'linkrow');
const note=(html,kind='',sym='info')=>`<div class="tip vcenter start ${kind}">${ic(sym)}<div class="fill">${html}</div></div>`;
const label=(t,sub='')=>`<div class="between subhead"><h2>${esc(t)}</h2>${sub}</div>`;
const para=t=>join(String(t??'').split(/[¶\n]/).filter(t=>t.trim()).map(t=>`<p>${esc(t.trim())}</p>`));
const native=(text,lg=l,cls='passage')=>`<div class="${cls}" lang="${CODE[lg]}">${para(text)}</div>`;
const term=(t,lg=l)=>`<span lang="${CODE[lg]}">${esc(t)}</span>`;
function perm(n,key){let x=2166136261;for(const c of key){x=Math.imul(x^c.charCodeAt(0),16777619)>>>0}const ar=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;--i){x=(Math.imul(1664525,x)+1013904223)>>>0;let j=Math.floor((x/4294967296)*(i+1));[ar[i],ar[j]]=[ar[j],ar[i]]}return ar}
const disarrange=(n,key)=>{const ar=perm(n,key);if(ar.every((v,i)=>v===i))ar.push(ar.shift());return ar};
const KEY='tu-sach-ngoai-ngu.v1',blank=()=>({v:1,answered:{},fixed:{},done:{},draft:{},missing:{},later:{},orders:{},pairs:{},pins:{},last:{},exam:{},recall:{},recent:{},checks:{},prefs:{},days:{},words:{},reps:{}});
let persistent=true,noticeTime,saveTimer,S=blank();
function asData(x){
 if(!x||x.v!==1||!x.done||!x.answered||!x.draft)throw Error('Tệp này không phải bản sao tiến độ của bộ học này.');
 let clean=blank();
 for(const k of Object.keys(clean)){
  if(k==='v'||!(k in x))continue;
  const m=x[k];if(!m||Array.isArray(m)||typeof m!=='object')throw Error('Sai định dạng tiến độ.');
  for(const key of Object.keys(m)){
   if(!/^[a-z0-9_.-]{1,120}$/i.test(key)||['__proto__','prototype','constructor'].includes(key))throw Error('Mã tiến độ không hợp lệ.');
   const val=m[key];if(val===null)continue;
   if(k==='draft'&&typeof val!=='string'||['pairs','orders','answered','missing','recent','words','later','reps'].includes(k)&&!Array.isArray(val))throw Error('Phần lưu bài tập bị lỗi.');
   if(k==='last'&&(typeof val!=='string'||!/^[a-zA-Z0-9/_.-]+$/.test(val)))continue;
   clean[k][key]=val
  }
 }
 return clean
}
try{let s=localStorage.getItem(KEY);if(s)S=asData(JSON.parse(s));localStorage.setItem(KEY,JSON.stringify(S))}catch{persistent=false}
function warnSave(){if(!persistent){$('warning').hidden=false;$('warning').textContent='Không thể lưu lâu dài trong trình duyệt này. Hãy xuất tệp tiến độ ở mục Sổ ôn trước khi đóng trang.'}}
function save(wait=false){
 clearTimeout(saveTimer);saveTimer=null;
 if(wait){saveTimer=setTimeout(()=>save(),350);return}
 if(!persistent)return;
 try{localStorage.setItem(KEY,JSON.stringify(S))}catch{persistent=false;warnSave()}
}
function ping(msg){const t=$('toast');t.textContent=msg;t.hidden=false;clearTimeout(noticeTime);noticeTime=setTimeout(()=>t.hidden=true,3200)}
function download(name,v,type='application/json'){const u=URL.createObjectURL(v instanceof Blob?v:new Blob([v],{type})),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),60000)}
function pop(title,body){$('modal').innerHTML=`<div class="between mb"><h2 id="ptitle">${esc(title)}</h2>${ibtn('close','Đóng cửa sổ','close')}</div>${body}`;if(!$('pop').open)$('pop').showModal();$('pop').scrollTop=0}
function closePop(){if($('pop').open)$('pop').close()}
const dayStamp=(t=new Date())=>[t.getFullYear(),pad(t.getMonth()+1),pad(t.getDate())].join('-'),dueDate=n=>{let t=new Date();t.setDate(t.getDate()+n);return dayStamp(t)};
let route='',l=langs[0],C=COURSES[l],page='',x='',y='',z='',args=[],pendingAnchor='',view={},pageTitle='',hand={};
const on=(name,fn)=>hand[name]=fn,paint=(id,html)=>{const a=$(id);if(a)a.innerHTML=html},block=(id,h,cl='')=>`<div class="${cl}" id="${esc(id)}">${h}</div>`;
const go=r=>{if(location.hash==='#'+r)navigate();else location.hash='#'+r};
function remember(link,title){S.last[l]=link;S.recent[l]=[title,Date.now()];save()}
function active(){S.days[dayStamp()]=1}
const UID=(l,n)=>l+'.u'+n, DID=(l,n)=>l+'.d'+n, EID=(l,n)=>l+'.e'+n, AID=(l,n)=>l+'.a'+n;
function mkDir(v){if(v.db)return v.db;const [cols,idxs,pool,packed]=v.directory;let db=new Map();for(const r of packed){const a={};r.forEach((z,i)=>{if(z!=null)a[cols[i]]=idxs.includes(i)?pool[z]:z});db.set(a.id,a)}v.db=db;return db}
const db=(lg=l)=>mkDir(COURSES[lg]), unit=(n,lg=l)=>COURSES[lg].lessons.find(u=>u.n===Number(n)),day=(n,lg=l)=>COURSES[lg].days.find(d=>d.n===Number(n)),exam=(n,lg=l)=>COURSES[lg].tests.find(d=>d.n===Number(n)),stage=(i,lg=l)=>COURSES[lg].stages[Number(i)-1];
const capstage=s=>s.level==='0'?'Nhập môn':s.level==='N1+'?'Sau N1':s.level;
function gotoFocus(){if(!pendingAnchor)return;const a=$(pendingAnchor);pendingAnchor='';if(a){a.scrollIntoView({block:'center'});a.classList.add('found');setTimeout(()=>a.classList.remove('found'),2000)}}
function refresh(){const sy=window.scrollY;navigate(false);window.scrollTo(0,sy)}
on('close',closePop);
on('jump',k=>{closePop();go(k)});
on('pick',k=>pickCourse(k));
on('print',()=>window.print());
$('pop').addEventListener('click',e=>{if(e.target===$('pop'))closePop()});
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-do]');if(a&&!a.disabled&&hand[a.dataset.do]){e.preventDefault();hand[a.dataset.do](a.dataset.k,a,e)}
 const link=e.target.closest('a');if(link&&link.getAttribute('href')?.startsWith('#')&&link.getAttribute('href')!=='#main'){closePop();if(link.hash===location.hash){e.preventDefault();navigate()}}
});
window.addEventListener('pagehide',()=>{if(saveTimer)save();if(typeof leaveMedia==='function')leaveMedia()});


/* Shelf, subject map and skill paths. */
function mast(){
 const which=page==='so'?'so':page==='tien-do'?'tien-do':'tu-sach';
 const nav=(n,name,icon)=>to(n,ic(icon)+`<span>${name}</span>`,'navitem'+(which===n?' on':''),which===n?'aria-current="page"':'');
 return `<div class="wrap mastrow">${to('tu-sach',brand+'Ngoại ngữ','brand')}${langs.length>1&&langs.includes(args[0])?btn(esc(NAME[l])+ic('down','sm'),'pick','subject','subpick'):''}
 <nav aria-label="Điều hướng chung" class="globalnav">${nav('tu-sach','Tủ sách','shelf')}${nav('so','Sổ ôn','pin')}${nav('tien-do','Tiến độ','chart')}<span class="line-v"></span>${ibtn('help','Hướng dẫn sử dụng','help','','navitem helpnav')}</nav></div>`
}
function tabs(){
 const groups=[['','Giáo trình','book',['bai','nen']],['luyen','Kỹ năng','target',[]],['chuyen','Chuyên sâu','pen',[]],['tu','Sổ từ','cards',[]],['cau','Luyện câu','repeat',[]],['kho','Học liệu','globe',['chuan']]];
 return `<nav class="tabs" aria-label="Mục của môn học">${join(groups.map(([r,t,icon,more])=>{
 const on=page===r||more.includes(page);return to(l+(r?'/'+r:''),ic(icon,'sm')+t,'tab'+(on?' on':''),on?'aria-current="page"':'')
 }))}</nav>`
}
function foot(){return `<div class="between"><span>Giáo trình tự học · ${langs.length===5?'5 ngôn ngữ':NAME[l]} · Mốc 1 · Bài học chính</span><div class="row gap20"><a class="textbtn" href="../index.html">Sổ tay sinh học</a>${btn('Cách học','help','','textbtn')}${btn('Nguồn và bản quyền','credit','','textbtn')}${btn('Xuất tiến độ','export','','textbtn')}</div></div>`}
function crumb(list=[]){return `<div class="breadcrumb">${to(l,NAME[l])}${join(list.map(([r,t])=>ic('chev','sm')+(r?to(l+'/'+r,esc(t)):`<span>${esc(t)}</span>`)))}</div>`}
function pickCourse(k){
 const choices={subject:'Chọn môn',luyen:'Luyện theo kỹ năng',tu:'Mở sổ từ',kho:'Tìm học liệu',cau:'Ôn theo câu'};
 if(langs.length===1){go(l+(k==='subject'?'':'/'+k));return}
 pop(choices[k]||'Chọn môn học',`<div class="stack">${join(langs.map(g=>to(g+(k==='subject'?'':'/'+k),`<span class="thumb">${ART[g]}</span><div class="fill"><strong>${NAME[g]}</strong><small>${SUB[g]}</small></div>${ic('chev')}`,'linkrow')))}</div>`)
}
const earned=(g,i,p)=>!!S.done[UID(g,i)+'.'+p],unitScore=(g,n)=>PARTS.filter(k=>earned(g,n,k)).length,allUnits=g=>COURSES[g].lessons.filter(u=>unitScore(g,u.n)===PARTS.length).length,
allParts=g=>COURSES[g].lessons.reduce((v,u)=>v+unitScore(g,u.n),0),allDays=g=>COURSES[g].days.filter(d=>S.done[DID(g,d.n)]).length,
sched=(g,n,p='T')=>g+'/bai/'+n+'/'+p,nextStep=(g,n)=>sched(g,n,PARTS.find(p=>!earned(g,n,p))||'T'),
nextLesson=g=>COURSES[g].lessons.find(u=>unitScore(g,u.n)<PARTS.length)?.n||1;
function cover(g){
 const n=allUnits(g),m=allParts(g),had=!!S.last[g];
 return to(g,`<div class="cover">${ART[g]}</div><div class="coursebody"><h3>${NAME[g]}</h3><p>${SUB[g]}</p>${bar(m,126)}<div class="between"><strong>${had?(n===18?'Ôn lại':'Học tiếp'):'Bắt đầu'}</strong><div class="inline">${had?`<small class="quiet">${n}/18</small>`:''}${ic('arrow','sm')}</div></div></div>`,'course')
}
function quick(name,title,sub,icon,c=''){
 return btn(`${badge(icon,c)}<div class="fill"><h3>${title}</h3><p>${sub}</p></div>${ic('chev','sm')}`,'pick',name,'card link actioncard')
}
function shelf(){
 pageTitle='Tủ sách của tôi';
 const sorted=langs.filter(g=>S.last[g]&&S.recent[g]).sort((a,b)=>S.recent[b][1]-S.recent[a][1]),g=sorted[0];
 const title=g?'Tiếp tục buổi học':'Hôm nay học tiếng gì?';
 const lead=g?esc(NAME[g])+' · '+esc(S.recent[g][0]):'Bắt đầu từ phát âm, học trọn một chương hoặc chọn riêng kỹ năng cần luyện.';
 if(langs.length===1){l=langs[0];C=COURSES[l];page='';return courseHome()}
 return `<section class="hero"><div class="landscape">${ART.wide}</div><div class="copy"><div class="cap">${g?'Gần đây':'Tủ sách tự học'}</div><h1>${title}</h1><p>${lead}</p>${g?`<div class="actions">${to(S.last[g],'Học tiếp '+ic('arrow','sm'),'btn gold')}</div>`:''}</div></section>
 ${label('Năm môn học',`<span class="small quiet">Mỗi môn có 9 chương · 18 bài chính</span>`)}
 <div class="courses">${join(langs.map(cover))}</div>
 ${label('Lối tắt')}
 <div class="grid three">${quick('luyen','Luyện theo kỹ năng','Chọn Đọc, Nghe, Viết, Nói hoặc kiến thức nền.','target')}${quick('tu','Ôn từ trong câu','Ghép cụm, khôi phục từ còn thiếu và luyện với thẻ ghi nhớ.','cards','sun')}${quick('kho','Tìm học liệu','Lọc video, đề mẫu, bài tập và bản chép lời.','search','lilac')}</div>
 ${sorted.length>1?label('Đã mở gần đây')+`<div class="grid">${join(sorted.map(h=>rowLink(S.last[h],NAME[h],S.recent[h][0],'clock')))}</div>`:''}`
}
function chapterBody(s,i){
 const base=(i-1)*2,lessonRows=[unit(base+1),unit(base+2)].filter(Boolean).map(u=>{
  const v=unitScore(l,u.n);
  return rowLink(nextStep(l,u.n),u.title,u.objective,pad(u.n),`<span class="inline">${v?tag(v===7?'Đã xong':v+'/7 mục'):ic('arrow')}</span>`)
 });

 return `<div class="chapterbody"><p class="quiet">${esc(s.action)}</p><div class="stack gap8">${join(lessonRows)}</div>
 <div class="row mt">${to(l+'/tu/ghep/'+(base+1),ic('cards','sm')+'Ôn từ bài '+pad(base+1),'btn tiny')}${to(l+'/tu/ghep/'+(base+2),ic('cards','sm')+'Ôn từ bài '+pad(base+2),'btn tiny')}${to(l+'/cau/'+s.start+'/1',ic('repeat','sm')+'Ôn câu','textbtn')}</div><div class="inset mt small"><strong>Luyện thêm với tài liệu ngoài</strong><p class="mt8">${esc(s.goal)}</p>${foldBox('Nguồn cho mục tiêu này',cardsFor(s.anchor))}</div></div>`
}
function courseHome(){
 pageTitle=NAME[l];
 const n=allUnits(l),parts=allParts(l),latest=S.last[l],goTo=latest||nextStep(l,nextLesson(l));
 const openChap=Math.min(9,Math.max(1,Math.ceil(nextLesson(l)/2)));
 const chapters=join(C.stages.map((s,j)=>{
  const i=j+1,total=unitScore(l,2*i-1)+unitScore(l,2*i);
  return `<details class="chapter" id="chap${i}" ${i===openChap?'open':''}><summary><span class="badge ${total===14?'complete':''}">${total===14?ic('check'):pad(i)}</span><span class="fill"><span class="chaptertag">${esc(capstage(s))}</span><strong>${esc(s.title)}</strong></span>${total>0?`<small class="quiet">${total}/14</small>`:''}${ic('down')}</summary>${chapterBody(s,i)}</details>`
 }));
 return `<section class="hero coursehero"><div class="landscape">${ART[l]}</div><div class="copy"><div class="cap" lang="${CODE[l]}">${ORIG[l]} · ${SUB[l]}</div><h1>${NAME[l]}</h1><div class="row progresscopy">${bar(parts,126)}<span>${n}/18 bài · ${parts}/126 mục</span></div><div class="actions">${to(goTo,(latest?'Tiếp tục học':'Vào bài đầu tiên')+ic('arrow','sm'),'btn gold')}${to(l+'/chuan','Chuẩn đầu ra '+ic('chev','sm'),'whitebtn inline')}</div></div></section>${tabs()}
 <div class="split"><section class="stack"><div class="between"><h2>Các chương</h2>${btn('Mở tất cả','chapters','','textbtn')}</div><div class="stack gap8">${chapters}</div></section>
 <aside class="stack"><div class="panel"><h3>Điểm bắt đầu</h3><p class="quiet small">${esc({en:'Đã ở B2–C1, hãy thử chương 5–7 về Writing và Speaking. Chương 3–4 rèn Reading và Listening. Mục Chuẩn đầu ra có bài mẫu và tiêu chí chính thức.',zh:'Mới học hãy mở bảng thanh điệu. Đã học HSK, bạn có thể vào chương đúng cấp rồi luyện nghe và ghép ý.',ja:'Bắt đầu bằng bảng kana và nhịp. Sau N1, các chương 7–9 chuyển trọng tâm sang thuyết trình và tiếng Nhật học thuật.',fr:'Bắt đầu bằng âm và câu chào. Từ chương 6, bạn sẽ tổng hợp nhiều nguồn rồi bảo vệ quan điểm bằng nói và viết.',de:'Mới bắt đầu hãy học âm và mẫu câu. Chương 3 tập trung vào câu ghép. Từ chương 6, luyện diễn đạt học thuật.'}[l])}</p>
 <div class="stack gap8 mt">${rowLink(l+'/nen','Nền tảng và phát âm','','head') }${rowLink(l+'/luyen','Luyện một kỹ năng','','target')}${rowLink(l+'/tu','Ôn từ theo bài','','cards')}</div></div>
 <div class="panel"><div class="cap mb8">Khi cần thử thách</div><h3>Đọc sâu và phản biện</h3><p class="quiet small">Tám tình huống. Tìm bằng chứng, nhận ra bẫy suy luận và ghép một đoạn lập luận.</p>${to(l+'/chuyen','Chọn chuyên đề '+ic('arrow','sm'),'textbtn mt8')}</div>
 <div class="panel"><h3>Nguồn học mở rộng</h3><p class="small quiet">${fmt(C.directory[3].length)} mục học liệu của môn này, gồm bài có đáp án, video và tài liệu thi.</p><div class="stack gap8 mt">${to(l+'/kho/uu-tien','10 nguồn khởi đầu '+ic('arrow','sm'),'textbtn tleft')}${to(l+'/kho/youtube',ic('video')+'Mở YouTube','btn')}</div></div></aside></div>`
}
on('chapters',(k,b)=>{const ds=many('.chapter'),open=ds.some(d=>!d.open);ds.forEach(d=>d.open=open);b.textContent=open?'Thu gọn':'Mở tất cả'});
const skillHelp={V:'Học cụm từ trong câu, ghép nghĩa, nhận diện cách dùng và ôn theo lịch.',R:'Tìm câu làm bằng chứng. Tách điều được nêu, hàm ý có cơ sở và điều văn bản chưa nói.',L:'Nghe trước khi đọc bản chép. Ghi từ khóa, nghe lại câu khó và phát hiện chỗ sửa ý.',G:'Chọn cấu trúc đúng, sắp xếp mảnh câu và giải thích quan hệ giữa các ý.',W:'Chọn cách diễn đạt, lập dàn ý, viết bài và so từng tiêu chí với bài mẫu.',S:'Chọn cách đáp đúng tình huống, ghi âm câu trả lời và so với bản nói mẫu.'};
function skillPage(){
 const k=Object.hasOwn(skillHelp,x)?x:'R';pageTitle='Luyện '+SK[k].toLowerCase();
 const act=join(Object.keys(skillHelp).map(s=>to(l+'/luyen/'+s,ic(SYMS[s])+SK[s],'pill'+(s===k?' on':''))));
 const units=join(C.stages.map((s,i)=>{
 const rows=C.lessons.filter(u=>u.chapter===i+1);
 return `<div class="card stack"><div class="between"><span class="cap">Chương ${pad(i+1)}</span>${tag(capstage(s),'gray')}</div>${join(rows.map(u=>{
 const t=({V:u.vocab.slice(0,3).map(v=>v[0]).join(' · '),R:u.reading[0],L:u.listening[0],G:u.teach[0][0],W:u.write[0].split('¶')[0],S:u.speak[0].split('¶')[0]})[k];
 return to(sched(l,u.n,k),`<div class="vcenter"><strong class="fill">${pad(u.n)} · ${esc(u.title)}</strong>${ic(earned(l,u.n,k)?'check':'chev','sm')}</div><p class="quiet small mt8">${esc(t.length>125?t.slice(0,123)+'…':t)}</p>`,'skillitem')
 }))}</div>`
 }));
 return `<h1>Luyện theo kỹ năng</h1><div class="row gap8 mt">${act}</div><div class="panel compact mt"><div class="between"><div class="fill"><h3>${SK[k]}</h3><p class="quiet">${skillHelp[k]}</p></div>${tag(C.lessons.filter(u=>earned(l,u.n,k)).length+'/18 bài')}</div></div>
 <div class="grid three mt">${units}</div>${label('Luyện thêm')}<div class="grid">${rowLink(l+'/chuyen','Đọc sâu và phản biện','Kiểm tra lập luận trước khi viết và nói.','pen')}${rowLink(l+'/kho/'+k,'Học liệu theo kỹ năng','Lọc theo trình độ, nguồn, dạng bài hoặc YouTube.','globe')}</div>`
}
function navigate(scroll=true){
 closePop();if(typeof leaveMedia==='function')leaveMedia();
 route=location.hash.slice(1);if(!/^[a-zA-Z0-9_.\/-]{0,130}$/.test(route))route='';
 let parts=route.split('/');args=parts;const inCourse=langs.includes(parts[0]),single=langs.length===1;
 if(inCourse){l=parts[0];C=COURSES[l]}
 [page='',x='',y='',z='']=inCourse?parts.slice(1):parts;
 pageTitle='';view={};let body='';
 if(!inCourse){
  if(page==='so')body=notebook();
  else if(page==='tien-do')body=report();
  else body=shelf()
 }else{
  const funcs={'':courseHome,luyen:skillPage,bai:lesson,chuyen:deepPage,tu:wordPage,kho:library,chuan:bench,nen:sounds,cau:recallPage};
  if(!Object.hasOwn(funcs,page))page='';
  body=funcs[page]()||'';
  if(page)body=tabs()+body
 }
 paint('mast',mast());paint('main',body);paint('foot',foot());
 document.title=(pageTitle||NAME[l])+' · Ngoại ngữ';
 if(scroll){$('main').focus({preventScroll:true});window.scrollTo(0,0)}
 if(typeof bindMedia==='function')bindMedia();
 if(typeof afterView==='function')afterView();
 gotoFocus()
}


/* Reusable quizzes, matching, ordering, writing, audio, and practice log. */
const foldBox=(t,body,open=false,cl='')=>`<details class="fold ${cl}" ${open?'open':''}><summary>${t} ${ic('down','sm')}</summary><div class="foldbody">${body}</div></details>`;
const choicesFor=(key,q,opt={})=>{
 const [skill,stem,...v]=q,n=v.length/2;
 return {key,skill,stem,items:v.slice(0,n),why:v.slice(n),right:0,list:perm(n,key+'-'+(S.prefs['shuffle.'+key]||0)),...opt}
};
function quiz(key,q,ix,opt={}){
 const row=choicesFor(key,q,{ix,...opt});(view.questions??={})[key]=row;
 return block('quiz-'+key,questionHtml(row),'qwrap')
}
function answer(key){return S.answered[key]?.[0]}
const letter=i=>'ABCDEFGHIJ'[i];
function questionHtml(a){
 const {key,skill,stem,items,why,right,ix,examKey,list}=a;
 const pick=answer(key),has=Number.isInteger(pick)&&pick>=0&&pick<items.length,hidden=examKey&&!S.exam[examKey],show=has&&!hidden,ok=pick===right,accent=show?(ok?'good':'bad'):'quiet';
 const rows=join(list.map((o,i)=>{
   const mine=has&&pick===o,good=show&&o===right,cl=good?' correct':mine?show?' wrong':' selected':'';
   return `<button type="button" class="choice${cl}" ${attrs('answer',key,`data-n="${o}" aria-pressed="${mine}" ${show?'disabled':''}`)}><span class="abc">${letter(i)}</span><span class="fill">${term(items[o])}</span>${good?ic('check'):mine&&show?ic('close'):''}</button>`
 }));
 const reasons=show?`<div class="feedback" aria-live="polite"><div class="between"><strong class="inline ${accent}">${ic(ok?'check':'repeat')}${ok?'Chính xác':'Cần xem lại'} · Đáp án ${letter(list.indexOf(right))}</strong>${!examKey?btn(ic('repeat','sm')+'Làm lại','retry',key,'textbtn'):''}</div><div class="whylist">${join([right,...list.filter(i=>i!==right)].map(o=>`<div class="whyeach ${o===right?'best':''}"><span class="abc">${letter(list.indexOf(o))}</span><div class="fill">${esc(why[o])}</div></div>`))}</div></div>`:'';
 return `<section class="question"><div class="between mb8"><span class="qnum">Câu ${ix} · ${esc(a.title||SK[skill])}</span>${S.missing[key]&&!hidden?tag('Đang ôn','sun'):''}</div><h4>${esc(stem)}</h4><div class="choices">${rows}</div>${reasons}</section>`
}
function recordMistake(k,correct,title,skill,anchor='quiz-'){
 const old=S.missing[k];
 if(!correct)S.missing[k]=[dueDate(1),0,route,title,skill,anchor];
 else if(old){
  const stage=old[1];
  if(stage>=2)delete S.missing[k];
  else S.missing[k]=[dueDate(stage===0?3:7),stage+1,old[2],old[3],old[4],old[5]]
 }
}
function choose(key,pick){
 const q=view.questions[key];if(!q||!q.list.includes(pick))return;
 const prev=S.answered[key],hidden=q.examKey&&!S.exam[q.examKey];
 if(prev&&!hidden)return;
 S.answered[key]=[pick];
 if(!hidden){
  if(S.fixed[key]==null)S.fixed[key]=pick===q.right?1:0;
  recordMistake(key,pick===q.right,q.stem,q.skill)
 }
 active();save();paint('quiz-'+key,questionHtml(q));sync()
}
on('answer',(k,b)=>choose(k,Number(b.dataset.n)));
function resetQuestion(k){
 delete S.answered[k];S.prefs['shuffle.'+k]=Number(S.prefs['shuffle.'+k]||0)+1;
 const q=view.questions?.[k];
 if(q){q.list=perm(q.items.length,k+'-'+S.prefs['shuffle.'+k]);paint('quiz-'+k,questionHtml(q))}
}
on('retry',k=>{resetQuestion(k);save();sync();$('quiz-'+k)?.scrollIntoView({block:'nearest'})});
function qgroup(src,base,filter='',option={}){
 let i=0;
 return join(src.map((q,j)=>q[0]===filter||!filter?quiz(base+'.q'+j,q,++i,option):''))
}
function sync(){if(view.sync)view.sync()}
function orderGame(k,raw,params={}){
 const s={parts:raw.slice(0,-1),why:raw.at(-1),picked:[],...params};
 (view.orders??={})[k]=s;
 s.list=disarrange(s.parts.length,'O'+k+String(S.prefs['order.'+k]||''));
 const prior=S.orders[k]||[];
 s.picked=prior.filter((v,i)=>Number.isInteger(v)&&v>=0&&v<s.parts.length&&prior.indexOf(v)===i);
 return block('order-'+k,renderOrder(k),'sequence')
}
function renderOrder(k){
 const a=view.orders[k],{parts,list,picked,roles,why,examKey}=a,hidden=examKey&&!S.exam[examKey],final=!hidden&&!!S.done[k],ok=picked.every((p,j)=>p===j)&&picked.length===parts.length;
 const card=(n,used=false)=>btn(`<span class="abc">${letter(list.indexOf(n))}</span><span class="fill">${term(parts[n])}</span>${used&&!final?ic('close','sm'):''}`,used?'unorder':'order',k,'piece'+(used?' placed':''),`data-n="${n}" ${final?'disabled':''}`);
 const pool=list.filter(i=>!picked.includes(i));
 const controls=`<div class="actions mt">${hidden?'':btn('Kiểm tra thứ tự','orderCheck',k,'btn primary',picked.length===parts.length?'':'disabled')}${btn('Xếp lại','orderReset',k,'btn',picked.length?'':'disabled')}</div>`;
 return `<h3>${esc(a.title||'Ghép ý thành đoạn')}</h3>${!final?`<p class="quiet small">Chọn mảnh theo thứ tự bạn muốn. Bấm vào mảnh đã xếp để bỏ ra và chọn lại.</p>`:''}
 ${pool.length?`<div class="stack gap8">${join(pool.map(i=>card(i)))}</div>`:''}
 <div class="seqzone mt"><div class="between"><strong class="small">Thứ tự của bạn</strong><span class="small quiet">${picked.length}/${parts.length} mảnh</span></div>
 <div class="stack gap8 mt8">${picked.length?join(picked.map((n,i)=>`<div class="vcenter"><span class="qnum">${i+1}</span>${card(n,true)}</div>`)):`<span class="small quiet">Mảnh bạn chọn sẽ hiện ở đây.</span>`}</div></div>
 ${final?`<div class="mt"><p class="inline ${ok?'good':'bad'}">${ic(ok?'check':'repeat')}<strong>${ok?'Khớp thứ tự mẫu':'So với thứ tự mẫu'} · ${parts.map((_,i)=>letter(list.indexOf(i))).join(' → ')}</strong></p>${!ok||roles?`<ol class="ordered">${join(parts.map((p,i)=>`<li>${roles?`<strong class="block small">${esc(roles[i])}</strong>`:''}${term(p)}</li>`))}</ol>`:''}${note(esc(why))}${!examKey?btn(ic('shuffle','sm')+'Xáo lại để luyện','orderReset',k,'textbtn mt'):''}</div>`:controls}`
}
function setOrder(k,ns){
 let s=view.orders[k];s.picked=ns;S.orders[k]=ns;active();save();paint('order-'+k,renderOrder(k));sync()
}
on('order',(k,b)=>{const s=view.orders[k],n=Number(b.dataset.n);if(!s.picked.includes(n))setOrder(k,[...s.picked,n])});
on('unorder',(k,b)=>setOrder(k,view.orders[k].picked.filter(x=>x!==Number(b.dataset.n))));
on('orderCheck',k=>{
 let a=view.orders[k];if(a.picked.length!==a.parts.length)return;
 let ok=a.picked.every((p,j)=>p===j);
 S.done[k]=true;if(S.fixed[k]==null)S.fixed[k]=ok?1:0;
 recordMistake(k,ok,'Ghép ý · '+pageTitle,'G','order-');active();save();
 paint('order-'+k,renderOrder(k));sync()
});
on('orderReset',k=>{
 let a=view.orders[k];delete S.done[k];const n=S.prefs['order.'+k]=Number(S.prefs['order.'+k]||0)+1;
 a.list=disarrange(a.parts.length,'O'+k+n);setOrder(k,[])
});
function pairGame(k,words,title='Ghép cụm với nghĩa'){
 let s={words,title,selected:-1,list:disarrange(words.length,'M'+k+(S.prefs['pair.'+k]||'')),msg:''};
 (view.matches??={})[k]=s;return block('match-'+k,matchHtml(k))
}
function matchHtml(k){
 const {words,title,selected,list,msg}=view.matches[k],used=S.pairs[k]||[],done=used.length===words.length;
 const m=(n,side)=>{
  const locked=used.includes(n),picked=side===0&&selected===n;
  return btn(`<span class="abc">${locked?ic('check','sm'):side?letter(list.indexOf(n)):n+1}</span><span class="fill">${side?esc(words[n][1]):term(words[n][0])}</span>`,side?'pairRight':'pairLeft',k,'pair'+(locked?' locked':picked?' selected':''),`data-n="${n}" ${locked?'disabled':''} ${side?'':'aria-pressed="'+picked+'"'}`)
 };
 return `<div class="between"><h3>${esc(title)}</h3>${tag(used.length+'/'+words.length+' cặp')}</div><p class="small quiet mt8">Chọn một mục ở cột trái rồi bấm ý tương ứng ở cột phải. Bấm lại mục đang chọn để bỏ chọn.</p>
 <div class="matchgrid"><div>${join(words.map((v,i)=>m(i,0)))}</div><div>${join(list.map(i=>m(i,1)))}</div></div>
 <div aria-live="polite" class="mt8">${msg}</div>${done?`<div class="between mt"><strong class="good">Bạn đã ghép đủ ${words.length} cặp.</strong>${btn('Xáo lại','pairReset',k,'textbtn')}</div><div class="pairrecap">${join(words.map(w=>`<div><strong>${term(w[0])}</strong> → ${esc(w[1])}${w[3]?`<p class="small quiet mt8">${esc(w[3])}</p>`:''}</div>`))}</div>`:''}`
}
on('pairLeft',(k,b)=>{let a=view.matches[k];a.selected=a.selected===+b.dataset.n?-1:+b.dataset.n;a.msg='';paint('match-'+k,matchHtml(k))});
on('pairRight',(k,b)=>{
 let a=view.matches[k],w=a.words,i=a.selected,j=Number(b.dataset.n),used=S.pairs[k]??=[];
 if(i===-1){ping('Chọn một mục bên trái trước.');return}
 if(i===j){used.push(i);a.msg=note('Đúng rồi. <strong>'+esc(w[i][0])+'</strong> khớp với '+esc(w[i][1])+'. '+(w[i][3]?esc(w[i][3]):''),'','check');a.selected=-1}
 else{a.msg=note('Ý vừa chọn đi với <strong>'+esc(w[j][0])+'</strong>. '+esc(w[j][3]||'')+' '+esc(w[i][0])+' khớp với '+esc(w[i][1])+'. Hãy ghép lại.','warm','repeat')}
 active();save();paint('match-'+k,matchHtml(k));sync()
});
on('pairReset',k=>{const a=view.matches[k];a.selected=-1;a.msg='';S.pairs[k]=[];a.list=disarrange(a.words.length,'M'+k+String(S.prefs['pair.'+k]=(S.prefs['pair.'+k]||0)+1));save();paint('match-'+k,matchHtml(k));sync()});

const stamp=s=>{s=Math.max(0,Math.trunc(s));return pad(Math.floor(s/60))+':'+pad(s%60)};
function countText(t,lg=l){
 t=t.trim();
 const symbols=Array.from(t.replace(/\s/g,'')).length, words=(t.match(/[\p{L}\p{M}\p{N}]+(?:[.’'\-][\p{L}\p{M}\p{N}]+)*/gu)||[]).length;
 return (lg==='zh'?fmt((t.match(/\p{Script=Han}/gu)||[]).length)+' chữ Hán · ':lg==='ja'?'':fmt(words)+' từ · ')+fmt(symbols)+' ký tự'
}
function draft(k,title='Bài làm của bạn',placeholder='Viết vào đây…',rows=5,lang=l){
 const text=S.draft[k]||'';
 return `<div class="draft"><div class="between mb8"><label class="field flat" for="draft-${k}">${esc(title)}</label><span id="wc-${k}" class="small quiet">${countText(text,lang)}</span></div>
 <textarea id="draft-${k}" data-note="${k}" data-lg="${lang}" lang="${CODE[lang]||'vi'}" spellcheck="false" maxlength="20000" rows="${rows}" placeholder="${esc(placeholder)}">${esc(text)}</textarea>
 <div class="between mt8"><small class="quiet" id="saved-${k}">${persistent?'Tự lưu trên trình duyệt này':'Chỉ lưu trong phiên'}</small>${btn(ic('download','sm')+'Tải bản nháp','draftDownload',k,'textbtn')}</div></div>`
}
document.addEventListener('input',e=>{
 const k=e.target.dataset.note;if(!k)return;
 const t=e.target.value;if(t)S.draft[k]=t;else delete S.draft[k];
 paint('wc-'+k,countText(t,e.target.dataset.lg));
 active();save(true);sync()
});
on('draftDownload',k=>{if(!S.draft[k]?.trim()){ping('Hãy viết vào ô trước khi tải.');return}download('Bai-lam-'+k+'.txt','\ufeff'+pageTitle+'\n\n'+S.draft[k],'text/plain;charset=utf-8')});
function checklist(k,items){
 return `<div class="checks">${join(items.map((t,i)=>`<label class="check"><input type="checkbox" data-check="${k+'.c'+i}" ${S.checks[k+'.c'+i]?'checked':''}><span>${esc(t)}</span></label>`))}</div>`
}
document.addEventListener('change',e=>{let k=e.target.dataset.check;if(!k)return;if(e.target.checked)S.checks[k]=true;else delete S.checks[k];active();save();sync()});
function timer(k,minutes=0){
 return `<div class="stopwatch row gap8"><label for="mt-${k}" class="sr-only">Số phút, 0 để bấm giờ tiến</label><select id="mt-${k}" aria-label="Thời lượng tự luyện">${option([...new Set([0,1,2,3,4,5,10,15,20,25,30,35,40,45,50,60,75,90,120,180,210,minutes])].sort((a,b)=>a-b).map(t=>[t,!t?'Đếm lên':Number.isInteger(t)?t+' phút':Math.round(t*60)+' giây']),minutes)}</select><strong class="inline" id="ts-${k}">${ic('clock','sm')}${stamp(Math.round(minutes*60))}</strong>${btn('Bắt đầu','startTimer',k,'btn tiny','id="bt-'+k+'"')}${ibtn('repeat','Đặt lại thời gian','restartTimer',k)}</div>`
}
let clockId=null;
function watch(k){
 const a=view.clock;if(!a||a.key!==k)return;
 const dt=(a.since?Date.now()-a.since:0)+a.spent,sec=Math.floor(dt/1000);
 const remain=a.cap?a.cap-sec:sec;
 if(a.cap&&remain<=0){
  clearInterval(clockId);a.since=0;a.spent=a.cap*1000;
  paint('ts-'+k,'Hết giờ');paint('bt-'+k,'Làm lượt mới');
  ping('Đã hết thời gian tự đặt. Bài làm vẫn được giữ lại.');return
 }
 paint('ts-'+k,ic('clock','sm')+stamp(remain))
}
on('startTimer',k=>{
 let a=view.clock;
 if(a&&a.key!==k&&a.since){ping('Hãy tạm dừng đồng hồ khác trên trang trước.');return}
 if(!a||a.key!==k||a.cap&&a.spent>=a.cap*1000)a=view.clock={key:k,spent:0,since:0,cap:Math.round(+$('mt-'+k).value*60)};
 clearInterval(clockId);
 if(a.since){a.spent+=Date.now()-a.since;a.since=0;paint('bt-'+k,'Tiếp tục')}
 else{a.since=Date.now();paint('bt-'+k,'Tạm dừng');clockId=setInterval(()=>watch(k),300)}
 watch(k)
});
function clearWatch(k){
 if(view.clock?.key===k){clearInterval(clockId);view.clock=null}
 paint('bt-'+k,'Bắt đầu');paint('ts-'+k,ic('clock','sm')+stamp(Math.round(+$('mt-'+k).value*60)))
}
on('restartTimer',clearWatch);
document.addEventListener('change',e=>{if(e.target.id?.startsWith('mt-'))clearWatch(e.target.id.slice(3))});

/* Only learner-initiated local recording. No network uploads. */
let liveMic=null,micClock=0,voiceTake=0,recordings=new Map();
function recPanel(k){
 return `<section class="recorder inset mt"><h4 class="inline">${ic('mic')} Tập nói</h4><p class="small quiet">Ghi âm nếu thiết bị hỗ trợ hoặc chọn tệp có sẵn để nghe lại. Âm thanh chỉ ở phiên này. Hãy tải về trước khi đóng hay làm mới trang.</p><div class="actions gap8">${btn('Ghi âm','rec',k,'btn tiny primary',`id="rs-${k}"`)}<label class="btn tiny filebtn">${ic('upload','sm')} Chọn tệp<input type="file" accept="audio/*" class="sr-only" data-selectaudio="${k}"></label><span role="status" class="small quiet" id="recstatus-${k}"></span></div>${block('take-'+k,takeHTML(k))}</section>`
}
function takeHTML(k){
 const r=recordings.get(k);if(!r)return '';
 return `<div class="mt"><audio controls preload="metadata" src="${esc(r.url)}" aria-label="Nghe bài của bạn"></audio><div class="row">${btn(ic('download','sm')+'Lưu bản ghi','saveTake',k,'textbtn')}${btn('Bỏ khỏi phiên','forgetTake',k,'textbtn bad')}</div></div>`
}
function dropTake(k){if(recordings.has(k))URL.revokeObjectURL(recordings.get(k).url);recordings.delete(k)}
function keepTake(k,blob){
 dropTake(k);recordings.set(k,{blob,url:URL.createObjectURL(blob)});active();save();paint('take-'+k,takeHTML(k));sync()
}
function stopMic(){
 voiceTake++;clearInterval(micClock);const t=liveMic;
 if(!t)return;
 if(t.rec.state!=='inactive')t.rec.stop();
 t.stream.getTracks().forEach(a=>a.stop());liveMic=null;
 paint('rs-'+t.k,'Ghi âm');paint('recstatus-'+t.k,'')
}
on('rec',async k=>{
 if(liveMic){stopMic();return}
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){ping('Trình duyệt chưa hỗ trợ ghi âm tại đây. Có thể ghi bằng điện thoại rồi chọn tệp.');return}
 const tick=++voiceTake;let stream;
 paint('recstatus-'+k,'Đang chờ quyền dùng micro…');
 try{
  stream=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
  if(tick!==voiceTake){stream.getTracks().forEach(a=>a.stop());return}
  many('audio').forEach(a=>a.pause());silence();
  const rec=new MediaRecorder(stream),chunks=[],from=Date.now();
  rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
  rec.onstop=()=>{if(chunks.length)keepTake(k,new Blob(chunks,{type:rec.mimeType||'audio/webm'}))};
  rec.onerror=()=>{stopMic();ping('Micro bị ngắt. Bạn có thể chọn tệp để nghe lại.')};
  rec.start(1000);liveMic={rec,k,stream};
  paint('rs-'+k,ic('stop','sm')+'Dừng ghi');paint('recstatus-'+k,'Đang ghi · 00:00');
  micClock=setInterval(()=>{const t=(Date.now()-from)/1000;paint('recstatus-'+k,'Đang ghi · '+stamp(t));if(t>1200){stopMic();ping('Đã dừng ở 20 phút. Hãy tải bản ghi để giữ lại.')}},500)
 }catch(err){if(stream)stream.getTracks().forEach(t=>t.stop());paint('recstatus-'+k,'Không mở được micro. Kiểm tra quyền trên thiết bị hoặc chọn tệp ghi sẵn.')}
});
on('saveTake',k=>{const r=recordings.get(k);if(r){const typ=r.blob.type.split(';')[0].split('/').pop(),ext=({mpeg:'mp3',mp4:'m4a','x-wav':'wav'})[typ]||typ||'webm';download('Bai-noi-'+k+'.'+ext,r.blob)}});
on('forgetTake',k=>{dropTake(k);paint('take-'+k,'');sync()});
document.addEventListener('change',e=>{const k=e.target.dataset.selectaudio;if(!k)return;const f=e.target.files?.[0];if(!f)return;if(!f.type.startsWith('audio/')){ping('Hãy chọn tệp âm thanh.');return}if(liveMic)stopMic();keepTake(k,f);e.target.value=''});
function silence(){if('speechSynthesis'in window)speechSynthesis.cancel()}
function say(text,language=l,rate=.92){
 if(!('speechSynthesis'in window)||!window.SpeechSynthesisUtterance){ping('Thiết bị chưa có tính năng đọc thành tiếng.');return}
 silence();many('audio').forEach(a=>a.pause());let langcode=CODE[language]||language;
 const v=speechSynthesis.getVoices(),target=v.filter(x=>x.lang.toLowerCase().startsWith(langcode.slice(0,2)));
 if(v.length&&!target.length){ping('Thiết bị thiếu giọng phù hợp. Bài nghe có sẵn vẫn phát được.');return}
 const u=new SpeechSynthesisUtterance(text);
 u.lang=langcode;u.rate=rate;
 let pick=target.find(t=>t.localService&&t.lang===langcode)||target.find(t=>t.localService)||target[0];
 if(pick)u.voice=pick;
 u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))ping('Không phát được giọng của máy. Thử nghe bản có sẵn trong bài học.')};speechSynthesis.speak(u)
}
function speakButton(t,lg=l,cl='iconbtn'){return ibtn('sound','Nghe bằng giọng trên thiết bị','say',t,cl,`data-lg="${esc(lg)}"`)}
on('say',(t,b)=>say(t,b.dataset.lg||l));

const trackState=new Map();
function clipSource(id){
 const embed=$('clip-'+id);if(!embed)return 'audio/'+id+'.mp3';
 if(trackState.has(id))return trackState.get(id);
 const binary=atob(embed.textContent.trim()),bytes=new Uint8Array(binary.length);
 for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
 const url=URL.createObjectURL(new Blob([bytes],{type:'audio/mpeg'}));trackState.set(id,url);return url
}
function player(id,opts={}){
 const a=C.audio[id];
 if(!a)return note('Chờ bổ sung bản âm thanh. Bạn có thể đọc lời trong bài.','warm');
 const {steps,voice,duration}=a,hide=opts.examKey&&!S.exam[opts.examKey],demo=opts.demo;
 (view.clips??={})[id]={a,stop:0,index:-1,loop:false,raf:0,locked:hide};
 const lines=join(steps.map(([lo,hi,t],i)=>`<button type="button" class="linetext" data-pos="${i}" ${attrs('playLine',id)}><span>${stamp(lo)} ${ic('play','sm')}</span><span class="fill">${term(t.replaceAll('¶',' '))}</span></button>`));
 const listen=hide?'':`<div class="row gap8 mt8"><span class="small quiet">Phát riêng</span>${join(steps.map(([lo,hi,t],i)=>btn(String(i+1),'playLine',id,'linebtn',`title="Câu ${i+1} · ${stamp(lo)}" data-pos="${i}"`)))}${btn(ic('repeat','sm')+'Lặp câu','loopLine',id,'btn tiny',`aria-pressed="false" id="loop-${id}"`)}</div>`;
 const guide=opts.guide?`<div class="guide">${opts.auto?`<strong>Phiên âm tự động</strong><p class="small">Đối chiếu tên riêng và từ có nhiều cách đọc với từ điển.</p>`:""}${para(opts.guide)}</div>`:'';
 const text=hide?'':foldBox(demo?'Lời nói mẫu':'Bản chép lời theo câu',`<div class="lines">${lines}</div>${guide}`,!!demo);
 return `<div class="audiobox" id="box-${id}"><div class="inset"><div class="between"><strong class="inline">${ic('head')} ${stamp(duration)} · Giọng tổng hợp</strong><label class="inline small">Tốc độ <select aria-label="Tốc độ phát" class="speed" data-rate="${id}">${option([.65,.75,.85,1,1.1,1.25,1.5].map(v=>[v,v+'×']),S.prefs['rate.'+l]||1)}</select></label></div>
 <audio controls preload="metadata" data-clip="${id}" id="audio-${id}" aria-label="Bản nghe ${id}"></audio>
 <div class="row gap8">${btn(ic('play','sm')+'Nghe từ đầu','playFull',id,'btn tiny primary')}${btn('Lùi 5 giây','back5',id,'btn tiny')}<span class="small quiet" id="status-${id}" role="status"></span></div>
 ${listen}</div>${!opts.examples&&!demo&&!hide?dictation(id):''}${opts.examples?'':text}</div>`
}
function dictation(id){
 const a=C.audio[id];
 return foldBox('Chép chính tả',`<p class="small quiet">Chọn một câu, nghe và gõ lại. Hệ thống bỏ qua dấu câu, chữ hoa, khoảng trắng và giữ các dấu trong từ.</p>
 <div class="row gap8"><select id="which-${id}" aria-label="Chọn câu nghe chép" data-sentence="${id}">${option(a.steps.map((v,i)=>[i,'Câu '+(i+1)]),0)}</select>${btn(ic('play','sm')+'Nghe câu','dictPlay',id,'btn')}</div>
 <textarea class="mt8" lang="${CODE[l]}" spellcheck="false" rows="2" aria-label="Câu vừa nghe" placeholder="Gõ lại câu vừa nghe…" id="dict-${id}"></textarea><div class="row mt8">${btn('So với lời gốc','dictCheck',id,'btn primary')}${btn('Câu tiếp theo','dictNext',id,'textbtn')}</div><div id="diff-${id}" class="mt8" aria-live="polite"></div>`)
}
function tokens(t){
 t=t.normalize('NFC').toLowerCase().replaceAll('’',"'");
 return l==='zh'||l==='ja'?Array.from(t.replace(/[^\p{L}\p{M}\p{N}]/gu,'')):t.match(/[\p{L}\p{M}\p{N}]+(?:[-'’][\p{L}\p{M}\p{N}]+)*/gu)||[]
}
function dictResult(text,target){
 const a=tokens(text).slice(0,600),b=tokens(target),m=a.length,n=b.length;
 if(!n||!m)return note('Hãy thử gõ lại lời nghe trước.','warm');
 const grid=Array.from({length:m+1},()=>new Uint16Array(n+1));
 for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)grid[i][j]=a[i-1]===b[j-1]?grid[i-1][j-1]+1:Math.max(grid[i-1][j],grid[i][j-1]);
 let i=m,j=n,out=[];
 while(i||j){if(i&&j&&a[i-1]===b[j-1]){out.push(esc(b[--j]));i--}else if(i&&(!j||grid[i-1][j]>=grid[i][j-1])){out.push('<del>'+esc(a[--i])+'</del>')}else out.push('<ins>'+esc(b[--j])+'</ins>')}
 const ok=grid[m][n]===n&&m===n;
 return `<div class="inset"><strong class="${ok?'good':'bad'}">${ok?'Khớp từng từ trong câu':'Khớp theo thứ tự '+grid[m][n]+'/'+n}</strong>${ok?'':`<p class="small">Chữ gạch ngang là phần thừa. Chữ gạch chân là phần cần thêm.</p><div class="diff" lang="${CODE[l]}">${out.reverse().join(['zh','ja'].includes(l)?'':' ')}</div>`}<p class="mt8"><strong>Lời gốc</strong></p>${term(target)}</div>`
}

on('dictPlay',k=>playLine(k,+$('which-'+k).value));
on('dictCheck',k=>{const a=$('dict-'+k).value,b=C.audio[k].steps[+$('which-'+k).value][2];paint('diff-'+k,dictResult(a,b));active();save()});
on('dictNext',k=>{let n=$('which-'+k);n.value=(+n.value+1)%n.options.length;n.dispatchEvent(new Event('change',{bubbles:true}))});
function startPlayer(k){
 const a=$('audio-'+k);
 if(!a)return;
 silence();
 a.play().catch(e=>{if(e.name!=='AbortError')paint('status-'+k,'Không phát được tệp. Hãy mở bản tải về bằng trình duyệt hỗ trợ MP3.')})
}
function playLine(k,n){
 const a=$('audio-'+k),r=view.clips[k],u=r.a.steps[n];if(!u||!a)return;
 a.pause();r.index=n;r.stop=u[1]+.045;a.currentTime=Math.max(0,u[0]-.05);startPlayer(k)
}
function markFrame(k){
 const a=$('audio-'+k),r=view.clips?.[k];if(!a||!r)return;
 const t=a.currentTime;
 if(r.stop&&t>=r.stop){
  if(r.loop&&r.index>=0){a.currentTime=Math.max(0,r.a.steps[r.index][0]-.05)}
  else{a.pause();r.stop=0;return}
 }
 const pos=r.a.steps.findIndex(([lo,hi])=>lo-.065<=t&&t<=hi+.065);
 if(!r.locked&&r.shown!==pos){
  r.shown=pos;
  many('[data-pos]',$('box-'+k)).forEach(b=>b.classList.toggle('speaking',Number(b.dataset.pos)===pos));
  paint('status-'+k,pos===-1?'':'Câu '+(pos+1)+'/'+r.a.steps.length)
 }
 if(!a.paused)r.raf=requestAnimationFrame(()=>markFrame(k))
}
on('playLine',(k,b)=>playLine(k,Number(b.dataset.pos)));
on('playFull',k=>{const a=$('audio-'+k),r=view.clips[k];r.index=-1;r.stop=0;r.loop=false;$('loop-'+k)?.setAttribute('aria-pressed','false');a.currentTime=0;startPlayer(k)});
on('back5',k=>{const a=$('audio-'+k),r=view.clips[k];r.index=-1;r.stop=0;r.loop=false;$('loop-'+k)?.setAttribute('aria-pressed','false');a.currentTime=Math.max(0,a.currentTime-5);startPlayer(k)});
on('loopLine',(k,b)=>{const r=view.clips[k];r.loop=!r.loop;b.setAttribute('aria-pressed',String(r.loop));if(r.loop)playLine(k,r.shown>=0?r.shown:Math.max(0,r.index))});
document.addEventListener('change',e=>{
 if(e.target.dataset.rate){const k=e.target.dataset.rate;S.prefs['rate.'+l]=Number(e.target.value);$('audio-'+k).playbackRate=Number(e.target.value);save()}
 if(e.target.dataset.sentence){const k=e.target.dataset.sentence;$('dict-'+k).value='';paint('diff-'+k,'');playLine(k,Number(e.target.value))}
});
function bindMedia(){
 many('audio[data-clip]').forEach(a=>{
  const k=a.dataset.clip,r=view.clips[k];
  a.addEventListener('play',()=>{cancelAnimationFrame(r.raf);markFrame(k)});
  a.addEventListener('seeking',()=>{if(r.stop&&r.index>=0&&(a.currentTime<r.a.steps[r.index][0]-.14||a.currentTime>r.stop+.14)){r.index=-1;r.stop=0;r.loop=false;$('loop-'+k)?.setAttribute('aria-pressed','false')}});
  a.addEventListener('pause',()=>cancelAnimationFrame(r.raf));
  a.addEventListener('error',()=>paint('status-'+k,'Tệp âm thanh chưa tải được. Kiểm tra thư mục audio hoặc dùng bản HTML gộp.'));
  a.src=clipSource(k);a.defaultPlaybackRate=+S.prefs['rate.'+l]||1;a.playbackRate=a.defaultPlaybackRate;
 })
}
document.addEventListener('play',e=>{if(e.target.tagName==='AUDIO'){many('audio').filter(a=>a!==e.target).forEach(a=>a.pause());silence()}},true);
function leaveMedia(){
 clearInterval(clockId);stopMic();silence();
 Object.values(view.clips||{}).forEach(a=>cancelAnimationFrame(a.raf));
 many('audio').forEach(a=>a.pause());
 trackState.forEach(r=>URL.revokeObjectURL(r));trackState.clear()
}


/* Course units, linked models and guided daily activities. */
function guide(t,auto=false){
 if(!t)return '';
 return foldBox((l==='zh'?'Pinyin':'Cách đọc')+(auto?' · tự động':''),`<div class="quiet" lang="${l==='zh'?'zh-Latn':'ja'}">${para(t)}</div>${auto?'<p class="small quiet mt8">Phiên âm máy để tra nhanh. Đối chiếu từ nhiều cách đọc và tên riêng với từ điển.</p>':''}`)
}
function writingPrompt(t){
 const a=t.split('¶');
 if((a[1]?.startsWith('Age — ')||a[1]?.startsWith('Year — '))&&a.length>=5){
  return para(a[0])+`<div class="tablebox"><table class="sourceTable" lang="en"><caption>${a[1].startsWith('Age')?'Preferred way of learning a practical skill, 2025':'Main means of travel to school'}</caption><thead><tr>${join(a[1].split(' — ').map(x=>`<th scope="col">${esc(x)}</th>`))}</tr></thead><tbody>${join(a.slice(2).map(x=>`<tr>${join(x.split(' — ').map((v,i)=>i?`<td>${esc(v)}</td>`:`<th scope="row">${esc(v)}</th>`))}</tr>`))}</tbody></table></div>`
 }
 if(a[1]?.startsWith('1,000 bottles returned')){
  const cell=(t,cls='')=>`<div class="flowcell ${cls}">${t}</div>`,down=`<span class="flowarrow" aria-hidden="true">↓</span>`;
  return para(a[0])+`<div class="process" lang="en">${cell('1,000 bottles returned by shops')+down+cell('Damage inspection','branch')}
   <div class="fork"><div>${down+cell('40 damaged')+down+cell('Crushing')+down+cell('Glass to another plant','end')}</div>
   <div>${down+cell('960 intact')+down+cell('Washing')+down+cell('Cleanliness check','branch')}
   <div class="fork"><div>${down+cell('900 clean')}</div><div>${down+cell('60 still dirty')+down+cell('Second wash')+down+cell('All 60 pass the repeat check')}</div></div>
   <div class="merge">↘<span></span>↙</div>${cell('Filling line')+down+cell('Filling → sealing')+down+cell('Packing in crates of 24')+down+cell('Delivery to shops','end')}</div></div></div>${foldBox('Mô tả sơ đồ bằng chữ',native(a.slice(1).join('¶'),'en'))}`
 }
 if(a[1]?.startsWith('2005, north row')&&a[3]?.startsWith('2025, north row')){
  const drawing=(year,rows)=>{
   const cells=rows.flatMap(t=>t.split(' — ').slice(1).map(x=>x.replace(/\.$/,'')));
   return `<figure class="dock"><figcaption>${year}<span>↑ N</span></figcaption><div class="dockgrid">${join(cells.map((z,i)=>`<div class="plot ${i%3===2?'rightplot':z==='Courtyard'?'keepplot':year===2025?'newplot':''}">${esc(z)}</div>`))}</div><div class="gate">▲ Main gate</div></figure>`
  };
  return para(a[0])+`<div lang="en" class="dockplans">${drawing(2005,a.slice(1,3))}${drawing(2025,a.slice(3,5))}</div>`+foldBox('Mô tả sơ đồ bằng chữ',native(a.slice(1).join('¶'),'en'))
 }
 return para(t)
}
function durationForLesson(u,p){
 if(p==='S'){
  const t=u.speak[0];
  if(l==='en'&&[13,18].includes(u.n))return 0;
  const m=t.match(/(\d+)(?:[–-](\d+))?\s*(giây|phút)/u);
  return m?(Number(m[2]||m[1])/(m[3]==='giây'?60:1)):0
 }
 return {
  en:[10,10,10,15,15,15,15,15,20,20,40,40,20,40,20,25,20,40],
  zh:[5,5,10,10,10,10,15,15,20,20,20,25,25,25,25,30,30,40],
  ja:[5,5,10,10,15,15,20,20,20,20,25,25,30,30,25,25,25,30],
  fr:[15,15,20,20,30,30,45,45,60,60,75,75,60,60,210,210,45,45],
  de:[10,10,15,15,20,20,30,30,35,35,40,40,45,45,50,50,45,60]
 }[l][u.n-1]
}

function produce(k,skill,arr,opt={}){
 let [prompt,model,analysis,...checks]=arr,isW=skill==='W',locked=opt.examKey&&!S.exam[opt.examKey],mini=opt.mini;
 const time=opt.time??(isW?(l==='en'&&prompt.includes('Task 2')?40:mini?5:20):2);
 let heading=isW?'Bài viết của bạn':'Lượt nói của bạn';
 const desc=isW?'Viết câu trả lời trước khi mở mẫu…':'Ghi những ý chính hoặc tự chép lại phần nói của bạn…';
 const sample=opt.audio&&C.audio[opt.audio]?player(opt.audio,{demo:true}):native(model||'');
 let body=`<div class="between mb"><h3>${opt.title||heading}</h3>${!opt.examKey?timer(k,time):''}</div><div class="prompt">${writingPrompt(prompt)}</div>
 ${isW?'':recPanel(k)}<div class="mt">${draft(k,isW?'Bản nháp':'Ghi chú nói',desc,isW?(mini?4:9):4)}</div>`;
 if(!locked){
  if(checks.length)body+=`<div class="inset mt"><h4>Tự kiểm sau khi làm</h4>${checklist(k,checks)}</div>`;
  if(model)body+=`<div class="mt">${foldBox(opt.sampleTitle||(isW?'Xem bài mẫu và phân tích':'Mở mẫu nói và phân tích'),`${sample}${analysis?`<div class="rule"></div><h4>Vì sao cách làm này phù hợp?</h4>${para(analysis)}`:''}`,false)}</div>`
 }
 if(!opt.examKey&&!mini)body+=`<div class="mt">${foldBox(isW?'Viết lại sau khi sửa':'Thử lại với ví dụ khác',draft(k+'.r',isW?'Bản sửa':'Điểm cần sửa và lượt nói mới','Thay đổi ít nhất một chỗ và ghi rõ lý do…',isW?7:3))}</div>`;
 return body
}
function noteBox(k,title='Ghi chú của tôi'){return foldBox(ic('pen','sm')+'<span class="fill">'+esc(title)+'</span>',draft(k+'.note','Ghi lại một chỗ khó','Cụm cần nhớ, lỗi dễ lặp và cách sửa…',3,'vi'),!!S.draft[k+'.note'])}
function wordKey(n,i,g=l){return g+'.u'+n+'.v'+i}
function wordSave(k){return ibtn('pin',S.words[k]?'Bỏ khỏi sổ từ':'Ghim để ôn','saveWord',k,'iconbtn'+(S.words[k]?' on':''),'aria-pressed="'+!!S.words[k]+'"')}
on('saveWord',(k,b)=>{
 if(S.words[k]){delete S.words[k];ping('Đã bỏ ghim.')}
 else{S.words[k]=[dueDate(1),0];active();ping('Đã ghim vào Sổ từ.')}
 save();many('[data-do="saveWord"]').filter(a=>a.dataset.k===k).forEach(a=>a.outerHTML=wordSave(k))
});

function vocabLesson(u,k){
 const audio=l+'-'+pad(u.n)+'-v',has=!!C.audio[audio];
 return `<div class="panel"><div class="between"><h3>Sáu cụm trong ngữ cảnh</h3>${to(l+'/tu','Sổ từ '+ic('arrow','sm'),'textbtn')}</div>
 <p class="small quiet mt8">Đọc ví dụ, đoán nghĩa rồi lật từng mục để kiểm tra. Ghim cụm chưa chắc để ôn cách quãng.</p>
 ${has?player(audio,{examples:true}):''}
 <div class="grid vocabgrid mt">${join(u.vocab.map(([t,g,eg,note],i)=>`<div class="inset">
 <div class="vcenter"><strong class="vhead fill">${term(t)}</strong>${wordSave(wordKey(u.n,i))}</div>
 <div class="example mt8">${term(eg)}</div>
 ${has?btn(ic('sound','sm')+'Nghe câu '+(i+1),'playLine',audio,'textbtn mt8','data-pos="'+i+'"'):speakButton(eg,l,'textbtn')}
 ${foldBox('Nghĩa và cách dùng',`<strong>${esc(g)}</strong><p class="small quiet mt8">${esc(note)}</p>`,false,'plain')}</div>`))}</div></div><div class="panel">${pairGame(k+'.vocab',u.vocab)}</div>`
}
function lessonNav(u,p){
 const g=unitScore(l,u.n);return `<div class="between"><strong>Bài ${pad(u.n)}</strong><span class="quiet small">${g}/7 mục</span></div>${bar(g,7)}
 <nav aria-label="Kỹ năng trong bài" class="steplist">${join(PARTS.map((k,i)=>to(sched(l,u.n,k),`${ic(SYMS[k])}<span class="fill">${k==='G'?'Ghép ý':SK[k]}</span>${earned(l,u.n,k)?ic('check','sm'):''}`,'step'+(p===k?' on':''),p===k?'aria-current="step"':'')))}</nav>`
}
function lessonTasks(u,p){
 const base=UID(l,u.n),key=base+'.'+p;
 const req=[];
 if(p==='T')req.push([true,'Đọc mục tiêu và các điểm cần nhớ.']);
 const qs=u.questions.map((q,i)=>q[0]===p?base+'.q'+i:null).filter(Boolean);
 if(qs.length)req.push([qs.every(a=>answer(a)!=null),'Làm đủ '+qs.length+' câu hỏi.']);
 if(p==='V')req.push([S.pairs[base+'.vocab']?.length===6,'Ghép sáu cụm từ.']);
 if(p==='G')req.push([!!S.done[base+'.order'],'Xếp và kiểm tra thứ tự.']);
 if(u.links?.[p]?.length)req.push([S.pairs[key+'.pair']?.length===u.links[p].length,'Ghép ý với trích đoạn.']);
 if(p==='W'||p==='S'){
  const keys=(p==='W'?u.write:u.speak).slice(3);
  req.push([keys.every((t,i)=>S.checks[key+'.c'+i]),'Tự kiểm '+keys.length+' tiêu chí.'])
 }
 return req
}
function lessonEnd(u,p){
 const id=UID(l,u.n)+'.'+p,ix=PARTS.indexOf(p),done=S.done[id],req=lessonTasks(u,p),ready=req.every(r=>r[0]),next=ix+1<PARTS.length?PARTS[ix+1]:'';
 const target=next?sched(l,u.n,next):u.n<18?sched(l,u.n+1,'T'):l+'/chuyen';
 const prev=ix>0?sched(l,u.n,PARTS[ix-1]):u.n>1?sched(l,u.n-1,'S'):l;
 const label=next?SK[next]:u.n<18?'Bài '+pad(u.n+1):'Đến chuyên đề';
 return `<div class="endbox"><div class="between"><strong>${done?'Bạn đã hoàn thành mục này':'Kết thúc phần '+SK[p].toLowerCase()}</strong>${done?tag('Đã xong'):''}</div>
 ${p!=='T'&&!done?`<div class="row gap8 mt8">${join(req.map(([ok,t])=>`<span class="inline small ${ok?'good':'quiet'}">${ic(ok?'check':'task','sm')}${esc(t)}</span>`))}</div>`:''}
 <div class="actions mt">${btn(ic(done?'repeat':'check','sm')+(done?'Bỏ đánh dấu':ready?(p==='T'?'Đã đọc bài':'Đánh dấu hoàn thành'):'Tự đánh dấu đã học'),'finish',id,done?'btn tiny':'btn primary')}${to(target,esc(label)+' '+ic('arrow','sm'),done?'btn primary':'btn')}</div></div>
 <div class="between mt">${to(prev,ic('back','sm')+' Mục trước','textbtn')}${to(l+'/tu/ghep/'+u.n,'Ôn từ bài '+pad(u.n)+' '+ic('arrow','sm'),'textbtn')}</div>`
}
on('finish',k=>{
 if(S.done[k])delete S.done[k];else{S.done[k]=true;active();ping('Đã ghi vào tiến độ.')}
 save();sync()
});

function lesson(){
 const u=unit(x);if(!u)return notFound();
 const p=PARTS.includes(y)?y:'T',base=UID(l,u.n),key=base+'.'+p,ct=stage(u.chapter),i=u.n;
 pageTitle='Bài '+pad(i)+' · '+u.title;remember(sched(l,i,p),pageTitle+' · '+SK[p]);
 let intro='',tail='',interactive='',prefix='';
 const refs=`<div class="stack gap8">${cardsFor(u.refs)}</div>`;
 if(p==='T'){
  intro=`<article class="panel textbook"><div class="cap mb8">Học trước khi luyện</div>${join(u.teach.map(([h,s],j)=>`<section class="concept"><h3>${j+1}. ${esc(h)}</h3>${para(s)}</section>`))}</article>`;
  tail=`<section class="panel"><h3>Đọc và xem thêm</h3><p class="quiet small">Ba nguồn đã chọn cho bài này. Cần Internet để mở trang ngoài.</p>${refs}</section>`
 }
 if(p==='V')intro=vocabLesson(u,base);
 if(p==='R'){
  intro=`<article class="panel textbook"><div class="cap mb8">Văn bản đọc</div><h2>${esc(u.reading[0])}</h2>${native(u.reading[1])}${u.guide?.[0]?`<div class="mt">${guide(u.guide[0],u.autoGuide)}</div>`:''}<div class="mt">${foldBox('Trích câu làm bằng chứng',draft(key+'.cite','Bằng chứng cho lựa chọn của bạn','Ghi cụm hoặc câu trong bài đã giúp bạn quyết định…',3))}</div></article>`
 }
 if(p==='L'){
  intro=`<article class="panel textbook"><div class="cap mb8">Nghe hiểu</div><h2>${esc(u.listening[0])}</h2><p class="small quiet">Lượt đầu nghe trọn đoạn. Ghi ý chính, dự đoán đáp án rồi nghe lại chỗ chưa chắc. Chỉ mở bản chép sau khi làm.</p>${player(l+'-'+pad(i)+'-l',{guide:u.guide?.[1],auto:u.autoGuide})}<div class="mt">${draft(key+'.key','Ý chính và từ khóa','Viết nhanh người, sự việc, chi tiết hoặc mốc thời gian…',3)}</div></article>`
 }
 if(p==='G'){
  intro=`<div class="panel">${orderGame(base+'.order',u.order,{title:'Xếp bốn mảnh thành lời nói hoặc đoạn văn'})}</div>`;
  tail=`<div class="panel">${draft(key+'.new','Thử viết lại cho chính bạn','Giữ quan hệ giữa bốn ý. Thay một chi tiết, một ví dụ hoặc cách nối…',4)}</div>`
 }
 if(p==='S'||p==='W'){
  const arr=p==='W'?u.write:u.speak;
  prefix=note(p==='W'?'Đọc nhiệm vụ viết, tự lập dàn ý rồi chọn cách diễn đạt. Sau khi tự viết, đối chiếu bài mẫu và giữ lại bản sửa.':'Trả lời bằng lời của bạn trước khi nghe mẫu. Nếu đã ghi âm, hãy nghe lại một lượt chỉ để phát hiện chỗ ngập ngừng, lặp ý hoặc phát âm chưa rõ.','','target');
  intro=`<div class="panel">${produce(key,p,arr,{audio:p==='S'?l+'-'+pad(i)+'-s':null,time:durationForLesson(u,p)})}</div>`
 }
 if(p!=='T')interactive=`<div class="panel testblock"><h3>Kiểm tra nhanh</h3>${qgroup(u.questions,base,p)}</div>`;
 if(u.links?.[p]?.length){
 const heading={R:'Ghép chi tiết với ý đọc được',L:'Ghép lời nghe với ý nghĩa',W:'Ghép câu viết với vai trò',S:'Ghép lời đáp với mục đích'}[p];
 tail+=`<div class="panel">${pairGame(key+'.pair',u.links[p],heading)}</div>`
 }
 const task=`<div class="stack">${prefix}${intro}${interactive}${tail}${noteBox(key)}${p!=='T'?foldBox('Ba nguồn của bài',refs):''}${block('endbox',lessonEnd(u,p))}</div>`;
 view.sync=()=>{paint('endbox',lessonEnd(u,p));paint('lessonNav',lessonNav(u,p))};
 return `${crumb([['','Chương '+u.chapter+' · '+capstage(ct)],['','Bài '+pad(i)]])}
 <div class="lessonhead"><h1>${esc(u.title)}</h1><p class="quiet">${esc(u.objective)}</p></div>
 <div class="lessonlayout"><aside>${block('lessonNav',lessonNav(u,p),'panel compact stepnav')}</aside><section class="lessonmain"><div class="between mb"><h2>${SK[p]}</h2>${to(l+'/luyen/'+(p==='T'?'R':p),'Xem chuỗi kỹ năng '+ic('arrow','sm'),'textbtn')}</div>${task}</section></div>`
}
function notFound(){return `<div class="panel"><h2>Chưa tìm thấy bài</h2>${to(l,'Quay lại môn học','btn primary')}</div>`}

function finishPractice(k,n,r,max){
 const d=!!S.done[k];
 return `<div class="between endbox">${n>1?to(l+'/'+r+'/'+(n-1),ic('back','sm')+'Trước','textbtn'):to(l+'/'+r,'Danh sách','textbtn')}${btn(ic(d?'repeat':'check','sm')+(d?'Đã học · Bỏ dấu':'Đánh dấu đã học'),'finish',k,d?'btn':'btn primary')}${n<max?to(l+'/'+r+'/'+(n+1),'Tiếp theo '+ic('arrow','sm'),'btn'):to(l+'/'+r,'Về danh sách','btn')}</div>`
}


/* Reading seminars and chapter reviews */
function deepPage(){
 const n=+x,a=C.advanced[n-1];pageTitle='Chuyên sâu';
 if(x==='du-an')return workshop();
 if(!a){
  return `<h1>Đọc sâu và phản biện</h1><p class="quiet maxtext">Tám chuyên đề nâng cao cùng tình huống ở năm tiếng. Phân biệt bằng chứng và kết luận, chọn từ nối, sắp xếp lập luận rồi tự viết và nói. Các số liệu được tạo cho bài tập.</p>
  <div class="grid">${join(C.advanced.map((d,i)=>rowLink(l+'/chuyen/'+(i+1),d.title,d.theme+' · 7 câu và 1 đoạn ghép ý',pad(i+1),ic(S.done[AID(l,i+1)]?'check':'chev'))))}</div>
  ${label('Dự án độc lập')}${rowLink(l+'/chuyen/du-an',C.lab.name,C.lab.band+' · Kết hợp năm nguồn, trình bày quan điểm và tự bảo vệ trước câu hỏi phụ.','pen')}`
 }
 const k=AID(l,n),o=a.order;
 pageTitle=a.title;remember(l+'/chuyen/'+n,'Chuyên đề '+n+' · '+a.title);
 const questions=join(a.questions.map((q,i)=>{
  const v=[i<4?'V':i===4?'R':i===5?'G':'W',q.prompt,...q.choices,...q.why];
  return quiz(k+'.q'+i,v,i+1,{right:q.correct,title:q.kind})
 }));
 view.sync=()=>paint('deepEnd',finishPractice(k,n,'chuyen',8));
 let cross=langs.length===1?'':`<div class="row gap6 mb"><span class="small quiet">Đổi ngôn ngữ</span>${join(langs.map(g=>to(g+'/chuyen/'+n,NAME[g],'pill'+(g===l?' on':''))))}</div>`;
 return `${crumb([['chuyen','Chuyên sâu'],['',a.theme]])}<h1>${esc(a.title)}</h1>${cross}
 <div class="practicewrap stack"><article class="panel"><div class="between mb"><h3>Đọc và tìm quan hệ tại dấu ◆</h3>${speakButton(a.stem.replace('◆','…'))}</div>${native(a.stem)}
 <div class="mt">${foldBox('Xem văn bản đầy đủ sau khi chọn từ nối',native(a.passage))}</div></article>
 <section class="panel testblock"><h3>Từ chi tiết đến kết luận</h3>${questions}</section>
 <section class="panel">${orderGame(k+'.order',[...o.parts,o.why],{roles:o.roles})}</section>
 <section class="panel">${pairGame(k+'.vocab',a.gloss)}</section>
 <section class="panel">${produce(k+'.W','W',[a.writing,o.parts.join(['zh','ja'].includes(l)?'':' '),o.why,'Đã trả lời tất cả các vế của đề.','Có ít nhất một dẫn chứng và một giới hạn của kết luận.','Có từ nối đúng quan hệ, không lạm dụng cụm mẫu.'],{sampleTitle:'Một đoạn lập luận tham khảo từ bài ghép',time:l==='en'?40:25})}</section>
 <section class="panel">${produce(k+'.S','S',[a.speaking,o.opening,'Câu mở này chỉ gợi cách vào đề. Hãy tự nối một lý do, một trường hợp cụ thể rồi trả lời phần còn lại của câu hỏi.','Trả lời trực tiếp trước khi thêm ví dụ.','Tự hỏi “Trong hoàn cảnh nào điều này không còn đúng?” và trả lời.','Nghe lại một lượt để xác định một chỗ cần nói rõ hơn.'],{sampleTitle:'Gợi ý câu mở',time:2})}</section>
 ${noteBox(k)}${block('deepEnd',finishPractice(k,n,'chuyen',8))}
 <section class="panel"><h3>Học liệu cùng chủ đề hoặc kỹ năng</h3><div class="stack gap8">${cardsFor([...new Set([...a.refs,o.yt])])}</div></section></div>`
}
function workshop(){
 const a=C.lab,k=l+'.lab';pageTitle='Dự án · '+a.name;remember(l+'/chuyen/du-an',pageTitle);
 view.sync=()=>paint('labEnd',finishPractice(k,1,'chuyen',1));
 return `${crumb([['chuyen','Chuyên sâu'],['','Dự án cuối']])}<h1>${esc(a.name)}</h1><div class="practicewrap stack">${note(esc(a.quota),'warm','clock')}
 <div class="panel"><h3>1. Thu thập từ và bằng chứng</h3><div class="row gap6 mb">${join(a.keys.map(t=>tag(t)))}</div><p>Chọn một nguồn đọc và một nguồn nghe. Với mỗi nguồn, ghi một chi tiết ủng hộ và một chi tiết làm lập luận của bạn cần thận trọng hơn.</p>${foldBox('Mở năm nguồn',`<div class="stack">${cardsFor(a.refs)}</div>`)}<div class="mt">${draft(k+'.evid','Ghi chú bằng chứng','Viết tên nguồn, mốc thời gian hoặc đoạn, dữ kiện và cách diễn đạt lại…',5)}</div></div>
 <div class="panel">${produce(k+'.W','W',[a.writing,a.model,a.analyse],{title:'2. Viết lập luận',sampleTitle:'Gợi ý một câu nối hai ý'})}</div>
 <div class="panel">${produce(k+'.S','S',[a.speaking],{title:'3. Nói và phản biện'})}</div>
 <div class="panel"><h3>4. Đánh giá chéo</h3><p>${esc(a.criteria)}</p>${draft(k+'.note','Phản hồi và cách sửa','Trích một câu, nhận xét và viết lại bằng cách khác…',4,'vi')}</div>${block('labEnd',finishPractice(k,1,'chuyen',1))}</div>`
}

/* Short, scheduled recall of vocabulary across activities. */
function wordRows(g=l){
 const course=COURSES[g],a=[];
 for(const u of course.lessons)u.vocab.forEach(([t,m,eg,note],i)=>a.push({k:wordKey(u.n,i,g),t,m,eg,note,src:'Bài '+pad(u.n),route:sched(g,u.n,'V'),group:'bai',chapter:u.chapter,vid:g+'-'+pad(u.n)+'-v',idx:i}));
 for(const [n,d]of course.advanced.entries())d.gloss.forEach(([t,m],i)=>a.push({k:AID(g,n+1)+'.v'+i,t,m,eg:d.passage,note:'',src:'Chuyên đề '+(n+1),route:g+'/chuyen/'+(n+1),group:'chuyen',chapter:9}));
 return a
}
function highlight(t,v){
 let index=t.toLowerCase().indexOf(v.toLowerCase());
 if(index<0)return esc(t);
 return esc(t.slice(0,index))+'<mark>'+esc(t.slice(index,index+v.length))+'</mark>'+esc(t.slice(index+v.length))
}
function wordCard(a,open=false){
 return `<article class="card wordcard"><div class="vcenter"><div class="fill"><div class="small quiet">${to(a.route,a.src+' '+ic('chev','sm'),'inline')}</div><h3 class="mt8">${term(a.t)}</h3></div>${speakButton(a.t)}${wordSave(a.k)}</div>${foldBox('Nghĩa và ngữ cảnh',`<p><strong>${esc(a.m)}</strong></p><div class="example" lang="${CODE[l]}">${highlight(a.eg,a.t)}</div>${a.note?`<p class="small quiet mt8">${esc(a.note)}</p>`:''}`,open,'plain')}</article>`
}
const wordFilters={};
function wordPage(){
 const words=view.words=wordRows();pageTitle='Sổ từ';
 const pinned=words.filter(v=>S.words[v.k]),due=pinned.filter(v=>S.words[v.k]?.[0]<=dayStamp());
 if(x==='the'||x==='ghep')return training(x,y);
 const f=view.wf=wordFilters[l]??={q:'',group:'',stage:'',page:0,open:false};
 return `<div class="between mb"><h1>${esc(pageTitle)}</h1><div class="row gap8">${tag(pinned.length+' đã ghim')}${tag(due.length+' đến hạn','sun')}</div></div>
 <div class="grid mb"><div class="card"><h3>Ôn thẻ từ</h3><p class="small quiet">Tự nhớ trước khi lật thẻ. Cụm đã ghi nhớ sẽ được hẹn lại sau 1, 3, 7, 14 và 30 ngày.</p><div class="row">${to(l+'/tu/the/'+(due.length?'han':pinned.length?'ghim':'loc'),(due.length?'Ôn đến hạn':pinned.length?'Ôn đã ghim':'Học từ đang lọc')+' '+ic('arrow','sm'),'btn primary')}${pinned.length?to(l+'/tu/the/loc','Thẻ theo bộ lọc','textbtn'):''}</div></div>
 <div class="card"><h3>Ghép và điền cụm</h3><p class="small quiet">Ôn sáu cụm từ ở từng bài chính. Ghép nghĩa, rồi dựa vào nghĩa tiếng Việt và câu mẫu để khôi phục cụm gốc.</p>${to(l+'/tu/ghep/1','Chọn bài để luyện '+ic('arrow','sm'),'btn')}</div></div>
 <div class="panel compact"><div class="row gap8"><input type="search" aria-label="Tra cụm từ" class="fill" data-wordfilter="q" value="${esc(f.q)}" placeholder="Tra cụm từ hoặc nghĩa…"><select aria-label="Chọn nhóm từ" data-wordfilter="group">${option([['bai','Bài chính'],['chuyen','Chuyên sâu'],['ghim','Đã ghim'],['han','Đến hạn']],f.group,'Tất cả nhóm')}</select><select aria-label="Chọn chương" data-wordfilter="stage">${option(C.stages.map((s,i)=>[i+1,'Chương '+(i+1)]),f.stage,'Tất cả chương')}</select><label class="check"><input type="checkbox" data-wordfilter="open" ${f.open?'checked':''}>Mở nghĩa</label></div></div>
 ${block('wordsResult',wordResults())}`
}
function filterWords(a,f){
 const q=fold(f.q);
 return a.filter(w=>(!q||fold([w.t,w.m,w.note].join(' ')).includes(q))&&(!f.stage||w.chapter===+f.stage)&&(!f.group||w.group===f.group||f.group==='ghim'&&S.words[w.k]||f.group==='han'&&S.words[w.k]?.[0]<=dayStamp()))
}
function wordResults(){
 const f=view.wf,list=filterWords(view.words,f),per=12;f.page=Math.max(0,Math.min(f.page,Math.ceil(list.length/per)-1));const nav=pages(list.length,f.page,per,'wordPage');
 return `<div class="between subhead"><h2>${list.length} mục từ</h2>${nav}</div>${list.length?`<div class="grid three reflist">${join(list.slice(f.page*per,(f.page+1)*per).map(a=>wordCard(a,f.open)))}</div><div class="right mt">${nav}</div>`:note('Không tìm thấy mục từ phù hợp. Thử thay đổi bộ lọc.','warm')}`
}
function wSearch(t){
 let k=t.dataset.wordfilter;if(!k||!view.wf)return;view.wf[k]=t.type==='checkbox'?t.checked:t.value;view.wf.page=0;paint('wordsResult',wordResults())
}
on('wordPage',k=>{view.wf.page=+k;paint('wordsResult',wordResults());$('wordsResult').scrollIntoView()});
document.addEventListener('input',e=>{if(e.target.dataset.wordfilter==='q')wSearch(e.target)});
document.addEventListener('change',e=>{if(e.target.dataset.wordfilter!=='q')wSearch(e.target)});
function training(mode,no){
 const a=view.words;
 if(mode==='ghep')return vocabDrill(unit(no)||unit(1));
 let pool=no==='loc'?filterWords(a,wordFilters[l]||{}):a.filter(w=>S.words[w.k]&&(no!=='han'||S.words[w.k][0]<=dayStamp()));
 view.queue=pool.map(w=>w);view.reviewed=0;view.count=pool.length;view.shown=false;
 return `${crumb([['tu','Sổ từ'],['','Ôn thẻ']])}<div class="practicewrap"><div class="between mb"><h1>Ôn thẻ từ</h1>${to(l+'/tu','Đổi nhóm từ','btn')}</div>${block('train',flashCard())}</div>`
}

function flashCard(){
 const a=view.queue[0],d=view.reviewed,total=view.count;
 if(!a)return `<div class="panel center"><h3>${d?'Đã xong '+d+' thẻ':'Không có thẻ trong nhóm này'}</h3>${to(l+'/tu','Về Sổ từ '+ic('arrow'),'btn primary')}</div>`;
 const step=Math.min(S.words[a.k]?.[1]||0,4),num=[1,3,7,14,30][step];
 return `<article class="panel"><div class="between mb">${tag(a.src)}<span class="small quiet">Thẻ ${d+1}/${total}</span></div>${bar(d,total)}
 <div class="flash center"><h2 lang="${CODE[l]}">${esc(a.t)}</h2>${speakButton(a.t)}${view.shown?`<h3 class="mt">${esc(a.m)}</h3><div class="mt tleft inset"><div lang="${CODE[l]}">${highlight(a.eg,a.t)}</div>${a.note?`<p class="small quiet mt8">${esc(a.note)}</p>`:''}</div>`:'<p class="quiet mt">Gọi lại nghĩa và đặt một câu trước khi lật thẻ.</p>'}</div>
 <div class="row center flashactions">${view.shown?btn('Cần ôn lại · ngày mai','rememberWord','0','btn')+btn('Đã nhớ · '+num+' ngày','rememberWord','1','btn primary'):btn(ic('eye','sm')+'Lật thẻ','turnWord','','btn primary')}</div></article><p class="small quiet mt">Sau mỗi đánh giá, thẻ được ghim vào sổ từ và lưu lịch ôn trong trình duyệt này.</p>`
}
on('turnWord',()=>{view.shown=true;paint('train',flashCard())});
on('rememberWord',k=>{
 let a=view.queue.shift();if(!a)return;
 let stage=Math.min(4,S.words[a.k]?.[1]||0);S.words[a.k]=k==='1'?[dueDate([1,3,7,14,30][stage]),Math.min(4,stage+1)]:[dueDate(1),0];
 view.reviewed++;view.shown=false;active();save();paint('train',flashCard())
});
function vocabDrill(u){
 if(!u)return notFound();
 const key=UID(l,u.n)+'.rec',tabs=join(C.lessons.map(v=>to(l+'/tu/ghep/'+v.n,pad(v.n),'pill'+(u.n===v.n?' on':''))));
 remember(l+'/tu/ghep/'+u.n,'Ôn cụm · '+u.title);pageTitle='Ôn cụm · '+u.title;
 const qs=u.vocab.map(([t,m,eg,note],i)=>{
  const ix=eg.toLowerCase().indexOf(t.toLowerCase()),s=ix<0?'':eg.slice(0,ix)+' […] '+eg.slice(ix+t.length);
  const others=perm(6,key+i).filter(n=>n!==i).slice(0,3).map(n=>u.vocab[n]);
  return ['V',s?'Cụm nào trong bài mang nghĩa “'+m+'”? '+s:'Chọn mục từ trong bài có nghĩa “'+m+'”.',t,...others.map(a=>a[0]),eg+' '+note,...others.map(([v,g,x,h])=>'“'+v+'” có nghĩa là '+g+'. '+h)]
 });
 return `${crumb([['tu','Sổ từ'],['','Luyện theo bài']])}<div class="practicewrap stack"><h1>Ôn cụm theo bài</h1><div class="row gap6">${tabs}</div><h2>${esc(u.title)}</h2>
 <div class="panel">${pairGame(key+'.match',u.vocab)}</div><div class="panel testblock"><h3>Nhớ cụm trong câu</h3><p class="small quiet">Các câu được tạo từ sáu mục từ và ví dụ trong bài chính. Khi có nhiều cách điền, chọn cụm vừa khớp nghĩa vừa khớp câu mẫu.</p>${qgroup(qs,key)}</div>
 ${rowLink(sched(l,u.n,'V'),'Mở ví dụ và nghe phát âm','Bài '+pad(u.n)+' · '+u.title,'head')}</div>`
}

/* Exact sentence recall. Creative Commons attribution follows each source and option. */
const recallKinds=['Điền từ khóa','Ghép vế sau','Chọn bản dịch','Nghe hoặc nhớ từ'];
const wordAnswer=q=>q.m===2?q.a[2]:q.t[2].slice(q.p,q.p+q.n),recKey=(i,g=l)=>g+'.s'+i;
function answers(g=l){return typeof S.recall[g]==='string'&&S.recall[g].length===3900?S.recall[g]:'.'.repeat(3900)}
function markRecall(i,j){
 const a=answers();S.recall[l]=a.slice(0,i)+(j<0?'.':letter(j))+a.slice(i+1);active();save()
}
function scoreRecall(start=0,len=3900,g=l){
 const hist=answers(g);let done=0,correct=0;
 for(let i=start;i<start+len;i++){let c=hist[i];if(!'ABCD'.includes(c))continue;done++;if(COURSES[g].book[i].o.indexOf(i)==='ABCD'.indexOf(c))correct++}
 return {correct,done}
}
function recallPage(){
 pageTitle='65 bộ câu';const n=Number(x),j=Number(y)||1;
 if(!Number.isInteger(n)||n<1||n>65){
  const {correct,done}=scoreRecall(),idx=answers().indexOf('.');
  return `<div class="between"><h1>65 bộ câu ôn nhớ</h1>${idx>=0?to(l+'/cau/'+(1+Math.floor(idx/60))+'/'+(idx%60+1),'Tiếp tục câu chưa làm '+ic('arrow','sm'),'btn primary'):tag('Đã làm đủ')}</div>
   <p class="quiet maxtext">Mỗi bộ có 60 câu từ Tatoeba, chia 4 nhóm. Mỗi nhóm 15 câu. Một bộ có thể học qua nhiều ngày và độc lập với cấp độ của bài chính.</p>
   ${note('Hệ thống đối chiếu đúng câu gốc do cộng đồng đóng góp. Một lựa chọn khác vẫn có thể hợp ngữ pháp. Hãy xem câu, che lại rồi nhớ đúng từ đã dùng. '+(l==='en'?'Nhóm dịch dùng tiếng Việt.':'Nhóm dịch dùng tiếng Anh, có thêm tiếng Việt ở một số câu.')+' Điểm ôn nhớ không quy đổi sang chứng chỉ.','warm')}
   <div class="panel compact mt"><div class="between mb8"><strong>${fmt(done)}/3.900 câu đã làm</strong><span class="small quiet">Khớp gốc ${fmt(correct)} câu</span></div>${bar(done,3900)}</div>
   <div class="grid recallsets mt">${join(Array.from({length:65},(_,i)=>{
    let a=scoreRecall(i*60,60),gap=answers().slice(i*60,i*60+60).indexOf('.');
    return to(l+'/cau/'+(i+1)+'/'+(gap+1||1),`<div class="between mb8"><strong>Bộ ${pad(i+1)}</strong><span class="small quiet">${a.done}/60</span></div>${bar(a.done,60)}`,'card link')
   }))}</div>`
 }
 view.set=n;view.idx=(n-1)*60+Math.min(60,Math.max(1,Number.isInteger(j)?j:1))-1;
 return `${crumb([['cau','Luyện câu'],['','Bộ '+pad(n)]])}<div class="practicewrap">${block('recallWrap',recallInner())}</div>`
}
function credit(a){return a?.length?ext('https://tatoeba.org/en/sentences/show/'+a[0],(a[1]||'Tatoeba')+' #'+a[0]):''}
function creditsFor(q){return `<div class="row gap8 small quiet">${[q.t,q.a,q.v].filter(v=>v?.length).map(credit).join(' · ')}</div>`}

function recallInner(){
 const idx=view.idx,q=C.book[idx],v=q.t[2],j=idx%60,n=1+Math.floor(idx/60),group=q.m,local=j%15;
 const r=answers(),pick='ABCD'.indexOf(r[idx]),key=q.o.indexOf(idx),tried=pick>=0,right=pick===key,full=tried||view.peek,seg=Math.floor(idx/15)*15;
 const target=l+'/cau/'+n+'/'+(j+1);pageTitle='Bộ '+pad(n)+' · Câu '+(j+1);remember(target,pageTitle);
 let snippet=term(v);
 if(!full&&group!==2)snippet=`<span lang="${CODE[l]}">${esc(v.slice(0,q.p))}<mark class="blank"> _____ </mark>${esc(v.slice(q.p+q.n))}</span>`;
 const prompt=group===1?'Vế sau nào khớp với câu gốc?':group===2?'Bản dịch nào được ghép với câu này?':group===3?'Nghe câu hoặc xem rồi ẩn để nhớ lại từ bị che.':'Cụm nào được dùng trong câu gốc?';
 const choices=join(q.o.map((o,i)=>{
  const text=wordAnswer(C.book[o]),cls=tried?(i===key?' correct':i===pick?' wrong':''):'';
  return btn(`<span class="abc">${letter(i)}</span><span class="fill" lang="${q.m===2?l==='en'?'vi':'en':CODE[l]}">${esc(text)}</span>${cls?ic(i===key?'check':'close'):''}`,'recallAnswer',i,'choice'+cls,tried||view.peek?'disabled':'')
 }));
 const mix=(p,correct)=>{
  const gloss=join([p.a,p.v].filter(t=>t?.[2]).map(t=>`<p class="quiet small">${esc(t[2])}</p>`));
  return `<div class="context"><strong class="small">${correct?'Khớp câu nguồn':'Ngữ cảnh gốc của lựa chọn này'}</strong><p class="mt8" lang="${CODE[l]}">${p.m===2?esc(p.t[2]):highlight(p.t[2],wordAnswer(p))}</p>${gloss}${creditsFor(p)}</div>`
 };
 const explanation=tried?`<section class="mt"><div class="between"><strong class="${right?'good':'bad'}">${right?'Khớp câu gốc':'Cần ôn lại'} · Đáp án ${letter(key)}</strong>${btn('Thử lại','recallReset','','textbtn')}</div>${mix(q,true)}
 ${foldBox('Vì sao ba lựa chọn còn lại không khớp?',`<p class="small quiet">Mỗi lựa chọn dưới đây được lấy từ một câu nguồn khác. Đối chiếu cách kết hợp từ và nghĩa ngay trong câu đó.</p>`+join(q.o.map((o,i)=>i===key?'':`<h4 class="mt">${letter(i)} · ${esc(wordAnswer(C.book[o]))}</h4>${mix(C.book[o],false)}`)))}</section>`:'';

 const s=scoreRecall((n-1)*60,60);
 return `<div class="between mb"><h1>Bộ ${pad(n)}</h1><div class="row">${tag(s.done+'/60 đã làm')}${tag(s.correct+' khớp','gray')}${to(l+'/cau','Đổi bộ','btn tiny')}</div></div>
 <div class="row gap6 mb">${join(recallKinds.map((t,i)=>btn(t,'recallIndex',(n-1)*60+i*15,'pill'+(i===group?' on':''))))}</div>
 <section class="panel">
 <div class="between"><span class="cap">Câu ${j+1} · ${recallKinds[group]}</span>${btn(ic('sound','sm')+' Nghe câu','say',v,'btn tiny')}</div>
 <div class="recalltext">${snippet}</div><div class="between mb"><strong>${prompt}</strong>${!tried&&group!==2?btn(ic('eye','sm')+(view.peek?'Ẩn và trả lời':'Xem câu gốc'),'recallPeek','','textbtn'):''}</div>
 <div class="choices">${choices}</div>${explanation}
 <div class="between mt">${btn(ic('back','sm')+' Trước','recallIndex',idx-1,'btn',idx===0?'disabled':'')}${tag((local+1)+'/15','gray')}${idx<3899?btn('Tiếp '+ic('arrow','sm'),'recallIndex',idx+1,'btn primary'):to(l+'/cau','Về danh sách','btn primary')}</div></section>
 <div class="row gap6 mt numbar">${join(Array.from({length:15},(_,i)=>{let a=seg+i,b=r[a],ok='ABCD'.includes(b)&&C.book[a].o.indexOf(a)==='ABCD'.indexOf(b);return btn(String(a%60+1),'recallIndex',a,'linebtn'+(i===local?' speaking':b==='.'?'':ok?' goodstep':' badstep'))}))}</div>
 <div class="mt small quiet"><p>Bản dịch và lựa chọn tự động có thể sai hoặc có nhiều cách nói đúng. Ôn nhớ chỉ kiểm tra câu đã lưu. Phím A–D để chọn, ← → để chuyển câu.</p>
 ${creditsFor(q)}<p class="mt8">Tatoeba · ${ext('https://creativecommons.org/licenses/by/2.0/fr/','CC BY 2.0 France')} · ${btn('Chi tiết nguồn','credit','','textbtn')}</p></div>`
}
function updateRecall(index){
 if(index<0||index>=3900||!Number.isInteger(index))return;
 view.peek=false;view.idx=index;view.set=1+Math.floor(index/60);
 route=l+'/cau/'+view.set+'/'+(1+index%60);history.replaceState(null,'','#'+route);silence();navigate()
}
on('recallIndex',k=>updateRecall(+k));on('recallPeek',()=>{view.peek=!view.peek;paint('recallWrap',recallInner())});
on('recallAnswer',k=>{
 let i=view.idx;if(answers()[i]!=='.'||view.peek)return;
 markRecall(i,+k);const id=recKey(i);
 if(C.book[i].o[+k]===i)delete S.reps[id];else S.reps[id]=[dueDate(1),i];
 save();paint('recallWrap',recallInner())
});
on('recallReset',()=>{markRecall(view.idx,-1);view.peek=false;paint('recallWrap',recallInner())});
document.addEventListener('keydown',e=>{
 if(page!=='cau'||view.idx==null||e.ctrlKey||e.metaKey||e.altKey||$('pop').open||['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName))return;
 const c=e.key.toLowerCase();if(['a','b','c','d'].includes(c))hand.recallAnswer('abcd'.indexOf(c));
 else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();updateRecall(view.idx+(e.key==='ArrowLeft'?-1:1))}
});


/* Curated sources and official benchmarks. */
const savedRef=(id,lg=l)=>lg+'.'+id;
function pinButton(id,lg=l){
 const k=savedRef(id,lg);
 return ibtn('pin',S.pins[k]?'Bỏ ghim tài liệu':'Ghim vào Sổ ôn','pin',k,'iconbtn'+(S.pins[k]?' on':''),'aria-pressed="'+!!S.pins[k]+'"')
}
on('pin',(k,b)=>{
 const [g,id]=k.split('.');if(!langs.includes(g)||!db(g).has(id))return;
 if(S.pins[k]){delete S.pins[k];ping('Đã bỏ ghim học liệu.')}else{S.pins[k]=Date.now();ping('Đã ghim tài liệu trong Sổ ôn.')}
 save();many('[data-do="pin"]').filter(a=>a.dataset.k===k).forEach(a=>a.outerHTML=pinButton(id,g))
});
function resourceCard(id,caption='',task='',lg=l){
 let a=db(lg).get(id);if(!a)return '';
 const checknames={'Trực tiếp':'Đã kiểm tra trang hoặc tệp','Mục lục':'Đối chiếu mục lục nguồn','Siêu dữ liệu':'Đối chiếu thông tin trang','Sổ tay':'Nguồn nền từ sổ tay','Chỉ mục':'Đối chiếu chỉ mục web'};
 let extras=[],seen=new Set([a.url]);
 function add(u,n){if(u&&!seen.has(u)&&/^https?:\/\//i.test(u)){extras.push(ext(u,n,'btn tiny'));seen.add(u)}}
 add(a.video,'YouTube');add(a.audio,'Âm thanh');add(a.transcript,'Bản chép');add(a.answer,'Đáp án');add(a.index,'Trang nguồn');
 if(Array.isArray(a.more))a.more.forEach((t,i)=>add(t,'Phần '+(i+2)));
 return `<article class="ref" data-ref="${esc(id)}">
 <div class="vcenter start"><div class="fill"><div class="row gap6 mb8">${caption?tag(caption,'sun'):''}${a.youtube?tag('YouTube · '+a.youtube,'sun'):tag(a.kind)}${tag(a.level,'gray')}</div><h4>${ext(a.url,a.title,'reftitle')}</h4><p class="small quiet">${esc(a.source)} · ${esc(a.cost)}</p></div>${pinButton(id,lg)}</div>
 ${task?`<p class="small mt8">${esc(task)}</p>`:''}
 ${extras.length?`<div class="row gap8 mt8">${join(extras.slice(0,3))}</div>`:''}
 <div class="mt8">${foldBox('Cách luyện và nguồn',`<div class="small"><p>${esc(a.task)}</p><p>${esc(a.feedback)}</p>${a.note?`<p>${esc(a.note)}</p>`:''}${extras.length>3?`<div class="row gap8 mb">${join(extras.slice(3))}</div>`:''}
 <p class="quiet">${esc(a.id)} · ${esc(a.skills.join(', '))}<br>${esc(checknames[a.check]||a.check)}${a.verified_video?' · Đã đối chiếu tiêu đề và kênh video':''}</p></div>`,false,'plain')}</div></article>`
}
function cardsFor(ids,labels=[]){return join(ids.map((id,i)=>resourceCard(id,labels[i]||'')))}
function focusCards(){return join(C.focus.map(([id,cap,task],i)=>resourceCard(id,(i+1)+'. '+cap,task)))}

const benchmarkGuides={
en:[
 ['Writing · Task 1','Tự làm một đề trong khoảng 20 phút. Viết ít nhất 150 từ. Với đồ thị, gạch chân overview, đánh dấu các nhóm và so từng con số với trục, đơn vị, năm. Với quy trình, chỉ điểm bắt đầu, nhánh rẽ và đích. Đối chiếu mẫu 1C, bài C ở trang 16–17 của bộ mẫu.'],
 ['Writing · Task 2','Dành khoảng 40 phút cho ít nhất 250 từ. Khoanh từng yêu cầu của đề rồi gạch dưới câu thể hiện lập trường. Mỗi đoạn cần một bước giải thích cụ thể. Thử bỏ ví dụ và xem lý do còn đứng vững không. Task 2 có trọng số gấp đôi Task 1. Xem mẫu 2A, bài C ở trang 21–22.'],
 ['So bài với mô tả band 8 và 9','Đánh dấu riêng bốn tiêu chí. Kiểm tra mức đáp ứng đề, mạch và liên kết, cách dùng từ, độ đa dạng và chính xác của ngữ pháp. Ghi một câu có thể kiểm chứng cho từng nhận xét. Để đối chiếu đích 8.5+, nhờ người chấm độc lập xác định điều gì chưa đạt mô tả của bậc kế tiếp.'],
 ['Speaking · Cả ba phần','Ghi một lượt 11–14 phút. Part 1 trả lời đúng trọng tâm và thêm một chi tiết thật. Part 2 chuẩn bị 1 phút rồi nói 1–2 phút từ vài gạch đầu dòng. Part 3 khái quát, thử phản ví dụ và chỉnh mức khẳng định khi bị hỏi lại. Đề nghị người nghe hỏi tiếp một câu ngoài dự tính.'],
 ['Mổ xẻ ba bài nói cùng chủ đề','Tắt phụ đề, tự trả lời câu hỏi của giám khảo trước khi nghe Kopi, Kenn và Anuradha. Ghi mốc cho một lần triển khai ý, một cách diễn đạt lại và một cụm phát âm liền mạch. Xem nhận xét chính thức sau cùng. Bốn phương diện cần đối chiếu là lưu loát và mạch lạc, từ vựng, ngữ pháp, phát âm.'],
 ['Reading và Listening · Luyện sát trần','Mỗi tuần làm một đề chuẩn chưa từng thấy, ghi đúng trên 40 và thời gian. Thử giữ 37–40/40 qua ba đề liên tiếp như mục tiêu tập luyện riêng. Điểm quy đổi thực tế phụ thuộc phiên bản. Với mỗi lỗi Reading, chép bằng chứng kèm cặp diễn đạt lại. Với Listening, ghi chỗ đổi ý, từ phủ định, số ít hoặc nhiều và lỗi chính tả.']
],
zh:[
 ['Xác định đúng phiên bản','Tải đại cương và xem thông báo của điểm thi cho ngày đăng ký. Đối chiếu cấu trúc đề trước khi dùng bộ câu hỏi có nhãn HSK. Danh sách từ của các phiên bản không thay thế lẫn nhau.'],
 ['Sơ cấp','Khi nghe từng câu, chấm nhịp cho mỗi âm tiết, đánh dấu thanh gốc và biến điệu. Đọc chữ, che pinyin rồi gõ lại cả cụm trong câu khác. Lặp với mốc giờ và lượng từ mới.'],
 ['Trung cấp','Nghe thông báo một lượt không nhìn chữ. Kể lại quan hệ giữa người nói, điều kiện và kết quả. So trật tự trạng ngữ, bổ ngữ và vị trí của 把 hay 被 nếu có trong mẫu.'],
 ['Nâng cao','Ở HSK 7–9, luyện riêng đọc, nghe, viết, dịch và nói. Tóm lược một lần bằng tiếng Trung. Dịch sang tiếng Việt và dịch ngược sau một ngày. Đối chiếu đặc biệt các từ chỉ mức độ, điều kiện, quan điểm người viết và số liệu. Không suy bậc 7, 8 hay 9 từ điểm trong ứng dụng.']
],
ja:[
 ['N5 và N4','Đọc thành tiếng các cặp từ có âm dài, âm ngắt và âm mũi. Với câu ngắn, xác định chủ đề, từ chỉ nơi chốn và đuôi thể hiện thời. Làm lại các câu sai sau khi đổi trợ từ hoặc thì.'],
 ['N3','Đánh dấu vế có liên từ chỉ lý do, đối lập hoặc nhượng bộ. Khi nghe, ghi quan hệ giữa hai người và tách điều họ định làm khỏi việc được quyết định cuối cùng.'],
 ['N2 và N1','Tách ví dụ của người khác khỏi kết luận của tác giả. Khoanh các biểu thức hạ mức chắc chắn. Với hội thoại, nghe cả câu đáp lửng và chủ thể bị lược. Dùng đề mẫu chính thức để đo riêng kiến thức ngôn ngữ, đọc hiểu và nghe hiểu.'],
 ['Đầu ra độc lập','Dùng thẻ vai tiếng Việt của JF để tạo tình huống, thuyết phục một người nghe rồi xử lý câu hỏi ngược. Với viết, so lý lẽ, dẫn chứng và cách truyền đạt với khung EJU. Ghi hai kết quả này riêng khỏi JLPT.']
],
fr:[
 ['DELF A1–A2','Đọc yêu cầu của tin nhắn trước khi viết. Kiểm tra đủ người nhận, ngày giờ và mục đích. Thu hai bản thoại, một với tu và một với vous. Trong bản nghe lại, chú ý âm cuối, âm mũi và chỗ nối âm.'],
 ['DELF B1–B2','Khi chuyển từ kể việc sang tranh luận, ghép mỗi luận điểm với một lý do và một ví dụ. Viết theo đúng thể loại đề. Tập đáp một phản đối mà vẫn giữ cách xưng hô nhất quán.'],
 ['DALF C1','Dùng hai màu cho hai nguồn. Phân nhóm theo chủ đề thay vì tóm tắt lần lượt từng văn bản. Viết synthèse trung lập và rà các câu mang quan điểm cá nhân. Ở bài nêu ý kiến, phát triển lập trường riêng và kiểm tra độ dài theo đề FEI đang dùng.'],
 ['DALF C2','Luyện đọc gắn với viết và nghe gắn với nói. Sau khi nghe, tóm tắt đúng nội dung rồi mới phân tích và tranh luận. Đối chiếu hai phiếu chấm FEI. Mời người khác truy vấn một nhận định còn thiếu bằng chứng.']
],
de:[
 ['A1–A2','Tập nói số, tiền, giờ và giờ hẹn bị đổi. Ghi danh từ kèm mạo từ, số nhiều và ví dụ. Đặt lịch mới bằng câu có động từ tách, đọc to phần tách ở cuối.'],
 ['B1–B2','Đổi một câu từ weil sang deshalb rồi xác định lại vị trí động từ. Tách tình huống cần Akkusativ, Dativ hoặc giới từ cố định. Thu một ý kiến có lý do, ví dụ và phản hồi ý kiến trái chiều.'],
 ['C1','Chuyển ghi chú ngắn thành phát biểu rõ nguồn. Đổi câu có nhiều danh hóa thành mệnh đề dễ nghe. Dùng Konjunktiv I khi cần phân biệt lời dẫn với đánh giá riêng.'],
 ['C2','Đọc hai văn bản có lập trường khác nhau. Diễn đạt lại lập luận mà vẫn giữ mức độ chắc chắn và sắc thái. Luyện trình bày, trả lời câu hỏi ngược và biên tập văn bản bằng bộ đề Goethe đúng mô-đun.']
]};
function bench(){
 pageTitle='Chuẩn đầu ra';const [title,tip,ids]=C.bench;
 return `<div class="cap mb8">Chuẩn đầu ra</div><h1>${esc(title)}</h1>${note(esc(tip),'warm')}${label('Cách tự đối chiếu')}<div class="grid">${join(benchmarkGuides[l].map(([h,t])=>`<section class="card"><h3>${esc(h)}</h3><p>${esc(t)}</p></section>`))}</div>${label('Mẫu và hướng dẫn đối chiếu')}<div class="grid">${cardsFor(ids)}</div>${label('Kế hoạch sửa bài')}<div class="panel">${draft(l+'.bench','Lần tới mình sẽ sửa gì?','Ghi nguồn, mốc thời gian, tiêu chí và thay đổi cụ thể có thể kiểm tra…',5,'vi')}</div>`
}

const refMemory={};
function distinct(arr){return [...new Set(arr.filter(Boolean))].sort((a,b)=>a.localeCompare(b,'vi',{numeric:true}))}
function library(){
 pageTitle='Học liệu';const rec=Array.from(db().values());
 const top=`<div class="between mb"><h1>Học liệu mở rộng</h1>${to(l+'/chuan','Chuẩn đầu ra '+ic('arrow','sm'),'btn')}</div>`;
 if(x==='uu-tien')return top+`<p>Mười nguồn gợi ý để bắt đầu. Mỗi nguồn đi cùng một nhiệm vụ luyện cụ thể.</p>${to(l+'/kho','Xem toàn bộ học liệu '+ic('arrow','sm'),'textbtn')}<div class="grid mt">${focusCards()}</div>`;
 const slots={skills:distinct(rec.flatMap(r=>r.skills)),level:distinct(rec.map(r=>r.level)),kind:distinct(rec.map(r=>r.kind)),cost:distinct(rec.map(r=>r.cost)),source:distinct(rec.map(r=>r.source))};
 const filter=refMemory[route]??={q:'',skills:x==='G'?'Ngữ pháp':(Object.hasOwn(SK,x)?SK[x]:''),youtube:x==='youtube',page:0};
 view.filter=filter;view.records=rec;view.per=12;
 let selectors=join(Object.entries({skills:'Kỹ năng',level:'Trình độ ghi tại nguồn',kind:'Dạng bài',cost:'Chi phí',source:'Nhà cung cấp'}).map(([k,t])=>`<select aria-label="${t}" data-filter="${k}">${option(slots[k],filter[k],t)}</select>`));
 return top+`<p class="quiet maxtext">${fmt(rec.length)} mục trong danh mục. Nguồn ngoài có thể yêu cầu Internet, tài khoản hoặc phí. Mở “Cách luyện và nguồn” để xem gợi ý và mức đối chiếu.</p>
 <div class="row mb">${to(l+'/kho/uu-tien','10 nguồn khởi đầu '+ic('arrow','sm'),'btn tiny')}${to(l+'/kho/youtube',ic('video','sm')+'YouTube','btn tiny')}${to(l+'/kho','Tất cả tài liệu','btn tiny')}</div>
 <section class="panel compact filterbox"><div class="vcenter"><input class="fill" type="search" data-filter="q" placeholder="Tìm tên bài, chủ đề, kênh hoặc mã…" aria-label="Tìm học liệu" value="${esc(filter.q)}">${btn('Xóa lọc','refClear','','btn')}</div>
 <div class="filters mt8">${selectors}</div><div class="row gap20 mt8">${join([['youtube','YouTube'],['keys','Có tệp đáp án'],['transcript','Có bản chép riêng'],['seen','Đã kiểm tra trực tiếp'],['pin','Đã ghim']].map(([k,t])=>`<label class="check"><input type="checkbox" data-filter="${k}" ${filter[k]?'checked':''}>${t}</label>`))}</div></section>${block('refList',refList(),'section')}`
}
function pages(total,n,per,k='refPage'){
 const last=Math.max(0,Math.ceil(total/per)-1);if(!last)return '';
 return `<div class="row gap8 pages">${ibtn('back','Trang trước',k,n-1,'iconbtn',n>0?'':'disabled')}<span class="small">Trang ${n+1} / ${last+1}</span>${ibtn('arrow','Trang kế',k,n+1,'iconbtn',n>=last?'disabled':'')}</div>`
}
function refList(){
 const {filter:f,records,per}=view,words=fold(f.q).split(/\s+/).filter(Boolean);
 const rows=records.filter(r=>{
 if(f.skills&&!r.skills.includes(f.skills)||f.level&&f.level!==r.level||f.kind&&f.kind!==r.kind||f.cost&&f.cost!==r.cost||f.source&&f.source!==r.source||f.youtube&&!r.youtube||f.keys&&!r.answer||f.transcript&&!r.transcript||f.seen&&r.check!=='Trực tiếp'||f.pin&&!S.pins[savedRef(r.id)])return false;
 if(!words.length)return true;
 const str=r.search??=fold([r.title,r.source,r.channel,r.id,r.level,r.kind,...(r.topics||[]),r.yt_original,r.url].join(' '));return words.every(w=>str.includes(w))
 });
 f.page=Math.max(0,Math.min(f.page,Math.ceil(rows.length/per)-1));const nav=pages(rows.length,f.page,per);
 return `<div class="between mb"><h2>${fmt(rows.length)} kết quả</h2>${nav}</div>${rows.length?`<div class="grid three reflist">${join(rows.slice(f.page*per,(f.page+1)*per).map(r=>resourceCard(r.id)))}</div><div class="right mt">${nav}</div>`:note('Chưa có tài liệu khớp các điều kiện này. Hãy bỏ bớt bộ lọc hoặc tìm từ khác.','warm','search')}`
}

on('refClear',()=>{Object.keys(view.filter).forEach(k=>delete view.filter[k]);Object.assign(view.filter,{page:0,q:''});many('[data-filter]').forEach(t=>{if(t.type==='checkbox')t.checked=false;else t.value=''});paint('refList',refList())});
on('refPage',k=>{view.filter.page=+k;paint('refList',refList());$('refList').scrollIntoView({block:'start'})});
function runFilter(t){
 const k=t.dataset.filter;if(!k||!view.filter)return;view.filter[k]=t.type==='checkbox'?t.checked:t.value;
 view.filter.page=0;paint('refList',refList())
}
document.addEventListener('change',e=>{if(e.target.dataset.filter!=='q')runFilter(e.target)});
document.addEventListener('input',e=>{if(e.target.dataset.filter==='q')runFilter(e.target)});

/* The writing systems and first listening steps. */
function phonetics(){
 if(l==='ja'){
  const lines=[
   ['あいうえお','a i u e o'],['かきくけこ','ka ki ku ke ko'],['さしすせそ','sa shi su se so'],['たちつてと','ta chi tsu te to'],['なにぬねの','na ni nu ne no'],['はひふへほ','ha hi fu he ho'],['まみむめも','ma mi mu me mo'],['や_ゆ_よ','ya _ yu _ yo'],['らりるれろ','ra ri ru re ro'],['わ___を','wa _ _ _ wo'],['ん____','n _ _ _ _'],
   ['がぎぐげご','ga gi gu ge go'],['ざじずぜぞ','za ji zu ze zo'],['だぢづでど','da ji zu de do'],['ばびぶべぼ','ba bi bu be bo'],['ぱぴぷぺぽ','pa pi pu pe po']
  ];
  const kat=t=>Array.from(t).map(c=>String.fromCharCode(c.charCodeAt(0)+96)).join('');
  const kana=(h,a)=>h==='_'?'<div></div>':`<button type="button" class="kana" ${attrs('say',h)} title="${esc(a)}"><span lang="ja">${h} ${kat(h)}</span><small>${a}</small></button>`;
  const rows=join(lines.map(([s,aa])=>join(Array.from(s,(ch,i)=>kana(ch,aa.split(' ')[i])))));
  let pairs=join([['き','ky'],['ぎ','gy'],['し','sh'],['じ','j'],['ち','ch'],['に','ny'],['ひ','hy'],['び','by'],['ぴ','py'],['み','my'],['り','ry']].map(([h,p])=>join(Array.from('ゃゅょ',(s,i)=>kana(h+s,p+'auo'[i])))));
  return `<div class="stack gap8">${foldBox('Hiragana và katakana · 46 âm cơ bản và các dấu',`<p class="small quiet">Bên trái là hiragana, bên phải là katakana. Học năm ô mỗi lượt. Bấm từng ô để thử giọng trên thiết bị. Âm đọc rời có thể khác lời nói trong câu.</p><div class="kanagrid">${rows}</div><p class="small mt">を viết rōmaji là wo, khi làm trợ từ thường đọc o. じ và ぢ, ず và づ thường trùng cách đọc trong tiếng Nhật chuẩn. っ và ッ nhỏ đánh dấu nhịp ngắt.</p>`)}
  ${foldBox('Âm ghép với ゃ, ゅ, ょ nhỏ',`<div class="kanagrid youon">${pairs}</div>`)}</div>`
 }
 if(l==='zh'){
  const rows=[['Môi và răng môi','b p m f','So bā và pā bằng mảnh giấy.'],['Đầu lưỡi','d t n l','d không bật hơi, t bật hơi.'],['Gốc lưỡi','g k h','Giữ thân lưỡi phía sau.'],['Mặt lưỡi','j q x','Tập từ jī, qī, xī.'],['Đầu lưỡi cong','zh ch sh r','So zhī và chī theo độ bật hơi.'],['Đầu lưỡi trước','z c s','So zī, cī, sī.'],['Vần đơn','a o e i u ü','Đọc lǜ rồi giữ môi tròn, lùi lưỡi để chuyển sang lù.'],['Vần ghép','ai ei ao ou ia ie iao iu ua uo uai ui üe','iu và ui là cách viết rút gọn sau thanh mẫu.'],['Đuôi -n','an en in ian uan uen ün üan','uen sau thanh mẫu thường viết un.'],['Đuôi -ng','ang eng ing ong iang iong uang ueng','Giữ đuôi mũi ở phía sau.'],['Vần có r','er','Nghe èr 二, số hai, và ér 儿, con.']];
  return foldBox('Tra âm đầu, vần và đường thanh',`<div class="tones">${join([['mā','Mẹ','M7 9H85'],['má','Gai','M7 27L85 6'],['mǎ','Ngựa','M7 22Q33 46 49 36L85 13'],['mà','Mắng','M7 7L85 39'],['ma','Trợ từ','M30 21L54 25']].map(([t,m,p])=>`<div><strong>${t}</strong><svg viewBox="0 0 94 48"><path d="${p}" fill="none" stroke="#1b6a53" stroke-width="4" stroke-linecap="round"/></svg><small>${m}</small></div>`))}</div><p class="small quiet">Thanh ba đọc riêng thường xuống rồi lên. Thanh nhẹ phụ thuộc âm trước, đường vẽ chỉ gợi ý độ ngắn. Khi không có phụ âm đầu, y và w giúp ghi các âm tiết như yī, yú và wǒ.</p><div class="tablebox"><table><thead><tr><th>Nhóm</th><th>Chữ ghi âm</th><th>Cách luyện</th></tr></thead><tbody>${join(rows.map(([n,t,a])=>`<tr><th>${n}</th><td>${t}</td><td>${a}</td></tr>`))}</tbody></table></div>`)
 }
 return ''
}

function sounds(){
 const f=C.foundations,k=l+'.phon',audio=l+'-phon',has=C.audio[audio];if(!f)return notFound();
 pageTitle=f.lead;remember(l+'/nen',f.lead);view.sync=()=>paint('soundEnd',finishPractice(k,1,'nen',1));
 const intro=phonetics();
 const list=join(f.lessons.map(([title,t,p,h],i)=>`<article class="card"><div class="between"><span class="cap">Mẫu ${pad(i+1)}</span>${has?btn(ic('sound','sm')+'Nghe','playLine',audio,'btn tiny','data-pos="'+i+'"'):speakButton(t)}</div><h3 class="mt8">${esc(title)}</h3><div class="phrase">${term(t)}</div>
 <p class="small quiet mt8">${esc(p)}</p><p class="guidehelp">${esc(h)}</p></article>`));
 return `${crumb([['','Nền tảng và phát âm']])}<h1>${esc(f.lead)}</h1><p class="quiet maxtext">${esc(f.goal)}</p>${intro?`<section class="panel compact mb">${intro}</section>`:''}
 <section class="panel"><h3>Mười mẫu để luyện</h3><p class="small quiet">Bản nghe tổng hợp giúp luyện nhịp. Đối chiếu thêm âm khó với nguồn người thật và hỏi người có chuyên môn nếu cần sửa phát âm.</p>${has?player(audio,{examples:true}):''}${recPanel(k)}</section>
 <div class="grid mt">${list}</div><div class="practicewrap stack section"><section class="panel testblock"><h3>Tự kiểm tra</h3>${qgroup(f.questions,k)}</section>
 <div class="panel"><h3>Ghi nhớ ba chỗ khó</h3>${draft(k+'.note','Lỗi hay lặp và cách sửa','Chép lại ba từ, thêm phiên âm và một ví dụ của bạn…',4,'vi')}</div>
 <div class="between">${to(sched(l,1),'Mở bài 1 '+ic('arrow','sm'),'btn primary')}${to(l+'/kho','Tìm thêm học liệu','textbtn')}</div>
 <div class="panel"><h3>Nguồn đối chiếu</h3><div class="stack">${cardsFor(f.refs)}</div></div></div>`
}


/* Private progress, review and backups. */
const isMine=(g,k)=>k.startsWith(g+'.');
function filteredEntries(obj,g=''){return Object.entries(obj).filter(([k])=>g?isMine(g,k):langs.some(s=>isMine(s,k)))}
const errorCount=g=>filteredEntries(S.missing,g).length+filteredEntries(S.reps,g).length;
function calendarText(s){return /^\d{4}-\d\d-\d\d$/.test(s)?s.split('-').reverse().join('/'):''}
function stat(label,v,n){return `<div class="metric"><div class="between mb8"><span>${esc(label)}</span><strong>${fmt(v)}/${fmt(n)}</strong></div>${bar(v,n)}</div>`}
function report(){
 pageTitle='Tiến độ';
 const count=Object.keys(S.days).length,done=langs.reduce((s,g)=>s+allUnits(g),0),days=langs.reduce((s,g)=>s+allParts(g),0),due=filteredEntries(S.missing).filter(([k,v])=>v[0]<=dayStamp()).length;
 const total=join([[count,'ngày có luyện'],[done,'bài hoàn thành'],[days,'mục đã học'],[due,'lỗi đến hạn ôn']].map(([n,t])=>`<div class="card statcard"><strong>${n}</strong><span>${t}</span></div>`));
 const rows=join(langs.map(g=>{
  const c=COURSES[g],step=allParts(g),h=scoreRecall(0,3900,g);
  const got=filteredEntries(S.fixed,g).filter(([k,n])=>/^[a-z]{2}\.(?:u\d+|a\d+|phon)\.q\d+$/.test(k));
  const correct=got.filter(([k,n])=>n===1).length;
  const tests=c.advanced.filter((v,i)=>S.done[AID(g,i+1)]).length;
  const units=allUnits(g),wk=nextLesson(g);
  const scores=join(PARTS.map(sk=>{let v=c.lessons.filter(u=>earned(g,u.n,sk)).length;return `<div class="between dataitem">${to(g+'/luyen/'+(sk==='T'?'R':sk),ic(SYMS[sk],'sm')+esc(SK[sk]),'inline')}<span>${v}/18</span></div>`}));
  return `<section class="panel"><div class="vcenter mb"><span class="thumb">${ART[g]}</span><div class="fill"><h3>${NAME[g]}</h3><span class="small quiet">${units}/18 bài · ${tests}/8 chuyên đề</span></div>${to(g,ic('arrow'),'iconbtn','aria-label="Mở '+NAME[g]+'"')}</div>
  <div class="stack">${stat('Mục đã học',step,126)}${stat('Câu ôn nhớ đã làm',h.done,3900)}
  <div class="inset"><div class="between"><span class="small">Trắc nghiệm đúng lần đầu</span><strong>${got.length?fmt(correct)+'/'+fmt(got.length):'Chưa làm'}</strong></div><div class="between mt8"><span class="small">Ôn nhớ khớp câu gốc</span><strong>${h.done?fmt(h.correct)+'/'+fmt(h.done):'Chưa làm'}</strong></div></div>
  ${foldBox('Chi tiết theo mục',scores)}<div class="between">${to(S.last[g]||nextStep(g,wk),S.last[g]?'Học tiếp':'Bắt đầu','btn primary')}${to('so/'+g,'Ôn lại '+errorCount(g)+' lỗi '+ic('arrow','sm'),'textbtn')}</div></div></section>`
 }));

 return `<div class="between mb"><h1>Tiến độ</h1>${backupButtons()}</div><div class="grid four mb">${total}</div><div class="grid statsgrid">${rows}</div>
 <div class="mt">${note('Mỗi bài chính gồm bảy mục để bạn tự đánh dấu. Thống kê đúng lần đầu chỉ gồm câu trắc nghiệm biên soạn trong bài chính, phần nền tảng và chuyên đề. Câu khôi phục cụm và ôn nhớ được tách riêng. Không dùng báo cáo này để suy ra điểm thi.')}</div>
 ${label('Sao lưu và chuyển máy')}<div class="panel"><p>Tiến độ và bản viết chỉ tự lưu trong trình duyệt này khi được phép. Khi đổi thiết bị, đổi tệp, chuyển giữa bản gộp và bản riêng hoặc xóa dữ liệu trình duyệt, hãy xuất trước rồi nhập ở nơi mới. Tệp tiến độ không chứa bản ghi âm. Giữ tệp riêng tư nếu có thông tin cá nhân.</p>${backupButtons()}</div>`
}
function backupButtons(){return `<div class="row gap8">${btn(ic('download','sm')+'Xuất tiến độ','export','','btn')}${btn(ic('upload','sm')+'Nhập lại','import','','btn')}</div>`}
on('export',()=>download('Tien-do-ngoai-ngu-'+dayStamp()+'.json',JSON.stringify(S,null,2)));
on('import',()=>{closePop();$('restore').value='';$('restore').click()});
let incoming=null;
$('restore').addEventListener('change',async e=>{
 let f=e.target.files?.[0];if(!f)return;
 try{
  if(f.size>25*1024*1024)throw Error('Tệp quá lớn. Hãy chọn một tệp JSON xuất từ chính giáo trình.');
  incoming=asData(JSON.parse((await f.text()).replace(/^\ufeff/,'')));
  pop('Nhập tiến độ đã lưu?',`<p>Tệp ${esc(f.name)} có ${Object.keys(incoming.draft).length} bản nháp và ${Object.keys(incoming.answered).length} câu trả lời. Nhập sẽ thay thế dữ liệu của các môn có trong tệp, kể cả bản nháp cũ của những môn đó.</p><div class="actions">${btn('Xuất bản hiện tại','export')}${btn('Xác nhận nhập','replace','','btn primary')}${btn('Hủy','close')}</div>`)
 }catch(err){ping(err instanceof SyntaxError?'Tệp JSON không hợp lệ.':err.message)}
});

on('replace',()=>{
 if(!incoming)return;
 const hit=Object.keys(NAME).filter(g=>Object.values(incoming).some(o=>o&&typeof o==='object'&&Object.keys(o).some(k=>k.split('.').includes(g))));
 if(!hit.length){closePop();ping('Không có tiến độ môn nào để nhập.');return}
 for(const k of Object.keys(S)){
  if(k==='v')continue;
  if(k!=='days')for(const id of Object.keys(S[k]))if(hit.some(g=>id.split('.').includes(g)))delete S[k][id];
  Object.assign(S[k],incoming[k])
 }
 incoming=null;save();closePop();navigate();ping('Đã nhập dữ liệu cho '+hit.length+' môn.')
});
function draftRoute(k){
 const [g,a,p]=k.split('.');const n=Number(a?.slice(1)),s=a?.[0];
 if(a==='bench')return [g+'/chuan','Chuẩn đầu ra'];
 if(a==='phon')return [g+'/nen','Nền tảng và phát âm'];  if(a==='lab')return [g+'/chuyen/du-an','Dự án'];
 if(s==='u')return [sched(g,n,PARTS.includes(p)?p:'T'),'Bài '+pad(n)+' · '+(SK[p]||'Ghi chú')];
 const data={a:['chuyen','Chuyên đề']}[s];
 return data?[g+'/'+data[0]+'/'+n,data[1]+' '+pad(n)]:[g,'Môn học']
}
function notebook(){
 pageTitle='Sổ ôn';
 const g=langs.includes(x)?x:'',p=['loi','cau','nhap','ghim','tu'].includes(y)?y:'loi';
 const base='so/'+(g||'tat-ca')+'/';
 const errors=filteredEntries(S.missing,g).sort((a,b)=>String(a[1][0]).localeCompare(b[1][0]));
 const recall=filteredEntries(S.reps,g),pins=filteredEntries(S.pins,g).sort((a,b)=>b[1]-a[1]),texts=filteredEntries(S.draft,g).filter(([k,v])=>v.trim()),vocab=filteredEntries(S.words,g);
 const pick=langs.length===1?'':`<div class="row gap6 mb">${to('so/tat-ca/'+p,'Tất cả môn','pill'+(!g?' on':''))}${join(langs.map(a=>to('so/'+a+'/'+p,NAME[a],'pill'+(a===g?' on':''))))}</div>`;
 const tabs=join([['loi','Bài cần ôn',errors],['cau','Câu ôn nhớ',recall],['tu','Từ đã ghim',vocab],['nhap','Bản nháp',texts],['ghim','Nguồn đã ghim',pins]].map(([id,t,ar])=>to(base+id,t+' · '+ar.length,'pill'+(p===id?' on':''))));

 const opts={loi:errors,cau:recall,nhap:texts,ghim:pins,tu:vocab},pool=opts[p];
 const pg=Math.max(0,Math.min(+z||0,Math.ceil(pool.length/18)-1)),batch=pool.slice(pg*18,pg*18+18),nav=pages(pool.length,pg,18,'reviewPage');view.reviewRoute=base+p+'/';
 let title='',intro='',body='';
 if(p==='loi'){
  title='Câu sai và bài ghép cần ôn';
  intro='Sau một lần sai, câu được hẹn lại vào ngày mai. Trả lời đúng trong các lần ôn tiếp theo để giãn khoảng cách lên 3 và 7 ngày. Bạn cũng có thể ôn sớm.';
  body=join(batch.map(([k,[due,num,r,t,skill,anchor]])=>{
   const g=k.split('.')[0],isExam=k.split('.')[1]?.startsWith('e');
   return `<div class="card"><div class="between mb8"><span class="small quiet">${NAME[g]} · ${esc(SK[skill])}</span>${tag((due<=dayStamp()?'Đến hạn · ':'')+calendarText(due),due<=dayStamp()?'sun':'gray')}</div><strong>${esc(t)}</strong><div class="between mt">${btn(isExam?'Xem lại đề':'Thử lại ngay','redo',k,'btn tiny')}${btn('Đã nắm vững','master',k,'textbtn')}</div></div>`
  }))
 }else if(p==='cau'){
  title='Nhớ lại câu gốc';intro='Làm lại câu chưa khớp trong 65 bộ ôn. Khi chọn khớp câu gốc, mục này sẽ rời danh sách.';
  body=join(batch.map(([k,[due,i]])=>{const h=k.split('.')[0],a=COURSES[h].book[i];if(!a)return '';
   return btn(`${badge('repeat')}<span class="fill"><strong>${NAME[h]} · Bộ ${1+Math.floor(i/60)} · Câu ${i%60+1}</strong><small>${recallKinds[a.m]} · ${calendarText(due)}</small></span>${ic('chev')}`,'redoRecall',k,'linkrow')
  }))
 }else if(p==='nhap'){
  title='Bản viết và ghi chú';intro='Mở đúng bài để tiếp tục viết, hoặc tải riêng một bản văn bản. Bản ghi âm chỉ giữ trong phiên hiện tại.';
  body=join(batch.map(([id,t])=>{const [r,title]=draftRoute(id),g=id.split('.')[0];
   return `<div class="card"><div class="between"><strong>${NAME[g]} · ${title}</strong>${ibtn('download','Tải bản nháp','draftDownload',id)}</div><p class="quiet small mt8">${esc(t.slice(0,200))}${t.length>200?'…':''}</p>${to(r,'Mở bài '+ic('arrow','sm'),'textbtn mt8')}</div>`
  }))

 }else if(p==='ghim'){
  title='Nguồn đã ghim';intro='Các mục được ghim ở cuối bài hoặc trong danh mục học liệu đều có ở đây.';
  body=join(batch.map(([k])=>{const [h,id]=k.split('.');return resourceCard(id,NAME[h],'',h)}))
 }else{
  title='Từ cần nhớ';intro='Mở thẻ theo từng môn để ôn đúng hạn hoặc học lại toàn bộ các từ đã ghim.';
  const items=(g?[g]:langs).flatMap(a=>wordRows(a));
  body=join(batch.map(([k,v])=>{let w=items.find(a=>a.k===k);if(!w)return '';let h=k.split('.')[0];
  return `<div class="card"><div class="between"><strong>${term(w.t,h)}</strong>${wordSave(k)}</div><p>${esc(w.m)}</p><div class="between">${to(w.route,NAME[h]+' · '+w.src,'textbtn')}${tag(calendarText(v[0]),v[0]<=dayStamp()?'sun':'gray')}</div></div>`
  }))
 }
 const empty=`<div class="panel center"><h3>Chưa có mục nào ở đây</h3><p class="quiet small">${esc({loi:'Câu trả lời sai sẽ xuất hiện ở đây để bạn luyện lại.',cau:'Các câu chưa khớp với Tatoeba sẽ được lưu riêng.',tu:'Bấm biểu tượng ghim cạnh một cụm từ để thêm vào sổ.',nhap:'Hãy thử một bài viết hoặc ghi ý chính khi nghe.',ghim:'Ghim một học liệu để quay lại sau.'}[p])}</p>${g?to(g,'Mở môn học','btn primary'):to('tu-sach','Mở tủ sách','btn primary')}</div>`;
 return `<div class="between mb"><h1>Sổ ôn</h1>${backupButtons()}</div>${pick}<div class="row gap6">${tabs}</div>${label(title,nav)}<p class="quiet maxtext">${intro}</p>
 ${p==='tu'?`<div class="row gap8 mb">${join((g?[g]:langs).map(h=>to(h+'/tu',NAME[h]+' '+ic('arrow','sm'),'btn tiny')))}</div>`:''}
 ${body?`<div class="grid reflist">${body}</div><div class="right mt">${nav}</div>`:empty}`
}
on('reviewPage',k=>go(view.reviewRoute+k));
on('master',k=>{delete S.missing[k];save();refresh()});
on('redo',k=>{
 const old=S.missing[k];if(!old||typeof old[2]!=='string'||!/^[a-zA-Z0-9./-]+$/.test(old[2]))return;
 if(!k.split('.')[1]?.startsWith('e')){
  if(k.endsWith('.order')){delete S.done[k];delete S.orders[k]}
  else resetQuestion(k);
  save()
 }
 pendingAnchor=old[5]+k;go(old[2])
});
on('redoRecall',k=>{
 const [g]=k.split('.'),i=+S.reps[k][1],h=answers(g);
 S.recall[g]=h.slice(0,i)+'.'+h.slice(i+1);save();go(g+'/cau/'+(1+Math.floor(i/60))+'/'+(1+i%60))
});

on('help',()=>pop('Cách học với tủ sách',`<div class="stack">
 <p><strong>Mới bắt đầu</strong><br>Chọn môn, mở “Nền tảng và phát âm”, sau đó học bài 1. Đã có nền tảng thì mở “Kỹ năng” để chọn phần cần rèn. Chương sau có yêu cầu cao hơn chương trước.</p>
 <p><strong>Một buổi khoảng 60 phút</strong><br>Ôn từ 10 phút, đọc và tìm bằng chứng 15 phút, nghe và chép 15 phút. Dùng 20 phút còn lại để xếp ý và viết hoặc nói. Hãy chia một bài chính dài thành nhiều buổi.</p>
 <p><strong>Ngày bận</strong><br>Chọn một kỹ năng trong bài đang học. Nghe và chép một câu, tìm bằng chứng cho một câu đọc hoặc ôn một nhóm 15 câu ở mục “Luyện câu”.</p>
 <p><strong>Sau khi chọn đáp án</strong><br>Đọc từng lời giải. Bấm “Làm lại” để tự kiểm tra hoặc mở “Sổ ôn” vào ngày kế tiếp. Đánh dấu mục đã học ở cuối bài. Mỗi chương có hai bài chính và nguồn luyện thêm.</p>
 <p><strong>Lưu và chuyển thiết bị</strong><br>Tiến độ chỉ lưu trong trình duyệt hiện tại khi được phép. Dùng “Xuất tiến độ” trước khi chuyển máy, đổi tệp hoặc dọn dữ liệu. Bản ghi âm cần tải riêng ngay trong phiên. Mở trang học trên một thẻ để tránh hai thẻ cùng ghi.</p>
 <p><strong>Âm thanh và quyền riêng tư</strong><br>Giọng tổng hợp có sẵn trong bài có thể phát âm sai, nhất là tên và từ nhiều cách đọc. Nút loa riêng ở sổ từ và bộ ôn nhớ dùng giọng cài trên thiết bị, có thể cần Internet. Ứng dụng không gửi bản viết hoặc bản thu đến máy chủ. Trang nguồn và video bên ngoài có chính sách riêng.</p>
 ${backupButtons()}${btn('Nguồn và bản quyền','credit','','textbtn')}
 </div>`));

on('credit',()=>pop('Nguồn và bản quyền',`<div class="stack small">
 <p><strong>Bài soạn và học liệu gốc</strong><br>Các bài học, chỉ dẫn, ví dụ và lời giải được biên soạn cho người tự học tiếng Việt. Các tình huống và số liệu học tập mang tính minh họa. Video, mẫu thi, nội dung tại trang ngoài thuộc tác giả và nhà phát hành tương ứng. Kho ghi nhận liên kết ở các mức kiểm tra khác nhau. Có trang cần đăng ký hoặc thay đổi nội dung sau thời điểm thu thập. Không phải mọi video hay bài trên website đều đã được xem toàn bộ.</p>
 <p><strong>Hình thức học</strong><br>Tham khảo quy mô và cách tổ chức của ${ext('https://github.com/Ngkh0i/on-thi-sinh-hoc/tree/main/sinh-hoc-te-bao','Sinh học tế bào')}. Bộ này là giáo trình tự học độc lập, không do tổ chức thi phát hành.</p>
 <p><strong>Bộ ôn nhớ</strong><br>Ngữ liệu cộng đồng ${ext('https://tatoeba.org/en/downloads','Tatoeba')} qua ${ext('https://www.manythings.org/anki/','ManyThings')}, bản 13/02/2026. Câu và cặp dịch theo ${ext('https://creativecommons.org/licenses/by/2.0/fr/','CC BY 2.0 France')}. Tên người đóng góp và ID liên kết được ghi tại từng câu và phần đối chiếu lựa chọn. Thay đổi gồm chọn, che từ, tách vế, ghép lựa chọn và sắp thứ tự bằng máy. Câu gốc và bản dịch có thể có lỗi. Đáp án đối chiếu với cặp đã lưu, không loại trừ mọi cách diễn đạt khác.</p>
 <p><strong>Âm thanh</strong><br>Phần lời do nhóm biên soạn, dùng ${ext('https://huggingface.co/hexgrad/Kokoro-82M','Kokoro 82M')} qua ${ext('https://github.com/thewh1teagle/kokoro-onnx','kokoro-onnx')} và ${ext('https://github.com/hexgrad/misaki','Misaki')} cho tiếng Anh, Trung, Nhật và Pháp. Tiếng Đức dùng Piper với giọng ${ext('https://github.com/thorstenMueller/Thorsten-Voice','Thorsten')} từ dữ liệu CC0. Chỉ phân phối bản thu tổng hợp của bài, không kèm mô hình.</p>
 <p><strong>Phông chữ</strong><br>Be Vietnam Pro, Lora và các tập con Noto Sans CJK theo ${ext('https://openfontlicense.org/open-font-license-official-text/','SIL Open Font License 1.1')}. Các thông báo giấy phép có trong bản tải về.</p>
 </div>`));
function afterView(){warnSave();if(window.innerWidth>880){const tab=el('.tabs .on');if(tab&&tab.parentElement.scrollWidth>tab.parentElement.clientWidth)tab.parentElement.scrollLeft=tab.offsetLeft-tab.parentElement.offsetLeft-16}}
window.addEventListener('hashchange',()=>navigate());
if('scrollRestoration'in history)history.scrollRestoration='manual';
navigate();
