(() => {
  "use strict";
  const find = (root, selector) => root.querySelector(selector);
  const many = (root, selector) => Array.from(root.querySelectorAll(selector));
  const node = (tag, text, cls) => {
    const el = document.createElement(tag);
    if (text !== undefined) el.textContent = text;
    if (cls) el.className = cls;
    return el;
  };
  function button(label, action, cls) {
    const el = node("button", label, cls);
    el.type = "button";
    el.addEventListener("click", action);
    return el;
  }
  function link(label, url) {
    const el = node("a", label);
    el.href = url;
    return el;
  }
  const data = find(document, "#image-library");
  const library = data ? JSON.parse(data.textContent) : null;
  const course = library?.course || find(document, "[data-course-key]")?.dataset.courseKey;
  const prefix = "on-thi:hoc-hinh:1:" + course + ":";
  const memory = new Map();
  function read(k) {
    if (memory.has(k)) return memory.get(k);
    try { return JSON.parse(localStorage.getItem(k)); } catch { return null; }
  }
  function store(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); memory.delete(k); }
    catch {
      memory.set(k, v);
      if (!find(document, "[data-image-storage-warning]")) {
        const warning = node("p", "Trình duyệt đang chặn lưu trữ. Lượt ôn này chỉ được giữ khi trang còn mở.", "image-warning");
        warning.dataset.imageStorageWarning = "";
        find(document, "main").prepend(warning);
      }
    }
  }
  const qkey = id => prefix + "cau:" + id;
  const ukey = id => prefix + "tu-luan:" + id;
  const loopKey = prefix + "luot";
  function record(id, change) { store(qkey(id), {...read(qkey(id)), ...change, time:Date.now()}); }
  function checkedState(el, status) { el.setAttribute("aria-pressed", String(status)); }

  let zoomDialog, zoomHeading, zoomFigure, zoomCaption, zoomToggle, opener;
  function zoomImage(fig) {
    if (!zoomDialog) {
      zoomDialog=node("dialog",undefined,"plate-dialog");
      zoomDialog.setAttribute("aria-labelledby","plate-dialog-title");
      const head=node("header");zoomHeading=node("h2");zoomHeading.id="plate-dialog-title";
      const close=button("Đóng",()=>zoomDialog.close());
      head.append(zoomHeading,close);
      zoomFigure=node("div",undefined,"plate-scroll");
      zoomCaption=node("p");
      zoomToggle=button("Phóng lớn nét vẽ",()=>{
        const on=zoomFigure.classList.toggle("plate-wide");
        checkedState(zoomToggle,on);zoomToggle.textContent=on?"Vừa khung":"Phóng lớn nét vẽ";
      });
      zoomDialog.append(head,zoomFigure,zoomCaption,zoomToggle);document.body.append(zoomDialog);
      zoomDialog.addEventListener("close",()=>opener?.focus({preventScroll:true}));
      zoomDialog.addEventListener("click",e=>{if(e.target===zoomDialog)zoomDialog.close();});
    }
    opener=document.activeElement;
    const svg=find(fig,".lens-plate svg").cloneNode(true);
    const ids=new Map(many(svg,"[id]").map(e=>[e.id,"zoom-"+e.id]));
    for(const el of [svg,...many(svg,"*")])for(const a of [...el.attributes]){
      let v=a.value;
      if(a.name==="id")v=ids.get(v)||v;
      else if(a.name==="aria-describedby"||a.name==="aria-labelledby")v=v.split(/\s+/).map(k=>ids.get(k)||k).join(" ");
      else v=v.replace(/#([\w.:-]+)/g,(match,k)=>ids.has(k)?"#"+ids.get(k):match);
      if(v!==a.value)el.setAttribute(a.name,v);
    }
    zoomHeading.textContent=find(fig,"figcaption").textContent.replace(/Phóng to hình$/,"").trim();
    zoomCaption.textContent=find(fig,"p")?.textContent||"";
    zoomFigure.replaceChildren(svg);zoomFigure.classList.remove("plate-wide");
    zoomToggle.textContent="Phóng lớn nét vẽ";checkedState(zoomToggle,false);
    zoomDialog.showModal();
  }
  function allowZoom(fig) {
    const caption=find(fig,"figcaption");
    if(!caption||!find(fig,".lens-plate svg"))return;
    const control=button("Phóng to hình",()=>zoomImage(fig),"plate-zoom");
    control.setAttribute("aria-label","Phóng to hình "+caption.textContent);
    caption.append(control);
  }


  many(document,".foundation-draw figure").forEach(allowZoom);
  if (!course) return;
  // Reading view. All eight diagrams also remain available without JavaScript and on paper.
  for (const atlas of many(document, "[data-art]")) {
    const frames = many(atlas, "[data-art-frame]");
    frames.forEach(allowZoom);
    const controls = find(atlas, ".lens-controls");
    const groups = many(atlas, "[data-art-group]");
    const prev = find(atlas, "[data-art-prev]"), next = find(atlas, "[data-art-next]");
    const showAll = find(atlas, "[data-art-all]");
    let index = 0, expanded = false;
    function draw() {
      frames.forEach((f,i) => { f.hidden = !expanded && i !== index; });
      groups.forEach(el => checkedState(el, !expanded && Number(el.dataset.artGroup) === (index < 4 ? 0 : 4)));
      prev.disabled = expanded || index === 0;
      next.disabled = expanded || index === frames.length - 1;
      find(atlas, "output").textContent = expanded ? frames.length + " hình" : "Hình " + (index+1) + " / " + frames.length;
      showAll.textContent = expanded ? "Xem từng hình" : "Xem cả bộ";
      checkedState(showAll, expanded);
    }
    function turn(step) { index = Math.max(0, Math.min(frames.length-1, index+step)); draw(); }
    groups.forEach(el => el.addEventListener("click", () => { expanded = false; index = Number(el.dataset.artGroup); draw(); }));
    prev.addEventListener("click", () => turn(-1));
    next.addEventListener("click", () => turn(1));
    showAll.addEventListener("click", () => { expanded = !expanded; draw(); });
    controls.addEventListener("keydown", e => {
      if (expanded || !["ArrowLeft","ArrowRight"].includes(e.key)) return;
      e.preventDefault(); turn(e.key === "ArrowLeft" ? -1 : 1);
    });
    controls.hidden = false; draw();
  }
  for (const series of many(document, "[data-evidence]")) {
    const frames = many(series, "[data-evidence-frame]");
    frames.forEach(allowZoom);
    const controls = find(series, ".evidence-controls");
    if (!controls) continue;
    const previous = find(controls, "[data-back]");
    const next = find(controls, "[data-forward]");
    const position = find(controls, "output");
    const prediction = find(series, "[data-before-result]");
    let index = 0;
    function drawStep() {
      frames.forEach((frame,i) => { frame.hidden = index !== i; });
      if (prediction) prediction.hidden = index !== frames.length - 2;
      position.textContent = "Bước " + (index + 1) + " / " + frames.length;
      previous.disabled = index === 0;
      next.disabled = index === frames.length - 1;
      next.textContent = prediction && index === frames.length - 2 ? "Xem kết quả →" : "Bước sau →";
    }
    previous.addEventListener("click", () => { if (index > 0) index--; drawStep(); });
    next.addEventListener("click", () => { if (index < frames.length - 1) index++; drawStep(); });
    controls.hidden = false;
    drawStep();
  }


  const syncReading = [];
  for (const mark of many(document, "[data-unsure-key]")) {
    const checkbox = find(mark, "input");
    const key = ukey(mark.dataset.unsureKey);
    const refresh = () => { checkbox.checked = !!read(key); };
    checkbox.addEventListener("change", () => store(key, checkbox.checked));
    syncReading.push(refresh); refresh(); mark.hidden = false;
  }
  for (const mark of many(document, "[data-image-key]")) {
    const item = mark.closest("[data-story], [data-process], [data-evidence]");
    const id = mark.dataset.imageKey;
    const checkbox = find(mark, "input");
    const story = item.matches("[data-story], [data-evidence]");
    const choices = many(item, story ? "[data-story-answer]" : "[data-choice]");
    const answer = story ? choices.findIndex(el => el.dataset.result === "1") : Number(find(item,"[data-answer]").dataset.answer);
    function refresh() {
      const prev = read(qkey(id));
      checkbox.checked = !!prev?.flag;
      // The process player separately tracks steps seen and its own answer.
      if (story && Number.isInteger(prev?.choice) && choices[prev.choice]) {
        choices.forEach((b,i) => checkedState(b, i===prev.choice));
        const feedback = find(item,"[data-story-feedback]");
        feedback.textContent = (prev.choice === answer ? "Đúng. " : "Chưa đúng. ") + choices[prev.choice].dataset.reason;
        if (item.hasAttribute("data-guided-test")) {
          const labels = choices.map(b => b.textContent.trim().replace(/^[A-D]\.\s*/, ""));
          feedback.textContent = (prev.choice === answer ? "Đúng. " : "Chưa đúng. ") +
              "Đáp án " + String.fromCharCode(65 + answer) + ". " + item.dataset.guidedTest;
          window.studyChoicePanel?.(feedback, labels, answer, prev.choice,
              choices.map(b => b.dataset.reason), choices.map((_, i) => i));
        }
        feedback.hidden = false;
      }
    }
    choices.forEach((el,i) => el.addEventListener("click", () => {
      record(id,{choice:i, wrong:i!==answer});
      if (item.hasAttribute("data-evidence")) refresh();
    }));
    checkbox.addEventListener("change", () => record(id,{flag:checkbox.checked}));
    mark.hidden = false; syncReading.push(refresh); refresh();
  }
  // Some chapters also ask for a prediction under a source image or a set of A–B–C labels.
  const extraPrefix = prefix+"du-doan:";
  const extraRows = new Map();
  function extraKeys() {
    const keys=new Set(memory.keys());
    try { for(let i=0;i<localStorage.length;i++) keys.add(localStorage.key(i)); } catch {}
    return [...keys].filter(k=>k?.startsWith(extraPrefix));
  }
  function shortHash(text) {
    let hash=2166136261;
    for (const letter of text) hash=Math.imul(hash^letter.codePointAt(0),16777619);
    return (hash>>>0).toString(36);
  }
  for (const unit of many(document,".chapter-subsection[id]")) {
    const chapterTitle=find(document,"h1")?.textContent.trim()||"";
    const unitTitle=find(unit,"h3")?.textContent.trim()||chapterTitle;
    const seenIds=new Set();
    for (const q of many(unit,".guided > p:nth-of-type(2), .figure-test > .figure-task, .recall-item > summary")) {
      const block=q.closest(".guided, .figure-test, .recall-item");
      const prompt=q.textContent.trim();
      const key=unit.id+"-du-doan-"+shortHash(prompt);
      if(seenIds.has(key)) continue;
      seenIds.add(key);block.id=key;
      const saved={id:key, title:unitTitle,chapter:chapterTitle,q:prompt,url:"chuong/"+location.pathname.split("/").pop()+"#"+key};
      const bar=node("div",undefined,"image-mark"), label=node("label");
      const check=node("input");check.type="checkbox";
      const refresh=()=>{check.checked=!!read(extraPrefix+key);};
      check.addEventListener("change",()=>store(extraPrefix+key,check.checked?saved:null));
      label.append(check,document.createTextNode(" Chưa chắc"));
      bar.append(label,link("Xem trong Tiến độ","../on-lai.html#chua-chac"));block.append(bar);
      syncReading.push(refresh);refresh();extraRows.set(key,block);
    }
  }
  function revealPrediction(){
    const target=extraRows.get(location.hash.slice(1));
    if(!target)return;
    for(let el=target;el;el=el.parentElement) if(el.tagName==="DETAILS")el.open=true;
    target.scrollIntoView({block:"center"});
  }
  revealPrediction();window.addEventListener("hashchange",revealPrediction);

  const items = new Map(library?.items.map(q => [q.id,q]) || []);
  function info(q) {
    const saved = read(qkey(q.id)) || {};
    if(q.bonusPage) {
      const original = read("on-thi:kiem-tra:1:"+course+":"+q.bonusPage+":"+q.id);
      if(original?.tries && (original.shown||0)>(saved.time||0))
        return {choice:original.lastChoice,wrong:original.right===false,flag:!!original.unsure};
    }
    if (q.legacy && typeof saved.wrong !== "boolean") {
      const old = read("on-thi:qua-trinh:1:" + q.id);
      if (Number.isInteger(old?.choice)) return {...saved, choice:old.choice, wrong:old.choice!==q.answer};
    }
    return saved;
  }
  function unfinished(id) { const value=info(items.get(id)); return value.wrong || value.flag; }
  const desk = find(document,"[data-image-review]");
  function drawUnsure() {
    const box = find(document,"[data-unsure-list]");
    if (!box) return;
    const marked = library.units.filter(u => read(ukey(u.id))).concat(extraKeys().map(k=>read(k)).filter(Boolean));
    box.replaceChildren(node("p", marked.length ? marked.length+" câu đang giữ để ôn tiếp." : "Bạn có thể tích “Chưa chắc” ngay dưới lời giải câu tự trả lời của từng tiểu mục."));
    for (const u of marked) {
      const row = node("article",undefined,"unsure-item");
      row.append(node("small",u.chapter), node("h3",u.title), node("p",u.q), link("Trở lại câu này",u.url),
        button("Đã nắm",() => { if (library.units.some(x=>x.id===u.id)) store(ukey(u.id),false); else store(extraPrefix+u.id,null); drawUnsure(); find(document,"#chua-chac h2").setAttribute("tabindex","-1"); find(document,"#chua-chac h2").focus({preventScroll:true}); }));
      box.append(row);
    }
  }
  function render() {
    if (!desk) return;
    let loop = read(loopKey);
    if (loop && (!Array.isArray(loop.queue) || !items.has(loop.queue[loop.pos]))) loop=null;
    const ids = [...items.keys()], due = ids.filter(unfinished);
    const incorrect = ids.filter(id=>info(items.get(id)).wrong).length;
    const flagged = ids.filter(id=>info(items.get(id)).flag).length;
    const header = node("p", incorrect+" câu sai · "+flagged+" câu đánh dấu · "+due.length+" câu cần ôn.", "image-totals");
    desk.replaceChildren(header);
    const left=loop ? [...new Set([...loop.queue.slice(loop.pos),...loop.again].filter(id=>items.has(id)))] : [];
    const summary=loop ? {id:"images",type:"images",title:"Câu vận dụng sau hình",sub:items.get(loop.queue[loop.pos]).title,
      remaining:left.length,total:loop.total||loop.queue.length,round:loop.round,
      wrong:left.filter(id=>info(items.get(id)).wrong).length,marked:left.filter(id=>info(items.get(id)).flag).length,
      time:loop.time||0} : null;
    window.dispatchEvent(new CustomEvent("study:image-round",{detail:summary}));
    const save = () => {loop.time=Date.now();store(loopKey,loop);};
    function start(queue) {
      if (!queue.length) return;
      loop = {queue, total:queue.length, pos:0, again:[], round:1, choice:null, flag:false, paused:false};
      save(); renderFocus();
    }
    function renderFocus() {
      render();
      find(desk,".image-question, [data-review-launch]")?.focus({preventScroll:true});
    }
    if (!loop) {
      const done = read(prefix+"lan-cuoi");
      if (done) desk.append(node("p","Lần gần nhất bạn đã hoàn tất sau "+done.round+" lượt."));
      const dueBtn = button("Ôn câu sai và đã đánh dấu ("+due.length+")", () => start(due), "desk-primary");
      dueBtn.disabled = !due.length;
      const allBtn = button("Ôn toàn bộ "+ids.length+" câu sau hình", () => start(ids));
      allBtn.dataset.reviewLaunch = "";
      const actions = node("div",undefined,"desk-actions"); actions.append(dueBtn,allBtn); desk.append(actions);
      return;
    }
    const q=items.get(loop.queue[loop.pos]);
    const stamp = node("div",undefined,"image-round");
    stamp.append(node("strong","Lượt "+loop.round), node("span","Câu "+(loop.pos+1)+" / "+loop.queue.length));
    const meter = node("progress"); meter.max=loop.queue.length; meter.value=loop.pos; meter.setAttribute("aria-label","Số câu đã qua trong lượt");
    stamp.append(meter); desk.append(stamp);
    if (loop.paused) {
      desk.append(node("p","Đang dừng ở “"+q.title+"”."),
        button("Tiếp tục lượt ôn",() => {loop.paused=false; save(); renderFocus();},"desk-primary"));
      return;
    }
    const stage=node("article",undefined,"image-trial");
    stage.append(node("small",q.chapter),node("h3",q.title));
    const figures=node("div",undefined,"review-pictures");
    // The diagrams in this embedded catalogue come from the same validated course figures as the chapter.
    for (const f of q.frames) {
      const fig=node("figure"), plate=node("div",undefined,"lens-plate");
      plate.innerHTML=f.svg;
      fig.append(plate,node("figcaption",f.label),node("p",f.caption));if(f.photo){
        const photo=node("img");photo.src=f.photo;photo.alt=f.alt;photo.loading="lazy";
        const detail=node("figure",undefined,"review-photo");detail.append(photo,node("figcaption",f.credit));fig.append(detail);
      }
      allowZoom(fig);figures.append(fig);
    }
    if (q.scene) {
      const scene=node("div",undefined,"image-bonus-scene");scene.innerHTML=q.scene;stage.append(scene);
    }
    stage.append(figures, link("Mở hình trong bài học",q.url));
    const question=node("h4",q.q,"image-question");question.tabIndex=-1;stage.append(question);
    const choices=node("div",undefined,"image-options");
    const feedback=node("div",undefined,"image-feedback"); feedback.setAttribute("role","status");
    const pick = i => {
      if (loop.choice !== null) return;
      loop.choice=i;
      record(q.id,{choice:i,wrong:i!==q.answer,flag:loop.flag});
      save(); update();
    };
    const buttons=q.options.map((opt,i)=>button(String.fromCharCode(65+i)+". "+opt,()=>pick(i)));
    buttons.forEach(b=>choices.append(b));stage.append(choices,feedback);
    const flag=node("label",undefined,"loop-flag");
    const check=node("input");check.type="checkbox";check.checked=loop.flag;
    check.addEventListener("change",()=>{ loop.flag=check.checked; record(q.id,{flag:loop.flag}); save(); });
    flag.append(check,document.createTextNode(" Làm lại ở lượt sau"));stage.append(flag);
    const next=button("Câu tiếp theo",()=>{
      if (!Number.isInteger(loop.choice)) return;
      if (loop.choice!==q.answer || loop.flag) loop.again.push(q.id);
      loop.pos++;
      if (loop.pos===loop.queue.length) {
        loop.again=[...new Set([...loop.again,...ids].filter(unfinished))];
        loop.total=Math.max(loop.total||0,loop.again.length);
        if (!loop.again.length) { store(prefix+"lan-cuoi",{round:loop.round});store(loopKey,null);renderFocus();return; }
        loop.queue=loop.again;loop.again=[];loop.pos=0;loop.round++;
      }
      loop.choice=null;loop.flag=false;save();renderFocus();
    },"desk-primary");
    function update() {
      const answered=Number.isInteger(loop.choice);
      buttons.forEach((b,i)=>{
        b.disabled=answered; checkedState(b,i===loop.choice);
        b.classList.toggle("is-true",answered && i===q.answer);
        b.classList.toggle("is-error",answered && i===loop.choice && i!==q.answer);
      });
      feedback.hidden=!answered;
      if(answered) {
        const reason=Array.isArray(q.why)?q.why[loop.choice]:q.why;
        feedback.textContent=(loop.choice===q.answer?"Đúng. ":"Chưa đúng. ")+"Đáp án "+String.fromCharCode(65+q.answer)+". "+q.options[q.answer]+". "+reason;
      }
      if(answered && Array.isArray(q.why)) window.studyChoicePanel?.(feedback,q.options,q.answer,loop.choice,q.why,q.options.map((_,n)=>n));
      if(answered) window.studyDiagnostic?.(feedback,q.id,"after");
      next.disabled=!answered;
      next.textContent=loop.pos===loop.queue.length-1?"Kết thúc lượt này":"Câu tiếp theo";
    }
    const actions=node("div",undefined,"desk-actions");
    actions.append(next,button("Dừng và lưu",()=>{loop.paused=true;save();render();}));
    stage.append(actions);desk.append(stage);update();
  }
  window.addEventListener("study:resume-images",()=>{
    const pending=read(loopKey);
    if(pending){pending.paused=false;store(loopKey,pending);render();}
    find(desk,".image-question")?.focus({preventScroll:true});
  });
  drawUnsure(); render();
  if (desk && new URLSearchParams(location.search).get("reprendre")==="images") {
    const current=new URL(location.href);
    current.searchParams.delete("reprendre");
    history.replaceState(history.state,"",current.href);
    window.dispatchEvent(new Event("study:resume-images"));
  }
  window.addEventListener("storage",e=>{
    if (!e.key || e.key.startsWith(prefix) || e.key.startsWith("on-thi:qua-trinh:1:")) {
      syncReading.forEach(refresh=>refresh()); drawUnsure(); render();
    }
  });
})();
