/* Reading companion for both the hosted and downloaded course. No server required. */
(() => {
  'use strict';
  const base = new URL('../', document.currentScript.src);
  const subjects = {
    'vi-sinh-vat':'Vi sinh vật',
    'sinh-hoc-te-bao':'Sinh học tế bào',
    'sinh-hoc-phan-tu-di-truyen':'SHPT & Di truyền'
  };
  const categories = {all:'Mọi nội dung', bai:'Theo bài học', nen:'Kiến thức nền', calc:'Dạng tính', bang:'Bảng tra', tu:'Việt – Anh'};
  const fold = value => value.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/[^a-z0-9α-ω]+/g,' ').trim();
  const create = (tag, cls='', text='') => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  function button(cls, title, action) {
    const el = create('button',cls,title);
    el.type = 'button';
    el.onclick = action;
    return el;
  }
  let data, byKey, task;
  async function loadData() {
    if (!window.traNhanhData) {
      await new Promise((resolve,reject) => {
        const js = document.createElement('script');
        js.src = new URL('web-assets/tra-nhanh-data.js',base);
        js.onload = () => { js.remove(); resolve(); };
        js.onerror = () => { js.remove(); reject(new Error('Missing reference')); };
        document.head.append(js);
      });
    }
    const bytes = Uint8Array.from(atob(window.traNhanhData), c => c.charCodeAt(0));
    const source = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    data = await new Response(source).json();
    byKey = new Map();
    for (const [i,row] of data.rows.entries()) {
      row.id = i;
      if (row.key) byKey.set(row.key,row);
      row.heading = fold(row.title);
      row.label = fold(row.title.replace(/\s+\([^()]+\)$/,''));
      if (row.kind==='tu') row.english = fold(row.body);
      row.text = fold([row.title, row.group || '', row.body.replace(/<[^>]*>/g,' ')].join(' '));
      row.refs = new Set(Array.from(row.body.matchAll(/data-tn-key="([a-z0-9-]+)"/g), m=>m[1]));
    }
    delete window.traNhanhData;
  }
  const dialog = create('dialog','tn-dialog');
  dialog.id = 'tra-nhanh';
  dialog.setAttribute('aria-labelledby','tn-title');
  dialog.innerHTML = `
    <div class="tn-head">
      <div class="tn-bar"><h2 id="tn-title">Tra cứu khi học</h2><button type="button" class="tn-close" aria-label="Đóng tra cứu">Đóng <span aria-hidden="true">×</span></button></div>
      <div class="tn-form" hidden>
        <label class="tn-search">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
          <input type="search" placeholder="Tìm tiếng Việt, tiếng Anh hoặc công thức" aria-label="Tìm kiến thức" autocomplete="off" spellcheck="false" maxlength="160">
        </label>
        <div class="tn-selects">
          <select aria-label="Môn học"></select><select aria-label="Loại nội dung"></select>
        </div>
        <select class="tn-chapter" aria-label="Chương học"></select>
      </div>
      <button hidden class="tn-back" type="button"></button>
      <p class="tn-status" role="status"></p>
    </div>
    <section class="tn-pane" aria-label="Nội dung tra cứu" tabindex="-1"></section>`;
  const $ = s => dialog.querySelector(s);
  const pane = $('.tn-pane'), form = $('.tn-form'), back = $('.tn-back'), status = $('.tn-status');
  const search = $('input'), [subject,category,chapter] = dialog.querySelectorAll('select');
  subject.add(new Option('Cả ba môn',''));
  for (const [id,name] of Object.entries(subjects)) subject.add(new Option(name,id));
  for (const [id,name] of Object.entries(categories)) category.add(new Option(name,id));
  let trail = [], current, active, ticket = 0;
  function updateChapter(value = '') {
    chapter.replaceChildren(new Option('Tất cả chương',''));
    for (const [code,c] of Object.entries(data.lessons)) {
      if (subject.value && subject.value !== c.slug) continue;
      chapter.add(new Option((subject.value ? '' : subjects[c.slug]+' · ')+c.title, code));
    }
    chapter.value = value;
    if (chapter.selectedIndex<0) chapter.selectedIndex = 0;
    chapter.hidden = !['all','bai','calc'].includes(category.value);
    if (category.value==='nen') subject.value='';
    subject.disabled = category.value === 'nen';
    if (chapter.hidden) chapter.value = '';
  }
  function rank(row,q,words) {
    if (!words.every(w=>row.text.includes(w))) return 0;
    if (row.label===q || row.heading===q || row.english===q) return 8;
    if (row.heading.startsWith(q+' ')) return 7;
    if (row.heading.includes(q)) return 6;
    if (words.every(w=>row.heading.includes(w))) return 5;
    if (row.text.includes(' '+q+' ')) return 3;
    return row.text.includes(q) ? 2 : 1;
  }
  function rowButton(row,context=false) {
    const el = button('tn-row','',()=>read(row,el));
    const label = create('span');
    const title = row.title.replace(/\s+\([^()]+\)$/,'');
    label.append(create('strong','',title));
    if (title!==row.title) label.append(create('span','tn-en',row.title.slice(title.length+2,-1)));
    const meta = row.kind==='nen' ? row.group : [subjects[row.slug],context?'':data.lessons[row.chapter]?.title, row.calc?'Dạng tính':''].filter(Boolean).join(' · ');
    if (meta) label.append(create('small','',meta));
    el.append(label);
    return el;
  }
  function list() {
    trail = []; current = null;
    const q=fold(search.value), words=q.split(' '), c=chapter.value, s=subject.value, k=category.value;
    const frag = document.createDocumentFragment();
    const intro = data.lessons[c];
    if (intro) {
      const note=create('div','tn-intro');
      note.append(create('h3','',intro.title),create('p','',intro.intro));
      frag.append(note);
    }
    if (k==='nen' && !q) {
      const box=create('div','tn-paths');
      box.innerHTML=data.paths;
      frag.append(box);
    }
    const rows=[], vocabulary=new Map();
    for (const r of data.rows) {
      if (s && r.slug && r.slug!==s) continue;
      if (c && r.chapter!==c) continue;
      if (k!=='all' && (k==='calc'?!r.calc:r.kind!==k)) continue;
      const score = q ? rank(r,q,words) : 1;
      if (!score) continue;
      if (r.kind==='tu' && !s) {
        const word=r.title+'\n'+r.body;
        const present=vocabulary.get(word);
        if (present) { present.courses.push(subjects[r.slug]); continue; }
        const item={r,score,courses:[subjects[r.slug]]};
        vocabulary.set(word,item);rows.push(item);
      } else rows.push({r,score});
    }
    const order={nen:1,bai:2,bang:3,tu:4};
    rows.sort((a,b)=>b.score-a.score || (q ? order[a.r.kind]-order[b.r.kind] : (a.r.kind==='tu')-(b.r.kind==='tu')));
    const initial = !q && !c && k==='all';
    if (initial) {
      const shortcuts = create('div','tn-shortcuts');
      for (const id of ['nen','calc','bang','tu']) shortcuts.append(button('tn-chip',categories[id],()=>{category.value=id; updateChapter(); list(); search.focus();}));
      frag.append(shortcuts);
      for (const [id,lesson] of Object.entries(data.lessons)) {
        if (s && lesson.slug!==s) continue;
        const el=button('tn-row tn-lesson','',()=>{chapter.value=id;list();pane.focus();});
        const label=create('span');
        label.append(create('small','',subjects[lesson.slug]),create('strong','',lesson.title));
        el.append(label);frag.append(el);
      }
      status.textContent = frag.childElementCount-1+' chương · Chọn chương hoặc tìm theo từ khóa';
    } else {
      status.textContent = rows.length ? rows.length+' kết quả'+(k==='nen'?' dùng chung cho ba môn':'') : 'Chưa tìm thấy nội dung phù hợp.';
      if (!rows.length) {
        const message = create('div','tn-empty');
        message.append(create('p','','Thử rút ngắn từ khóa hoặc tìm trong cả ba môn.'),button('tn-chip','Bỏ bộ lọc',()=>{subject.value='';category.value='all';updateChapter();list();search.focus();}));
        frag.append(message);
      }
    }
    function batch(parent,offset) {
      for (const {r,courses} of rows.slice(offset,offset+40)) {
        if (r.kind==='tu') {
          const el=create('div','tn-word');
          const name=create('strong','',r.title), english=create('span','',r.body);
          english.lang='en';
          el.append(name,english,create('small','',courses?courses.join(' · '):subjects[r.slug]));
          parent.append(el);
        } else parent.append(rowButton(r,!!c));
      }
      const start = offset+40;
      if (rows.length>start) {
        const more = button('tn-chip tn-more','Xem thêm '+Math.min(40,rows.length-start)+' kết quả',()=>{
          const next=document.createDocumentFragment();
          batch(next,start);
          const dest=next.firstElementChild;
          more.replaceWith(next);
          dest.tabIndex=-1;
          dest.focus({preventScroll:true});
        });
        parent.append(more);
      } else if (k==='nen') {
        const sources = create('div','tn-sources');
        sources.innerHTML=data.sources; parent.append(sources);
      }
    }
    if (!initial) batch(frag,0);
    pane.replaceChildren(frag); pane.scrollTop=0;
  }
  function snapshot(trigger) {
    return {nodes:[...pane.childNodes], scroll:pane.scrollTop, trigger, row:current};
  }
  function mode(row) {
    current=row;
    form.hidden=!!row;status.hidden=!!row;back.hidden=!row;
    back.textContent=trail.length>1?'← Mục vừa xem':'← Tra cứu';
    $('.tn-bar h2').textContent = row ? row.kind==='nen'?'Kiến thức nền':subjects[row.slug] : 'Tra cứu khi học';
  }
  function read(row,trigger) {
    if (!row) return;
    trail.push(snapshot(trigger));
    if (trail.length>12) trail.splice(1,1);
    mode(row);
    const item=create('div','tn-reading');
    if (row.chapter) item.append(create('p','tn-meta',data.lessons[row.chapter].title));
    const body=create('div','tn-body');
    body.innerHTML=row.body;
    const target=body.querySelector('.tn-entry>strong>a');
    if (target) {
      const line=target.parentNode.nextSibling;
      if (line?.nodeType===Node.TEXT_NODE) line.textContent=line.textContent.replace(/^\s*·\s*/,'');
      const action=target.cloneNode(false);
      action.className='tn-jump';
      action.textContent='Đọc trong bài học →';
      body.append(action);
    }
    for (const a of body.querySelectorAll('a[href]')) {
      const href=a.getAttribute('href');
      if (href.startsWith('#')) continue;
      a.href=new URL(href,base);
    }
    for (const table of body.querySelectorAll('table')) {
      const scroller=create('div','tn-table');
      scroller.tabIndex=0;scroller.setAttribute('aria-label','Bảng tra cứu');
      table.replaceWith(scroller);scroller.append(table);
    }
    for (const graphic of body.querySelectorAll('svg:not(.term-drawing)')) {
      const holder = create('div','tn-graphic');
      graphic.replaceWith(holder); holder.append(graphic);
      const enlarge=button('tn-zoom','Phóng to hình',()=>{
        const active=holder.classList.toggle('tn-expanded');
        enlarge.textContent=active?'Thu nhỏ hình':'Phóng to hình';
        enlarge.setAttribute('aria-pressed',String(active));
        holder.tabIndex=active?0:-1;
      });
      holder.after(enlarge);
    }
    if (category.value==='calc') body.querySelectorAll('.formula-card').forEach(node=>node.open=true);
    const words=fold(search.value).split(' ').filter(Boolean);
    if (words.length) for (const d of body.querySelectorAll('details.notebook-term,details.formula-card')) {
      const txt=fold(d.textContent);
      if (words.every(w=>txt.includes(w))) d.open=true;
    }
    item.append(body);
    if (row.key) {
      const matches = data.rows.filter(r=>r.kind==='bai' && r.refs.has(row.key));
      if (matches.length) {
        const more=create('details','tn-related');
        more.append(create('summary','','Gặp trong '+matches.length+' mục bài học'));
        for (const linked of matches) more.append(rowButton(linked));
        item.append(more);
      }
    }
    pane.replaceChildren(item);pane.scrollTop=0;
    pane.focus({preventScroll:true});
  }
  back.onclick=()=>{
    const prev=trail.pop(); if (!prev) return;
    mode(prev.row);
    pane.replaceChildren(...prev.nodes);pane.scrollTop=prev.scroll;
    (prev.trigger || (prev.row ? pane : search)).focus({preventScroll:true});
  };
  pane.addEventListener('click',event=>{
    const a=event.target.closest('a[href]');
    if(!a || event.button!==0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)return;
    const key=a.dataset.tnKey;
    if(key && byKey.has(key)) {
      event.preventDefault(); read(byKey.get(key),a);
    } else if (a.target!=='_blank') dialog.close();
  });
  search.addEventListener('input',list);
  search.addEventListener('keydown',e=>{
    if (e.key==='Enter' && !e.isComposing) {
      const first=pane.querySelector('.tn-row');
      if (first) {e.preventDefault();first.click();}
    }
  });
  subject.onchange=()=>{updateChapter();list();};
  category.onchange=()=>{updateChapter(chapter.value);list();};
  chapter.onchange=list;
  $('.tn-close').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{
    const box=dialog.getBoundingClientRect();
    if(e.target===dialog && (e.clientX<box.left || e.clientX>box.right || e.clientY<box.top || e.clientY>box.bottom))dialog.close();
  });
  dialog.addEventListener('close',()=>{
    if (dialog.open) return;
    ticket++;
    document.documentElement.classList.remove('tn-active');
    trail=[]; pane.replaceChildren();
    if (active?.isConnected) active.focus({preventScroll:true});
  });
  async function open({slug='',query='',anchor=''}={}) {
    const own=++ticket;
    if (!dialog.isConnected) document.body.append(dialog);
    if (!dialog.open) {
      active=document.activeElement;
      form.hidden=back.hidden=true;status.hidden=false;status.textContent='Đang mở tra cứu…';
      document.documentElement.classList.add('tn-active');
      dialog.showModal();
    }
    try {
      task ||= loadData();await task;
    } catch {
      task=null;
      if (own!==ticket)return;
      status.textContent='Chưa mở được dữ liệu. Hãy kiểm tra thư mục web-assets và dùng trình duyệt mới.';
      pane.replaceChildren(button('tn-chip','Thử lại',()=>open({slug,query,anchor})));
      return;
    }
    if (own!==ticket || !dialog.open)return;
    const key=String(anchor||'').split('#').pop();
    const part=key.endsWith('-chot') ? data.rows.find(r=>r.kind==='bai' && r.body.includes('#'+key+'"')) : null;
    const course=Object.hasOwn(data.lessons,key)?data.lessons[key]:null;
    subject.value = course?.slug || (Object.hasOwn(subjects,slug) ? slug : '');
    const kinds={'tu-vung':'tu','cong-thuc':'calc','bang-tra':'bang','tra-kho':'nen'};
    category.value = Object.hasOwn(kinds,key) ? kinds[key] : (byKey.has(key)?'nen':'all');
    search.value=query || '';
    updateChapter(part?.chapter||(course?key:''));
    mode(null); list();
    if(part)read(part);
    else if (byKey.has(key)) read(byKey.get(key));
    else if (matchMedia('(pointer:fine)').matches) search.focus({preventScroll:true});
    else pane.focus({preventScroll:true});
  }
  window.TraNhanh = { open, close:()=>dialog.close() };
})();
