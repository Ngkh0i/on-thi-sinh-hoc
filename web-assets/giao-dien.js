/* Run before the first stylesheet, so a saved choice applies before the page is painted. */
(() => {
  const key = 'on-thi-sinh-hoc:giao-dien';
  const modes = [['light', 'Sáng'], ['dark', 'Tối'], ['system', 'Theo thiết bị']];
  const root = document.documentElement;
  let choice = 'system';
  let group;
  function apply(value) {
    choice = modes.some(([mode]) => mode === value) ? value : 'system';
    if (choice === 'system') delete root.dataset.uiMode;
    else root.dataset.uiMode = choice;
    if (group) group.querySelectorAll('input').forEach(input => { input.checked = input.value === choice; });
  }
  function restore() {
    try { apply(localStorage.getItem(key)); } catch { apply(choice); }
  }
  restore();
  window.addEventListener('pageshow', restore);
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) restore();
  });
  document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.masthead-inner');
    if (!header) return;
    group = document.createElement('fieldset');
    group.className = 'theme-choice';
    const legend = document.createElement('legend');
    legend.textContent = 'Giao diện';
    group.append(legend);
    for (const [value, text] of modes) {
      const label = document.createElement('label');
      const radio = document.createElement('input');
      const caption = document.createElement('span');
      radio.type = 'radio';
      radio.name = 'reading-appearance';
      radio.value = value;
      radio.checked = value === choice;
      caption.textContent = text;
      label.append(radio,caption);
      group.append(label);
    }
    group.addEventListener('change', event => {
      apply(event.target.value);
      try { localStorage.setItem(key, choice); } catch { /* The choice still applies on this page. */ }
    });
    header.append(group);
  }, {once:true});
})();


;
(() => {
  'use strict';
  const subjects={"vi-sinh-vat":"Vi sinh vật","sinh-hoc-te-bao":"Sinh học tế bào","sinh-hoc-phan-tu-di-truyen":"Sinh học phân tử & Di truyền"};
  const course=location.pathname.split('/').find(x=>Object.hasOwn(subjects,x));
  if(course)document.documentElement.dataset.bioCourse=course;
  const make=(tag,cls,txt)=>{const node=document.createElement(tag);node.className=cls;if(txt)node.textContent=txt;return node;};
  const key=s=>"on-thi:vi-tri:1:"+s;
  const safe=x=>typeof x==="string"&&/^[\w-]{1,88}$/.test(x);
  const plain=n=>{const temp=n?.cloneNode(true);temp?.querySelectorAll('.english-note,.sr-only,button').forEach(span=>span.remove());return temp?.textContent.trim()||"";};
  function previous(subject){
    try{
      const b=JSON.parse(localStorage.getItem(key(subject)));
      if(!b||b.course!==subject||!safe(b.code)||!safe(b.id)||!Number.isFinite(b.at)||typeof b.topic!=="string"||typeof b.title!=="string")return;
      return {...b,url:(course===subject?"":subject+"/")+"chuong/"+b.code+".html"+(b.pending&&b.id==="on-lai"?"?on=cum":"")+"#"+b.id};
    }catch{}
  }
  document.addEventListener("DOMContentLoaded",()=>{
    const front=document.querySelector(".front-home .front-copy");
    if(front){
      const lead=front.querySelector("p"), button=front.querySelector("a.front-primary");
      const resume=()=>{
        const b=Object.keys(subjects).map(previous).filter(Boolean).sort((a,b)=>b.at-a.at)[0];
        if(!b||!lead||!button)return;
        lead.replaceChildren(make("strong","bio-resume",subjects[b.course]+" · "+b.title),document.createTextNode(b.topic));
        button.href=b.url;
        button.replaceChildren("Tiếp tục học ",make("span","","→"));
        const specimen=document.querySelector('.front-specimen'),photo=b.photo;
        if(specimen&&photo&&/^[a-zA-Z0-9_-]+\.(?:png|jpe?g|svg|webp)$/.test(photo.file)&&safe(photo.id)){
          const view=make('div','front-view bio-specimen');
          const img=new Image();img.alt=photo.alt;img.src='web-assets/'+photo.file;
          const a=make('a','front-specimen-link','Mở hình trong bài →');
          a.href=b.course+'/chuong/'+b.code+'.html#'+photo.id;
          const caption=make('figcaption','');caption.append(make('div','',photo.label),a);
          view.append(img);
          img.onload=()=>{if(button.getAttribute("href")===b.url)specimen.replaceChildren(view,caption);};
        }
      };
      resume();window.addEventListener("pageshow",resume);window.addEventListener("storage",e=>{if(e.key?.startsWith("on-thi:vi-tri:"))resume();});
    }
    const actions=document.querySelector("main > .hero > .actions");
    if(course && actions?.querySelector('a[href="theo-chuong.html"]') && actions.querySelector('a[href="de-thi.html"]')){
      const groups=["Học theo chương","Luyện và thi","Tra cứu"].map((title,index)=>{
        const part=make("section","bio-route");part.append(make("h2","",title));return part;
      });
      const last=previous(course);
      if(last){
        const a=make("a","bio-continue","Tiếp tục · "+last.topic);a.href=last.url;a.title=last.title;groups[0].append(a);
      }
      for(const a of [...actions.querySelectorAll('a')]){
        const href=a.getAttribute('href');
        const group=/^theo-chuong\.html(?:#hoc-tap-trung)?$/.test(href)?0:/^bai-tap|^de-thi|#bai-diem-cao/.test(href)?1:2;
        if(href==="theo-chuong.html")a.textContent="Tất cả chương";
        groups[group].append(a);
      }
      groups[1].querySelector('a[href="de-thi.html"]')?.classList.add('bio-paper');
      actions.classList.add("bio-routes");actions.append(...groups);
    }
    const tests=document.querySelector("main > .mock-list");
    const stats=document.querySelector("#de-cuoi-ky #thong-ke-bai-tap");
    if(tests&&stats&&tests.previousElementSibling?.matches("h2")){
      const section=stats.parentElement;
      const details=make("section","bio-assessment-stats");
      for(let n=stats;n;){const next=n.nextSibling;details.append(n);n=next;}
      tests.after(details);
      section.parentElement.classList.add("bio-papers");
      const prefix={"vi-sinh-vat":"vsv","sinh-hoc-te-bao":"tb","sinh-hoc-phan-tu-di-truyen":"dt"}[course];
      const refreshPapers=()=>{
        for(const link of tests.querySelectorAll('a[href^="de-thi/de-"]')){
          const number=link.href.match(/de-(0[1-5])\.html$/)?.[1];
          if(!number||!prefix)continue;
          let status=link.closest('li').querySelector('.bio-test-progress');
          if(!status){status=make("small","bio-test-progress");link.closest('li').append(status);}
          try{
            const state=JSON.parse(localStorage.getItem("on-thi:kiem-tra:1:"+course+":thi-"+prefix+"-"+number+":exam-session"))||{};
            const count=Object.values(state.answers||{}).filter(a=>Number.isInteger(a.choice)).length;
            status.textContent=!state.finished&&count?"Đang làm · "+count+"/30":Number.isInteger(state.lastScore)?"Lần nộp gần nhất · "+state.lastScore+"/30":"Chưa làm";
          }catch{status.textContent="";}
        }
      };
      refreshPapers();window.addEventListener('pageshow',refreshPapers);
      window.addEventListener('storage',event=>{if(event.key?.endsWith(':exam-session'))refreshPapers();});
    }
    const hero=document.querySelector(".chapter-opening .hero");
    const packet=document.getElementById("focus-packet");
    if(!hero||!course||!packet)return;
    const model=JSON.parse(packet.textContent);
    if(!safe(model.code)||model.slug!==course)return;
    const links=Array.from(hero.querySelectorAll('a.button'));
    const focus=links.find(a=>a.getAttribute('href')==='#hoc-tap-trung');
    const line=make('div','bio-start');
    if(focus&&model.case?.title){
      focus.className="bio-opening-question";
      focus.replaceChildren(make("span","","Học tập trung"),document.createTextNode(model.case.title+" →"));
      hero.querySelector('h1').after(focus);
    }
    for(const link of links){
      if(link.classList.contains('bio-opening-question'))continue;
      line.append(link.parentElement.matches("p")?link.parentElement:link);
    }
    if(line.children.length)hero.append(line);
    // Only remember intentional reading or a submitted practice answer, never the answer itself.
    const all=[...document.querySelectorAll(".chapter-subsection[id],.bank-group[id],.core-knowledge[id],#hoc-tap-trung,#on-lai")];
    const original=document.querySelector('.chapter-opening .opening-figure');
    const img=original?.querySelector('img');
    const photo=img?{file:new URL(img.src,location.href).pathname.split('/').pop(),alt:img.alt,
      label:plain(original).replace(/↘/g,'').trim(),id:original.hash.slice(1)}:null;
    let recent="",active=false,idle;
    const remember=(id,topic,pending=false)=>{
      if(!safe(id)||!topic||id+"|"+topic+pending===recent)return;
      recent=id+"|"+topic+pending;
      try{localStorage.setItem(key(course),JSON.stringify({course,code:model.code,id,title:model.chapter,topic:topic.slice(0,160),at:Date.now(),pending,photo}));}catch{}
    };
    const save=()=>{
      if(!active||document.querySelector("dialog[open]"))return;
      active=false;
      const at=Math.min(235,innerHeight*.36);
      const n=all.find(n=>{const r=n.getBoundingClientRect();return r.top<=at&&r.bottom>=at;});
      if(!n||n.id==="on-lai")return;
      remember(n.id,plain(n.querySelector(":scope > :is(h3,h4,h2)"))||({"hoc-tap-trung":model.case.title,"on-lai":"Tiến độ và ôn lại"}[n.id]));
    };
    document.addEventListener("bio:bookmark",e=>{active=false;remember(e.detail.id,e.detail.title,e.detail.pending);});
    document.addEventListener("study:answered",e=>{const g=e.target.closest(".bank-group");if(g)remember(g.id,plain(g.querySelector("h4")));});
    window.addEventListener("scroll",()=>{active=true;clearTimeout(idle);idle=setTimeout(save,420);},{passive:true});
    window.addEventListener("pagehide",save);
    document.addEventListener("visibilitychange",()=>{if(document.hidden)save();});
  });
})();

;
(() => {
  'use strict';
  // Compare observations only. The highlight encodes a textual change, never a grade or cause.
  const eligible='.bank-group table,.review-scene table,.final-case table,.focus-lens table,.evidence-work table,.chapter-subsection .visual table,.chapter-subsection .study-table table';
  function connect(table){
    if(table.dataset.bioCompare||!table.matches(eligible)||!table.tHead||table.tBodies.length!==1)return;
    const rows=Array.from(table.tBodies[0].rows);
    const count=rows[0]?.cells.length;
    if(rows.length<2||rows.length>14||count<2||count>9||!rows.every(r=>r.cells.length===count&&r.cells[0].tagName==="TH"&&r.cells[0].textContent.trim()&&!r.querySelector("button,input,a,[colspan],[rowspan]")))return;
    table.dataset.bioCompare="1";
    const hint=document.createElement("span");hint.className="bio-compare-hint";
    hint.setAttribute("aria-live","polite");
    const cap=table.caption||table.createCaption();
    if(!cap.textContent.trim())cap.classList.add("bio-compare-only");
    cap.append(hint);
    const values=rows.map(r=>[...r.cells].map(c=>c.textContent.trim().replace(/\s+/g," ")));
    let selected=[];
    const buttons=rows.map((row,k)=>{
      const th=row.cells[0],b=document.createElement("button");b.type="button";b.className="bio-row";
      b.append(...th.childNodes);th.append(b);
      b.addEventListener("click",()=>{selected=selected.includes(k)?selected.filter(n=>n!==k):[...selected.slice(-1),k];paint();});
      return b;
    });
    function paint(){
      const changes=[];
      if(selected.length===2)for(let j=1;j<count;j++){
        if(values[selected[0]][j]!==values[selected[1]][j])changes.push(j);
      }
      rows.forEach((r,k)=>{
        const on=selected.includes(k);
        buttons[k].setAttribute("aria-pressed",String(on));
        [...r.cells].forEach((cell,j)=>cell.classList.toggle("bio-delta",on&&changes.includes(j)));
      });
      hint.textContent=!selected.length?"Chọn tên hai hàng để đối chiếu":selected.length===1?"Đã chọn "+values[selected[0]][0]+" · Chọn thêm một hàng":selected.map(k=>values[k][0]).join(" ↔ ")+" · "+(changes.length?"Khác ở "+changes.length+"/"+(count-1)+" cột":"Các ô trùng nhau");
    }
    paint();
  }
  const init=n=>{if(n.matches?.("table"))connect(n);n.querySelectorAll?.("table").forEach(connect);};
  function start(){
    init(document);
    const observed=new WeakSet();
    function observe(d){
      if(!d||observed.has(d))return;
      observed.add(d);init(d);
      new MutationObserver(changes=>{for(const c of changes)for(const n of c.addedNodes)if(n.nodeType===1)init(n);}).observe(d,{childList:true,subtree:true});
    }
    document.querySelectorAll("dialog").forEach(observe);
    new MutationObserver(changes=>{for(const c of changes)for(const n of c.addedNodes)if(n.matches?.("dialog"))observe(n);}).observe(document.body,{childList:true});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();


// Bản đồ Sinh học • Đọc cùng đề. These links never grade or write progress.
;(() => {
  const match = location.pathname.match(/\/(vi-sinh-vat|sinh-hoc-te-bao|sinh-hoc-phan-tu-di-truyen)\/([^/]*)\/?([^/]*)$/);
  if (!match) return;
  const [, slug, directory, page] = match;
  const subject = {'vi-sinh-vat':'v', 'sinh-hoc-te-bao':'t', 'sinh-hoc-phan-tu-di-truyen':'d'}[slug];
  const nested = directory === 'chuong' || directory === 'de-thi';
  if (nested ? !page : page || !/^(?:(?:index|theo-chuong|de-thi|on-lai|so-tay|bai-tap)\.html)?$/.test(directory)) return;
  const base = (nested ? '../../' : '../') + 'web-assets/ban-do.html#';
  const connect = () => {
    const main = document.querySelector('main#noi-dung');
    const hero = main?.querySelector('header.hero');
    if (!hero || document.getElementById('bio-bridge-style')) return;
    const style = document.createElement('style');
    style.id = 'bio-bridge-style';
    style.textContent = `
      .bio-bridge.bio-inline{display:inline-block;font-size:.92rem;font-weight:600;line-height:1.5;padding:.24rem .12rem;overflow-wrap:anywhere}
      .bio-bridge.bio-row{display:block;font-size:.95rem;margin-top:.5rem;width:fit-content;max-width:100%;overflow-wrap:anywhere}
      .final-feedback:empty + .bio-bridge,.final-feedback[hidden] + .bio-bridge{display:none!important}
      @media print{.bio-bridge{display:none!important}}
    `;
    document.head.append(style);
    function link(host, route, label, css='bio-row', context='') {
      const a = document.createElement('a');
      a.href = base + route;
      a.className = 'bio-bridge ' + css;
      a.textContent = label + ' ↗';
      a.target = '_blank';
      a.rel = 'noopener';
      a.setAttribute('aria-label', label + (context ? ' · ' + context : '') + ' (mở thẻ mới)');
      host.append(a);
      return a;
    }
    if (subject === 't' && !nested) link(hero, 'paper/01', 'Chữa đề giấy · 15 đề mentor');
    if (directory === 'chuong') {
      const chapter = page.match(/^((?:vn\d{2}|(?:vsv|shpt)-(?:ch|tuan)-\d{2}(?:-\d{2})?))(?:-luyen-cuoi-ky)?\.html$/)?.[1];
      if (!chapter) return;
      link(hero, 'chapter/' + chapter, 'Sơ đồ các nhánh trong chương');
      for (const section of main.querySelectorAll('.chapter-subsection[id]')) {
        const unit = section.id === 'vsv-ch-07-so-sanh' ? 'vsv-ch-07-muc-9' : section.id;
        if (!unit.startsWith(chapter + '-muc-') || !/-muc-\d+$/.test(unit)) continue;
        const host = section.querySelector('.reading-leadin .focus-actions') || section.querySelector('.reading-leadin');
        if (host) link(host, 'map/' + unit, 'Sơ đồ và câu liên quan', 'bio-inline', section.querySelector('h3')?.textContent);
      }
      return;
    }
    if (directory === 'de-thi') {
      const number = page.match(/^de-(0[1-8])\.html$/)?.[1];
      if (!number) return;
      const code = subject + number;
      link(hero, 'set/' + code, 'Các nhánh kiến thức của đề ' + number);
      for (const node of main.querySelectorAll('.mock-key .bank-keys > li[id]')) {
        const n = node.id.match(/-tn-(\d{2})$/)?.[1];
        if (n) link(node, 'q/' + code + '.' + n, 'Luyện lại và nối kiến thức', 'bio-row', 'TN' + n);
      }
      for (const node of main.querySelectorAll('.mock-key .mock-solution')) {
        const n = node.querySelector('h4')?.textContent.match(/^TL(\d{2})\b/)?.[1];
        if (n) link(node, 'e/' + code + '.' + n, 'Lập dàn ý từ các từ khóa', 'bio-row', 'TL' + n);
      }
      for (const field of main.querySelectorAll('fieldset[data-final-q]')) {
        const n = field.dataset.finalQ.match(/-q(\d{2})$/)?.[1];
        const output = field.querySelector('.final-feedback');
        if (n && output) output.after(link(field, 'q/' + code + '.' + n, 'Luyện lại và nối kiến thức', 'bio-row', 'Câu ' + n));
      }
      return;
    }
    const actions = hero.querySelector('.actions');
    const intro = link(actions || hero, 'course/' + subject, 'Bản đồ kiến thức và luyện đề', actions ? 'button secondary' : 'bio-row');
    if (actions?.firstElementChild) actions.firstElementChild.after(intro);
    if (directory === 'de-thi.html') {
      for (const item of main.querySelectorAll('li > div > a[href^="de-thi/de-"]')) {
        const n = item.getAttribute('href').match(/de-(0[1-8])\.html$/)?.[1];
        if (n) link(item.parentNode, 'set/' + subject + n, 'Xem các nhánh của đề ' + n);
      }
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', connect, {once:true});
  else connect();
})();
