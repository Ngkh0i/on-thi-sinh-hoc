(() => {
  'use strict';
  const one=(q,n=document)=>n.querySelector(q);
  const all=(q,n=document)=>Array.from(n.querySelectorAll(q));
  const node=(tag,txt,cls)=>{
    const n=document.createElement(tag);if(txt!=null)n.textContent=txt;if(cls)n.className=cls;return n;
  };
  const button=(text,fn,cls='')=>{const b=node('button',text,cls);b.type='button';b.addEventListener('click',fn);return b;};
  const packet=id=>{const p=document.getElementById(id);return p?JSON.parse(p.textContent):null;};
  const model=packet('focus-packet');
  const prefix='on-thi:tap-trung:1:', fallback=new Map();
  let transient=false;
  function get(key){
    if(fallback.has(key))return fallback.get(key);
    try{return JSON.parse(localStorage.getItem(prefix+key)) || {};}catch{return {};}
  }
  function put(key,change){
    const state=get(key);change(state);state.time=Date.now();
    try{localStorage.setItem(prefix+key,JSON.stringify(state));fallback.delete(key);}
    catch{fallback.set(key,state);transient=true;}
    return state;
  }
  const fullkey=(slug,code)=>slug+'/'+code;
  function observation(s,isCase=true){
    if(!s)return '';
    const fact=(mark,success,assist,miss)=>mark===2?success:mark===1?assist:mark===0?miss:'';
    return [fact(s.evidence,'Tự chọn đúng bằng chứng.','Chọn được bằng chứng sau gợi ý hoặc lần thử trước.','Còn vướng ở bước chọn bằng chứng.'),
      fact(s.transfer,isCase?'Tự giải đúng tình huống đổi dữ kiện.':'Tự trả lời đúng câu vận dụng sau hình.',isCase?'Giải được tình huống mới sau khi xem phản hồi.':'Trả lời được câu sau hình sau khi xem phản hồi.',isCase?'Còn vướng khi thay đổi dữ kiện.':'Còn vướng ở câu vận dụng sau hình.'),
      s.flag?'Bạn muốn xem lại mục này.':''].filter(Boolean).join(' ');
  }
  function renderShelf(){
    const catalog=packet('focus-catalog'),dest=one('[data-focus-saved]');if(!catalog||!dest)return;
    const shelf=dest.parentNode, full=shelf.hasAttribute('data-focus-history');
    const entries=[];
    catalog.forEach(c=>{
      const s=get(fullkey(c.slug,c.code));
      Object.entries(s.units || {}).forEach(([id,u])=>entries.push({c,id,u}));
    });
    entries.sort((a,b)=>(b.u.at||0)-(a.u.at||0));dest.replaceChildren();
    shelf.hidden=!entries.length&&!full;
    if(!entries.length && full){const a=node('a','Chọn chương để bắt đầu');a.href='theo-chuong.html#hoc-tap-trung';dest.append(node('p','Khi bạn mở một buổi tập trung, bước đang học và những việc đã tự làm sẽ hiện ở đây.'),a);}
    for(const {c,id,u} of (full?entries:entries.slice(0,1))){
      const row=node('article',null,'focus-record'), a=node('a',u.title || c.name);
      const url=new URL(c.url,location.href);url.searchParams.set('focus',id);url.hash='hoc-tap-trung';a.href=url.href;
      const label=id==='case'?c.caption:'Đọc hình · '+(u.title || c.title);
      row.append(node('small',c.title),a,node('p',observation(u,id==='case')||'Đang học · '+label));
      const resume=node('a',u.phase==='done'?'Mở lại bài':'Tiếp tục từ chỗ đã dừng');resume.href=a.href;row.append(resume);
      if(full && (u.flag||u.evidence===0||u.transfer===0||u.transfer===1||u.evidence===1)){
        const revisit=new URL(a.href);revisit.searchParams.set('revoir',u.evidence<2 || u.transfer==null?'evidence':'transfer');
        const retry=node('a','Ôn lại phần còn vướng');retry.href=revisit.href;row.append(retry);
      }
      dest.append(row);
    }
  }
  renderShelf();window.addEventListener('pageshow',renderShelf);window.addEventListener('storage',renderShelf);
  let serial=0;
  // Originals remain on the page. Give SVG definitions unique IDs in the reading lens.
  function picture(original){
    const copy=original.cloneNode(true), stamp='lens'+(++serial)+'-';
    // These clones also appear inside answer buttons. Keep only the illustration.
    all('.bh-zoom-btn',copy).forEach(control=>control.remove());
    copy.removeAttribute('data-bh-bound');
    const list=[copy,...all('*',copy)], ids=new Map();
    list.forEach(el=>{if(el.id){ids.set(el.id,stamp+el.id);el.id=stamp+el.id;}});
    list.forEach(el=>{
      for(const attr of [...el.attributes]){
        let v=attr.value;
        if(['aria-labelledby','aria-describedby'].includes(attr.name))v=v.split(' ').map(k=>ids.get(k)||k).join(' ');
        else if(['href','xlink:href'].includes(attr.name)&&v.startsWith('#')&&ids.has(v.slice(1)))v='#'+ids.get(v.slice(1));
        else if(v.includes('url(#'))v=v.replace(/url\(#([^)]+)\)/g,(t,k)=>ids.has(k)?'url(#'+ids.get(k)+')':t);
        if(v!==attr.value)el.setAttribute(attr.name,v);
      }
    });
    copy.removeAttribute('hidden');copy.removeAttribute('data-evidence-frame');return copy;
  }
  function initComparison(){
    const known=new WeakSet(), final=packet('final-packet');
    const finalItems=new Map((final?.items||[]).map(q=>[q.id,q]));
    function mount(field){
      if(known.has(field))return;
      const opts=field.dataset.focusResult?JSON.parse(field.dataset.focusResult).map((text,i)=>({text,i})):all('.option, .review-option, .final-choice',field).map(label=>({
        text:label.textContent.trim().replace(/^[A-F]\.\s*/,''),i:Number(one('input',label)?.value)}));
      if(opts.length<2)return;
      known.add(field);
      const wrap=node('details',null,'focus-compare'), summary=node('summary','Tôi phân vân giữa hai ý');
      wrap.append(summary);
      const identity=field.dataset.focusItem || field.dataset.finalQ || field.id || field.dataset.extraCode;
      const pinKey='pins/'+location.pathname, oldPins=identity?get(pinKey).byQuestion?.[identity]:null;
      let pair=(oldPins||[]).map(v=>opts.findIndex(o=>o.i===v)).filter(j=>j>=0).slice(-2),display,choices,explain=false;
      const record=finalItems.get(field.dataset.finalQ);
      function notes(){
        if(record)return record.notes;
        try{return JSON.parse(field.dataset.focusNotes||field.dataset.choiceNotes||'[]');}catch{return [];}
      }
      function permitted(){
        if(field.dataset.focusExam)return false;
        if(final?.exam)return !!one('.final-feedback li',field);
        return true;
      }
      function draw(){
        display.replaceChildren();choices.forEach((b,j)=>b.setAttribute('aria-pressed',String(pair.includes(j))));
        if(!pair.length){display.append(node('p','Ghim hai phương án để đọc cạnh nhau.'));return;}
        const cols=node('div',null,'focus-pair');
        pair.forEach(j=>{const box=node('div');box.append(node('strong',String.fromCharCode(65+j)),node('p',opts[j].text));
          if(explain&&permitted()&&notes()[opts[j].i])box.append(node('p',notes()[opts[j].i],'focus-why'));cols.append(box);});
        display.append(cols);
        if(pair.length!==2)return;
        if(!permitted())display.append(node('small','Bạn có thể so hai ý trong lúc làm đề. Lời giải mở sau khi nộp.'));
        else if(notes().length && !explain)display.append(button('Xem lý do của hai ý',()=>{explain=true;draw();}));
        else if(!notes().length)display.append(node('small','Chi tiết nào trong đề ủng hộ từng ý? Đối chiếu lời giải của câu sau khi trả lời.'));
      }
      wrap.addEventListener('toggle',()=>{
        if(!wrap.open)return;
        if(!display){
          const bar=node('div',null,'focus-pins');choices=opts.map((o,j)=>{
            const b=button(String.fromCharCode(65+j),()=>{explain=false;pair=pair.includes(j)?pair.filter(x=>x!==j):[...pair.slice(-1),j];
              if(identity)put(pinKey,store=>{store.byQuestion||={};if(pair.length)store.byQuestion[identity]=pair.map(i=>opts[i].i);else delete store.byQuestion[identity];});draw();});
            b.setAttribute('aria-label','Ghim '+String.fromCharCode(65+j)+'. '+o.text);bar.append(b);return b;});
          display=node('div');wrap.append(bar,display);
        }
        draw();
      });
      // Keep these controls outside the answer field. They must never submit a choice.
      field.after(wrap);
      if(record&&final.exam){
        const fb=one('.final-feedback',field);
        if(fb)new MutationObserver(()=>{if(wrap.open&&display)draw();}).observe(fb,{childList:true});
        new MutationObserver(()=>{wrap.hidden=field.hidden;}).observe(field,{attributes:true,attributeFilter:['hidden']});
        wrap.hidden=field.hidden;
      }else if(record){
        new MutationObserver(()=>{wrap.hidden=field.hidden;}).observe(field,{attributes:true,attributeFilter:['hidden']});wrap.hidden=field.hidden;
      }
    }
    const selector='fieldset.question,fieldset.review-options,fieldset[data-final-q],.focus-result-anchor';
    all(selector).forEach(mount);
    const watch=new MutationObserver(changes=>{
      for(const ch of changes)for(const n of ch.addedNodes){
        if(n.nodeType!==1 || n.classList.contains('focus-compare'))continue;
        if(n.matches(selector))mount(n);
        else if(n.matches('dialog,.practice-body')||n.closest('dialog.review-dialog'))all(selector,n).forEach(mount);
      }
    });watch.observe(document.body,{childList:true,subtree:true});
  }
  initComparison();
  if(!model)return;
  const C=model.case, localKey=fullkey(model.slug,model.code);
  const sections=all('.chapter-subsection'), sectionMap=new Map(sections.map(n=>[n.id,n]));
  const idUnit=n=>n.closest('.chapter-subsection')?.id||'case';
  const unitTitle=id=>id==='case'?C.title:one('h3',sectionMap.get(id)).textContent;
  const frameList=id=>all('[data-evidence-frame]',one('.evidence-work',sectionMap.get(id))||sectionMap.get(id));
  function part(id){return get(localKey).units?.[id] || {};}
  function edit(id,fn){
    return put(localKey,s=>{s.units ||= {};const u=(s.units[id] ||= {});u.title=unitTitle(id);u.at=Date.now();fn(u);});
  }
  function termRows(id){
    if(id==='case')return C.terms;
    const keys=one('.reading-leadin',sectionMap.get(id)).dataset.readingKeys.split(/\s+/);
    return keys.slice(0,2).map(key=>{const card=document.getElementById(model.code+'-tu-'+key);
      return card?[one('h3',card).textContent,one('p',card).textContent]:null;}).filter(Boolean);
  }
  function textFor(id){
    if(id==='case')return [C.sentence,C.plain];
    const section=sectionMap.get(id), intro=one('.reading-leadin > p',section);
    const example=one('.genetics-bridge > p,.section-intuition > p',section);
    return [intro.textContent,example?.textContent||one('.map-caption',section)?.textContent||''];
  }
  function explainBody(host,id){
    const [original,plain]=textFor(id);host.append(node('blockquote',original),node('p',plain));
    const list=node('dl');for(const [t,d] of termRows(id))list.append(node('dt',t),node('dd',d));host.append(list);
  }
  let side=null, previous=null;
  function closeSide(){
    if(!side)return;side.remove();side=null;one('#reading-notes')?.classList.remove('focus-side-open');
    if(previous?.isConnected)previous.focus({preventScroll:true});
  }
  function sentence(trigger){
    closeSide();previous=trigger;const id=idUnit(trigger), rail=one('#reading-notes');
    const wide=rail&&matchMedia('(min-width:70rem)').matches;
    side=node(wide?'section':'dialog',null,'focus-side');side.setAttribute('aria-label','Giải thích câu đang đọc');
    const close=button('Trở lại câu đang đọc',closeSide);
    side.append(node('h3','Giải thích câu này'));explainBody(side,id);
    if(id==='case'){const art=focusArt(model.code,part(id).art || {},value=>edit(id,u=>{u.art=value;if(value.usedHint){u.help||={};u.help.intro=true;}}));if(art)side.append(art);}
    else {const fig=one('.lens-plate',sectionMap.get(id));if(fig)side.append(picture(fig));}
    side.append(close);
    if(wide){rail.prepend(side);rail.classList.add('focus-side-open');rail.scrollTop=0;}
    else{document.body.append(side);side.addEventListener('cancel',e=>{e.preventDefault();closeSide();});side.showModal();}
    close.focus({preventScroll:true});
  }
  all('[data-focus-explain]').forEach(b=>b.addEventListener('click',()=>sentence(b)));
  document.addEventListener('keydown',e=>{if(side&&e.key==='Escape'){e.preventDefault();closeSide();}});

function focusArt(code, initial = {}, onChange = () => {}) {
  if (!['vsv-ch-07', 'shpt-ch-04', 'vn09'].includes(code)) return null;
  if (!initial || typeof initial !== 'object') initial = {};
  const allowedChoice = v => ['early','late','hint'].includes(v) ? v : '';
  const state = code === 'vsv-ch-07'
    ? {frame:initial.frame===1?1:0, bud:allowedChoice(initial.bud), division:allowedChoice(initial.division), usedHint:!!initial.usedHint || initial.bud==='hint' || initial.division==='hint'}
    : code === 'shpt-ch-04'
      ? {seen: Number.isInteger(initial.seen) ? initial.seen & 3 : 0, spot: [0,1].includes(initial.spot)?initial.spot:null}
      : {halfLife: [5,10,20].includes(initial.halfLife)?initial.halfLife:20};
  const publish = () => onChange({...state});
  const wrap = node('section', null, 'focus-art');
  const canvas = node('div', null, 'focus-art-canvas');
  const commands = node('div', null, 'focus-art-controls');
  const response = node('p', null, 'focus-art-response');
  response.setAttribute('aria-live', 'polite');
  const heading = node('h4');
  const prompt = node('p');
  wrap.append(heading, prompt, canvas, commands, response);
  const ns = 'http://www.w3.org/2000/svg';
  function element(tag, attrs = {}, text = '') {
    const child = document.createElementNS(ns, tag);
    for (const [name, value] of Object.entries(attrs)) child.setAttribute(name, value);
    if (text) child.textContent = text;
    return child;
  }
  function frame(label, width, height) {
    const s = element('svg', {color:'var(--ink, currentColor)',viewBox: '0 0 '+width+' '+height, width:'100%', role:'group', 'aria-label':label});
    canvas.replaceChildren(s);
    return s;
  }
  function textAt(s, x, y, text, extra = {}) {
    s.append(element('text', {x,y,'font-size':12,'text-anchor':'middle',fill:'currentColor',...extra}, text));
  }
  function line(s, x1,y1,x2,y2, extra = {}) {
    s.append(element('line', {x1,y1,x2,y2,stroke:'currentColor','stroke-width':1.5,...extra}));
  }
  function outline(s, tag, attrs) {
    s.append(element(tag, {fill:'none',stroke:'currentColor','stroke-width':2,...attrs}));
  }
  function markSpot(s,group) {
    for(const other of s.querySelectorAll('.focus-art-spot')) {
      other.toggleAttribute('data-art-selected',other===group);
      other.setAttribute('aria-pressed',String(other===group));
    }
  }
  function hotspot(s, cx,cy,rx,ry,label,run) {
    const group = element('g', {role:'button',tabindex:0,focusable:'true','aria-label':label,class:'focus-art-spot','aria-pressed':'false'});
    group.append(element('ellipse',{cx,cy,rx,ry,fill:'transparent',stroke:'currentColor','stroke-width':1.4,'stroke-dasharray':'2 4'}));
    const activate = () => {
      markSpot(s,group);
      run();
    };
    group.addEventListener('click', activate);
    group.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); }
    });
    s.append(group);
    return group;
  }
  if (code === 'vsv-ch-07') {
    heading.textContent = 'Điểm nào xuất hiện trước?';
    const guidance = [
      'Ở khung sớm, nhìn chỗ đường bao phía phải của tế bào mẹ nhô ra. Theo đúng chỗ này sang khung muộn để thấy chồi lớn dần.',
      'Ở khung sớm, nhìn ngang giữa tế bào dài. Một vách ngăn đang hình thành, trong khi hai nửa vẫn chung đường bao.'
    ];
    const feedback = [
      {early:'Đúng vùng. Trên khung sớm đã có phần lồi ở một vị trí trên mẹ; ở khung muộn chính phần ấy lớn lên và vẫn còn chỗ nối với mẹ.',late:'Kích thước nhỏ hơn là một manh mối. Tìm vị trí ấy ở khung sớm để xem phần nhỏ đã mọc ra từ đâu.'},
      {early:'Đúng vùng. Vách bắt đầu hình thành ngang giữa tế bào rồi phân cách hai phần. Đây là bằng chứng theo thời gian cho phân đôi.',late:'Bạn đã nhận ra một tế bào con. Riêng kích thước cuối chưa xác định được cơ chế; quay lại xem chỗ nào trong tế bào ban đầu xuất hiện vách.'}
    ];
    const record = () => state.frame ? 'division' : 'bud';
    function showChoice(choice) {
      const s=canvas.querySelector('svg');
      const spot=s.querySelectorAll('.focus-art-spot')[choice==='late'?1:0];
      if (choice) {
        markSpot(s,spot);
        response.textContent=choice==='hint'?guidance[state.frame]:feedback[state.frame][choice];
      }
      return spot;
    }
    function pick(choice) {
      state[record()]=choice;
      if(choice==='hint')state.usedHint=true;
      const spot=showChoice(choice);
      publish();
      return spot;
    }
    const hint = button('Chỉ tôi cách nhìn', () => pick('hint').focus());
    const swap = button('Thử hình thứ hai', () => {
      state.frame=1-state.frame;draw();publish();
      canvas.querySelector('.focus-art-spot')?.focus();
    });
    function draw() {
      const fission=state.frame===1;
      swap.textContent = fission ? 'Về cặp hình đầu' : 'Thử hình thứ hai';
      prompt.textContent = fission ? 'Cặp hình thứ hai. Chọn vùng có bằng chứng sớm nhất cho cách tế bào chia.' :
        'Cùng một tế bào ở hai thời điểm. Chọn vùng cho thấy chồi bắt đầu hình thành.';
      response.textContent = 'Chọn một vùng có viền chấm trên hình. Có thể dùng phím Tab và Enter.';
      const s = frame(fission?'Hai khung của một tế bào phân đôi':'Hai khung của một tế bào nảy chồi',330,135);
      textAt(s,82,18,'Khung sớm');textAt(s,245,18,'Khung muộn');
      line(s,164,30,164,123,{'stroke-opacity':'.3'});
      if (fission) {
        outline(s,'rect',{x:28,y:51,width:107,height:42,rx:20});
        line(s,82,51,82,65);line(s,82,79,82,93);
        outline(s,'rect',{x:191,y:51,width:50,height:42,rx:18});
        outline(s,'rect',{x:248,y:51,width:50,height:42,rx:18});
        hotspot(s,82,72,21,29,'Khung sớm, vùng ngang ở giữa', () => pick('early'));
        hotspot(s,272,72,30,28,'Khung muộn, một tế bào con', () => pick('late'));
      } else {
        outline(s,'path',{d:'M 106 64 C 113 58,122 61,123 69 C 125 76,118 83,108 79 C 104 92,91 99,77 99 C 53 99,37 85,37 69 C 37 52,54 40,76 40 C 91 40,102 51,106 64 Z'});
        outline(s,'path',{d:'M 251 60 C 264 41,291 48,295 64 C 302 85,280 101,256 84 C 247 97,230 101,215 96 C 196 90,186 76,191 61 C 197 40,221 34,238 44 C 246 49,250 54,251 60 Z'});
        hotspot(s,114,70,20,22,'Khung sớm, vùng bên phải tế bào', () => pick('early'));
        hotspot(s,277,71,27,29,'Khung muộn, phần tế bào nhỏ hơn', () => pick('late'));
      }
      showChoice(state[record()]);
    }
    commands.append(hint,swap);draw();
  } else if (code === 'shpt-ch-04') {
    heading.textContent='Cùng một địa chỉ DNA ở hai tế bào';
    prompt.textContent='Chọn ô P ở từng hàng. P đánh dấu cùng một promoter; khoảng cách giữa các nucleosome trong sơ đồ gợi mức đóng gói cục bộ.';
    const s=frame('Hai trạng thái đóng gói quanh cùng promoter P',330,165);
    function locusFeedback(row) {
      response.textContent=(row===0 ?
        'A có các nucleosome nằm gần P trong sơ đồ, gợi vùng đóng gói chặt hơn.' :
        'B có khoảng trống lớn hơn gần P, gợi promoter dễ được protein tiếp cận hơn.')+
        (state.seen===3?' Trình tự tại P vẫn như nhau. Để biết phiên mã có thực sự tăng, cần thêm dữ kiện về RNA mới tạo.':' Hãy chọn P ở hàng còn lại để so đúng vị trí.');
    }
    for(const [row,y,label,marks] of [[0,46,'A',[99,119,139,174,194,214]],[1,113,'B',[62,85,108,206,229,252]]]){
      textAt(s,20,y+4,label,{'font-weight':700});
      line(s,45,y,285,y,{'stroke-width':2});
      marks.forEach(x=>{s.append(element('circle',{cx:x,cy:y,r:8,fill:'currentColor','fill-opacity':'.18',stroke:'currentColor','stroke-width':1.4}));});
      outline(s,'rect',{x:146,y:y-12,width:23,height:24,rx:3});
      textAt(s,157.5,y+4,'P',{'font-weight':700});
      hotspot(s,157,y,21,23,'Cùng promoter P ở tế bào '+label,()=>{
        state.seen |= 1 << row;state.spot=row;
        locusFeedback(row);publish();
      });
    }
    textAt(s,165,155,'Đường ngang: DNA · Vòng tròn: nucleosome',{'font-size':11});
    response.textContent='Hai hàng cùng thang minh họa. Mỗi ô P là một nút chọn bằng chuột hoặc bàn phím.';
    if(state.spot!==null) {
      markSpot(s,s.querySelectorAll('.focus-art-spot')[state.spot]);
      locusFeedback(state.spot);
    }
  } else {
    heading.textContent='Protein cũ còn bao nhiêu sau khi tắt xung?';
    prompt.textContent='Tại phút 0, xung đã tắt. Theo dõi lứa protein P đã đánh dấu và phần hoạt tính kinase còn cao hơn mức nền. Mỗi đường khởi đầu ở 100%.';

    const values=[5,10,20], choices=[];
    const detail=node('p','Nét đứt: hoạt tính kinase dư · Nét liền: P cũ còn lại. Cả hai giảm theo hàm mũ. Kinase có thời gian bán hủy giả định 2 phút; P mới tạo không thuộc lứa đánh dấu.');
    function graph(s,left,top,half,label) {
      const gw=95,gh=68;
      const x=t=>left+(t/20)*gw, y=p=>top+gh*(1-p);
      textAt(s,left+gw/2,15,label,{'font-size':11,'font-weight':700});
      for(const [f,txt] of [[1,'100'],[.5,'50'],[0,'0']]){
        textAt(s,left-5,y(f)+3,txt,{'text-anchor':'end','font-size':8});
        line(s,left,y(f),left+gw,y(f),{'stroke-opacity':'.22'});
      }
      line(s,left,top,left,y(0));line(s,left,y(0),left+gw,y(0));
      for(const t of [0,10,20])textAt(s,x(t),y(0)+12,String(t),{'font-size':9});
      function curve(h,dash){
        const points=Array.from({length:41},(_,i)=>x(i/2).toFixed(2)+','+y(Math.pow(.5,i/(2*h))).toFixed(2)).join(' ');
        outline(s,'polyline',{points,'stroke-width':dash?1.6:2.4,...(dash?{'stroke-dasharray':'4 3'}:{})});
      }
      curve(2,true);curve(half,false);
    }
    function draw(){
      const testHalf=state.halfLife;
      const s=frame('Hai đồ thị so lượng còn lại của kinase và protein P, từ phút 0 đến 20',330,155);
      graph(s,42,34,5,'Đối chiếu · P bán hủy 5 phút');graph(s,208,34,testHalf,'Đang thử · P bán hủy '+testHalf+' phút');
      textAt(s,165,142,'Thời gian sau xung (phút) · Trục đứng: % còn lại',{'font-size':10});
      const percent=Intl.NumberFormat('vi-VN',{maximumFractionDigits:2}).format(100*Math.pow(.5,20/testHalf));
      response.textContent='Ở phút 20, lứa P cũ còn 6,25% ở đồ thị trái và '+percent+'% ở đồ thị phải. Hai đường kinase giống nhau vì chỉ thời gian bán hủy của P được thay đổi.';
      choices.forEach((b,i)=>b.setAttribute('aria-pressed',String(values[i]===testHalf)));
    }
    values.forEach(v=>{const b=button('P bán hủy '+v+' phút',()=>{state.halfLife=v;draw();publish();});choices.push(b);commands.append(b);});
    wrap.append(detail);draw();
  }
  return wrap;
}
  let lens=null,trigger=null,active='case',phase='intro';
  let board,rail,stageTitle,feedback,saveNote;
  function tableData(table){
    const tab=node('table'), head=node('thead'), hr=node('tr'), body=node('tbody');
    for(const c of table.columns){const th=node('th',c);th.scope='col';hr.append(th);}
    head.append(hr);for(const row of table.rows){const tr=node('tr');for(const v of row)tr.append(node('td',String(v)));body.append(tr);}
    tab.append(head,body);return tab;
  }
  function save(change){const s=edit(active,change);if(transient&&saveNote)saveNote.textContent='Chỉ lưu trong trang đang mở do trình duyệt giới hạn bộ nhớ.';return s.units[active];}
  const phases={intro:'Đọc tình huống',evidence:'Chọn bằng chứng',transfer:'Đổi một dữ kiện',done:'Kết quả buổi học'};
  function go(p){phase=p;save(u=>{u.phase=p;});renderLens();stageTitle.focus({preventScroll:true});}
  function lensUrl(id){
    const u=new URL(location.href);u.searchParams.set('focus',id);u.hash='hoc-tap-trung';return u;
  }
  function exitLens(){if(lens?.open)lens.close();}
  function openLens(id,source){
    if(id!=='case'&&!sectionMap.has(id))return;
    closeSide();
    active=id;trigger=source || (id==='case'?one('[data-focus-case]'):one('[data-focus-unit]',sectionMap.get(id)));
    const before=part(id);phase=Object.hasOwn(phases,before.phase)?before.phase:'intro';
    if(!lens){
      lens=node('dialog',null,'focus-lens');lens.setAttribute('aria-labelledby','focus-title');
      document.body.append(lens);
      lens.addEventListener('close',()=>{
        const url=new URL(location.href);
        if(url.searchParams.has('focus')){
          const oldURL=location.href;
          url.searchParams.delete('focus');
          url.searchParams.delete('revoir');
          url.hash=active==='case'?'hoc-tap-trung':active;
          history.replaceState(history.state,'',url);
          // replaceState does not notify the section reader when a focus deep link closes.
          window.dispatchEvent(new HashChangeEvent('hashchange',{oldURL,newURL:location.href}));
        }
        trigger?.focus({preventScroll:true});renderShelf();
      });
    }
    save(u=>{u.phase=phase;});history.replaceState(history.state,'',lensUrl(id));
    renderLens();if(!lens.open)lens.showModal();stageTitle.focus({preventScroll:true});
  }
  function hints(text){
    const hint=button('Chỉ tôi cách nhìn',()=>{save(u=>{u.help ||= {};u.help[phase]=true;});renderLens();one('.focus-hint',lens)?.focus({preventScroll:true});});
    const para=node('p',text,'focus-hint');para.tabIndex=-1;
    if(part(active).help?.[phase])rail.append(para);else rail.append(hint);
  }
  function unitQuiz(id){
    const box=one('.evidence-work',sectionMap.get(id));
    const choices=all('[data-story-answer]',box);return {prompt:one('.evidence-task h5',box).textContent,
      choices:choices.map(c=>c.textContent.trim().replace(/^[A-Z]\s*[.·]?\s*/,'')),
      reasons:choices.map(c=>c.dataset.reason),key:choices.findIndex(c=>c.dataset.result==='1'),buttons:choices};
  }
  function choose(choices,notes,key,kind,opts={}){
    const buttons=[],previous=part(active).choices?.[kind];
    const result=node('div',null,'focus-response');result.setAttribute('aria-live','polite');
    function show(n){
      buttons.forEach((b,i)=>{b.setAttribute('aria-pressed',String(n===i));});
      result.replaceChildren(node('b',n===key?'Đúng.':'Xem lại dữ kiện.'),node('p',notes[n]));
      if(n===key){
        result.append(button(kind==='evidence'?(active==='case'?'Đổi một dữ kiện':'Vận dụng qua hình'):'Xem kết quả',()=>go(kind==='evidence'?'transfer':'done'),'button'));
      }
    }
    const box=node('div',null,opts.cards?'focus-picture-grid':'focus-answers');
    choices.forEach((choice,n)=>{
      const b=button('',()=>{
        const s=part(active);
        const prior=s.choices?.[kind];
        const assisted=!!s.help?.[kind] || (kind==='evidence' && !!s.help?.intro);
        save(u=>{u.choices||={};u.choices[kind]=n;
          u.tried ||= {};u[kind]=n===key?((assisted||u.tried[kind])?1:2):0;
          if(n!==key)u.tried[kind]=true;
        });
        if(opts.sync&&prior!==n)opts.sync(n);
        show(n);
      },'focus-answer');
      b.setAttribute('aria-pressed','false');
      if(opts.cards)b.append(picture(opts.cards[n]),node('span',choice));
      else b.append(node('span',String.fromCharCode(65+n),'focus-letter'),node('span',choice));
      buttons.push(b);box.append(b);
    });
    board.append(box,result);if(Number.isInteger(previous)&&previous>=0&&previous<choices.length)show(previous);
  }
  function framesBody(id){
    const frames=frameList(id),u=part(id);
    if(!frames.length)return;
    const pos=Math.min(Math.max(0,u.frame || 0),frames.length-1);
    const art=one('.lens-plate',frames[pos]);if(art)board.append(picture(art));
    board.append(node('p',one('p',frames[pos])?.textContent || ''));
    const bar=node('div',null,'focus-actions');
    const prev=button('← Khung trước',()=>{save(v=>{v.frame=pos-1;});renderLens();});prev.disabled=pos===0;
    const next=button('Khung sau →',()=>{save(v=>{v.frame=pos+1;});renderLens();});next.disabled=pos===frames.length-1;
    bar.append(prev,node('span',(pos+1)+' / '+frames.length),next);board.append(bar);
  }
  function intro(){
    if(active==='case'){
      board.append(node('p',C.tasks[0].prompt,'focus-context'));
      if(C.table)board.append(tableData(C.table));
      const grid=node('div',null,'focus-pair');
      for(const [j,label] of C.labels.entries()){
        const box=node('section');box.append(node('h4',label));
        const line=node('label','Nếu cách giải thích này đúng, tôi dự đoán…');
        const area=node('textarea');area.rows=2;area.maxLength=500;area.value=part(active).drafts?.[j]||'';
        area.addEventListener('input',()=>save(u=>{u.drafts ||= {};u.drafts[j]=area.value;}));
        line.append(area);box.append(line);grid.append(box);
      }
      board.append(grid);
      const rule=button('Đối chiếu hai dự đoán',()=>{save(u=>{u.help ||= {};u.help.intro=true;});renderLens();});
      if(part(active).help?.intro)Array.from(grid.children).forEach((box,j)=>box.append(node('p',C.predictions[j],'focus-why')));
      else board.append(rule);
    }else{
      const section=sectionMap.get(active);board.append(node('p',one('.reading-leadin > p',section).textContent,'focus-context'));framesBody(active);
    }
    const notes=node('details');notes.append(node('summary','Giải thích câu này'));
    explainBody(notes,active);rail.append(notes);
    if(active==='case'){const art=focusArt(model.code,part(active).art || {},value=>save(u=>{u.art=value;if(value.usedHint){u.help||={};u.help.intro=true;}}));if(art){
        const expand=button('Phóng to minh họa',()=>{
          const large=art.parentElement===board;
          if(large)rail.insertBefore(art,expand);else board.prepend(art);
          expand.textContent=large?'Phóng to minh họa':'Thu gọn minh họa';
          expand.setAttribute('aria-pressed',String(!large));art.scrollIntoView({block:'nearest'});
        });
        expand.setAttribute('aria-pressed','false');rail.append(art,expand);
      }}
    board.append(button('Chọn bằng chứng',()=>go('evidence'),'button'));
  }
  function evidence(){
    if(active==='case'){
      board.append(node('p',C.tasks[0].prompt,'focus-context'));if(C.table)board.append(tableData(C.table));
      hints(C.hint);choose(C.tasks[0].options,C.tasks[0].notes,C.tasks[0].answer,'evidence');return;
    }
    const frames=frameList(active);const plates=frames.map(f=>one('.lens-plate',f));
    const seed=Array.from(active).reduce((v,ch)=>(v*31+ch.charCodeAt(0))>>>0,0);
    let target=seed%frames.length;
    const caption=one('p',frames[target]).textContent;
    if(frames.length===1){
      // The unit has one illustration. Compare it with a different illustration from this chapter.
      const alternatives=sections.filter(section=>section.id!==active).flatMap(section=>frameList(section.id))
        .filter(f=>one('p',f).textContent!==caption && one('figcaption',f).textContent!==one('figcaption',frames[0]).textContent);
      if(alternatives.length){
        const extra=alternatives[seed%alternatives.length], pos=seed%2;
        frames.splice(pos,0,extra);plates.splice(pos,0,one('.lens-plate',extra));target=1-pos;
      }
    }
    board.append(node('p','Khung hình nào phù hợp nhất với mô tả sau?'),node('blockquote',caption));
    const titles=frames.map(f=>one('figcaption',f).textContent.replace(/^\s*\d+\s*/,'').trim());
    const notes=frames.map((f,i)=>i===target?'Chi tiết trong khung này minh họa nhận xét trên. '+caption:'Khung này minh họa ý khác. '+one('p',f).textContent);
    hints('Theo dõi thành phần hoặc đại lượng được nhắc trong câu mô tả. Khung cần tìm nói về “'+titles[target]+'”.');
    choose(frames.map((_,i)=>'Khung '+(i+1)),notes,target,'evidence',{cards:plates});
  }
  function transfer(){
    if(active==='case'){board.append(node('p',C.tasks[1].prompt,'focus-context'));hints('So điều kiện mới với tình huống ban đầu. Đại lượng hoặc giả định nào đã thay đổi?');choose(C.tasks[1].options,C.tasks[1].notes,C.tasks[1].answer,'transfer');return;}
    const q=unitQuiz(active);board.append(node('p',q.prompt,'focus-context'));
    const section=sectionMap.get(active);const fs=frameList(active), strip=node('div',null,'focus-picture-grid');
    fs.forEach(f=>{const plate=one('.lens-plate',f);if(plate)strip.append(picture(plate));});board.append(strip);
    hints(one('.map-caption',section)?.textContent || 'Tìm dấu hiệu nào trên hình đủ để loại cách giải thích còn lại.');
    choose(q.choices,q.reasons,q.key,'transfer',{sync:n=>q.buttons[n].click()});
  }
  function done(){
    const u=part(active);
    board.append(node('h3',active==='case'?C.caption:unitTitle(active)),node('p',observation(u,active==='case')));
    const flag=node('label'), box=node('input');box.type='checkbox';box.checked=!!u.flag;
    box.addEventListener('change',()=>{save(v=>{v.flag=box.checked;});renderLens();});
    flag.append(box,document.createTextNode(' Tôi muốn ôn lại mục này'));board.append(flag);
    board.append(button('Làm lại tình huống',()=>{save(v=>{delete v.choices;delete v.help;delete v.drafts;delete v.art;v.frame=0;v.phase='intro';});go('intro');}));
    const a=node('a','Xem trong Tiến độ môn');a.href='../on-lai.html#tiep-tuc-hoc';rail.append(a);
  }
  function renderLens(){
    lens.replaceChildren();
    const head=node('header',null,'focus-head'),group=node('div');
    group.append(node('small',model.chapter));stageTitle=node('h2',unitTitle(active));stageTitle.id='focus-title';stageTitle.tabIndex=-1;group.append(stageTitle);
    head.append(group,button('Dừng và lưu',exitLens));
    const steps=node('nav',null,'focus-steps');steps.setAttribute('aria-label','Các bước trong buổi');
    for(const [n,[p,title]] of Object.entries(phases).entries()){
      const current=p===phase, b=button((n+1)+'. '+(p==='transfer'&&active!=='case'?'Vận dụng qua hình':title),()=>go(p));
      b.disabled=(p==='transfer'&&!(part(active).evidence>0))||(p==='done'&&!(part(active).transfer>0));
      if(current)b.setAttribute('aria-current','step');steps.append(b);
    }
    const cols=node('div',null,'focus-columns');board=node('section',null,'focus-board');rail=node('aside',null,'focus-rail');
    cols.append(board,rail);lens.append(head,steps,cols);board.append(node('h3',phase==='transfer'&&active!=='case'?'Vận dụng qua hình':phases[phase]));
    if(phase==='intro')intro();else if(phase==='evidence')evidence();else if(phase==='transfer')transfer();else done();
    if(phase!=='done'){const flag=button(part(active).flag?'Đã đánh dấu ôn lại':'Đánh dấu ôn lại',()=>{save(u=>{u.flag=!u.flag;});renderLens();});flag.setAttribute('aria-pressed',String(!!part(active).flag));rail.append(flag);}
    rail.append(button('Về bài đang đọc',exitLens));saveNote=node('small',transient?'Tiến độ chỉ lưu trong trang đang mở.':'Tiến độ lưu trên trình duyệt này.');rail.append(saveNote);
  }
  all('[data-focus-case],[data-focus-unit]').forEach(b=>b.addEventListener('click',()=>openLens(idUnit(b),b)));
  const deep=new URL(location.href).searchParams.get('focus');
  if(deep==='case'||sectionMap.has(deep)){
    const url=new URL(location.href);
    const target=url.searchParams.get('revoir');
    if(['transfer','evidence'].includes(target)){
      edit(deep,u=>{u.phase=target==='transfer'&&u.evidence>0?'transfer':'evidence';
        if(u.choices)delete u.choices[u.phase];});
      url.searchParams.delete('revoir');history.replaceState(history.state,'',url);
    }
    openLens(deep,null);
  }
})();