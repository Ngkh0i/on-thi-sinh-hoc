window.HocNho = function({catalog,slug,code,addr,icon,js,zoom,reference,load,save,names}){
 const $=(s,h=document)=>h.querySelector(s),all=(s,h=document)=>Array.from(h.querySelectorAll(s));
 const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const pad=n=>String(n).padStart(2,'0'),group=Object.keys(catalog);
 const chapters={},cards={},subj=['Tế bào','Vi sinh','SHPT & Di truyền'];
 for(const s of group)for(const [id,title,,parts] of catalog[s]){
   chapters[id]={s,id,name:title.split(' · ').at(-1),parts};
   parts.forEach(([name,key],i)=>cards[key]={c:id,i,key,name,s});
 }
 const every=Object.keys(chapters),allCards=Object.keys(cards),files=['nho-te-bao','nho-vi-sinh','nho-gen','pho-nho','muc-qua-trinh','vong-nang-luong','vong-dieu-hoa','vong-vi-sinh','vong-chuyen-hoa','vong-gen','vong-tin-hieu'];
 const loops={
 'phan-hoi':['vn04',7],'duong-phan':['vn05',3],krebs:['vn05',4],calvin:['vn06',5],'chu-ky':['vn08',3],apoptosis:['vn09',5],camp:['vn09',7],
 'duong-cong':['vsv-ch-06',2],'nam-men':['vsv-ch-07',6],'nam-soi':['vsv-ch-08',3],'tao-nau':['vsv-ch-09-10',5],nad:['vsv-tuan-14',2],
 'sao-chep':['shpt-ch-02',2],'lac-trp':['shpt-ch-03',3],'gap-cuon':['shpt-ch-06',3]};
 const loopKeys=Object.keys(loops),scope=slug?every.filter(c=>chapters[c].s===slug):every;
 const lead=chapters[code]?code:['vn05','vsv-ch-08','shpt-ch-03'][group.indexOf(slug)]||'shpt-ch-03';
 const localKey=(id,part)=>loopKeys.find(k=>loops[k][0]===id&&(!part||loops[k][1]===part));
 const loopFor=id=>localKey(id)||(chapters[id].s===group[2]?'lac-trp':chapters[id].s===group[1]?'nam-men':'krebs');
 const firstLoop=lead==='vn05'?'krebs':loopFor(lead);
 const cases={
  plc:['vn09',7],akt:['vn09',8],no:['vn09',9],chet:['vn09',5],thoi:['vn08',3],co:['vn07',6],proton:['vn05',9],anh:['vn06',4],
  trp:['shpt-ch-03',3],histone:['shpt-ch-04',3],noi:['shpt-ch-03',5],mirna:['shpt-ch-04',4],'luan-chuyen':['shpt-ch-06',4],tham:['shpt-ch-08',1],'bat-hoat-x':['shpt-ch-09',4],'can-tro':['shpt-ch-10',4],
  'co-bop':['vsv-ch-09-10',4],'hai-nhan':['vsv-ch-09-10',4],'nam-nhay':['vsv-ch-09-10',8],nguoc:['vsv-ch-07',5],men:['vsv-ch-07',5],'dau-vet':['vsv-ch-12',4],'khoi-luong':['vsv-tuan-13',3],'hieu-suat':['vsv-tuan-14',4]
 };
 const caseIds=Object.keys(cases),casePool=caseIds.filter(k=>scope.includes(cases[k][0]));
 const related=(id,part)=>caseIds.filter(k=>cases[k][0]===id&&(!part||cases[k][1]===part));
 const nextCase=(ids)=>{
   const state=load('tinh-huong');
   return ids.find(k=>state[k]?.some(q=>q?.right===false))||ids.find(k=>![0,1,2].every(i=>state[k]?.[i]?.right))||ids[0];
 };
 const bestMatch=(id,n)=>{
   const options=related(id,n);
   return options.includes(lastCase)?lastCase:nextCase(options);
 };
 const questionFor=(id,n)=>bestMatch(id,n)||bestMatch(id)||nextCase(caseIds.filter(k=>chapters[cases[k][0]].s===chapters[id].s));
 const labels={chuyen:'Chuyện kể',neu:'Nếu…',vong:'Chu trình',the:'Thẻ nhớ'},modes=Object.keys(labels);
 const record=()=>load('tri-nho'),today=()=>Date.now();
 let mem=record(),box,content,live,mode,choice,current=lead,lastLoop=firstLoop,lastCase=null,ticket=0,detach=()=>{},onKey=null,silentClose=false,backURL,currentPart=1;
 const tag=(m,id,label,cls='')=>`<button type="button" class="mn-open ${cls}" data-mn="${m}" data-lesson="${esc(id)}">${label}</button>`;
 const keyFor=(id,n)=>chapters[id].parts[n-1][1],byCourse=s=>allCards.filter(k=>!s||cards[k].s===s);
 const due=(list=allCards)=>list.filter(k=>mem[k]?.due<=today());
 function dock(){
  const area=$('.front-spread,.bh-course');if(!area)return;
  const counts=byCourse(slug),chaptersCount=scope.length,loopsCount=loopKeys.filter(k=>scope.includes(loops[k][0])).length;
  area.insertAdjacentHTML('afterend',`<nav class="mn-dock" aria-label="Ghi nhớ theo chủ đề">
   ${tag('chuyen',lead,`<i>${icon('book')}</i><span><b>Học qua chuyện kể</b><small>${chaptersCount} chuyện · Ghép vai</small></span>`)}
   ${tag('neu',nextCase(casePool),`<i><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20v-6Q12 8 5 8H3m18 0h-2q-7 0-7 6M7 4 3 8l4 4m10-8 4 4-4 4"/><circle cx="12" cy="20" r="1.8"/></svg></i><span><b>Nếu… thì sao?</b><small data-neu-info>${casePool.length} chuyện · Hai kết cục</small></span>`,'nr-entry')}
   ${tag('vong',firstLoop,`<i><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10a8 8 0 0 1 14-4l2 3m0-5v5h-5M20 14a8 8 0 0 1-14 4l-2-3m0 5v-5h5"/></svg></i><span><b>Chu trình & điều hòa</b><small>${loopsCount} hoạt ảnh · Xếp bước</small></span>`)}
   ${tag('the','hom-nay',`<i><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9H2V3h14v2M6 7h15v13H6zM10 13l3 3 5-5"/></svg></i><span><b>Nhớ lại 5 ý</b><small data-card-info>${counts.length} thẻ · Tự kiểm</small></span>`)}
  </nav>`);
  refreshDock();
 }
 function caseLabel(k, state){
   const a=state[k]||[],done=a.filter(q=>q?.right).length;
   const sign=a.some(q=>q?.right===false)?'↺ ':done===3?'✓ ':done?done+'/3 · ':'';
   return sign+NgaRe[k].topic;
 }
 function refreshDock(){
  if(box&&mode==='neu'&&window.NgaRe){
   const state=load('tinh-huong');
   all('.mn-picker option',box).forEach(o=>{if(NgaRe[o.value])o.textContent=caseLabel(o.value,state)});
  }
  const spot=$('[data-card-info]');if(!spot)return;
  const set=byCourse(slug),n=due(set).length,seen=set.filter(k=>mem[k]).length;
  const alt=$('[data-neu-info]'),recorded=load('tinh-huong');
  if(alt){
   const total=casePool.reduce((v,k)=>v+(recorded[k]?.filter(a=>a?.right).length||0),0);
   const wrong=casePool.reduce((v,k)=>v+(recorded[k]?.filter(a=>a?.right===false).length||0),0);
   alt.classList.toggle('mn-due-now',!!wrong);
   alt.textContent=wrong?wrong+' câu cần ôn':total?total+' / '+casePool.length*3+' câu đúng':casePool.length+' chuyện · Hai kết cục';
   alt.closest('button').dataset.lesson=nextCase(casePool);
  }
  spot.classList.toggle('mn-due-now',n>0);spot.textContent=n?n+' thẻ đến hẹn':seen?seen+'/'+set.length+' thẻ đã ôn':set.length+' thẻ · Tự kiểm';
 }
 dock();
 all('.bh-ch .bh-row').forEach((row,i)=>{
  const id=scope[i];row.insertAdjacentHTML('beforeend',tag('chuyen',id,'Chuyện kể','bh-act')+(related(id).length?tag('neu',related(id)[0],'Nếu… thì sao?','bh-act'):'')+(localKey(id)?tag('vong',localKey(id),'Hoạt ảnh','bh-act'):'')+tag('the',keyFor(id,1),'Thẻ nhớ','bh-act'));
 });
 if(chapters[code]){
   $('.bh-mini')?.insertAdjacentHTML('beforeend',tag('chuyen',code,'Chuyện kể','bh-act bh-link')+(related(code).length?tag('neu',related(code)[0],'Nếu… thì sao?','bh-act bh-link'):'')+(localKey(code)?tag('vong',localKey(code),'Chu trình','bh-act bh-link'):''));
   all('.chapter-subsection').forEach((part,i)=>{
     const hit=localKey(code,i+1),paths=related(code,i+1);
     $('.bh-part',part)?.insertAdjacentHTML('beforeend',(hit?tag('vong',hit,'Xem chuyển động','bh-act'):'')+tag('the',part.id,'Thẻ nhớ','bh-act')+paths.map(k=>tag('neu',k,paths.length===1?'Nếu… thì sao?':({nguoc:'Phản hồi',men:'Lên men','co-bop':'Không bào','hai-nhan':'Hai nhân'})[k],'bh-act')).join(''));
   });
 }
 window.addEventListener('pageshow',()=>{mem=record();refreshDock()});
 window.addEventListener('storage',()=>{mem=record();refreshDock()});
 function requested(){
  const a=new URLSearchParams(location.search);
  if(chapters[a.get('chuyen')]&&Object.hasOwn(chapters,a.get('chuyen')))return ['chuyen',a.get('chuyen')];
  if(caseIds.includes(a.get('neu')))return ['neu',a.get('neu')];
  if(loopKeys.includes(a.get('vong')))return ['vong',a.get('vong')];
  if(a.get('the')==='hom-nay'||Object.hasOwn(cards,a.get('the')))return ['the',a.get('the')];
 }
 function writeUrl(m,value,first=false){
   const u=new URL(location.href);for(const k of [...modes,'xem'])u.searchParams.delete(k);
   u.searchParams.set(m,value);
   try{
    if(first&&!requested())history.pushState({...history.state,mnEntry:true},'',u);
    else history.replaceState(history.state,'',u);
   }catch{}
 }
 function stop(){detach();detach=()=>{};onKey=null}
 function close(){
   if(!box)return;
   stop();++ticket;
   const old=box;box=null;
   if(old.open)old.close();old.remove();
   refreshDock();
   if(!silentClose&&requested()){
    if(history.state?.mnEntry)history.back();
    else try{history.replaceState(history.state,'',backURL)}catch{}
   }
   silentClose=false;
 }
 const button=(label,action,cls='')=>`<button type="button" class="${cls}" data-do="${action}">${label}</button>`;
 const find=key=>$('[data-do="'+key+'"]',box);
 function connect(key,cb){const el=find(key);if(el)el.onclick=cb}
 function announce(s){live.textContent=s}
 function bottom(id,part,extra=''){
   const sec=keyFor(id,part),{s}=chapters[id];
   const path=bestMatch(id,part)||(mode==='chuyen'?bestMatch(id):null);
   if(path&&mode!=='neu')extra=tag('neu',path,'Nếu… thì sao?')+extra;
   return `<div class="mn-deeper">${extra}${button('Tra ý chính','notes')}<a href="${addr(s,id,sec)}">Đọc bài</a><a href="${addr(s,id,sec+'-trac-nghiem')}">Luyện thêm ${icon('go')}</a></div>`;
 }
 function hookNotes(id,part,pause=()=>{}){
   connect('notes',()=>{pause();reference(keyFor(id,part)+'-chot',chapters[id].s)});
 }
 function chapterItems(key){
  return group.map((s,i)=>`<optgroup label="${names[s]}">${every.filter(c=>chapters[c].s===s).map((id,j)=>`<option value="${id}">${pad(j+1)} · ${esc(key(id))}</option>`).join('')}</optgroup>`).join('');
 }
 function nav(){
   for(const tab of all('.mn-tab',box))tab.setAttribute('aria-pressed',tab.dataset.mode===mode);
   const picker=$('.mn-picker',box),answers=load('tinh-huong');
   picker.innerHTML=mode==='neu'?group.map(s=>`<optgroup label="${names[s]}">${caseIds.filter(k=>chapters[cases[k][0]].s===s).map(k=>`<option value="${k}">${esc(caseLabel(k,answers))}</option>`).join('')}</optgroup>`).join(''):mode==='vong'?group.map(s=>`<optgroup label="${names[s]}">${loopKeys.filter(k=>chapters[loops[k][0]].s===s).map(k=>`<option value="${k}">${esc(NhoVong[k].title)}</option>`).join('')}</optgroup>`).join('')
    :mode==='chuyen'?chapterItems(id=>NhoBai[id].title):'<option value="hom-nay">'+(slug?'5 ý trong môn':'5 ý liên môn')+'</option>'+chapterItems(id=>chapters[id].name);
   picker.value=mode==='the'&&choice!=='hom-nay'?current:choice;
   picker.onchange=()=>go(mode,mode==='the'&&picker.value!=='hom-nay'?keyFor(picker.value,1):picker.value);
   $('.mn-topic',box).textContent=mode==='the'&&choice==='hom-nay'?(slug?names[slug]:'Cả ba môn'):subj[group.indexOf(chapters[current].s)]+'  ·  '+chapters[current].name;
 }
 async function open(m,value){
   if(box)return go(m,value);
   const my=++ticket;
   mem=record();current=lead;lastLoop=firstLoop;lastCase=null;
   backURL=new URL(location.href);modes.forEach(k=>backURL.searchParams.delete(k));
   box=document.createElement('dialog');box.className='mn-dialog';box.setAttribute('aria-label','Học và ghi nhớ');
   box.innerHTML=`<div class="mn-header"><div class="mn-tabs">${modes.map(k=>`<button class="mn-tab" data-mode="${k}">${labels[k]}</button>`).join('')}</div><button autofocus class="mn-close" aria-label="Đóng">${icon('close')}</button></div>
   <div class="mn-sub"><select class="mn-picker" aria-label="Chọn nội dung"></select><span class="mn-topic"></span><button type="button" class="mn-find-toggle" aria-label="Tìm bài và chu trình" aria-expanded="false" disabled>${icon('search')}<span>Tìm bài</span></button></div>
   <div class="mn-finder" hidden>
   <label>Tìm nhanh trong ba môn<input type="search" placeholder="Thử “lac”, “Krebs”, “giảm phân”…" aria-label="Tìm nhanh trong ba môn"></label>
   <div class="mn-kinds">${[['','Tất cả'],['neu','Nếu…'],['vong','Hoạt ảnh'],['chuyen','Chuyện'],['muc','Từng bước'],['the','Thẻ nhớ']].map(([k,v])=>`<button type="button" data-kind="${k}" aria-pressed="${!k}">${v}</button>`).join('')}</div>
   <div class="mn-total" role="status"></div><div class="mn-hits"></div></div>
   <div class="mn-scroll"><div class="mn-content">Đang mở bài…</div></div><div class="mn-live" role="status"></div>`;
   document.body.append(box);content=$('.mn-content',box);live=$('.mn-live',box);
   $('.mn-close',box).onclick=close;
   box.oncancel=e=>{e.preventDefault();if(!$('.mn-finder',box).hidden)$('.mn-find-toggle',box).click();else close()};
   box.addEventListener('click',e=>{
    const a=e.target.closest('a[href]');
    if(!a||e.ctrlKey||e.shiftKey||e.altKey||e.metaKey||e.defaultPrevented)return;
    e.preventDefault();e.stopPropagation();
    const href=a.href,replace=history.state?.mnEntry;
    silentClose=true;close();
    if(replace)location.replace(href);else location.assign(href);
   });
   box.onkeydown=e=>{
     if(e.ctrlKey||e.altKey||e.metaKey||e.target.matches('select,input,textarea'))return;
     if(!$('.mn-finder',box).hidden)return;
     if(onKey?.(e.key)){e.preventDefault();e.stopPropagation()}
   };
   box.showModal();writeUrl(m,value,true);
   try{
    await Promise.all(files.map(js));
    await Promise.all(['nga-te-bao','nga-gen','nga-vi-sinh','neu-thi'].map(js)).catch(()=>{});
    if(my!==ticket||!box?.open)return;
    for(const tab of all('.mn-tab',box))tab.onclick=()=>{
     const k=tab.dataset.mode;if(k===mode){if(!$('.mn-finder',box).hidden)$('.mn-find-toggle',box).click();return}
     const n=mode==='vong'?loops[choice][1]:mode==='neu'?cases[choice][1]:mode==='the'?currentPart:NhoBai[current].part;
     go(k,k==='neu'?questionFor(current,n):k==='chuyen'?current:k==='vong'?(localKey(current,n)||localKey(current)||(chapters[loops[lastLoop][0]].s===chapters[current].s?lastLoop:loopFor(current))):keyFor(current,n));
    };
    go(m,value);
    $('.mn-find-toggle',box).disabled=false;makeFinder();
   }catch(err){
     if(my!==ticket||!box)return;
     content.innerHTML='Chưa tải được bài. '+button('Thử lại','retry');
     connect('retry',()=>{silentClose=true;close();open(m,value)});
     console.error('Ghi nhớ',err);
   }
 }
 function go(m,value){
   if(!$('.mn-finder',box).hidden)$('.mn-find-toggle',box).click();
   stop();mode=m;choice=value;announce('');
   if(m==='neu'){
    if(!window.NeuThi||!caseIds.every(k=>window.NgaRe?.[k])){
      content.innerHTML='Chưa tải đủ các câu chuyện. '+button('Thử lại','reload');
      connect('reload',()=>{silentClose=true;close();open(m,value)});return;
    }
    current=cases[value][0];lastCase=value;
   }
   if(m==='chuyen')current=value;
   if(m==='vong'){current=loops[value][0];lastLoop=value}
   if(m==='the'&&cards[value])current=cards[value].c;
   writeUrl(m,value);nav();
   if(m==='neu'){
     const session=window.NeuThi({box,content,load,save,addr,zoom,js,esc,tag,icon,bottom,hookNotes,announce,shuffle,group,chapters,caseIds,go,refreshDock},value);
     detach=session.close;onKey=session.key;
   }else if(m==='chuyen')renderStory(value);
   else if(m==='vong')renderLoop(value);
   else renderCard(value);
   content.parentElement.scrollTop=0;
 }
 document.addEventListener('click',e=>{
   const trigger=e.target.closest('[data-mn]');
   if(!trigger||e.defaultPrevented)return;
   e.preventDefault();open(trigger.dataset.mn,trigger.dataset.lesson);
 });
 window.addEventListener('popstate',()=>{
  const pick=requested();
  if(box&&!pick){
   for(const child of all('dialog.bh-dialog[open],#tra-nhanh[open]'))child.close();
   silentClose=true;close();
  }else if(!box&&pick)open(...pick);
 });
 const start=requested();if(start&&!$('dialog[open]'))open(...start);

 function makeFinder(){
   const trigger=$('.mn-find-toggle',box),area=$('.mn-finder',box),screen=$('.mn-scroll',box),line=$('.mn-picker',box);
   const field=$('input',area),hit=$('.mn-hits',area);
   const clean=s=>String(s).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d').replace(/\bn\s*\+\s*n\b/g,'songnhan').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
   const bundle=[];
   const register=(kind,label,id,text,more,dest,url)=>{
    bundle.push({kind,label,id,text,src:clean(text),more:clean(more),dest,url});
   };
   const signals={
    plc:'truyền tín hiệu G protein chất truyền tin thứ hai',akt:'truyền tín hiệu kinase phosphatase',no:'truyền tín hiệu giãn cơ trơn',
    chet:'chết tế bào theo chương trình nội sinh ngoại sinh',thoi:'chu kỳ tế bào checkpoint phân bào',co:'co cơ trượt sợi',
    proton:'ghép cặp oxy hóa phosphoryl hóa chuỗi hô hấp',anh:'quang hợp pha sáng',
    trp:'biểu hiện gene phiên mã nhân sơ đồng ức chế',histone:'biểu hiện gene chromatin nhiễm sắc chất phiên mã nhân thực biểu sinh',
    noi:'biểu hiện gene sau phiên mã RNA splicing',mirna:'biểu hiện gene dịch mã microRNA', 'luan-chuyen':'biểu hiện gene dịch mã phân hủy protein',
    'bat-hoat-x':'biểu hiện gene biểu sinh nhiễm sắc thể giới tính',nguoc:'phản hồi âm dị lập thể chuyển hóa enzyme','co-bop':'áp suất thẩm thấu cân bằng nội môi'
   };
   for(const k of caseIds){
    const d=window.NgaRe?.[k];if(!d)continue;
    register('neu','Nếu… thì sao?',d.code,d.title,[d.topic,signals[k]?'điều hòa '+signals[k]:'',d.intro,d.turn,...d.cast.flat(),...d.forks.flatMap(a=>[a.label,a.ask,a.why]),d.reverse.ask].join(' '),k);
   }
   for(const k of loopKeys){
     const d=NhoVong[k];
     register('vong','Hoạt ảnh',d.code,d.title,[d.lead,...d.steps.flat(),d.question,d.answer].join(' '),k);
   }
   for(const id of every){
     const s=NhoBai[id];
     register('chuyen','Chuyện',id,s.title,[...s.cast.flat(),...s.story,s.limit].join(' '),id);
   }
   for(const [id,anchor,name] of MucQuaTrinh)register('muc','Từng bước',id,name,'',null,addr(chapters[id].s,id,anchor));
   for(const key of allCards){
     const v=cards[key],d=NhoBai[v.c];
     register('the','Thẻ nhớ',v.c,v.name,d.cards[v.i].join(' '),key);
   }
   let kind='';
   function search(){
    const term=clean(field.value),words=term.split(/\s+/).filter(Boolean);
    const entries=bundle.map(b=>{
      if(kind&&b.kind!==kind)return null;
      const course=chapters[b.id],inChapter=clean(course.name+' '+names[course.s]);
      let n=0;
      for(const w of words){
       const match=s=>w.length===1?s.split(' ').includes(w):s.includes(w);
       if(match(b.src))n+=8;else if(match(b.more))n+=3;else if(match(inChapter))n++;else return null;
      }
      if(term&&b.src.includes(term))n+=22;
      else if(term&&b.more.includes(term))n+=10;
      return {b,n:n+(b.id===current?1:0)};
    }).filter(Boolean).sort((a,b)=>b.n-a.n);
    const n=entries.length;
    $('.mn-total',area).textContent=n?n+' kết quả':'Chưa thấy bài phù hợp. Thử từ ngắn hơn hoặc chọn Tất cả.';
    hit.innerHTML=entries.map(({b})=>{
      const body=`<small>${b.label} · ${subj[group.indexOf(chapters[b.id].s)]}</small><span>${esc(b.text)}</span>`;
      return b.url?`<a href="${b.url}">${body}</a>`:tag(b.kind,b.dest,body);
    }).join('');
    area.scrollTop=0;
   }
   all('.mn-kinds button',area).forEach(b=>b.onclick=()=>{
     kind=b.dataset.kind;all('.mn-kinds button',area).forEach(t=>t.setAttribute('aria-pressed',t===b));search();
   });
   field.oninput=search;
   trigger.onclick=()=>{
     const opening=area.hidden;
     area.hidden=!opening;screen.hidden=opening;line.disabled=opening;
     trigger.setAttribute('aria-expanded',opening);
     trigger.innerHTML=opening?'Trở về':icon('search')+'<span>Tìm bài</span>';
     trigger.setAttribute('aria-label',opening?'Trở về bài đang học':'Tìm bài và chu trình');
     if(opening){
       box.dispatchEvent(new Event('mn-pause'));
       search();field.focus({preventScroll:true});
     }else trigger.focus({preventScroll:true});
   };
   if(location.hash==='#tim-y')trigger.click();
 }

 function shuffle(src){
   const arr=src.slice();
   for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}
   return arr;
 }
 function renderStory(id){
   const data=NhoBai[id],idx=every.indexOf(id),next=every[(idx+1)%every.length];
   let step=0,active=false,revision=0;
   const {story,cast,title,part,limit}=data;
   const model=localKey(id,part)||localKey(id);
   content.innerHTML=`<div class="mn-story mn-columns">
   <div class="mn-story-main">
   <div class="mn-label">${subj[group.indexOf(chapters[id].s)]} · Chuyện ${pad(idx+1)} / ${every.length}</div>
   <h2>${esc(title)}</h2>
   <div class="mn-city">${PhoNho(group.indexOf(chapters[id].s),idx)}</div>
   <div class="mn-rail">${story.map((_,i)=>button(pad(i+1),'scene'+i)).join('')}</div>
   <div class="mn-tell" aria-live="polite"></div>
   <div class="mn-row">${button('← Trước','prev')}${button('Nghe kể','listen','mn-speech')}${button('Kể tiếp →','next','mn-green')}</div></div>
   <div class="mn-roles"><div class="mn-row"><h3>Ai làm gì?</h3>${button('Ghép vai','match','mn-quiet')}</div>
   <div class="mn-cast">${cast.map(([a,b])=>`<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div>
   <div class="mn-fine"><strong>Nhớ đúng</strong> ${esc(limit)}</div>
   ${bottom(id,part,tag('the',keyFor(id,part),'Tự kiểm')+(model?tag('vong',model,'Xem cơ chế'):''))}
   ${tag('chuyen',next,'Chuyện tiếp theo  →','mn-next-story')}
   </div></div>`;
   const synth=window.speechSynthesis;
   const voice=()=>synth?.getVoices()?.find(v=>/^vi(-|_|$)/i.test(v.lang)&&v.localService);
   const speech=find('listen'),holder=$('.mn-tell',box),tram=$('.mn-tram',box);
   const voices=()=>speech.hidden=!voice();
   voices();synth?.addEventListener('voiceschanged',voices);
   const hush=()=>{
     ++revision;if(active)synth?.cancel();active=false;speech.textContent='Nghe kể';
   };
   const show=i=>{
    step=i;holder.textContent=story[step];
    tram.style.transform='translateX('+[62,193,326,455][i]+'px)';
    all('.mn-rail button',box).forEach((b,n)=>{b.setAttribute('aria-current',i===n?'step':'false');b.setAttribute('aria-label','Đoạn '+(n+1))});
    find('prev').disabled=i===0;
    find('next').textContent=i===3?'Ghép vai →':'Kể tiếp →';
   };
   function tell(){
    const v=voice();if(!v)return;
    const mine=++revision;
    const line=new SpeechSynthesisUtterance(story[step]);
    line.voice=v;line.lang=v.lang;line.rate=.98;
    line.onend=()=>{if(!active||revision!==mine)return;if(step<3){show(step+1);tell()}else hush()};
    line.onerror=()=>{if(revision===mine){hush();announce('Thiết bị chưa đọc được giọng Việt.')}};active=true;
    speech.textContent='Dừng kể';synth.speak(line);
   }
   const hidden=()=>{if(document.hidden)hush()};
   box.addEventListener('mn-pause',hush);document.addEventListener('visibilitychange',hidden);
   const turn=i=>{hush();show(i)};
   all('.mn-rail button',box).forEach((b,i)=>b.onclick=()=>turn(i));
   connect('listen',()=>active?hush():tell());
   connect('prev',()=>turn(step-1));
   connect('next',()=>step===3?match():turn(step+1));
   connect('match',match);
   hookNotes(id,part,hush);show(0);
   onKey=k=>{if(k==='ArrowLeft'||k==='ArrowRight'){turn(Math.max(0,Math.min(3,step+(k==='ArrowRight'?1:-1))));return true}};
   detach=()=>{box.removeEventListener('mn-pause',hush);hush();synth?.removeEventListener('voiceschanged',voices);document.removeEventListener('visibilitychange',hidden)};
   function match(){
     stop();content.parentElement.scrollTop=0;
     const order=shuffle(cast),roles=shuffle(cast);
     let cursor=0,wrong=0;
     content.innerHTML=`<div class="mn-task"><div class="mn-row"><span class="mn-label">Ghép vai</span>${button('Đọc lại chuyện','restart','mn-quiet')}</div>
      <div class="mn-counter"></div><h2></h2><div class="mn-matchlist"></div><div class="mn-hint" role="status"></div><div class="mn-result"></div></div>`;
     connect('restart',()=>go('chuyen',id));
     const prompt=$('.mn-task h2',box),hint=$('.mn-hint',box),list=$('.mn-matchlist',box);
     list.innerHTML=roles.map((a,i)=>button(esc(a[1]),'role'+i)).join('');
     const set=()=>{
       $('.mn-counter',box).textContent=`${cursor+1} / ${roles.length}  ·  Chọn vai trò tương ứng`;
       prompt.textContent=order[cursor][0];
       for(const b of list.children){b.classList.remove('mn-miss');if(!b.classList.contains('mn-ok'))b.disabled=false}
     };
     set();
     roles.forEach((r,i)=>connect('role'+i,e=>{
      const b=e.currentTarget;
      if(order[cursor]!==r){
        wrong++;b.classList.add('mn-miss');b.disabled=true;
        hint.textContent='Vai đó thuộc về '+r[0]+'. Thử lại nhé.';return;
      }
      b.disabled=true;b.classList.add('mn-ok');b.textContent='✓ '+r[0]+' · '+r[1];cursor++;
      hint.textContent='Đúng rồi. '+r[0]+' — '+r[1];
      if(cursor<roles.length){set();$('button:not(:disabled)',list).focus({preventScroll:true});return}
      prompt.textContent='Đã ghép đủ '+roles.length+' vai';
      $('.mn-counter',box).textContent=wrong?'Bạn đã sửa '+wrong+' lượt ghép.':'Đúng ngay từ lượt đầu';
      hint.textContent=limit;
      const res=$('.mn-result',box);res.innerHTML=button('Ghép lại','retry')+tag('the',keyFor(id,part),'Thử nói không nhìn đáp án','mn-green');
      connect('retry',match);res.scrollIntoView({block:'nearest'});
     }));
   }
 }


 function renderLoop(k){
  const model=NhoVong[k],{code:id,part,title,steps,lead,question,answer}=model,n=steps.length;
  const drawing=model.make(),ordered=['krebs','calvin','duong-phan','duong-cong','nam-soi','tao-nau','nad'].includes(k);
  const next=loopKeys[(loopKeys.indexOf(k)+1)%loopKeys.length];
  let phase=-1,t=0,playing=false,last=0,raf=0,speed=1,reduced=matchMedia('(prefers-reduced-motion: reduce)');
  content.innerHTML=`<div class="mn-loop mn-columns"><div>
    <div class="mn-art"></div>
    <div class="mn-bar">${button('Phát','play','mn-green')}<input aria-label="Tua hoạt ảnh" type="range" min="0" max="${n*1000}" value="0">${button('1×','rate')}${button(icon('zoom'),'zoom')}</div>
    <div class="mn-row mn-stepnav">${button('← Trước','prev')}<strong></strong>${button('Tiếp →','next')}</div>
    <div class="mn-explanation" aria-live="polite"></div>
    </div><div>
    <div class="mn-label">${ordered?'Theo thứ tự':'Xem từng trạng thái'}</div>
    <h2>${esc(title)}</h2><p class="mn-lead">${esc(lead)}</p>
    ${k==='lac-trp'?`<div class="mn-switch"><strong>Đổi điều kiện của lac</strong><div>${button('Lactose','lactose')}${button('Glucose','glucose')}</div></div>`:''}
    <div class="mn-stages">${steps.map(([name],i)=>button(`<i>${pad(i+1)}</i>${esc(name)}`,'stage'+i)).join('')}</div>
    <div class="mn-challenge">${button(ordered?'Tự xếp các bước':'Đoán tên cảnh','challenge','mn-green')}
    <details><summary>${esc(question)}</summary><p>${esc(answer)}</p></details></div>
    ${bottom(id,part,tag('chuyen',id,'Chuyện kể')+tag('the',keyFor(id,part),'Thẻ nhớ'))}
    ${tag('vong',next,'Tiếp theo · '+esc(NhoVong[next].title)+' →','mn-next-story')}
   </div></div>`;
  const art=$('.mn-art',box),range=$('input[type=range]',box),stages=all('.mn-stages button',box);
  art.innerHTML=drawing.svg;
  find('zoom').setAttribute('aria-label','Phóng hình');
  function draw(pos){
   const i=Math.min(Math.floor(pos),n-1);t=pos;
   if(i!==phase){
    phase=i;
    stages.forEach((b,j)=>b.setAttribute('aria-current',j===i?'step':'false'));
    $('.mn-explanation',box).innerHTML=`<b>${esc(steps[i][0])}</b> ${esc(steps[i][1])}`;
    $('.mn-stepnav strong',box).textContent=`${i+1} / ${n}`;
    find('prev').disabled=!i;find('next').textContent=i===n-1?'Về đầu ↺':'Tiếp →';
    if(k==='lac-trp'){
      for(const [key,state,a,b] of [['lactose',i>=2,'Có','Thiếu'],['glucose',i===1||i===3,'Thấp','Cao']]){
       const btn=find(key);btn.setAttribute('aria-pressed',i<4&&state);
       btn.textContent=(key==='lactose'?'Lactose':'Glucose')+' · '+(i<4?(state?a:b):'—');
      }
    }
   }
   drawing.draw(art,i,pos-i);range.value=Math.round(pos*1000);
  }
  function pause(){
    cancelAnimationFrame(raf);playing=false;last=0;
    find('play').textContent=t>=n?'Lặp lại':'Phát';
  }
  function tick(now){
   if(!playing)return;
   if(!last)last=now;
   if(now-last>=32){
    draw(Math.min(n,t+Math.min(now-last,180)*speed/5000));last=now;
    if(t>=n){pause();return}
   }
   raf=requestAnimationFrame(tick);
  }
  function toggle(){
   if(playing){pause();return}
   if(t>=n)draw(0);
   playing=true;find('play').textContent='Dừng';raf=requestAnimationFrame(tick);
  }
  function seek(i,autoplay=false){
   pause();draw(i+((autoplay&&!reduced.matches)?0:.94));pause();
   if(autoplay&&!reduced.matches&&!document.hidden)toggle();
  }
  function changeScene(i){
   const run=playing;
   seek(i,run);
   if(art.getBoundingClientRect().bottom<box.getBoundingClientRect().top+185)content.parentElement.scrollTop=0;
  }
  const hidden=()=>{if(document.hidden)pause()};
  const quiet=()=>{if(reduced.matches)seek(phase)};
  box.addEventListener('mn-pause',pause);document.addEventListener('visibilitychange',hidden);reduced.addEventListener('change',quiet);
  detach=()=>{box.removeEventListener('mn-pause',pause);pause();document.removeEventListener('visibilitychange',hidden);reduced.removeEventListener('change',quiet)};
  range.oninput=()=>{draw(Number(range.value)/1000);pause()};
  art.onclick=toggle;
  connect('play',toggle);
  connect('prev',()=>changeScene(phase-1));
  connect('next',()=>changeScene((phase+1)%n));
  connect('rate',()=>{speed=speed===1?1.5:speed===1.5?2:speed===2?0.5:1;find('rate').textContent=speed+'×'});
  connect('zoom',()=>{pause();zoom($('svg',art),title+' · '+steps[phase][0])});
  connect('lactose',()=>{seek(phase>=4?2:phase^2);content.parentElement.scrollTop=0});
  connect('glucose',()=>{seek(phase>=4?1:phase^1);content.parentElement.scrollTop=0});
  $('.mn-challenge summary',box).onclick=pause;
  stages.forEach((b,i)=>b.onclick=()=>changeScene(i));
  onKey=k=>{
   if(!['ArrowRight','ArrowLeft'].includes(k))return;
   changeScene((phase+(k==='ArrowRight'?1:n-1))%n);return true;
  };
  hookNotes(id,part,pause);
  seek(0,true);
  connect('challenge',()=>{
    stop();content.parentElement.scrollTop=0;
    const sequence=steps.map((_,i)=>i),order=ordered?sequence:shuffle(sequence),choices=shuffle(sequence);
    if(choices.every((v,i)=>v===order[i]))choices.reverse();
    let pos=0,miss=0;
    content.innerHTML=`<div class="mn-task"><div class="mn-row"><span class="mn-label">${esc(title)}</span>${button('Xem lại','restart')}</div>
    <h2>${ordered?'Mắt xích nào tiếp theo?':'Đây là cảnh nào?'}</h2>
    <div class="mn-ask"></div><div class="mn-counter"></div><div class="mn-sort">${choices.map(j=>button(esc(steps[j][0]),'order'+j)).join('')}</div>
    <div class="mn-hint" role="status"></div><div class="mn-result"></div></div>`;
    connect('restart',()=>go('vong',k));
    const ask=$('.mn-ask',box),count=$('.mn-counter',box),hint=$('.mn-hint',box);
    const prompt=()=>{
     ask.textContent=ordered?(pos?order.slice(0,pos).map(j=>steps[j][0]).join(' → ')+' → …':steps[order[0]][1]):steps[order[pos]][1];
     count.textContent=(ordered?'Bước ':'Cảnh ')+(pos+1)+' / '+n;
     all('.mn-miss',box).forEach(b=>{b.disabled=false;b.classList.remove('mn-miss')});
    };
    prompt();
    choices.forEach(j=>connect('order'+j,e=>{
     const b=e.currentTarget;b.disabled=true;
     if(j!==order[pos]){
       b.classList.add('mn-miss');miss++;
       hint.textContent=(ordered?'Gợi ý. '+steps[order[pos]][1]:'Cảnh vừa chọn có dấu hiệu khác. '+steps[j][1]);return
     }
     b.classList.add('mn-ok');b.textContent='✓ '+steps[j][0];
     hint.textContent=ordered?steps[j][1]:'Đúng rồi. '+steps[j][0];pos++;
     if(pos<n){prompt();return}
     count.textContent=miss?'Đã sửa '+miss+' lượt chọn.':'Đúng trọn lượt đầu.';
     ask.textContent=ordered?steps.map(s=>s[0]).join(' → '):title;
     $('.mn-task h2',box).textContent='Đã hoàn thành '+n+' '+(ordered?'bước':'cảnh');
     $('.mn-sort',box).remove();hint.textContent=question;
     $('.mn-result',box).innerHTML=button('Đối chiếu','check')+tag('the',keyFor(id,part),'Tự kiểm','mn-green');
     connect('check',()=>{hint.textContent=answer;find('check').hidden=true});
     content.parentElement.scrollTop=0;
    }));
  });
 }

 // Recall is self-rated. It never changes the marks earned on the chapter tests.
 function renderCard(value){
  const mixed=value==='hom-nay',pool=byCourse(slug);
  const preferred=['vn05-muc-4','vsv-ch-08-muc-3','shpt-ch-03-muc-3','vn06-muc-5','shpt-ch-05-muc-3','vsv-ch-06-muc-2','vn08-muc-3','shpt-ch-02-muc-4','vsv-ch-09-10-muc-5','vn09-muc-7','shpt-ch-10-muc-3','vsv-tuan-14-muc-2'];
  const featured=new Set([...preferred,...loopKeys.map(k=>keyFor(...loops[k])),...every.map(id=>keyFor(id,NhoBai[id].part))]);
  function buildSet(except=[]){
   const available=pool.filter(k=>!except.includes(k)),fresh=[...new Set([...preferred,...featured,...pool])].filter(k=>available.includes(k)&&!mem[k]);
   const early=available.filter(k=>mem[k]).sort((a,b)=>mem[a].due-mem[b].due);
   return [...new Set([...due(early),...fresh,...early])].slice(0,5);
  }
  let set=mixed?buildSet():chapters[current].parts.map(p=>p[1]),i=mixed?0:set.indexOf(value),graded={};
  function show(){
   const key=set[i],row=cards[key],id=row.c,c=chapters[id],q=NhoBai[id].cards[row.i],loop=localKey(id,row.i+1);
   current=id;currentPart=row.i+1;
   if(!mixed){choice=key;writeUrl('the',key)}
   const status=k=>!mem[k]?'':mem[k].due<=today()?' · Đến hẹn':mem[k].step===0?' · Ôn lại':' · Đã nhớ';
   content.innerHTML=`<div class="mn-study mn-columns">
    <div class="mn-sheet"><div class="mn-row"><span class="mn-label">${subj[group.indexOf(row.s)]} · ${pad(i+1)} / ${pad(set.length)}</span><span class="mn-label">${featured.has(key)?'Trọng tâm':''}</span></div>
    <h2>${esc(q[0])}</h2><div class="mn-recall">${button('Lật thẻ để đối chiếu','reveal','mn-green')}<p>Thử nói thành lời trước khi lật.</p></div>
    <div class="mn-response" hidden><p>${esc(q[1])}</p>
    <div class="mn-row">${button('Chưa nhớ','again')}${button('Đã nhớ','good','mn-green')}</div>
    <small>Tự đánh giá để hẹn ôn. Điểm bài tập được giữ riêng.</small></div>
    <div class="mn-hint" role="status"></div></div>
    <div class="mn-study-side"><div class="mn-row"><h3>${mixed?'Lượt ôn này':'Thẻ trong chương'}</h3>${mixed?'':button('Ôn 5 ý','mix')}</div>
    <div class="mn-items">${set.map((k,j)=>`<button class="mn-item" aria-current="${i===j?'step':'false'}"><i>${pad(j+1)}</i><span>${esc(cards[k].name)}${status(k)}</span></button>`).join('')}</div>
    ${bottom(id,row.i+1,tag('chuyen',id,'Chuyện kể')+(loop?tag('vong',loop,'Xem cơ chế'):''))}</div></div>`;
   all('.mn-item',box).forEach((b,j)=>b.onclick=()=>{i=j;show()});
   connect('mix',()=>go('the','hom-nay'));
   connect('reveal',()=>{
     $('.mn-recall',box).hidden=true;$('.mn-response',box).hidden=false;
     find('again').focus({preventScroll:true});
     $('.mn-response',box).scrollIntoView({block:'nearest'});
   });
   const grade=ok=>{
     const previous=mem[key],step=ok?(previous?.step&&previous.due>today()?previous.step:Math.min(4,(previous?.step||0)+1)):0;
     const wait=[10/1440,1,3,7,14][step],after=step===0?'10 phút':wait+' ngày';
     const scheduled=ok&&previous?.step>0&&previous.due>today();
     if(!scheduled)mem[key]={step,due:today()+Math.round(wait*86400000)};
     graded[key]=ok;
     const stored=save('tri-nho',mem);refreshDock();
     announce(!stored?'Chỉ lưu được trong phiên này.':scheduled?'Bạn ôn sớm. Lịch ôn thẻ này vẫn giữ nguyên.':'Hẹn ôn thẻ này sau '+after+'.');
     if(set.every(k=>Object.hasOwn(graded,k))){finish();return}
     for(let j=1;j<=set.length;j++){
      const next=(j+i)%set.length;
      if(!Object.hasOwn(graded,set[next])){i=next;show();break}
     }
   };
   connect('again',()=>grade(false));connect('good',()=>grade(true));
   hookNotes(id,row.i+1);content.parentElement.scrollTop=0;
   onKey=k=>{
    if(k==='ArrowLeft'||k==='ArrowRight'){i=(i+(k==='ArrowLeft'?-1:1)+set.length)%set.length;show();return true}
    if(k===' '&&!$('.mn-recall',box).hidden&&(!document.activeElement.matches('button')||document.activeElement===find('reveal'))){find('reveal').click();return true}
   };
   if(!$('button:focus,select:focus',box))find('reveal').focus({preventScroll:true});
  }
  function finish(){
   onKey=null;
   const review=set.filter(k=>!graded[k]),done=set.length-review.length;
   content.innerHTML=`<div class="mn-task"><div class="mn-label">Tự đánh giá · ${set.length} thẻ</div><h2>Đã nhớ ${done} / ${set.length} ý</h2>
    <p>${review.length?'Thử nói lại những ý dưới đây hoặc mở đúng mục để đọc.':'Mở lại mục Thẻ nhớ để ôn theo lịch. Các thẻ đến hẹn sẽ được ưu tiên.'}</p>
    ${review.map(k=>`<p><a href="${addr(cards[k].s,cards[k].c,k)}">${esc(cards[k].name)}</a></p>`).join('')}
    <div class="mn-row">${review.length?button('Ôn lại '+review.length+' ý','missed'):''}${button('Thêm 5 ý','another','mn-green')}</div></div>`;
   function renew(newSet){
    set=newSet;i=0;graded={};announce('');show();
   }
   connect('missed',()=>renew(review));
   connect('another',()=>{if(mixed)renew(buildSet(set));else go('the','hom-nay')});
   content.parentElement.scrollTop=0;
  }
  show();
 }

};
