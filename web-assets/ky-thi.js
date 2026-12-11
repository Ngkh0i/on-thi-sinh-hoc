(() => {
  'use strict';
  const prefix = 'on-thi:cuoi-ky:1:';
  const memory = new Map();
  const read = key => {
    const pending = memory.get(key);
    try {
      const stored = JSON.parse(localStorage.getItem(prefix + key));
      if (pending && stored?.first && (!pending.first || stored.first.at!==pending.first.at)) {
        memory.delete(key);
        return stored;
      }
      return pending || stored || {};
    } catch { return pending || {}; }
  };
  function summaries() {
    for (const el of document.querySelectorAll('[data-final-status]')) {
      const s = read(el.dataset.finalStatus);
      const count = Object.values(s.draft || {}).filter(v => v.length).length;
      let text = s.first ? 'Lần nộp đầu ' + s.first.score + '/30' : count ? 'Đã bắt đầu ' + count + '/30 câu' : 'Chưa làm';
      if (s.round) text += ' · Lượt ôn ' + s.round.ids.length + ' câu đang dở';
      else if (s.first) {
        const due = new Set([...Object.keys(s.wrong || {}),...Object.keys(s.flags || {})].filter(id => s.wrong?.[id] || s.flags?.[id])).size;
        text += due ? ' · ' + due + ' câu cần ôn' : ' · Đã hoàn tất';
      }
      el.textContent = text;
    }
  }
  summaries();
  const packet = document.getElementById('final-packet');
  if (!packet) { window.addEventListener('storage', summaries); window.addEventListener('pageshow', summaries); return; }
  const {slug,code,exam,items} = JSON.parse(packet.textContent);
  const storeKey = slug + '/' + code;
  const root = document.querySelector('.final-sheet');
  const get = selector => root.querySelector(selector);
  const questionMap = new Map(items.map(item => [item.id,item]));
  const fields = [...root.querySelectorAll('[data-final-q]')];
  const count = get('[data-final-count]'), first = get('[data-final-first]'), msg = get('[data-final-message]');
  const submit = get('[data-final-submit]'), nextRound = get('[data-next-round]'), back = get('[data-back-result]');
  let s;
  function restore() {
    s = {draft:{},flags:{},checked:{},wrong:{},round:null,view:'first',...read(storeKey)};
    for (const section of ['draft','flags','checked','wrong']) {
      s[section]=Object.fromEntries(Object.entries(s[section] || {}).filter(([id])=>questionMap.has(id)));
    }
    for (const section of ['round','last']) {
      const part=s[section];
      if(!part)continue;
      const ids=Array.isArray(part.ids)?part.ids:[];
      const remaining=ids.filter(id=>questionMap.has(id));
      s[section]=remaining.length?{...part,ids:remaining,answers:part.answers || {}}:null;
      if(section==='last' && s.last)s.last.total=part.total || ids.length;
    }
    if ((s.view==='round'&&!s.round)||(s.view==='last'&&!s.last)) s.view='first';
  }
  restore();
  // Re-read inside the lock so a stale tab applies only the action just requested.
  function update(action) {
    function commit() {
      restore();
      const after=action();
      if(after!==false) {
        try { localStorage.setItem(prefix+storeKey,JSON.stringify(s)); memory.delete(storeKey); }
        catch { memory.set(storeKey,s); }
      }
      render();
      if(typeof after==='function')after();
      const warning='Trình duyệt chỉ giữ được thao tác mới trong lần mở trang này.';
      if(memory.has(storeKey)&&!msg.textContent.includes(warning))msg.textContent+=' '+warning;
    }
    if(navigator.locks?.request)navigator.locks.request(prefix+storeKey,commit);
    else commit();
  }
  function editingContext() {
    if(inRound())return s.round.token || 'legacy-round';
    return s.first ? null : 'draft';
  }
  function picksFor(field) {
    return [...field.querySelectorAll('.final-choice input:checked')].map(input => Number(input.value));
  }
  function matches(picks,key) {return picks?.length === key.length && key.every(k=>picks.includes(k));}
  function inRound() {return s.view==='round' && !!s.round;}
  function inLast() {return s.view==='last' && !!s.last;}
  function due() {return items.filter(q=>s.wrong[q.id] || s.flags[q.id]).map(q=>q.id);}
  function ids() {return inRound() ? s.round.ids : inLast() ? s.last.ids : items.map(q=>q.id);}
  function answers() {return inRound() ? s.round.answers : inLast() ? s.last.answers : (s.first?.answers || s.draft);}
  function setMessage(text) {msg.textContent = text;}
  function showExplanation(field,item,picks) {
    const feedback=field.querySelector('.final-feedback');
    feedback.replaceChildren();
    const title=document.createElement('strong');
    title.textContent=(matches(picks,item.key)?'Đúng. ':'Chưa đúng. ')+'Đáp án '+item.key.map(i=>'ABCD'[i]).join(', ')+'.';
    feedback.append(title);
    const opts=field.querySelectorAll('.final-choice');
    const list=document.createElement('ul');
    item.notes.forEach((note,i)=>{
      const li=document.createElement('li');
      const heading=document.createElement('b');heading.textContent='ABCD'[i]+(item.key.includes(i)?' · Chọn. ':' · Loại. ');
      li.append(heading,document.createTextNode(note));list.append(li);
      opts[i].classList.toggle('final-right',item.key.includes(i));
      opts[i].classList.toggle('final-miss',picks.includes(i)&&!item.key.includes(i));
    });
    feedback.append(list);
  }
  function summary() {
    const active=ids(), table=answers();
    const complete=active.filter(id=>(table[id]||[]).length===questionMap.get(id).key.length).length;
    count.textContent=(inRound()?'Lượt ôn · ':inLast()?'Kết quả lượt ôn · ':'')+complete+'/'+active.length+' câu đã chọn đủ ý';
    first.textContent=s.first?'Điểm lần nộp đầu · '+s.first.score+'/30':'';
    submit.hidden=!!s.first&&!inRound();
    submit.textContent=inRound()?'Chấm lượt ôn':'Nộp bài';
    nextRound.hidden=!s.first||inRound()||(!s.round&&!due().length);
    nextRound.textContent=s.round?'Tiếp tục lượt ôn đang dở':'Ôn '+due().length+' câu sai hoặc đã đánh dấu';
    back.hidden=!inRound()&&!inLast();
    if(inLast())setMessage('Lượt ôn đúng '+s.last.score+'/'+(s.last.total || s.last.ids.length)+'. Còn '+due().length+' câu cần ôn.');
    else if(s.first&&!inRound())setMessage('Lần nộp đầu đạt '+s.first.score+'/30. '+due().length+' câu còn trong danh sách ôn.');
  }
  function render() {
    const active=new Set(ids()),table=answers();
    for(const field of fields) {
      const id=field.dataset.finalQ,item=questionMap.get(id),picked=table[id]||[];
      field.hidden=!active.has(id);field.querySelector('[data-flag]').checked=!!s.flags[id];
      const locked=!!s.first&&!inRound();
      for(const input of field.querySelectorAll('.final-choice input')) {
        input.checked=picked.includes(Number(input.value));input.disabled=locked;
        input.parentElement.classList.remove('final-right','final-miss');
      }
      const check=field.querySelector('[data-check-one]');
      if (check) check.hidden=!!s.first;
      field.querySelector('.final-feedback').replaceChildren();
      if(locked && active.has(id) && !Object.hasOwn(table,id)){
        field.querySelector('.final-feedback').textContent='Câu này được bổ sung sau lần làm đã lưu. Bạn có thể đánh dấu để ôn riêng.';
      }else if ((locked&&active.has(id))||(!s.first&&!exam&&s.checked[id]))showExplanation(field,item,picked);
    }
    for (const block of root.querySelectorAll('.final-case')) block.hidden=!block.querySelector('fieldset:not([hidden])');
    for (const nav of root.querySelectorAll('.final-related')) nav.hidden = exam && !s.first;
    summary();
  }
  function need(field,item) {
    const box=field.querySelector('.final-feedback');
    box.textContent='Câu này cần chọn đúng '+item.key.length+' ý. Bạn đang chọn '+picksFor(field).length+' ý.';
    field.querySelector('.final-choice input')?.focus();
  }
  root.addEventListener('change',event=>{
    const field=event.target.closest('[data-final-q]');if(!field)return;
    const id=field.dataset.finalQ;
    if(event.target.matches('[data-flag]')) {
      const flagged=event.target.checked;
      update(()=>{s.flags[id]=flagged;});
    } else if(event.target.matches('.final-choice input')) {
      const context=editingContext(),picks=picksFor(field);
      if(!context)return;
      update(()=>{
        if(editingContext()!==context || (inRound()&&!s.round.ids.includes(id)))return false;
        (inRound()?s.round.answers:s.draft)[id]=picks;
        delete s.checked[id];
      });
    }
  });
  root.addEventListener('click',event=>{
    const check=event.target.closest('[data-check-one]');
    if(!check||exam||s.first)return;
    const field=check.closest('[data-final-q]'), item=questionMap.get(field.dataset.finalQ);
    update(()=>{
      if(s.first)return false;
      if((s.draft[item.id] || []).length!==item.key.length)return ()=>need(field,item);
      s.checked[item.id]=true;
    });
  });
  submit.addEventListener('click',()=>{
    const context=editingContext();
    if(!context)return;
    update(()=>{
      if(editingContext()!==context)return false;
      const active=ids(),table=answers();
      const missing=active.find(id=>(table[id]||[]).length!==questionMap.get(id).key.length);
      if(missing)return ()=>{
        setMessage('Còn câu chưa chọn đủ số ý.');const field=fields.find(f=>f.dataset.finalQ===missing);
        need(field,questionMap.get(missing));
      };
      let hits=0;
      for(const id of active) {
        const ok=matches(table[id],questionMap.get(id).key);s.wrong[id]=!ok;if(ok)hits++;
      }
      if(inRound()){
        s.last={score:hits,total:active.length,ids:[...active],answers:s.round.answers};s.round=null;s.view='last';
      } else {
        s.first={score:hits,at:Date.now(),answers:Object.fromEntries(items.map(({id})=>[id,[...table[id]]]))};
      }
    });
  });
  nextRound.addEventListener('click',()=>{
    update(()=>{
      if(!s.first)return false;
      if(!s.round){
        const queue=due();if(!queue.length)return false;
        s.round={ids:queue,answers:{},token:crypto.randomUUID?.() || Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)};
      }
      s.view='round';
      return ()=>{
        setMessage('Làm lại các câu trong lượt này rồi chấm để cập nhật danh sách ôn.');
        root.querySelector('fieldset:not([hidden]) input')?.focus();
      };
    });
  });
  back.addEventListener('click',()=>{update(()=>{s.view='first';});});
  window.addEventListener('storage',e=>{if(e.key===prefix+storeKey){restore();render();}});
  window.addEventListener('pageshow',()=>{restore();render();});
  render();
})();
