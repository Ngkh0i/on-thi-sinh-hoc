'use strict';
/* Short illustrated lessons. One clock drives the picture, transcript and playhead. */
window.SinhReel = function({catalog,slug,code,js,reference,addr,zoom,labList,openLab,names,load,save,icon}){

const $=(s,host=document)=>host.querySelector(s), subjects=Object.keys(catalog);
const byId=new Map(subjects.flatMap(s=>catalog[s].map(([id,title])=>[id,{s,title}])));
const motion=['vn03','vsv-ch-07','shpt-ch-05','vn05','vsv-ch-02-03','shpt-ch-03','vn08','vsv-ch-08','shpt-ch-07'];
const ids=[...new Set([...motion,...Array.from({length:Math.max(...subjects.map(s=>catalog[s].length))},(_,i)=>subjects.map(s=>catalog[s][i]?.[0]).filter(Boolean)).flat()])];
const clips=['canh-te-bao','canh-vi-sinh','canh-gen'];
const short=['Tế bào','Vi sinh','SHPT & Di truyền'];
const mem=load('on-nhanh'), scores=mem.scores||={}, saved=mem.saved||={};
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const counter=(n)=>String(n).padStart(2,'0');
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const mark='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M6 4q0-1 1-1h10q1 0 1 1v17l-6-4-6 4z" stroke-linejoin="round"/></svg>';
const pick=filter=>ids.filter(id=>filter==='saved'?saved[id]:filter==='again'?scores[id]===false:!filter||filter===byId.get(id).s);
const ready=(filter)=>{const a=pick(filter),last=mem.last?.[filter];return a.includes(last)&&scores[last]!==true?last:a.find(id=>scores[id]!==true)||a[0]};
let p, root, list, id, filter='', story, q, ms=0, frame=-1, pending=0, playing=false, raf=0, stamp=0, rate=1, persistent=true;
const phase=6500, duration=phase*3;
function storeProgress(){
 mem.last=mem.last||{};mem.last[filter]=id;
 mem.scores=scores;mem.saved=saved;
 persistent=save('on-nhanh',mem);
}
function url(item){
 const loc=new URL(location.href);
 if(item)loc.searchParams.set('xem',item);else loc.searchParams.delete('xem');
 try{
  if(item&&!new URLSearchParams(location.search).has('xem'))history.pushState({...history.state,snEntry:true},'',loc);
  else history.replaceState(history.state,'',loc);
 }catch{}
}
window.MoOnNhanh=c=>{if(byId.has(c))open('',c)};
function launchButton(host,c='',subject='',label='Ôn nhanh',cls='bh-link'){
 if(!host)return;
 const b=document.createElement('button');
 b.type='button';b.className='bh-act sn-enter '+cls;b.innerHTML=icon('play')+'<span>'+label+'</span>';
 b.onclick=()=>open(subject,c||ready(subject));host.append(b);return b;
}
const home=$('.front-home'),entry=$('.front-actions')||$('.bh-course .actions');
let info;
if(entry){
 const cta=launchButton(entry,'',slug,'Ôn nhanh','sn-main');
 entry.prepend(cta);
 info=document.createElement('div');info.className='sn-info';entry.after(info);
 if(home){
  $('.front-copy p').textContent='Xem một hiện tượng qua 3 cảnh, thử trả lời rồi mở đúng phần kiến thức cần ôn.';
  const preview=$('.front-view'),tag=launchButton(preview,'vsv-ch-07','','Xem chồi lớn lên','sn-preview');
  tag.setAttribute('aria-label','Xem hoạt cảnh nấm men nảy chồi');

 }
}
document.querySelectorAll('.bh-ch .bh-row').forEach((row,i)=>launchButton(row,catalog[slug][i][0],slug,'Ôn nhanh',''));
if(byId.has(code))launchButton($('.bh-mini'),code,slug);
function resume(){
 if(!info)return;
 const total=pick(slug),done=total.filter(i=>i in scores).length;
 info.replaceChildren();
 $('.sn-main span',entry).textContent=done&&done<total.length?'Ôn tiếp':'Ôn nhanh';
 const label=document.createElement('span');
 label.textContent=done?total.filter(i=>scores[i]).length+'/'+total.length+' bài đúng':total.length+' bài ngắn · 1 câu mỗi bài';
 info.append(label);
 for(const [kind,text] of [['again','Cần ôn'],['saved','Đã lưu']]){
   const n=pick(kind).length;if(!n)continue;
   const b=document.createElement('button');b.type='button';b.textContent=text+' ('+n+')';
   b.onclick=()=>open(kind,ready(kind));info.append(b);
 }
}
resume();
const node=s=>$(s,p);
function open(subject,start){
 if(p||!byId.has(start))return;
 p=document.createElement('dialog');p.className='sn-player';p.setAttribute('aria-label','Ôn nhanh Sinh học');
 p.innerHTML=`<div class="sn-top">
 <strong>Ôn nhanh</strong><select class="sn-filter" aria-label="Chọn danh sách"></select>
 <label class="sn-index"><span></span><select aria-label="Chọn bài"></select></label>
 <button class="sn-save" aria-label="Lưu bài" title="Lưu bài">${mark}<span>Lưu</span></button>
 <button class="sn-exit" title="Đóng" aria-label="Đóng ôn nhanh" autofocus>${icon('close')}</button></div>
 <div class="sn-scroll"><div class="sn-grid">
 <div class="sn-heading"><div></div><h2 aria-live="polite"></h2></div>
 <div class="sn-picture">
  <div class="sn-art" title="Chạm để dừng hoặc phát. Vuốt lên để xem bài tiếp."></div>
  <div class="sn-strip">
  <button class="sn-play"></button>
  <div class="sn-steps">${[1,2,3].map(i=>`<button aria-label="Cảnh ${i}" title="Xem cảnh ${i}"><i></i></button>`).join('')}</div>
  <button class="sn-speed" title="Đổi tốc độ phát">1×</button>
  <button class="sn-zoom" title="Phóng hình" aria-label="Phóng hình">${icon('zoom')}</button>
  </div>
  <div class="sn-caption"><b></b><span></span></div>
 </div>
 <div class="sn-right"><div class="sn-quiz"></div><div class="sn-links"></div></div>
 </div></div>
 <div class="sn-foot"><button class="sn-prev" aria-label="Bài trước">${icon('go')} <span>Trước</span></button>
 <div class="sn-count"></div><button class="sn-next">Bài tiếp ${icon('go')}</button></div>`;
 document.body.append(p);root=node('.sn-art');
 node('.sn-speed').textContent=rate+'×';
 p.onclose=()=>{
   pending++;stop();p.remove();p=null;resume();
   if(!new URLSearchParams(location.search).has('xem'))return;
   if(history.state?.snEntry)history.back();else url();
 };
 node('.sn-exit').onclick=()=>p.close();
 node('.sn-save').onclick=()=>{saved[id]=!saved[id];storeProgress();status()};
 node('.sn-prev').onclick=()=>move(-1);node('.sn-next').onclick=()=>move(1);
 node('.sn-filter').onchange=e=>change(e.target.value,ready(e.target.value));
 node('.sn-index select').onchange=e=>show(e.target.value);
 node('.sn-play').onclick=toggle;node('.sn-speed').onclick=()=>{
  const opts=[1,1.25,1.5,2,0.75];rate=opts[(opts.indexOf(rate)+1)%opts.length];node('.sn-speed').textContent=rate+'×';
 };
 node('.sn-zoom').onclick=()=>{stop();zoom($('svg',root),q?.title)};
 Array.from(node('.sn-steps').children).forEach((b,i)=>b.onclick=()=>seek(i));
 let finger;
 root.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;finger=[e.clientX,e.clientY];root.setPointerCapture(e.pointerId)};
 root.onpointercancel=()=>finger=null;
 root.onpointerup=e=>{
   if(!finger||!e.isPrimary)return;
   const x=e.clientX-finger[0],y=e.clientY-finger[1];finger=null;
   if(Math.abs(y)>40&&Math.abs(y)>Math.abs(x))move(y<0?1:-1);
   else if(Math.abs(x)>40)seek(Math.max(0,Math.min(2,frame+(x<0?1:-1))));
   else if(Math.hypot(x,y)<14)toggle();
 };
 p.onkeydown=e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.target.closest('select,input,textarea'))return;
  const k=e.key;
  if(k==='ArrowLeft'||k==='ArrowRight')seek(Math.max(0,Math.min(2,frame+(k==='ArrowLeft'?-1:1))));
  else if(k==='ArrowDown'||k==='ArrowUp')move(k==='ArrowDown'?1:-1);
  else if(k===' '&&(!e.target.closest('button,a')||e.target.closest('.sn-play,.sn-exit')))toggle();
  else if(['1','2','3'].includes(k))node('.sn-answers')?.children[+k-1]?.click();
  else return;
  e.preventDefault();e.stopPropagation();
 };
 p.showModal();change(subject,start);
}
function change(subject,start){
 filter=subject;list=pick(subject);
 if(!list.length){filter='';list=ids}
 show(list.includes(start)?start:list[0]);
}
function move(delta){
 if(filter==='again'||filter==='saved'){
  const keep=pick(filter);
  if(!keep.length){change('',ready(''));return}
  const cursor=list.indexOf(id),finite=Array.from({length:list.length},(_,i)=>list[(cursor+delta*(i+1)+list.length)%list.length]);
  list=keep;show(finite.find(i=>keep.includes(i))||keep[0]);return;
 }
 show(list[(list.indexOf(id)+delta+list.length)%list.length]);
}
function status(){
 const groups=[['','Ba môn'],...subjects.map((s,i)=>[s,short[i]]),['again','Cần ôn'],['saved','Đã lưu']];
 const f=node('.sn-filter');f.innerHTML=groups.map(([v,label])=>`<option value="${v}" ${pick(v).length?'':'disabled'}>${label} · ${pick(v).length}</option>`).join('');f.value=filter;
 const b=node('.sn-save');b.setAttribute('aria-pressed',!!saved[id]);b.title=saved[id]?'Bỏ lưu':'Lưu bài';b.setAttribute('aria-label',b.title);$('span',b).textContent=saved[id]?'Đã lưu':'Lưu';
 node('.sn-index span').textContent=counter(list.indexOf(id)+1)+' / '+counter(list.length)+' ▾';
 const sel=node('.sn-index select');
 sel.innerHTML=list.map((n,i)=>`<option value="${n}">${counter(i+1)}  ${escape(window.SinhKe?.[n]?.title||byId.get(n).title)}${scores[n]?' ✓':scores[n]===false?' · Cần ôn':''}</option>`).join('');sel.value=id;
 const rest=pick(filter),total=list.filter(n=>scores[n]).length;
 node('.sn-count').textContent=!persistent?'Chỉ lưu trong phiên này':!rest.length?(filter==='again'?'Đã ôn hết câu sai':'Đã bỏ lưu hết'):filter==='again'?'Còn '+rest.length+' bài cần ôn':total?total+' / '+list.length+' bài đúng':matchMedia('(pointer:coarse)').matches?'Vuốt lên trên hình':'↑ ↓ đổi bài  ·  ← → đổi cảnh';
 node('.sn-next').innerHTML=(!rest.length?'Ba môn':list.length===1?'Ôn lại':list.indexOf(id)===list.length-1?'Từ đầu':'Bài tiếp')+icon('go');
 node('.sn-prev').disabled=list.length<2;
}

async function show(next){
 const ticket=++pending;
 stop();id=next;q=story=null;ms=0;frame=-1;url(id);storeProgress();status();
 const {s,title}=byId.get(id),idx=subjects.indexOf(s);
 node('.sn-heading div').textContent=names[s]+'  ·  '+title.split(' · ')[0];
 node('.sn-heading h2').textContent=window.SinhKe?.[id]?.title||'';
 node('.sn-scroll').scrollTop=0;
 for(const target of ['.sn-links','.sn-quiz','.sn-caption b','.sn-caption span'])node(target).replaceChildren();
 root.textContent='Đang tải hình…';
 const animated=motion.includes(id);
 try{
  await Promise.all(['loi-ke','moc-canh',animated?clips[idx]:'cac-khung'].map(js));
  if(ticket!==pending||!p?.open)return;
  q=window.SinhKe[id];node('.sn-heading h2').textContent=q.title;
  if(animated){story=window.SinhCanh[id]();root.innerHTML=story.svg}
  const anchor=window.SinhMoc[id], lab=labList.find(l=>l[3]===id),links=node('.sn-links');
  links.innerHTML=`<button class="sn-note">${icon('book')} Tra nhanh</button>
  ${lab?'<button class="sn-lab">'+icon('play')+' Mô phỏng</button>':''}
  <button class="sn-to-story" data-mn="chuyen" data-lesson="${id}">Chuyện kể</button><a href="${addr(s,id,anchor)}">Đọc bài</a><a href="${addr(s,id,anchor+'-trac-nghiem')}">Luyện thêm</a>`;
  node('.sn-to-story').onclick=stop;
  node('.sn-note').onclick=()=>{stop();reference(anchor+'-chot',s)};
  if(lab)node('.sn-lab').onclick=()=>{stop();openLab(lab[1])};

  status();ask();seek(0);
  if(!p.contains(document.activeElement))node('.sn-play').focus({preventScroll:true});
  if(!reduce.matches&&!document.hidden){ms=0;play()}
 }catch(err){
  if(ticket!==pending||!p?.open)return;
  stop();q=null;root.innerHTML='<div>Chưa tải được bài này. <button>Thử lại</button></div>';
  $('button',root).onclick=()=>show(id);console.error('Ôn nhanh',err);
 }
}
function ask(){
 const box=node('.sn-quiz');
 box.innerHTML=`<div class="sn-label">Thử đoán</div><h3>${escape(q.ask)}</h3><div class="sn-answers">
 ${q.options.map((v,i)=>`<button><b>${'ABC'[i]}</b>${escape(v)}</button>`).join('')}</div><div role="status"></div>`;
 const buttons=[...box.querySelectorAll('button')];
 buttons.forEach((b,i)=>b.onclick=()=>{
  stop();const ok=i===q.key;scores[id]=ok;storeProgress();status();
  buttons.forEach((a,k)=>{a.disabled=true;a.classList.toggle('sn-yes',k===q.key);a.classList.toggle('sn-no',k===i&&!ok)});
  if(ok&&!reduce.matches)b.animate([{transform:'scale(1)'},{transform:'scale(1.018)'},{transform:'scale(1)'}],{duration:290});
  const text=$('[role=status]',box);
  text.innerHTML=`<strong>${ok?'Đúng rồi.':'Đáp án '+('ABC'[q.key])+'.'}</strong> ${escape(q.why)} <button>Thử lại</button>`;
  $('button',text).onclick=()=>{ask();node('.sn-answers button').focus({preventScroll:true});node('.sn-quiz').scrollIntoView({block:'nearest'})};
  $('button',text).focus({preventScroll:true});
  text.scrollIntoView({block:'nearest',behavior:reduce.matches?'instant':'smooth'});
 });
}
function draw(){
 const n=Math.min(2,Math.floor(ms/phase));
 if(n!==frame){
   frame=n;
   node('.sn-caption b').textContent='0'+(frame+1);
   node('.sn-caption span').textContent=q.lines[frame];
   if(!story){
     root.innerHTML=window.SinhAnh[id][frame];
     if(!reduce.matches){
       // Guide the eye along ordered diagrams while keeping every label available.
       const parts=[...root.querySelectorAll('svg > :is(g,path,rect,circle,ellipse,line,polyline,polygon)')].slice(1);
       parts.forEach((part,j)=>part.animate([{opacity:.25},{opacity:1}],{duration:360,delay:520*j/parts.length,fill:'backwards'}));
     }
   }
   Array.from(node('.sn-steps').children).forEach((b,i)=>b.setAttribute('aria-current',i===frame?'step':'false'));
 }
 if(story)story.draw(root,ms/duration);
 Array.from(node('.sn-steps').children).forEach((b,i)=>b.style.setProperty('--amount',Math.max(0,Math.min(1,ms/phase-i))));
}
function controls(){
 const b=node('.sn-play'),label=playing?'Tạm dừng':ms>=duration?'Xem lại':'Phát';
 b.title=label;b.setAttribute('aria-label',label);
 b.innerHTML=playing?'<svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor"><rect x="4" y="3" width="4" height="14" rx="1"/><rect x="12" y="3" width="4" height="14" rx="1"/></svg>':ms>=duration?'↻':icon('play');
}
function stop(){
 playing=false;cancelAnimationFrame(raf);stamp=0;
 if(p)controls();
}
function seek(i){
 if(!q)return;
 stop();ms=phase*(i+0.84);draw();controls();
}
function play(){
 if(!q||playing||!p?.open)return;
 if(ms>=duration)ms=0;
 playing=true;controls();draw();raf=requestAnimationFrame(tick);
}
function tick(time){
 if(!playing||!p?.open)return;
 if(!stamp)stamp=time;
 if(time-stamp>=32){
   ms=Math.min(duration,ms+Math.min(150,time-stamp)*rate);
   stamp=time;draw();
   if(ms>=duration){stop();return}
 }
 raf=requestAnimationFrame(tick);
}
function toggle(){if(playing)stop();else play()}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&p)stop()});
window.addEventListener('pagehide',()=>{if(p)stop()});
reduce.addEventListener('change',()=>{if(reduce.matches&&p&&q)seek(frame)});
// One Back action returns to the reader, even after swiping across several courses.
window.addEventListener('popstate',()=>{
 const item=new URLSearchParams(location.search).get('xem');
 if(p?.open&&!item&&!document.querySelector('.mn-dialog[open]')&&!['chuyen','vong','the','neu'].some(k=>new URLSearchParams(location.search).has(k))){
   for(const child of document.querySelectorAll('dialog[open].bh-dialog,#tra-nhanh[open]'))child.close();
   p.close();
 }else if(!p&&byId.has(item))open('',item);
});
document.addEventListener('click',e=>{
 if(!p?.open||document.querySelector('.mn-dialog[open]')||e.defaultPrevented||e.button!==0||e.altKey||e.ctrlKey||e.shiftKey||e.metaKey)return;
 const a=e.target.closest('dialog a[href]');
 if(!a||a.target==='_blank'||!a.pathname?.includes('/chuong/'))return;
 // Going to a lesson replaces the temporary player entry, leaving its launching page intact.
 if(history.state?.snEntry){
  e.preventDefault();const target=a.href;
  const clean=new URL(location.href);clean.searchParams.delete('xem');
  const {snEntry,...rest}=history.state;
  try{history.replaceState(rest,'',clean)}catch{}
  p.close();location.replace(target);
 }else{url();p.close()}
});
const fromURL=new URLSearchParams(location.search).get('xem');
if(byId.has(fromURL)&&!$('dialog[open]'))open('',fromURL);
};

