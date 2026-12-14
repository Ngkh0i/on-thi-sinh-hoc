/* Cốt lõi Vi sinh · no writes to the main grade book, schedule, paper scores or older review loops. */
(()=>{
'use strict';
const store='on-thi:vi-sinh-vat:cot-loi:1:', host=document.getElementById('vsv-guide'), summary=document.querySelector('[data-vsv-entry]');
const escape=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const get=(k,n=document)=>n.querySelector(k), sel=(k,n=document)=>Array.from(n.querySelectorAll(k));
let volatile=false;
const mem=new Map();
function read(k){
 if(mem.has(k))return mem.get(k);
 try{return JSON.parse(localStorage.getItem(store+k))}catch{return null}
}
function save(k,v){
 mem.set(k,v);
 try{localStorage.setItem(store+k,JSON.stringify(v))}
 catch{volatile=true; const status=get('#vc-status'); if(status)status.textContent='Trình duyệt đang chặn lưu. Lượt này được giữ khi trang còn mở.'}
}
function ids(){
 const set=new Set(Array.from(mem.keys()).filter(k=>k.startsWith('q.')));
 try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k?.startsWith(store+'q.'))set.add(k.slice(store.length))}}catch{}
 return Array.from(set)
}
function refreshSummary(){
 if(!summary)return;
 const last=read('at'), keys=ids(), due=keys.filter(id=>read(id)?.due).length;
 if(!last||!(/^[a-z0-9-]{1,36}$/.test(last.slug))||typeof last.label!=='string')return;
 get('.vsv-goto',summary).href='cot-loi.html#'+last.slug;
 get('[data-vsv-summary]',summary).textContent='Học tiếp · '+last.label+(due?' · '+due+' câu cần ôn lại':'');
 const fast=get('.vsv-fast',summary);
 fast.href=due?'cot-loi.html#on-lai':'cot-loi.html#thu-suc';
 fast.textContent=due?'Ôn '+due+' câu còn vướng':'Thử 7 câu liên hệ';
}
if(!host){
 refreshSummary();window.addEventListener('pageshow',refreshSummary);window.addEventListener('storage',refreshSummary);return;
}
const {lessons,exam,sources,table,oral}=JSON.parse(get('#vsv-course-data').textContent);
const bySlug=new Map(lessons.map(x=>[x.id,x]));
const allQ=new Map(), tests=[];
lessons.forEach((x,j)=>{x.index=j;x.qs.forEach((q,k)=>{q.id=x.id+'.'+k;q.target=x.id;allQ.set(q.id,q)})});
exam.forEach((q,j)=>{q.id='lien-he.'+j;allQ.set(q.id,q);tests.push(q.id)});
const current=q=>read('q.'+q.id)||{};
const pending=()=>Array.from(allQ.values()).filter(q=>current(q).due);
function write(q,fields){save('q.'+q.id,{...current(q),...fields,time:Date.now()});updateSide()}
const routeNames={'so-sanh':'Bảng so sánh','thu-suc':'7 câu liên hệ','on-lai':'Ôn chỗ còn vướng','nguon':'Nguồn đối chiếu'};
const valid=x=>bySlug.has(x)||Object.hasOwn(routeNames,x);
const svg=(body,view="0 0 24 24")=>'<svg viewBox="'+view+'" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+body+'</svg>';
const icon={
 play:svg('<path stroke="none" fill="currentColor" d="M6 4.5Q6 3 7.6 3.8l12 7.2q1.5 1 0 2l-12 7.2Q6 21 6 19.5Z"/>'),
 stop:svg('<path stroke-width="4" d="M8 5V19M16 5V19"/>'),
 replay:svg('<path d="M4 11a8 8 0 1 1 2 7M4 4v7h7"/>'),
 prev:svg('<path d="M15 5l-7 7 7 7"/>'),next:svg('<path d="M9 5l7 7-7 7"/>'),
 done:svg('<path d="m4 12 5 5L20 6"/>'),
 right:svg('<path d="M4 12h16m-6-6 6 6-6 6"/>'),
 big:svg('<path d="M15 4h5v5M4 9V4h5M4 15v5h5m6 0h5v-5M20 4l-6 6m-4 4-6 6"/>'),
 loop:svg('<path d="M3 11a9 9 0 0 1 15-5l2 2V3m0 5h-5M21 13a9 9 0 0 1-15 5l-2-2v5m0-5h5"/>'),
 close:svg('<path d="m6 6 12 12M18 6 6 18"/>'),
 book:svg('<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-5-2-10 1v14"/>')
};
const num=n=>String(n).padStart(2,'0'), letters='ABCD', go=(ref,label,cls='vc-next')=>'<a class="'+cls+'" href="#'+ref+'">'+label+icon.right+'</a>';
const part=(value,slug)=>'<a class="vc-link" href="#'+escape(slug)+'">'+value+'</a>';
const move=slug=>{if(location.hash==='#'+slug)render(slug,true);else location.hash=slug};
const pageName=x=>bySlug.get(x)?.label||routeNames[x];
const linkTo=(code,txt)=>{
 const [k,num]=code.split('.'),p='vsv-ch-'+k,anchor=p+(code==='07.9'?'-so-sanh':'-muc-'+num);
 return '<a href="chuong/'+p+'.html#'+anchor+'" target="_blank" rel="noopener">'+escape(txt)+' <span aria-hidden="true">↗</span></a>'
};
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let controller=null,page='';
let round=null,tryRun=null;
const dataId=id=>get('[data-vc="'+id+'"]',host);
const navRows=(off,to)=>lessons.slice(off,to).map((r,k)=>'<a class="vc-route" data-ch="'+r.id+'" href="#'+r.id+'"><span>'+num(off+k+1)+'</span><span>'+escape(r.label)+'</span><i></i></a>').join('');
const side='<aside class="vc-side" aria-label="Lối ôn Vi sinh"><a class="vc-back" href="index.html">← Vi sinh vật</a><nav aria-label="Cốt lõi vi sinh">'+
 '<div class="vc-nav-top"><b>Vi khuẩn và nấm</b><output id="vc-counter"></output></div><div class="vc-meter" role="progressbar" aria-label="Số phần đã thử ở nhóm vi khuẩn và nấm" aria-valuemin="0" aria-valuemax="8"><span></span></div>'+
 navRows(0,8)+'<a href="#so-sanh" class="vc-pair">'+icon.book+'Bảng so sánh</a><a href="#thu-suc" class="vc-pair">'+icon.done+'Thử 7 câu liên hệ</a>'+
 '<div class="vc-nav-top"><b>Tiếp theo</b></div>'+navRows(8,11)+'<div class="vc-nav-top"><b>Khi còn thời gian</b></div>'+navRows(11,13)+
 '<a class="vc-retry" href="#on-lai">'+icon.loop+'Ôn lại <span id="vc-due">0</span></a><a class="vc-source" href="#nguon">Nguồn đối chiếu</a></nav></aside>';
host.innerHTML=side+'<div class="vc-body"><div id="vc-status" aria-live="polite"></div><div class="vc-page"></div></div><dialog class="vc-popup" aria-label="Hình trong bài"><div class="vc-caption"><b></b><button type="button" data-close aria-label="Đóng hình">'+icon.close+'</button></div><img alt=""><p></p></dialog>';
const view=get('.vc-page',host);
function updateSide(){
 const attempted=new Set(Array.from(allQ.values()).filter(q=>Number.isInteger(current(q).choice)).map(q=>q.target));
 const count=lessons.slice(0,8).filter(x=>attempted.has(x.id)).length;
 get('#vc-counter').textContent=count+'/8';get('#vc-counter').title=count+' phần đã thử trả lời. Không cần làm hết để chuyển phần.';
 get('.vc-meter').setAttribute('aria-valuenow',count);get('.vc-meter span').style.width=(count*12.5)+'%';
 get('#vc-due').textContent=pending().length;
 sel('nav a',host).forEach(a=>{
  if(a.hash==='#'+page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
  if(!a.dataset.ch)return;
  const x=bySlug.get(a.dataset.ch),due=pending().some(q=>q.target===x.id),done=attempted.has(x.id);
  get('i',a).textContent=due?'↻':done?'✓':'';
  a.title=due?'Có câu cần ôn lại':done?'Đã thử câu vận dụng':'';
 });
}
const head=(meta,title,lead,extra='')=>'<header class="vc-title"><div class="vc-row"><span class="vc-over">'+escape(meta)+'</span>'+extra+'</div><h1 tabindex="-1">'+escape(title)+'</h1>'+(lead?'<p>'+escape(lead)+'</p>':'')+'</header>';
function playerHTML(x){
 return '<section class="vc-player" aria-label="Hoạt họa từng bước"><div class="vc-stepbar" role="group" aria-label="Chọn bước">'+
  x.steps.map(([t],i)=>'<button type="button" data-step="'+i+'"><span>'+(i+1)+'</span>'+escape(t)+'</button>').join('')+
  '</div><div class="vc-scene"><div class="vc-film"><svg class="vc-svg" role="img" viewBox="'+window.vsvScenes.size+'" aria-label="'+escape(x.title)+'"></svg>'+
  '<div class="vc-controls"><button class="vc-play" type="button" data-vc="play"></button>'+
  '<button class="vc-icon" type="button" data-vc="prev" aria-label="Bước trước" title="Bước trước">'+icon.prev+'</button><input type="range" data-vc="position" min="0" max="400" step="1" value="0" aria-label="Vị trí trong hoạt họa">'+
  '<button class="vc-icon" type="button" data-vc="next" aria-label="Bước sau" title="Bước sau">'+icon.next+'</button>'+
  '<button class="vc-icon" type="button" data-vc="replay" aria-label="Phát lại bước này" title="Phát lại bước này">'+icon.replay+'</button>'+
  '<button type="button" class="vc-speed" data-vc="speed" title="Đổi tốc độ" aria-label="Đổi tốc độ hoạt họa">1×</button></div></div>'+
  '<div class="vc-caption-block"><div class="vc-over"><span data-vc="numeral"></span><button data-vc="recall" type="button" aria-pressed="false" title="Tạm che lời và nhãn để tự giải thích từng bước">Tự kể theo hình</button></div><div data-vc="caption" aria-live="polite" aria-atomic="true"></div></div></div>'+
  '<div class="vc-take"><b>Nhớ bằng một ý</b><span>'+escape(x.takeaway)+'</span></div></section>'
}
function startFilm(x){
 const svg=get('.vc-svg',view),play=dataId('play'),prev=dataId('prev'),next=dataId('next'),range=dataId('position'),speed=dataId('speed'),caption=dataId('caption'),tabs=sel('[data-step]',view);
 let frame=-1,now=0,since=0,lastPaint=-1000,raf=0,run=false,limit=4,pace=1,scrollFreeze=false;
 const recall=dataId('recall'),numeral=dataId('numeral'),player=get('.vc-player',view),memo=get('.vc-take',view),original=memo.innerHTML;
 let stored=read('step.'+x.id),hiding=false,first=motion.matches&&!stored;
 const duration=6000;
 function show(v,force=false){
  now=Math.max(0,Math.min(v,4));
  let at=Math.min(3,Math.floor(now)),u=now-at;
  if(now>0&&Number.isInteger(now)&&!run){at=now-1;u=1}
  const [name,title,body,terms]=x.steps[at];
  if(frame!==at||force){
   frame=at;tabs.forEach((b,j)=>b.setAttribute('aria-pressed',j===at));
   prev.disabled=at===0;next.disabled=at===3;
   numeral.textContent='Bước '+(at+1)+' / 4';
   caption.innerHTML=hiding?'<h2>Bạn thấy gì?</h2><p>'+escape(x.recall[at])+'</p>':'<h2>'+escape(title)+'</h2><p>'+escape(body)+'</p><div class="vc-terms">'+terms.split(' / ').map(str=>{const [vn,en]=str.split(' · ');return '<span><strong>'+escape(vn)+'</strong>'+(en?' <em>'+escape(en)+'</em>':'')+'</span>'}).join('')+'</div>';
   svg.setAttribute('aria-label',hiding?x.recall[at]:name+'. '+body);
   range.setAttribute('aria-valuetext','Bước '+(at+1)+' trên 4. '+(hiding?'Hãy kể lại hình':name));
   if(stored!==at){save('step.'+x.id,at);stored=at}
  }
  range.value=Math.round(now*100);
  svg.innerHTML=window.vsvScenes.draw(x.id,at,stepEase(u));
 }
 const stepEase=u=>Math.min(1,u*1.27);
 function status(){
  const end=now>=3.999;
  const title=run?'Tạm dừng':end?'Xem lại':(first||now<.02)?'Phát 4 bước':'Phát tiếp';
  play.innerHTML=(run?icon.stop:end?icon.replay:icon.play)+'<span>'+title+'</span>';play.setAttribute('aria-label',title+' hoạt họa');
 }
 function stop(){cancelAnimationFrame(raf);run=false;status()}
 function tick(t){
  if(!run)return;
  if(t-lastPaint>=40){
   const advance=since?Math.min(100,t-since)*pace/duration:0;since=t;lastPaint=t;
   if(now+advance>=limit){
    stop();show(limit);status();return;
   }
   show(now+advance);
  }
  raf=requestAnimationFrame(tick);
 }
 function launch(start,end=4){
  first=false;stop();limit=end;run=true;since=0;lastPaint=-1000;show(start);status();raf=requestAnimationFrame(tick);
 }
 function jump(k){
  if(k<0||k>3)return;
  first=false;
  if(motion.matches){stop();show(k+1);status()}else launch(k,k+1);
 }
 recall.onclick=()=>{
  const restore=frame;
  stop(); hiding=!hiding;
  player.classList.toggle('vc-recalling',hiding);
  recall.setAttribute('aria-pressed',String(hiding));
  recall.title=hiding?'Đối chiếu với hình có nhãn và lời giải':'Tạm che lời và nhãn để tự giải thích từng bước';
  recall.textContent=hiding?'Hiện lời giải':'Tự kể theo hình';
  memo.innerHTML=hiding?'<b>Thử nói một câu</b><span>Có gì thay đổi, vì sao, rồi dẫn tới điều gì? Nhấn “Hiện lời giải” để đối chiếu.</span>':original;
  tabs.forEach((b,j)=>{b.lastChild.textContent=hiding?'Bước '+(j+1):x.steps[j][0]});
  if(restore===now)now+=.001;
  show(now,true);status()
 };
 tabs.forEach((b,k)=>b.onclick=()=>jump(k));
 play.onclick=()=>{if(run){stop();return}launch(first||now>=3.999?0:now)};
 speed.onclick=()=>{pace=pace===1?1.5:pace===1.5?.75:1; speed.textContent=String(pace).replace('.',',')+'×'};
 prev.onclick=()=>jump(frame-1);next.onclick=()=>jump(frame+1);dataId('replay').onclick=()=>launch(frame,frame+1);
 range.oninput=()=>{first=false;stop();show(+range.value/100);status()};
 const pauseOnHide=()=>{if(document.hidden)stop()};
 const reduced=()=>{if(motion.matches){stop();show(frame+1);status()}};
 const obs=new IntersectionObserver(rows=>{if(rows[0].intersectionRatio>0)scrollFreeze=true;else if(scrollFreeze&&run)stop()},{threshold:0});
 obs.observe(svg);
 document.addEventListener('visibilitychange',pauseOnHide);motion.addEventListener('change',reduced);
 const saved=Number.isInteger(stored)&&stored>=0&&stored<=3?stored:0;
 show(saved+(motion.matches?1:0.001));status();
 controller={stop,dispose(){stop();obs.disconnect();document.removeEventListener('visibilitychange',pauseOnHide);motion.removeEventListener('change',reduced)}};
}
function photoView(x){
 const [file,name,hint,alt,code]=x.image;
 return '<figure class="vc-photo"><button type="button" data-zoom aria-label="Phóng to hình trong bài"><img loading="lazy" alt="'+escape(alt)+'" src="../web-assets/'+escape(file)+'"><span>'+icon.big+'Phóng to</span></button>'+
 '<figcaption><small>Hình trong bài '+escape(code.replace('-', '–'))+'</small><b>'+escape(name)+'</b><p>'+escape(hint)+'</p></figcaption></figure>'
}
function inspectPhoto(x){
 const dialog=get('dialog',host);
 get('[data-zoom]',view).onclick=()=>{
  controller?.stop();const [file,name,hint,alt]=x.image;
  get('b',dialog).textContent=name;get('p',dialog).textContent=hint;get('img',dialog).alt=alt;get('img',dialog).src='../web-assets/'+file;
  dialog.showModal();
 };
 get('[data-close]',dialog).onclick=()=>dialog.close();
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
}
function lesson(x){
 const i=x.index,sub=i<8?'Trọng tâm':i<11?'Tiếp theo':'Nhánh thêm';
 const next=i===7?'so-sanh':i===10?'on-lai':lessons[i+1]?.id||'so-sanh';
 const hint=i===0?part('Đã nắm? Thử ngay 7 câu','thu-suc'):part('So hai nhóm','so-sanh');
 view.innerHTML=head(sub+'  /  '+num(i+1)+'   ·   '+x.label,x.title,x.lead,hint)+playerHTML(x)+
 '<div class="vc-under"><button type="button" class="vc-link" data-ask>Thử trả lời ngay ↓</button>'+go(next,i===7?'Chốt hai cặp so sánh':i===10?'Xem chỗ còn vướng':pageName(next))+'</div>'+
 '<section class="vc-depth"><div><div class="vc-over">Hiểu cơ chế</div>'+x.detail.map(([h,p])=>'<h3>'+escape(h)+'</h3><p>'+escape(p)+'</p>').join('')+'</div>'+photoView(x)+'</section>'+
 '<section id="vc-quiz" class="vc-quiz" aria-label="Tự kiểm"></section>'+
 '<footer class="vc-reference"><b>Nếu cần xem kỹ hơn</b><div>'+x.links.map(([code,name])=>linkTo(code,name)).join('')+'</div>'+part('Xem nguồn đối chiếu','nguon')+'</footer>';
 startFilm(x);inspectPhoto(x);
 let box=get('#vc-quiz',view);
 function select(k,focus=false){
  box.innerHTML='<div class="vc-row"><div class="vc-over">Tự kiểm ngay</div><div class="vc-swap">'+[0,1].map((u,j)=>'<button type="button" data-task="'+j+'" aria-pressed="'+(j===k)+'">'+(j===0?'Câu chính':'Đổi dữ kiện')+'</button>').join('')+'</div></div><div data-box></div>';
  sel('[data-task]',box).forEach((el,j)=>el.onclick=()=>select(j,true));
  question(get('[data-box]',box),x.qs[k],{showSaved:true,after:()=>go(next,i===7?'Chốt hai cặp so sánh':pageName(next))});
  if(focus)focusBox(box)
 }
 select(x.qs.findIndex(q=>current(q).due)===1?1:0);
 get('[data-ask]',view).onclick=()=>{controller.stop();focusBox(box)};
}
function focusBox(box){
 const title=get('h2',box);
 if(title)title.focus({preventScroll:true});
 box.scrollIntoView({block:'start',behavior:'instant'})
}
function ordered(n,qid,attempt){
 // A fresh permutation belongs to the displayed question only. Persist the canonical option index.
 const ids=Array.from({length:n},(_,i)=>i);
 let state=Array.from(qid).reduce((x,ch)=>(Math.imul(x,31)+ch.charCodeAt(0))>>>0,673+537*attempt);
 for(let i=n-1;i>0;i--){state=(Math.imul(state,1664525)+1013904223)>>>0;let j=((state>>>5)%(i+1));[ids[i],ids[j]]=[ids[j],ids[i]]}
 return ids;
}
function question(el,q,mode){
 let rec=current(q),picked=mode.showSaved&&Number.isInteger(rec.choice)?rec.choice:null;
 let order=ordered(q.options.length,q.id,Math.max(0,(rec.n||0)-(picked===null?0:1)));
 let pin=!!(mode.showSaved&&rec.flag||mode.route&&!mode.showSaved&&mode.skip&&rec.flag);
 function draw(){
  const done=picked!==null,correct=picked===q.key,ix=n=>letters[order.indexOf(n)];
  el.innerHTML='<h2 tabindex="-1">'+escape(q.q)+'</h2><div class="vc-answers" role="group" aria-label="Chọn một phương án">'+order.map((j,k)=>{
   const type=done?(j===q.key?' good':j===picked?' bad':''):'';
   return '<button type="button" data-option="'+j+'" class="vc-option'+type+'" '+(done?'disabled':'')+'><strong>'+letters[k]+'</strong><span>'+escape(q.options[j])+'</span>'+(type?'<b>'+(j===q.key?'Đúng':'Bạn chọn')+'</b>':'')+'</button>'
  }).join('')+'</div>'+
  '<div class="vc-checkline"><label><input type="checkbox" data-pin '+(pin?'checked':'')+'> Tôi chưa chắc, để tôi ôn lại</label><span class="vc-saved" aria-live="polite"></span></div>'+
  (done?'<div class="vc-feedback'+(correct?' is-right':'')+'" tabindex="-1"><b>'+(correct?'Đúng · '+ix(q.key):'Bạn chọn '+ix(picked)+' · Đáp án đúng là '+ix(q.key))+'</b>'+
   '<p>'+escape(q.notes[picked])+'</p>'+(!correct?'<p><strong>'+escape(q.options[q.key])+'</strong> '+escape(q.notes[q.key])+'</p>':'')+
   '<details><summary>Vì sao loại các phương án còn lại?</summary>'+order.filter(j=>j!==picked&&j!==q.key).map(j=>'<p><b>'+ix(j)+'. '+escape(q.options[j])+'</b> '+escape(q.notes[j])+'</p>').join('')+'</details>'+
   (mode.route?'<a href="#'+q.target+'">Xem lại hình · '+escape(pageName(q.target))+'</a>':'')+'</div>':'')+
  '<div class="vc-qfoot">'+(done&&mode.showSaved&&!mode.skip?'<button type="button" class="vc-link" data-again>Thử lại câu này</button>':'<span></span>')+
  (done?mode.after():mode.skip?'<button type="button" class="vc-link" data-pass>Tôi chưa nhớ, để ôn lại →</button>':'')+'</div>';
  function announce(){
   const line=get('.vc-saved',el);
   line.textContent=(done||pin||current(q).due)?current(q).due?'Đã vào lượt ôn lại':done?'Đã trả lời đúng':'':'';
  }
  announce();
  sel('[data-option]',el).forEach(btn=>btn.onclick=()=>{
   if(picked!==null)return;
   picked=Number(btn.dataset.option);
   write(q,{choice:picked,flag:pin,due:pin||picked!==q.key,n:(current(q).n||0)+1});
   mode.record?.(picked);draw();
   const fb=get('.vc-feedback',el);fb.focus({preventScroll:true});
   if(fb.getBoundingClientRect().bottom>innerHeight-34)fb.scrollIntoView({block:'center',behavior:'instant'});
  });
  get('[data-pin]',el).onchange=e=>{
   pin=e.target.checked;
   write(q,{flag:pin,due:pin||(done?!correct:current(q).choice!==q.key&&Number.isInteger(current(q).choice))});
   announce();
  };
  const pass=get('[data-pass]',el);
  if(pass)pass.onclick=()=>{write(q,{due:true,flag:true});mode.record?.(-1);mode.advance()};
  const again=get('[data-again]',el);
  if(again)again.onclick=()=>{picked=null;pin=false;order=ordered(q.options.length,q.id,current(q).n||0);draw();focusBox(el)};
  const onward=get('[data-advance]',el);if(onward)onward.onclick=mode.advance;
 }
 draw();
}

function comparePage(){
 view.innerHTML=head('Chốt phần trọng tâm','Hai cặp so sánh, cùng một bảng','Đọc ngang từng hàng. So vi khuẩn với hai cột nấm trước, rồi so hai cột nấm với nhau.',part('Tự kiểm trước','thu-suc'))+
  '<div class="vc-compare"><table><caption>Những mẫu điển hình trong bài</caption><thead><tr><th scope="col">Xét điểm nào?</th><th scope="col">Vi khuẩn</th><th scope="col">Nấm men</th><th scope="col">Nấm sợi</th></tr></thead><tbody>'+
  table.map(row=>'<tr><th scope="row">'+escape(row[0])+'</th>'+row.slice(1).map(x=>'<td>'+escape(x)+'</td>').join('')+'</tr>').join('')+
  '</tbody></table></div><div class="vc-oral"><div class="vc-over">Thử nói bằng lời của mình</div><p>Mỗi cặp chỉ cần nói được một điểm chung, hai điểm khác và lý do một dấu hiệu có thể đánh lừa bạn.</p>'+
  oral.map(([q,a])=>'<h2>'+escape(q)+'</h2><details><summary>Đối chiếu cách trả lời</summary><p>'+escape(a)+'</p></details>').join('')+'</div>'+
  '<div class="vc-finish"><strong>Khi nào nên chuyển phần?</strong><p>Nếu đã giải thích được hai cặp và phân biệt tăng số với tăng sinh khối, hãy thử 7 câu. Mỗi câu vướng chỉ dẫn về một phần cần xem lại.</p><div class="vc-row">'+part('Sang virus','virus')+go('thu-suc','Làm 7 câu liên hệ')+'</div></div>';
}
function openRun(){
 let st=read('check');
 if(!st||!Number.isInteger(st.at)||st.at<0||st.at>tests.length||!Array.isArray(st.selections)||!st.selections.every(v=>Number.isInteger(v)&&v>=-1&&v<4))st={at:0,selections:[]};
 return st
}
function check(){
 tryRun=openRun();
 const j=tryRun.at;
 if(j>=tests.length){endCheck();return}
 const q=allQ.get(tests[j]);
 const answered=tryRun.selections[j]>=0&&Number.isInteger(current(q).choice);
 view.innerHTML=head('Tự kiểm  /  '+(j+1)+' trên 7','Ghép các dấu hiệu','Chọn ý giải thích đủ dữ kiện nhất. Không tính vào điểm thi thử. Đang làm đến đâu, trang sẽ nhớ đến đó.',part('Bảng so sánh','so-sanh'))+
  '<div class="vc-pips">'+tests.map((id,n)=>'<i class="'+(n<j?'filled':n===j?'active':'')+'"></i>').join('')+'</div>'+
  '<section class="vc-quiz vc-checkup" data-check></section><div class="vc-under">'+part('Để sau, về phần đang học',read('lesson')?.slug||'nhin-hinh')+part('Ôn câu còn vướng','on-lai')+'</div>';
 question(get('[data-check]',view),q,{route:true,skip:true,showSaved:answered,record:v=>{tryRun.selections[j]=v;save('check',tryRun)},after:()=>'<button class="vc-next" type="button" data-advance>'+(j===tests.length-1?'Xem phần cần ôn':'Câu tiếp')+icon.right+'</button>',advance:()=>{tryRun.at=j+1;save('check',tryRun);render('thu-suc',true)}})
}
function endCheck(){
 const sel=tryRun.selections,ok=sel.filter((k,j)=>k===exam[j]?.key).length;
 const todo=pending().filter(q=>bySlug.get(q.target)?.index<8);
 const concepts=[...new Set(todo.map(q=>q.target))];
 view.innerHTML=head('Tự kiểm  /  Đã đi hết 7 câu','Đến đây, nên học gì tiếp?','Bạn trả lời đúng '+ok+'/7 câu trong lượt này. Đây là cách tìm chỗ cần xem lại, không dùng để dự báo điểm thi.')+
 '<div class="vc-finish"><h2>'+(todo.length?'Chỉ xem lại chỗ còn vướng':'Có thể dừng phần vi khuẩn và nấm')+'</h2><p>'+
 (todo.length?'Bạn có '+todo.length+' câu sai hoặc chưa chắc thuộc '+concepts.length+' phần trọng tâm. Chọn một phần, kể lại cơ chế rồi thử lại câu đã vướng.':'Thử nói hai câu trả lời trong bảng so sánh. Nếu giải thích được vì sao, hãy nghỉ hoặc chuyển qua virus. Bạn không cần làm lại cả bộ.')+'</p>'+
 (concepts.length?'<div class="vc-chips">'+concepts.map(id=>part(escape(pageName(id)),id)).join('')+'</div>':'')+
 '<div class="vc-row">'+part('Đối chiếu hai cặp','so-sanh')+(todo.length?go('on-lai','Ôn chỗ còn vướng'):go('virus','Sang virus'))+'</div></div>'+
 '<ol class="vc-results">'+exam.map((q,k)=>'<li><span>'+num(k+1)+'</span><a href="#'+q.target+'">'+escape(pageName(q.target))+'</a><strong>'+(current(q).due?(sel[k]===q.key?'Đúng · chưa chắc':sel[k]<0?'Để ôn lại':'Cần xem lại'):sel[k]===q.key?'Đúng':'Đã ôn đúng')+'</strong></li>').join('')+'</ol>'+
 '<div class="vc-under"><button type="button" class="vc-link" data-new>Làm lại 7 câu</button>'+part('Quay về hình đầu','nhin-hinh')+'</div>';
 get('[data-new]',view).onclick=()=>{save('check',{at:0,selections:[]});render('thu-suc',true)};
}
function chooseReview(){
 const due=pending();
 const queued=read('round');
 round=Array.isArray(queued?.list)&&queued.list.every(id=>allQ.has(id))&&Number.isInteger(queued.at)&&queued.at>=0&&queued.at<queued.list.length?queued:null;
 if(round)while(round.at<round.list.length&&!current(allQ.get(round.list[round.at])).due)round.at++;
 if(round?.at>=round?.list.length)round=null;
 if(round&&due.length){showRound();return}
 const topics=[...new Set(due.map(q=>q.target))];
 const main=lessons.slice(8,11).find(x=>!x.qs.some(q=>current(q).choice===q.key));
 const saved=read('lesson')?.slug;
 view.innerHTML=head('Ôn đến khi hết','Chỗ còn vướng',due.length?'Chỉ những câu bạn trả lời sai hoặc đánh dấu chưa chắc mới trở lại. Mỗi câu xuất hiện một lần trong một lượt.':'Hiện không có câu sai hay đánh dấu chưa chắc trong Cốt lõi vi sinh. Các bài tập chương và điểm thi thử được lưu riêng.')+
 '<div class="vc-finish">'+
 (due.length?'<h2>'+due.length+' câu · '+topics.length+' phần</h2><p>Nếu muốn xem lại cơ chế, bấm tên phần. Bạn có thể dừng giữa lượt. Khi trả lời đúng và không đánh dấu lại, câu đó sẽ ra khỏi danh sách.</p><div class="vc-chips">'+topics.map(id=>part(escape(pageName(id))+' ('+due.filter(q=>q.target===id).length+')',id)).join('')+'</div><button class="vc-next" type="button" data-start>Ôn '+due.length+' câu'+icon.right+'</button>':
 '<h2>Chọn một điểm dừng</h2><p>'+(openRun().at===7?'Nếu bạn giải thích được hai cặp so sánh, hôm nay có thể dừng ở đây. Khi muốn học tiếp, ưu tiên virus, nguyên sinh vật và định danh.':'Bạn có thể dừng ở đây. Nếu muốn kiểm tra phần trọng tâm, thử bảy câu liên hệ trước khi quyết định có cần đọc lại.')+'</p><div class="vc-row">'+go('thu-suc',openRun().at===7?'Xem lượt tự kiểm':'Thử 7 câu')+(main?part('Tiếp theo · '+escape(main.label),main.id):part('Bảng so sánh','so-sanh'))+'</div>')+'</div>'+
 '<div class="vc-under">'+part('Trở lại bài học',valid(saved)?saved:'nhin-hinh')+'<a href="on-lai.html">Tiến độ môn Vi sinh vật →</a></div>';
 const btn=get('[data-start]',view);
 if(btn)btn.onclick=()=>{round={list:due.map(q=>q.id),at:0};save('round',round);showRound();topView(true)}
}
function showRound(){
 const q=allQ.get(round.list[round.at]);
 view.innerHTML=head('Ôn lại  /  '+(round.at+1)+' trên '+round.list.length, pageName(q.target),'Thử nhận ra điều kiện quyết định đáp án. Nếu cần thêm một lượt, đánh dấu “Tôi chưa chắc”.')+
  '<div data-round class="vc-quiz vc-checkup"></div><div class="vc-under"><button type="button" class="vc-link" data-leave>Dừng ở đây</button>'+part('Xem cơ chế',q.target)+'</div>';
 question(get('[data-round]',view),q,{route:true,showSaved:false,record:()=>{},after:()=>'<button data-advance class="vc-next" type="button">'+(round.at+1===round.list.length?'Kết thúc lượt':'Tiếp theo')+icon.right+'</button>',advance:()=>{
  round.at++;while(round.at<round.list.length&&!current(allQ.get(round.list[round.at])).due)round.at++;
  if(round.at>=round.list.length){round=null;save('round',null);chooseReview()}else{save('round',round);showRound()}
  topView(true);
 }});
 get('[data-leave]',view).onclick=()=>{const last=read('lesson')?.slug;move(valid(last)?last:'so-sanh')};
}
function references(){
 view.innerHTML=head('Tài liệu  /  Vi sinh vật','Căn cứ cho từng phần','Hình động vẽ lại cơ chế, lược bớt thành phần và không biểu diễn thời gian thực. Những hình trong bài được dùng lại từ trang chương. Số trang tính theo tệp bài giảng.')+
 '<div class="vc-biblio">'+lessons.map(x=>'<section><h2><a href="#'+x.id+'">'+num(x.index+1)+' · '+escape(x.label)+'</a></h2><p>'+escape(x.slides)+'</p><div class="vc-links">'+x.refs.map(k=>'<a target="_blank" rel="noopener" href="'+escape(sources[k][1])+'">'+escape(sources[k][0])+' ↗</a>').join('')+'</div></section>').join('')+
 '</div><p><a href="tai-lieu-tham-khao.html">Nguồn hình và tài liệu tham khảo của môn →</a></p>';
}
function topView(focus){
 const h=get('h1',view);
 if(focus){h?.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'})}
 const active=get('a[aria-current]',host);
 const aside=get('.vc-side',host);
 if(active&&aside.clientHeight<aside.scrollHeight){
  const y=active.offsetTop-aside.scrollTop;
  if(y+active.offsetHeight>aside.clientHeight||y<0)aside.scrollTop=active.offsetTop-aside.clientHeight*.5;
 }
}
function render(id,focus){
 if(!valid(id))id='nhin-hinh';
 page=id;controller?.dispose();controller=null;
 if(bySlug.has(id)){lesson(bySlug.get(id));save('lesson',{slug:id})}
 else if(id==='so-sanh')comparePage();
 else if(id==='thu-suc')check();
 else if(id==='on-lai')chooseReview();
 else references();
 if(id!=='nguon')save('at',{slug:id,label:pageName(id)});
 document.title=pageName(id)+' · Cốt lõi vi sinh';
 updateSide();topView(focus);
}
function start(){let id=location.hash.slice(1); if(!id)id=read('at')?.slug;render(id,false)}
window.addEventListener('hashchange',()=>render(location.hash.slice(1)||read('lesson')?.slug,true));
window.addEventListener('pagehide',()=>controller?.stop());
window.addEventListener('storage',e=>{if(!e.key||e.key.startsWith(store)){mem.clear();updateSide()}});
window.addEventListener('pageshow',e=>{if(e.persisted)updateSide()});
host.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');if(!a||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey)return;
 if(a.hash==='#'+page){e.preventDefault();topView(true)}
});
start();
})();

