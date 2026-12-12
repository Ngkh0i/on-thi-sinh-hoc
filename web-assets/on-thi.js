window.OnThi=async function({root,base,sub,catalog,js,zoom,addr,icon,names,reference,labList,openLab,load,save,memoryReady}){

const $=(s,x=root)=>x.querySelector(s),all=(s,x=root)=>[...x.querySelectorAll(s)];
const e=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const clean=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d');
const pad=n=>('0'+n).slice(-2),range=n=>Array.from({length:n},(_,i)=>i),papers=range(7).map(i=>i+1);
const subs=['tb','vs','dt'],labels=['Tế bào','Vi sinh','SHPT & Di truyền'],long=['Sinh học tế bào','Vi sinh vật',labels[2]];
const ci=subs.indexOf(sub),slug=Object.keys(catalog)[ci],gen=sub==='dt',count=gen?10:50,meta={};
for(const [code,title,,ps] of catalog[slug])ps.forEach(([name,key],i)=>{meta[key]={code,title:title.split(' · ').at(-1),name,part:i+1}});
const hostPage=base.protocol==='file:'?new URL('index.html',base):base;
const mk=(n='',s=sub)=>new URL('?thi='+s+(n?'&de='+n:''),hostPage).href;
const request=new URL(location.href).searchParams.get('de'),key='cuoi-ky-v1-'+sub;
const run=/^[1-7]$|^vo-tan$|^on-lai$/.test(request)?request:'';
const loop=run==='vo-tan',fix=run==='on-lai',regular=!!run&&!loop&&!fix;
const label=loop?'Vô tận':fix?'Ôn lại':'Đề '+pad(run);
const store=()=>({runs:{},flags:{},mist:{},saved:{},...load(key)});
let book=store(),r,idx,v,q,graded,selected,figs,active,turn=0;
const btn=(id,t,cl='',attr='')=>`<button type="button" class="ot-b ${cl}" data-act="${id}" ${attr}>${t}</button>`;
const link=(u,t,cl='')=>`<a href="${e(u)}" class="ot-b ${cl}">${t}</a>`;
const uniq=a=>[...new Set(a)],mix=src=>{const a=[...src];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const item=k=>{const [n,j]=k.split('-');return window.DeThi[sub+n][j]};
const weak=()=>uniq([...Object.keys(book.mist),...Object.keys(book.flags)]);
const stash=()=>{if(!save(key,book))$('.ot-warning').hidden=false};
const fixed=n=>range(count).map(i=>n+'-'+i),total=t=>Object.values(t?.work||{}).filter(s=>s.done).length;
const score=t=>Object.values(t.work).reduce((a,b)=>a+(b.done?b.score:0),0);
const fmt=a=>(Math.round(a*100)/100).toLocaleString('vi-VN',{maximumFractionDigits:2});
const heading=()=>`<div class="ot-top">${link(hostPage.href,'← Trang học','ot-link')}<nav aria-label="Chọn môn">${subs.map((x,i)=>`<a href="${mk('',x)}" ${sub===x?'aria-current="page"':''}>${labels[i]}</a>`).join('')}</nav></div>`;
const warn='<div class="ot-warning" role="status" hidden>Trình duyệt chưa lưu được tiến độ. Giữ trang mở để tiếp tục lượt này.</div>';
const shelf=()=>`<details class="ot-notes"><summary>${gen?'Góc A4 · ':'Sổ ý cần nhớ · '}${Object.keys(book.saved).length} ý</summary><p>${gen?'Chọn những ý dễ quên để chép tay. Hãy tự diễn đạt ngắn gọn và kiểm tra lại quy định của lớp.':'Che lời giải để tự nhắc lại.'}</p>${Object.entries(book.saved).map(([k,y])=>`<div><details><summary>${e(y.title)}</summary><p>${e(y.text)}</p></details>${btn('del:'+k,'Bỏ','ot-link')}</div>`).join('')||'<p>Khi xem lời giải, chọn dấu + bên cạnh ý muốn giữ.</p>'}</details>`;
const titles=[
 ['Từ cấu trúc đến tín hiệu','Dòng vật chất và năng lượng','Giới hạn của phép đo','Chuỗi nguyên nhân','Điều gì thay đổi trước?','Đọc dữ kiện trái chiều','Kết nối các cơ chế'],
 ['Đọc dấu hiệu hình thái','So sánh các cấu trúc','Từ tế bào đến hệ sợi','Phân biệt các nhóm','Xét từng bằng chứng','Hình dạng và chức năng','Đọc hồ sơ tổng hợp'],
 ['Từ sửa sai đến biến dị','Đọc bằng chứng phân tử','Theo dấu thông tin','Đối chiếu cơ chế','Bài toán liên chương','Phân biệt giả thuyết','Tổng hợp và phản biện']];
function home(){
 document.title='Ôn cuối kỳ · '+long[ci];
 const wl=weak().length,lp=book.runs['vo-tan'],busy=book.runs['on-lai'],again=busy&&!busy.finished;
 const n=papers.find(n=>!book.runs[n]?.finished),resume=papers.find(n=>book.runs[n]&&!book.runs[n].finished);
 root.innerHTML=heading()+warn+`<section class="ot-hero">
 <div><div class="ot-eyebrow">Ôn cuối kỳ &nbsp; / &nbsp; ${long[ci]}</div>
 <h1>Vừa làm, <em>vừa học.</em></h1>
 <p>${gen?'Đọc đề, thử nói thành lời rồi ghép các mệnh đề thành bài tự luận. Đối chiếu từng ý và chọn điều muốn chép tay vào tờ A4.':sub==='vs'?'Ưu tiên vi khuẩn, nấm và những điểm dễ nhầm khi so sánh. Mỗi đề có thêm virus, nguyên sinh vật, định danh và bài tính.':'Đọc hình, phân tích thí nghiệm và dự đoán cơ chế. Có câu chọn đáp án đúng nhất và câu cần chọn đủ nhiều ý.'}</p>
 <div class="ot-line">${link(mk(resume||n||'vo-tan'),resume?'Tiếp tục đề '+pad(resume)+' →':n?'Bắt đầu đề '+pad(n)+' →':'Luyện tiếp →','ot-primary')}${link(mk('vo-tan'),'∞ &nbsp; '+(lp?'Tiếp tục vô tận':'Luyện vô tận'))}</div>
 <div class="ot-subtle">Không bấm giờ · Tự lưu trên trình duyệt này</div></div><div class="ot-poster" aria-hidden="true"></div></section>
 <div class="ot-spaced"><div><div class="ot-eyebrow">7 đề · ${count} câu mỗi đề</div><h2>Chọn đề luyện</h2></div>
 ${wl||again?link(mk('on-lai'),again?'Tiếp tục ôn lại':'Câu sai & đã đánh dấu · '+wl,'ot-practice'):'<span class="ot-subtle">Chưa có câu cần ôn lại</span>'}</div>
 <div class="ot-papers">${papers.map(n=>{
   const t=book.runs[n],j=total(t);
   return `<a class="ot-paper" href="${mk(n)}"><span class="ot-number">${pad(n)}</span><div><strong>${titles[ci][n-1]}</strong><span>${t?.finished?'Xem kết quả · '+fmt(10*score(t)/count)+'/10':t?'Đã chấm '+j+'/'+count+' · Tiếp tục':count+(gen?' câu tự luận':' câu trắc nghiệm')}</span><progress aria-label="Đề ${n}" value="${j}" max="${count}"></progress></div>${icon('go')}</a>`
 }).join('')}</div>
 <div class="ot-spec"><strong>∞ &nbsp; Chế độ vô tận</strong><p>Trộn câu của cả 7 đề. Câu sai quay lại sau vài câu khác. Đóng trang lúc nào cũng được.${lp?' Đã làm '+lp.seen+' câu.':''}</p></div>
 ${gen?'<p class="ot-subtle">Đề 01 được biên soạn từ các gợi ý rời. Tình huống và số liệu được giả định để luyện lập luận. Cả 7 đề dùng thang tự đối chiếu, điểm thực tế do giảng viên quyết định.</p>':''}
 ${shelf()}<div class="ot-spaced ot-archive">${link(new URL(slug+'/de-thi.html',base).href,'Kho 8 đề cũ','ot-link')}${link(new URL(slug+'/index.html#chon-chuong',base).href,'Mở chương học →','ot-link')}</div>`;
 js('hinh-sinh').then(()=>{if($('.ot-poster'))$('.ot-poster').innerHTML=window.coverArt(['T','V','D'][ci])}).catch(()=>{});
}


function create(){
 const list=loop?mix(papers.flatMap(fixed)):fix?weak():fixed(run);
 return {list,i:0,work:{},finished:false,seen:0,hits:0,assists:0};
}
function update(){book.runs[run]=r;stash()}
function start(){
 r=book.runs[run];
 if(!r||(fix&&r.finished)){r=create();update()}
 if(!r.list.length){location.replace(mk());return}
 if(r.finished)summary();else render();
}
function source(k){
 const [a,b]=k.split('-');return 'Đề '+pad(a)+' · Câu '+pad(+b+1);
}
const textTopic=x=>meta[x.part].name;
const now=()=>r.list[loop?0:r.i];
const first=()=>r.list.findIndex(k=>!r.work[k]?.done);
const scorePart=(m,k)=>m.got.includes(k)&&!m.got.includes(k+1);
function mark(giveUp=false){
 if(graded||(!selected.length&&!giveUp))return;
 if(giveUp){v.help=true;v.reveal=true}
 const full=gen?q.steps.length:1;
 const point=gen?q.steps.filter((z,i)=>scorePart(v,i*2)).length:Number(selected.length===q.a.length&&selected.every(x=>q.a.includes(x)));
 v.done=true;v.score=point/full;
 if(v.score<1)book.mist[idx]=1;else delete book.mist[idx];
 if(loop){r.seen++;r.hits+=Number(v.score===1);r.assists+=Number(!!v.help)}
 update();render('answer');
}
function advance(){
 if(loop){
   r.list.shift();
   if(!graded||v.score<1)r.list.splice(Math.min(r.list.length,graded?4:8),0,idx);
   delete r.work[idx];
   if(r.list.length<6)r.list.push(...mix(papers.flatMap(fixed).filter(k=>!r.list.includes(k)&&k!==idx)),idx);
 }else{
   let i=r.i+1;
   if(i>=r.list.length){
     if(r.finished||first()<0){summary();return}
     i=first()
   }
   r.i=i;
 }
 update();render();
}
const focus=(node,go=true)=>{if(node){node.focus({preventScroll:true});if(go)node.scrollIntoView({block:'start',behavior:'instant'})}};
function summary(){
 const missing=first();if(missing>=0){r.i=missing;update();render();return}
 r.finished=true;update();
 const len=r.list.length,points=score(r),supported=Object.values(r.work).filter(x=>x.help).length;
 const weakIds=r.list.filter(k=>r.work[k].score<1),by={};
 weakIds.forEach(k=>{const p=textTopic(item(k));by[p]=(by[p]||0)+1});
 root.innerHTML=heading()+warn+`<div class="ot-spaced ot-stats"><div><div class="ot-eyebrow">${long[ci]} · ${label}</div><h1 tabindex="-1">Kết quả luyện tập</h1></div><b>${fmt(points*10/len)}<small> / 10</small></b></div>
  <p>${len-weakIds.length}/${len} câu đúng trọn vẹn · ${supported} câu có dùng hỗ trợ trước khi chấm. ${gen?'Mỗi câu tính theo tỉ lệ ý đúng, quy đổi đều về thang 10. Đây là điểm tự luyện.':''}</p>
  <div class="ot-line">${weak().length?link(mk('on-lai'),'Ôn câu sai & đã đánh dấu','ot-primary'):link(mk('vo-tan'),'Tiếp tục vô tận','ot-primary')}${link(mk(),'Các đề')}${regular?btn('restart','Làm lại đề'):''}</div>
  ${weakIds.length?`<h2>Ưu tiên ôn lại</h2>${Object.entries(by).sort((a,b)=>b[1]-a[1]).slice(0,4).map(([n,c])=>`<p>${e(n)} · ${c} câu</p>`).join('')}`:''}
  <h2>Xem từng câu</h2><div class="ot-recap">${r.list.map((k,i)=>btn('jump:'+i,`<strong>${pad(i+1)}</strong><span>${e(textTopic(item(k)))}</span><b>${r.work[k].score===1?'✓':gen?Math.round(r.work[k].score*item(k).steps.length)+'/'+item(k).steps.length:'Ôn lại'}</b>`,r.work[k].score===1?'':'ot-bad')).join('')}</div>${shelf()}`;
 focus($('h1'));window.scrollTo(0,0);
}
const pickText=j=>gen?q.steps[j>>1][1+j%2]:q.o[j];
const letter=i=>String.fromCharCode(i+65);
const right=j=>gen?j%2===0:q.a.includes(j);
function options(){
 const ids=v.guide?q.steps.flatMap((_,i)=>v.order.filter(j=>j>>1===i)):v.order;
 return `<div class="ot-answers">${ids.map((j,i)=>{
  const heading=v.guide&&i%2===0?'<strong class="ot-prompt">'+(1+(j>>1))+'. '+e(q.steps[j>>1][0])+'</strong>':'';
  const on=selected.includes(j),ok=graded&&right(j);
  return heading+btn('pick:'+j,`<i>${gen?on?'✓':'+':letter(i)}</i><span>${e(pickText(j))}</span>${graded?`<small>${ok?on?'✓ Đúng':'Thiếu':on?'✕ Sai':''}</small>`:''}`,
   'ot-choice '+(graded?ok?'ot-ok':on?'ot-bad':'':on?'ot-on':''),`aria-pressed="${on}" ${graded?'disabled':''}`);
 }).join('')}</div>`;
}
function draft(){
 return selected.length?selected.map((j,k)=>`<div class="ot-frag"><b>${k+1}</b><span>${e(pickText(j))}</span>${!graded?`<div>${k?btn('up:'+k,'↑','ot-icon',`aria-label="Đưa ý ${k+1} lên"`):''}${k+1<selected.length?btn('down:'+k,'↓','ot-icon',`aria-label="Đưa ý ${k+1} xuống"`):''}${btn('pick:'+j,'×','ot-icon',`aria-label="Bỏ ý ${k+1}"`)}</div>`:''}</div>`).join(''):'<p class="ot-subtle">Chọn mệnh đề để ghép bài. Dùng ↑ ↓ sắp xếp lại theo cách bạn sẽ trình bày.</p>';
}
const keep=(i)=>btn('keep:'+i,book.saved[idx+'-'+i]?'✓ Đã lưu':gen?'+ Góc A4':'+ Lưu ý này','ot-link');
function feedback(){
 const perfect=v.score===1;
 return `<div class="ot-feedback" tabindex="-1"><div class="ot-judge ${perfect?'ot-ok':'ot-bad'}"><strong>${gen?Math.round(v.score*q.steps.length)+' / '+q.steps.length+' ý đạt':perfect?'Đúng trọn vẹn':'Cần xem lại'}</strong><span>${v.reveal?'Đã mở lời giải':v.help?'Có hỗ trợ':'Tự làm'}</span></div>`+
 (gen?`<p class="ot-subtle">Mỗi ý đúng được tính một lần. Nếu chọn cả ý trái ngược, mục đó chưa đạt. Thứ tự trình bày do bạn tự đối chiếu.</p>
 ${q.steps.map(([name,good,bad,why],i)=>{
  const yes=selected.includes(2*i),no=selected.includes(2*i+1),ok=yes&&!no;
  return `<section class="ot-criterion"><div class="ot-spaced"><strong>${i+1}. ${e(name)}</strong><span class="${ok?'ot-hit':'ot-miss'}">${no?yes?'Mâu thuẫn':'Nhầm ý':yes?'✓ Đạt':'Thiếu ý'}</span></div><p>${e(good)}</p>
  ${no?`<p class="ot-conflict">Bạn chọn “${e(bad)}”</p>`:''}<details ${ok?'':'open'}><summary>Vì sao?</summary><p>${e(why)}</p></details>${keep(i)}</section>`;
 }).join('')}
 <details class="ot-example"><summary>Xem bài ghép mẫu</summary><p>${e(q.steps.map(s=>s[1]).join(' '))}</p></details>
 <div class="ot-oral"><div class="ot-eyebrow">Đổi giả thiết · Thử nói thành lời</div><strong>${e(q.apply[0])}</strong><details><summary>Đối chiếu lập luận</summary><p>${e(q.apply[1])}</p></details></div>`:
 `<h3>Đáp án ${q.a.map(letter).join(', ')}</h3><p>${e(q.why)}</p>${selected.filter(j=>!right(j)&&q.notes?.[j]&&q.notes[j]!==q.why).map(j=>`<p class="ot-conflict"><b>Bẫy ở ${letter(j)}</b> · ${e(q.notes[j])}</p>`).join('')}${keep(0)}`)+
 (loop&&!perfect?'<p class="ot-subtle">Câu này sẽ trở lại sau bốn câu khác.</p>':'')+'</div>';
}


const routes={
 'vn03:4':'','vn04:7':'phan-hoi','vn05:2':'duong-phan','vn05:3':'duong-phan','vn05:4':'krebs','vn06:5':'calvin','vn08:3':'chu-ky','vn09:5':'apoptosis','vn09:7':'camp',
 'vsv-ch-06:2':'duong-cong','vsv-ch-07:6':'nam-men','vsv-ch-08:3':'nam-soi','vsv-ch-09-10:5':'tao-nau','vsv-tuan-14:2':'nad',
 'shpt-ch-02:2':'sao-chep','shpt-ch-03:3':'lac-trp','shpt-ch-06:3':'gap-cuon'};
const cases={'vn09:7':'plc','vn09:8':'akt','vn09:9':'no','vn09:5':'chet','vn08:3':'thoi','vn07:6':'co','vn05:9':'proton','vn06:4':'anh','shpt-ch-03:3':'trp','shpt-ch-04:3':'histone','shpt-ch-03:5':'noi','shpt-ch-04:4':'mirna','shpt-ch-06:4':'luan-chuyen','shpt-ch-08:1':'tham','shpt-ch-09:4':'bat-hoat-x','shpt-ch-10:4':'can-tro','vsv-ch-09-10:4':'co-bop','vsv-ch-09-10:8':'nam-nhay','vsv-ch-07:5':'nguoc','vsv-ch-12:4':'dau-vet','vsv-tuan-13:3':'khoi-luong','vsv-tuan-14:4':'hieu-suat'};
function lesson(){
 const {code,part,name}=meta[q.part],at=code+':'+part;
 const lab=labList.find(x=>x[3]===code&&x[4]===part);
 const go=(m,k,s)=>k?`<button type="button" class="ot-b" data-mn="${m}" data-lesson="${k}">${s}</button>`:'';
 return `<aside class="ot-tools"><div class="ot-spaced"><strong>Học ngay trong câu</strong>${btn('flag',book.flags[idx]?'★ Đã lưu':'☆ Đánh dấu','ot-link',`aria-pressed="${!!book.flags[idx]}"`)}</div>
 <div class="ot-line">${btn('hint','Gợi ý')}${btn('fig','Xem hình')}${btn('ref','Tra ý chính')}</div>
 <div class="ot-support" hidden></div><details class="ot-more"><summary>Mở hoạt ảnh và bài liên quan</summary>
 <p>${e(name)}</p><div class="ot-line">${lab?btn('lab',icon('play')+'Mô phỏng'):''}${go('vong',routes[at],'Chu trình')}${go('neu',cases[at],'Nếu… thì sao?')}${btn('clip',icon('play')+'Ôn nhanh chương')}${go('chuyen',code,'Chuyện kể')}${go('the',q.part,'Thẻ nhớ')}${link(addr(slug,code,q.part),'Đọc bài →')}</div></details>
 <small class="ot-help">${v.help?'Đã dùng hỗ trợ':graded?'':'Dùng gợi ý không trừ điểm.'}</small></aside>`;
}
async function help(type,n=0){
 const host=$('.ot-support'),token=++turn;
 const {code,part}=meta[q.part];
 if(!graded&&!v.help){v.help=true;update();$('.ot-help').textContent='Đã dùng hỗ trợ'}
 if(type==='ref'){reference(q.part+'-chot',slug);return}
 if(type==='clip'){if(window.MoOnNhanh)window.MoOnNhanh(code);else location.assign(mk(run)+'&xem='+code);return}
 if(type==='lab'){const li=labList.find(x=>x[3]===code&&x[4]===part);if(li)openLab(li[1]);return}
 if(type==='hide'||(type===active&&type!=='frame')){host.hidden=true;active='';return}
 active=type==='frame'?'fig':type;host.hidden=false;
 host.innerHTML='<span>Đang mở…</span>';
 const info=t=>`<div class="ot-spaced"><b>${e(t)}</b>${btn('hide','×','ot-icon','aria-label="Đóng phần hỗ trợ"')}</div>`;
 try{
  if(type==='hint'){
   let prompt=q.hint;
   if(!prompt){
    await js(['nho-te-bao','nho-vi-sinh','nho-gen'][ci]);
    const card=window.NhoBai[code].cards[part-1];
    prompt=card[0];
    if(prompt===q.q)prompt='Thử giải thích bằng lời ý chính về '+textTopic(q).toLowerCase()+'.';
   }
   if(token!==turn)return;
   host.innerHTML=info('Thử nghĩ trước')+`<p>${e(prompt)}</p>`+(gen?`<details><summary>Khung ${q.steps.length} ý</summary><ol>${q.steps.map(y=>`<li>${e(y[0])}</li>`).join('')}</ol></details>`:'')+(!graded?btn('reveal','Chưa biết · Xem lời giải','ot-link'):'' );
  }else{
   if(!figs){
    await js('hinh-thi-'+sub);
    const bytes=Uint8Array.from(atob(window.HinhThi[sub]),c=>c.charCodeAt(0));
    figs=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).json();
   }
   if(token!==turn)return;
   const frames=figs[q.part],f=frames[n];
   host.innerHTML=info(f[0])+`<div class="ot-fig">${f[1]}</div><div class="ot-line">${btn('zoom',icon('zoom')+'Phóng hình','ot-link')}${frames.length>1?frames.map((_,j)=>btn('frame:'+j,j+1,'ot-icon',`aria-pressed="${j===n}"`)).join(''):''}</div><p>${e(f[2])}</p>`;
  }
 }catch{host.innerHTML=info('Học trong bài')+link(addr(slug,code,q.part),'Mở hình trong chương →')}
}
function indexPanel(){
 if(loop)return `<div class="ot-line ot-micro"><span>∞ &nbsp; ${r.seen} câu · ${r.hits} đúng trọn · ${r.assists} có hỗ trợ</span></div>`;
 return `<details class="ot-map"><summary>Danh sách câu · ${total(r)}/${r.list.length}</summary><div>${r.list.map((k,i)=>{
  const t=r.work[k],flag=book.flags[k];
  return btn('jump:'+i,pad(i+1)+(flag?'★':''),(t?.done?t.score===1?'ot-ok':'ot-bad':t?.got?.length?'ot-on':''),`aria-current="${k===idx}" aria-label="Câu ${i+1} ${flag?'đánh dấu':''} ${t?.done?t.score===1?'đúng':'cần xem lại':'chưa chấm'}"`);
 }).join('')}</div><p>✓ Xanh là đúng trọn vẹn. Đỏ là câu còn thiếu hoặc sai. ★ là câu đã đánh dấu.</p>${btn('finish',first()<0?'Xem kết quả':'Đến câu chưa chấm','ot-link')}</details>`;
}
function render(to=''){
 ++turn;idx=now();q=item(idx);active='';
 v=r.work[idx]??={got:[],order:gen?mix(range(q.steps.length*2)):range(q.o.length)};
 selected=v.got;graded=v.done;update();
 const countText=loop?source(idx):'Câu '+pad(r.i+1)+' / '+r.list.length;
 const kind=gen?'Ghép '+q.steps.length+' ý':q.a.length===1?'Chọn 1 ý đúng nhất':'Chọn đủ '+q.a.length+' ý đúng';
 const next=loop?'Câu tiếp →':r.i===r.list.length-1?first()<0?'Xem kết quả →':'Câu chưa chấm →':'Câu tiếp →';
 document.title=label+' · '+countText+' · '+long[ci];
 root.innerHTML=warn+`<div class="ot-top ot-bar">${link(mk(),'← 7 đề','ot-link')}<strong>${labels[ci]} · ${label}</strong>${loop?'<span>∞</span>':indexPanel()}</div>
 ${loop?indexPanel():`<progress value="${total(r)}" max="${r.list.length}" aria-label="Số câu đã chấm"></progress>`}
 <div class="ot-layout">
 <article class="ot-mainq"><div class="ot-spaced ot-type"><div class="ot-eyebrow">${countText}</div><span>${kind}</span></div>
 ${q.stem?`<div class="ot-case"><strong>${e(q.title)}</strong>${q.stem}</div>`:''}
 <h1 tabindex="-1" class="ot-stem">${e(q.q)}</h1>
 ${q.pic?`<div class="ot-pic">${q.pic}${btn('enlarge',icon('zoom')+'Phóng hình','ot-link')}</div>`:''}
 <div class="ot-mobile"></div>
 ${gen?`${graded?`<details class="ot-own"><summary>Xem bài đã ghép · ${selected.length} ý</summary>${draft()}</details>`:`<div class="ot-line ot-guided">${btn('guide',v.guide?'Trộn lại các ý':'Gỡ từng ý','ot-link')}<small>${v.guide?'Chọn một mệnh đề cho mỗi ý.':'Tách thành từng cặp nếu cần gợi ý.'}</small></div><div class="ot-search"><label for="ot-filter">Kho mệnh đề</label><input id="ot-filter" type="search" placeholder="Lọc từ khóa nếu cần"></div>`}`:''}
 ${gen&&graded?'':options()}
 ${gen&&!graded?'<div class="ot-empty" hidden>Không có mệnh đề phù hợp. Thử từ khóa khác.</div>':''}
 <div class="ot-grade">${graded?feedback():''}</div></article>
 <div class="ot-side">${lesson()}${gen&&!graded?`<section class="ot-draft"><div class="ot-spaced"><strong>Bài đã ghép</strong><b id="ot-n"></b></div><div class="ot-built">${draft()}</div></section>`:''}
 ${!gen||graded?`<div class="ot-guide"><div class="ot-eyebrow">Cách ôn</div><p>${graded?'Khép lời giải trong đầu và thử giải thích cho một người chưa học bài. Mở thẻ nhớ để tự kiểm tra.':q.a.length===1?'Nghĩ ra câu trả lời trước khi đọc các lựa chọn. Loại những ý đúng một phần nhưng chưa đủ dữ kiện.':'Xét từng ý độc lập. Bạn chỉ được tính điểm khi chọn đúng trọn bộ.'}</p></div>`:''}</div></div>
 <div class="ot-foot">${!loop&&r.i>0?btn('prev','←','ot-icon','aria-label="Câu trước"'):''}<span class="ot-status" aria-live="polite"></span>${graded?'':btn('next',loop?'Để sau':'Bỏ qua','ot-link')}${graded?btn('next',next,'ot-primary'):btn('grade',gen?'Đối chiếu':'Chấm câu','ot-primary')}</div>`;
 fit();refresh();
 if(to==='answer')focus($('.ot-feedback'));else{focus($('.ot-stem'),false);window.scrollTo(0,0)}
}
function fit(){
 const t=$('.ot-tools');if(!t)return;
 const small=matchMedia('(max-width: 52rem)').matches;
 if(small&&t.parentNode!==$('.ot-mobile'))$('.ot-mobile').append(t);
 if(!small&&t.parentNode!==$('.ot-side'))$('.ot-side').prepend(t);
}
function refresh(){
 const m=gen?q.steps.length:q.a.length;
 if(graded){$('.ot-status').textContent=v.score===1?'✓ Đúng trọn vẹn':gen?Math.round(v.score*m)+' / '+m+' ý đạt':'Xem lại lời giải';return}
 const msg=selected.length+'/'+m+' ý';
 $('.ot-status').textContent=msg;
 $('[data-act="grade"]').disabled=!selected.length;
 if(gen){$('#ot-n').textContent=msg;$('.ot-built').innerHTML=draft()}
 for(const b of all('.ot-choice')){
  const j=+b.dataset.act.split(':')[1],on=selected.includes(j);
  b.classList.toggle('ot-on',on);b.setAttribute('aria-pressed',on);
  if(gen)$('i',b).textContent=on?'✓':'+';
 }
}


root.addEventListener('input',ev=>{
 if(ev.target.id!=='ot-filter')return;
 const words=clean(ev.target.value).split(/\s+/);
 all('.ot-choice').forEach(b=>{b.hidden=words.some(w=>!clean($('span',b).textContent).includes(w))});
 $('.ot-empty').hidden=!!$('.ot-choice:not([hidden])');
});
root.addEventListener('click',ev=>{
 const b=ev.target.closest('button');if(!b)return;
 if(b.dataset.mn){
  if(!graded){v.help=true;update();$('.ot-help').textContent='Đã dùng hỗ trợ'}
  if(!window.NhoBai&&!b.dataset.waited){
   ev.preventDefault();ev.stopPropagation();
   memoryReady.then(()=>{b.dataset.waited='1';b.click()}).catch(()=>reference(q.part+'-chot',slug));
  }
  return
 }
 const [action,arg]=(b.dataset.act||'').split(':'),n=+arg;
 if(action==='del'){delete book.saved[arg];b.parentNode.remove();$('.ot-notes>summary').textContent=(gen?'Góc A4 · ':'Sổ ý cần nhớ · ')+Object.keys(book.saved).length+' ý';stash();return}
 if(action==='jump'){r.i=n;render();return}
 if(action==='restart'){
  if(confirm('Bắt đầu lại đề này? Lượt hiện tại sẽ được thay thế. Các ý đã lưu và câu đánh dấu vẫn được giữ.')){r=create();render()}
  return
 }
 if(action==='flag'){
  if(book.flags[idx])delete book.flags[idx];else book.flags[idx]=1;
  b.textContent=book.flags[idx]?'★ Đã lưu':'☆ Đánh dấu';b.setAttribute('aria-pressed',!!book.flags[idx]);stash();
  if(!loop)$('.ot-map').outerHTML=indexPanel();return
 }
 if(action==='keep'){
  const k=idx+'-'+n;
  if(book.saved[k])delete book.saved[k];else book.saved[k]={title:source(idx)+' · '+(gen?q.steps[n][0]:textTopic(q)),text:gen?q.steps[n][1]:q.why};
  b.outerHTML=keep(n);stash();return
 }
 if(action==='prev'){r.i--;render();return}
 if(action==='next'){advance();return}
 if(action==='finish'){summary();return}
 if(action==='grade'){mark();return}
 if(action==='reveal'){
  if(confirm('Mở lời giải ngay sẽ chấm những ý hiện có và đưa câu chưa đạt vào danh sách ôn.'))mark(true);
  return
 }
 if(action==='guide'){
  v.guide=!v.guide;v.help=true;render();focus($('.ot-guided .ot-b'));return
 }
 if(['hint','fig','ref','lab','clip','hide','frame'].includes(action)){help(action,n||0);return}
 if(action==='zoom'||action==='enlarge'){zoom($(action==='zoom'?'.ot-fig svg':'.ot-pic svg'),textTopic(q));return}
 if(graded)return;
 if(action==='pick'){
  const j=selected.indexOf(n),m=gen?q.steps.length:q.a.length;
  if(j>=0)selected.splice(j,1);
  else if(v.guide&&selected.includes(n^1))selected.splice(selected.indexOf(n^1),1,n);
  else if(m===1)selected.splice(0,1,n);
  else if(selected.length>=m){$('.ot-status').textContent='Bỏ bớt 1 ý';return}
  else selected.push(n);
 }else if(action==='up'||action==='down'){
  let j=n+(action==='up'?-1:1);[selected[n],selected[j]]=[selected[j],selected[n]];
 }else return;
 refresh();update()
});
window.addEventListener('resize',fit);
window.addEventListener('pageshow',ev=>{if(ev.persisted){book=store();if(run)start();else home()}});
if(!run){home();return}
root.innerHTML='<p>Đang mở '+label.toLowerCase()+'…</p>';
const necessary=regular?[run]:loop?papers:uniq([...weak(),...book.runs[run]?.list||[]].map(k=>k.split('-')[0]));
await Promise.all(necessary.map(n=>js('de-'+sub+'-'+n)));
start()

};
