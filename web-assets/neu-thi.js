/* Branching case reader. A and B are alternative explanations or settings, not consecutive stages. */
window.NeuThi=function({box,content,load,save,addr,zoom,js,esc,tag,icon,bottom,hookNotes,announce,shuffle,group,chapters,caseIds,go,refreshDock},id){
 const $=(s,h=content)=>h.querySelector(s),all=(s,h=content)=>Array.from(h.querySelectorAll(s));
 const d=window.NgaRe[id],{code,part,cast,forks,reverse}=d;
 const section=chapters[code],course=group.indexOf(section.s),pack=['te-bao','vi-sinh','gen'][course];
 const lessons=caseIds.filter(k=>chapters[NgaRe[k].code].s===section.s),pos=lessons.indexOf(id),qs=[...forks,reverse];
 const historyKey='tinh-huong',reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const getState=()=>load(historyKey)[id]||[],stats=()=>getState().filter(q=>q?.right).length;
 const first=getState().findIndex(item=>item?.right===false);
 let path=first>=0?first:[0,1,2].find(i=>!getState()[i])??0;
 let comparing=false,retelling=false,dead=false,revision=0,playback=null;
 const shown=[null,null,null],order=qs.map(()=>shuffle([0,1,2]));
 const pairs=[
 [
  "plc",
  "co",
  "Từ bến nước đến cầu xếp",
  "Ba vừa mở cửa hồ, Trâm đã được hỏi bao giờ cầu thu ngắn. Chỉ nghe tin nước tràn qua cửa, Trâm có dám hứa cầu sẽ chuyển động không?",
  "Hãy tách nguồn Ca²⁺ và bộ phận nhận Ca²⁺. Trong truyện của Ba, IP₃ có thể mở kênh giải phóng Ca²⁺ từ lưới nội chất. Ở cơ vân, Ca²⁺ gắn troponin C giúp dời tropomyosin, rồi chu trình cầu nối cần ATP. Hai truyện dùng chung tín hiệu Ca²⁺ nhưng cơ vân điển hình huy động Ca²⁺ qua kênh ryanodine."
 ],
 [
  "akt",
  "no",
  "Hai ca trực ở bến đêm",
  "Còi và chuông đều im. Đèn của Giang còn trôi, vạch của Khoa còn rõ. Linh vớt đèn nhanh hơn, còn cô Tên nghỉ tay. Nếu hai bên đều đã ngừng tạo mới, mỗi dấu hiệu sẽ phai nhanh hay chậm hơn so với ca trực cũ?",
  "Đèn giảm nhanh do PDE phân hủy cGMP. Vạch PIP₃ có thể tồn tại lâu hơn khi PTEN ít chuyển PIP₃ về PIP₂. Khi kể, hãy gọi tên cả người tạo lẫn người xóa từng tín hiệu. PIP₃ còn trên màng vẫn chưa bảo đảm Akt đã hoạt hóa."
 ],
 [
  "chet",
  "thoi",
  "Chuyến thuyền chờ rạp tan",
  "An hoãn cuộc đua vì còn một móc trống. Bên kia sông, Nhi thấy rạp đã tháo phông. Bạn của An bảo hai nơi đều vừa nhận lệnh tự hủy. Chỗ nào trong lời kể đã đi quá xa?",
  "Móc chưa gắn duy trì điểm kiểm soát thoi, kìm APC/C–Cdc20 và trì hoãn phân ly. Việc dừng này có thể đảo ngược khi gắn đúng. Còn tháo phông ví với caspase thực thi trong apoptosis. Tạm dừng phân bào tự nó chưa chứng minh tế bào đã bước vào apoptosis."
 ],
 [
  "proton",
  "anh",
  "Biên lai không đổi được điện",
  "Diệp đưa chú Hải cả xấp biên lai của phà chạy vòng. Hải vẫn chưa dám hứa trạm sẽ phát nhiều điện. Điều gì phải xảy ra giữa lúc phà thu phí và lúc đèn bật?",
  "Dòng electron vòng quanh PSI góp phần tạo chênh lệch điện hóa H⁺ qua màng thylakoid. Muốn tạo ATP, H⁺ phải trở về qua ATP synthase còn hoạt động và có ADP cùng phosphate vô cơ. Ở ti thể, rò H⁺ cũng giải thích vì sao dòng electron mạnh vẫn có thể đi kèm ít ATP."
 ],
 [
  "histone",
  "noi",
  "Bản đồ lộ ra, cảnh phim biến mất",
  "Liên trải bản đồ và thấy rõ bến đò. Lam lại chiếu cuộn phim không có cảnh qua đò. Nếu tờ gốc vẫn còn đủ, hai người có thể cùng nói thật không?",
  "Có. Chromatin dễ tiếp cận tạo thuận lợi cho phiên mã, nhưng chưa cho biết RNA nào sẽ được tạo ra. Sau phiên mã, cách chọn vị trí cắt nối có thể làm exon giữa vắng mặt trong một dạng mRNA trưởng thành. Hãy lần theo ba mức DNA, tiền mRNA và mRNA."
 ],
 [
  "trp",
  "nguoc",
  "Hai cách hãm xưởng",
  "Kho nhẫn và kho ghim cùng báo đầy. Trí chặn phiếu sản xuất mới, cô Ê nhấn lẫy chiếc máy đang chạy. Nếu chỉ nhìn những máy đã có mặt lúc đầu, ta sẽ thấy cách nào tác động trực tiếp lên chúng?",
  "Lẫy của cô Ê ví với sản phẩm cuối ức chế hoạt tính enzyme có sẵn. Nhẫn của Trí ví với tryptophan giúp protein ức chế gắn operator, làm giảm phiên mã operon trp. Một cơ chế đổi hoạt tính, cơ chế kia đổi lượng RNA mới. Hai lớp điều hòa có thể cùng tồn tại."
 ],
 [
  "mirna",
  "luan-chuyen",
  "Bánh ít đi mà quầy vẫn đầy",
  "Phương mang sổ đếm đèn sang phố bánh. Hôm qua lò nướng 60 chiếc, hôm nay chỉ 10. Vậy mà cả hai ngày đều bắt đầu và kết thúc với 100 chiếc. Nếu quầy nhận toàn bộ bánh từ lò và chỉ từ lò này thì còn điều gì phải đổi?",
  "Số bánh rời quầy phải giảm từ 60 xuống 10 chiếc. Tương tự, ở một kho protein khép kín, tổng lượng có thể giữ nguyên khi tổng hợp và phân giải cùng giảm. Muốn giải thích vì sao ít protein mới, hãy phân biệt lượng mRNA còn lại với hiệu suất dịch mã trên mỗi mRNA."
 ],
 [
  "tham",
  "bat-hoat-x",
  "Hoa thêu ở ngõ Mây",
  "Hạnh thấy tám trong mười xưởng dùng dấu số 1. Cô đoán cứ mười người mang cùng biến thể sẽ có tám người biểu hiện tính trạng. Hạnh đã đổi đơn vị đếm ở đâu?",
  "Tám trên mười xưởng mô tả tỉ lệ tế bào trong một mô theo bản X đang hoạt động. Độ thấm đếm người có biểu hiện trong nhóm mang kiểu gen xét đến. Sự bất hoạt X lệch có thể góp phần làm mức biểu hiện khác nhau, nhưng hai tỉ lệ ấy không thay thế được nhau."
 ],
 [
  "can-tro",
  "dau-vet",
  "Hai tờ báo chỉ in phần trăm",
  "Nhi nói 12 vé hai dấu là ít. Khuê nói khớp 100% là nhiều. Nếu chỉ được xin thêm một dòng dưới mỗi tít báo, em sẽ xin con số nào để đánh giá hai lời ấy?",
  "Với Nhi, hãy hỏi số trao đổi kép kỳ vọng khi hai khoảng độc lập. Nếu kỳ vọng 20 thì hệ số trùng hợp là 12/20 và hệ số cản trở là 0,4. Với Khuê, hãy hỏi phần truy vấn được phủ. Đồng nhất 100% trên 20 viên chưa cho biết 80 viên còn lại."
 ],
 [
  "co-bop",
  "men",
  "Căn nhà và chiếc xe trống",
  "Thủy thấy mực nước đứng yên. Hạnh đếm lại thấy bến vẫn đủ xe trống. Cả hai nơi có thể đang rất bận. Hãy kể một lượt đi và một lượt về ở mỗi nơi.",
  "Nước có thể liên tục vào tế bào nhờ thẩm thấu rồi được không bào co bóp tống ra. Trong chuyển hóa, NAD⁺ nhận electron thành NADH, rồi NADH bị oxy hóa để tái tạo NAD⁺. Mức ổn định có thể che hai dòng lớn cân bằng nhau. Ở bến xe, cần nói thêm electron được chuyển cho chất nào."
 ],
 [
  "hai-nhan",
  "nam-nhay",
  "Đêm nhạc nhìn từ tháp",
  "Mi đếm hai đốm sáng rồi báo cho Nhã rằng có hai thuyền giống nhau. Nhã chỉ vào hai bản nhạc trong cùng một rạp. Đếm nhân đã đủ biết có mấy tế bào và các nhân có cùng nhiệm vụ chưa?",
  "Đếm nhân cho biết số nhân quan sát được. Muốn suy ra số tế bào cần biết ranh giới màng, như khi phân biệt tập hợp tế bào với một khối bào tương nhiều nhân. Muốn suy ra vai trò mỗi nhân cần thêm thông tin chức năng, như sự phân công nhân lớn và nhân nhỏ ở trùng giày."
 ],
 [
  "khoi-luong",
  "hieu-suat",
  "Bản tin hội dệt",
  "Vy định trao giải cho tấm thảm có tỉ lệ sợi vàng cao nhất. Bà Cúc lại muốn thưởng người thu được nhiều sợi vàng nhất trên mỗi cân nguyên liệu đã dùng. Hai giải có nhất thiết cùng về một người?",
  "Tỉ lệ protein nhân khối lượng khô cho tổng protein. Nếu so hiệu suất trên cơ chất, còn phải lấy lượng sản phẩm tăng ròng chia lượng cơ chất đã tiêu thụ. Cũng vậy, số gam ethanol trong một lít chưa cho biết cả bình có bao nhiêu gam, càng chưa cho biết hiệu suất."
 ]
];
 function tellAgain(){
   const [l,r,title,ask,guide]=pairs.find(([l,r])=>l===id||r===id);
   const k=l===id?r:l;
   return `<section class="nr-bridge">
    <div class="mn-label">Kể nối hai truyện</div>
    <h3>${esc(title)}</h3><p>${esc(ask)}</p>
    <details class="nr-map"><summary>Kể thử rồi xem gợi ý</summary><p>${esc(guide)}</p></details>
    ${tag('neu',k,esc(NgaRe[k].title)+' →','nr-sister nr-link')}
   </section>`;
 }
 const button=(action,label,cls='',attr='')=>`<button type="button" data-nr="${action}" class="${cls}" ${attr}>${label}</button>`;
 const control=action=>$(`[data-nr="${action}"]`);
 const link=(key,cb)=>{const b=control(key);if(b)b.onclick=cb};
 const pad=n=>String(n).padStart(2,'0');
 const progress=()=>`${stats()} / 3 câu đúng`;
 const chars=cast.map(([person,role])=>`<div><dt>${esc(person)}</dt><dd>${esc(role)}</dd></div>`).join('');
 const roleMap=()=>`<details class="nr-map"><summary>Nhân vật và cơ chế</summary><dl>${chars}</dl></details>`;
 const narrated=window.speechSynthesis;
 const findVoice=()=>narrated?.getVoices()?.find(v=>v.localService&&/^vi(-|_|$)/i.test(v.lang));
 let talking=null;
 function speechReady(){
   const el=control('voice');if(!el)return;
   el.hidden=!findVoice();el.textContent=talking?'Dừng kể':'Nghe kể';
 }
 function hush(){
   if(talking){talking=null;narrated.cancel();speechReady()}
 }
 function speak(text){
   if(talking){hush();return}
   const voice=findVoice();if(!voice)return;
   const line=new SpeechSynthesisUtterance(text);
   line.voice=voice;line.lang=voice.lang;line.rate=.96;
   line.onend=line.onerror=()=>{if(line===talking){talking=null;speechReady()}};
   talking=line;speechReady();narrated.speak(line);
 }
 function stop(){hush();playback?.pause()}
 function changed(){if(document.hidden)stop()}
 function clear(){stop();revision++;playback=null}
 function motionChange(){if(reduce.matches&&playback)playback.seek(1)}
 document.addEventListener('visibilitychange',changed);
 window.addEventListener('pagehide',stop);
 reduce.addEventListener('change',motionChange);
 box.addEventListener('mn-pause',stop);
 narrated?.addEventListener('voiceschanged',speechReady);
 function close(){
   dead=true;clear();box.removeEventListener('mn-pause',stop);
   document.removeEventListener('visibilitychange',changed);window.removeEventListener('pagehide',stop);
   reduce.removeEventListener('change',motionChange);
   narrated?.removeEventListener('voiceschanged',speechReady);
 }
 function key(k){
   if(['ArrowLeft','ArrowRight'].includes(k)){
     switchTo((path+(k==='ArrowRight'?1:2))%3);return true;
   }
   if(!comparing&&!shown[path]&&['1','2','3'].includes(k)){control('answer'+(Number(k)-1))?.click();return true}
   if(k===' '&&playback&&!document.activeElement?.matches('button,a,summary')){playback.toggle();return true}
 }
 function controls(){
   return `<div class="nr-bar">${button('play',icon('play'),'mn-green','aria-label="Phát"')}<input type="range" aria-label="Tua chuyển động" min="0" max="1000" value="0" step="1">${button('speed','1×','','aria-label="Đổi tốc độ"')}</div>`;
 }
 function plate(i,compare=false){
   return `<div class="nr-frame" data-branch="${i}"><div class="nr-visual" aria-busy="true">Đang mở hình…</div>${button('zoom'+i,icon('zoom'),'nr-zoom',`aria-label="Phóng hình ${compare?'nhánh '+(i?'B':'A'):''}"`)}</div>`;
 }
 async function animate(indices){
   const own=revision;
   try{
    await js('bien-'+pack);
    if(dead||revision!==own)return;
    const models=indices.map(i=>{
      const host=$(`[data-branch="${i}"] .nr-visual`),model=window.BienCanh[id](i);
      host.innerHTML=model.svg;host.removeAttribute('aria-busy');
      link('zoom'+i,()=>{stop();zoom($('svg',host),d.topic+' · '+forks[i].label)});
      host.onclick=()=>playback.toggle();
      return {model,host};
    });
    let time=0,rate=1,active=false,frame=0,stamp=0;
    const bar=$('.nr-bar input'),play=control('play');
    function draw(p){
     time=Math.min(1,Math.max(0,p));
     for(const {model,host} of models)model.draw(host,time);
     bar.value=Math.round(time*1000);
    }
    function reflect(){
      const label=active?'Dừng':time===1?'Phát lại':'Phát';
      play.setAttribute('aria-label',label);play.title=label;
      play.innerHTML=active?'<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="3" y="2" width="3" height="12"/><rect x="10" y="2" width="3" height="12"/></svg>':time===1?'↻':icon('play');
    }
    function pause(){active=false;cancelAnimationFrame(frame);stamp=0;reflect()}
    function tick(t){
     if(dead||own!==revision||!active||!box.open)return;
     if(!stamp)stamp=t;
     if(t-stamp>=32){
       draw(time+Math.min(t-stamp,140)*rate/6000);stamp=t;
       if(time===1){pause();return}
     }
     frame=requestAnimationFrame(tick);
    }
    function toggle(){
     if(active){pause();return}
     if(time>=1)draw(0);
     active=true;reflect();frame=requestAnimationFrame(tick);
    }
    function seek(v){draw(v);pause()}
    playback={pause,seek,toggle};
    link('play',toggle);bar.oninput=()=>seek(+bar.value/1000);
    link('speed',()=>{rate=rate===1?1.5:rate===1.5?2:rate===2?0.5:1;control('speed').textContent=rate+'×'});
    if(reduce.matches||document.hidden||!content.parentElement.offsetHeight||document.querySelector('.bh-dialog[open],#tra-nhanh[open]'))seek(1);
    else{draw(0);toggle()}
   }catch(e){
     if(dead||own!==revision)return;
     for(const node of all('.nr-visual'))node.textContent='Chưa tải được hình.';
     $('.nr-bar').innerHTML=button('refresh','Tải lại hình');link('refresh',()=>paint());
     console.error('Hình minh họa',e);
   }
 }
 async function illustrate(){
   const own=revision,area=$('.nr-illustration');
   try{
    await js('tranh-'+pack);
    if(!dead&&revision===own)area.innerHTML=window.TranhKe[id]();
   }catch{
     if(!dead&&revision===own)area.innerHTML=window.PhoNho(course,pos);
   }
 }
 function intro(){
  return `<div class="nr-illustration"></div><div class="nr-copy">${esc(d.intro)}</div><div class="nr-quote">${esc(d.turn)}</div>`;
 }
 function respond(selected){
   if(comparing||shown[path])return;
   const q=qs[path],right=selected===q.key;
   shown[path]={selected,right};
   if(selected!==null){
    const data=load(historyKey),items=data[id]||[];
    items[path]={right,tries:(items[path]?.tries||0)+1};data[id]=items;
    if(!save(historyKey,data))announce('Trình duyệt chỉ lưu kết quả trong phiên này.');
    refreshDock();
   }
   retelling=false;paint('answer');
 }
 function switchTo(i){
   path=i;comparing=false;retelling=false;paint('question');
 }
 function scenarioBar(){
  const items=getState();
  return `<div class="nr-stages">${[...forks.map(a=>a.label),'Hỏi ngược'].map((name,i)=>{
   const mark=items[i]?.right===true?' ✓':items[i]?.right===false?' ↺':'';
   return button('case'+i,`<b>${['A','B','?'][i]}</b><span>${esc(name)}${mark}</span>`,'nr-switch',`aria-pressed="${i===path&&!comparing}"`);
  }).join('')}</div>`;
 }
 function question(){
   const q=qs[path];
   return `<div class="nr-predict"><div class="mn-label">${path===2?'Từ kết quả suy ra nguyên nhân':'Dự đoán kết cục '+(path?'B':'A')}</div>
    <h3 tabindex="-1">${esc(q.ask)}</h3>
    <div class="nr-answers">${order[path].map((k,j)=>button('answer'+j,`<b>${j+1}</b><span>${esc(q.options[k])}</span>`,'nr-option')).join('')}</div>
    <div class="nr-spread">${button('reveal','Xem lời giải','nr-link')}${button('compare','So sánh A và B','nr-link')}</div></div>`;
 }
 function outcome(){
   const q=qs[path],{right,selected}=shown[path];
   const other=path===0?1:0;
   let next=path===2?null:!shown[other]?other:2;
   return `<div class="nr-result">
     <div class="nr-score ${right?'good':''}" role="status" tabindex="-1">${selected===null?'Lời giải':right?'Đúng rồi':'Cần xem lại'}</div>
     <p class="nr-reminder">${esc(q.ask)}</p>
     ${!right&&selected!==null?`<div class="nr-mine">Bạn chọn “${esc(q.options[selected])}”</div>`:''}
     <h3>${esc(q.options[q.key])}</h3><p>${esc(q.why)}</p>
     ${path===2?`<div class="nr-limit"><b>Giới hạn của câu chuyện</b> ${esc(d.limit)}</div>`:''}
     <div class="nr-actions">${button('retry','Thử lại')}${next===null?button('compare','So sánh A và B','mn-green'):button('proceed',next===2?'Hỏi ngược →':'Thử kết cục '+(next?'B':'A')+' →','mn-green')}</div>
     <div class="nr-spread">${path===2?'':button('retell',retelling?'Xem lại kết cục':'Đọc lại mở đầu','nr-link')+button('compare','So sánh A và B','nr-link')}</div>${path===2?tellAgain():''}
    </div>`;
 }

 function navigation(){
   const ids=lessons.slice(pos+1).concat(lessons.slice(0,pos+1)),state=load(historyKey);
   const wrong=caseIds.filter(k=>state[k]?.some(item=>item?.right===false));
   const next=ids.find(k=>![0,1,2].every(i=>state[k]?.[i]?.right))||ids[0];
   const unfinished=wrong.find(k=>k!==id)||wrong[0];
   const prompt=next===id?'Ôn trọn truyện này':`Tiếp · ${esc(NgaRe[next].topic)} →`;
   const liveLink=d.anchor?`<a href="${addr(section.s,code,d.anchor)}">Bài theo bước</a>`:'';
   return `<div class="nr-bottom">
    ${bottom(code,part,liveLink+tag('the',section.parts[part-1][1],'Thẻ nhớ'))}
    <div class="nr-actions">${unfinished?button('redo','Ôn câu sai · '+wrong.reduce((a,k)=>a+state[k].filter(x=>x?.right===false).length,0),'nr-link'):''}
    ${tag('neu',next,prompt,'nr-forward')}</div></div>`;
 }
 function compareView(){
   return `<div class="nr-compare">
     <div class="nr-pair">${forks.map((f,i)=>`<div><h3><span>${i?'B':'A'}</span>${esc(f.label)}</h3>${plate(i,true)}<p>${esc(f.why)}</p></div>`).join('')}</div>
     <div class="nr-synced">${controls()}</div>
     <div class="nr-limit"><b>Nhớ đúng</b> ${esc(d.limit)}</div>
     <div class="nr-spread">${button('leave','← Trở lại')}${button('reverse','Thử suy ngược →','mn-green')}</div>
   </div>`;
 }
 function paint(focus=''){
   clear();
   const ready=shown[path]!==null,drawn=ready&&path<2&&!retelling;
   const header=`<div class="nr-title"><div><div class="mn-label">${['Tế bào','Vi sinh','SHPT & Di truyền'][course]} · ${pad(pos+1)} / ${pad(lessons.length)}</div>
   <h2>${esc(d.title)}</h2></div><div class="nr-count" title="Số câu đã trả lời đúng">${progress()}</div></div>`;
   const left=drawn?`${plate(path)}${controls()}<div class="nr-ending">${esc(qs[path].end)}</div>`:intro();
   const story=`<div class="nr-side">${left}<div class="nr-rolebar">${roleMap()}${button('voice','Nghe kể','nr-link','hidden')}</div></div>`;
   content.innerHTML=`<div class="nr-reader">${header}${comparing?compareView():`<div class="nr-grid">${story}<div class="nr-interact">${scenarioBar()}${ready?outcome():question()}</div></div>`}${navigation()}</div>`;
   if(!comparing){
    [0,1,2].forEach(i=>{
     link('case'+i,()=>switchTo(i));
     link('answer'+i,()=>respond(order[path][i]));
    });
    link('proceed',()=>{const other=path===0?1:0;switchTo(shown[other]?2:other)});
    link('reveal',()=>respond(null));
    link('retell',()=>{retelling=!retelling;paint('answer')});
    link('retry',()=>{order[path]=shuffle([0,1,2]);shown[path]=null;switchTo(path)});
    link('compare',()=>{comparing=true;paint('compare')});
    link('voice',()=>speak(drawn?qs[path].end:d.intro+' '+d.turn));
    speechReady();
    if(drawn)animate([path]);else illustrate();
   }else{
    link('leave',()=>{comparing=false;paint('question')});
    link('reverse',()=>{shown[2]=null;switchTo(2)});
    animate([0,1]);
   }
   link('redo',()=>{
     const data=load(historyKey),keys=caseIds.filter(k=>data[k]?.some(q=>q?.right===false));
     const retry=keys.find(k=>k!==id)||keys[0];
     if(retry)go('neu',retry);
   });
   hookNotes(code,part,stop);
   const area=content.parentElement;
   if((focus==='question'||(focus==='answer'&&path===2))&&matchMedia('(max-width:54rem)').matches){
    const spot=$('.nr-interact');area.scrollTop=spot.getBoundingClientRect().top-area.getBoundingClientRect().top+area.scrollTop-12;
   }else area.scrollTop=0;
   if(focus){
    const target=focus==='answer'?$('.nr-score'):focus==='compare'?control('leave'):$('.nr-predict h3')||$('.nr-score');
    target?.focus({preventScroll:true});
   }
 }
 paint();
 return {close,key};

};
