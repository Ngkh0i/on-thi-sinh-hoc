/* Six conceptual biology models. No libraries or persistent state required. */
(() => {
  'use strict';
  const ink='#192f34', sea='#08776c', orange='#bc4b24', lilac='#7651a3', gold='#f4b344';
  const css=`
  #model:has(.blab){background:var(--sheet);color:var(--ink);color-scheme:inherit}
  .blab{color:var(--ink);font:inherit;line-height:1.5;container-type:inline-size;min-width:0;text-align:left}
  .blab *{box-sizing:border-box}
  .blab .bl-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:18px;align-items:center}
  .blab .bl-art{background:linear-gradient(145deg,#f7faf8,#edf4ef);border:1px solid #d9e7e2;border-radius:18px;padding:10px 8px;overflow:hidden}
  .blab .bl-art svg{display:block;width:100%;height:auto;max-width:490px;margin:0 auto;overflow:visible}
  .blab .bl-art svg text{font-family:inherit;letter-spacing:normal;text-transform:none}
  .blab .bl-legend{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:5px 15px;font-size:13px;line-height:1.45;color:#3d5a59;padding:7px 4px 2px}
  .blab .bl-legend span{display:inline-flex;align-items:center;gap:6px}
  .blab .bl-legend i{display:inline-block;flex-shrink:0;width:10px;height:10px;border-radius:50%;background:var(--swatch)}
  .blab .bl-legend .bl-square{border-radius:2px}
  .blab .bl-controls{display:grid;gap:12px}
  .blab .bl-label{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:3px 8px;color:#304d4d;font-size:14px;font-weight:680;line-height:1.5;padding-bottom:5px}
  .blab .bl-label output{color:#00665d;font-weight:750;font-variant-numeric:tabular-nums}
  .blab .bl-buttons{display:flex;gap:6px;flex-wrap:wrap}
  .blab button{appearance:none;cursor:pointer;font:inherit;font-size:14px;line-height:1.3;min-height:40px;height:auto;margin:0;text-transform:none;letter-spacing:normal;font-weight:610;white-space:normal;box-shadow:none;border:1px solid #b9d0c9;border-radius:10px;padding:9px 12px;background:white;color:#214641;transition:background .16s ease,border-color .16s ease}
  .blab .bl-buttons button{flex:1 1 auto}
  .blab button:hover{background:#eff7f3;border-color:#08776c}
  .blab button[aria-pressed="true"],.blab button.bl-next{background:#08776c;border-color:#08776c;color:white}
  .blab button:focus-visible,.blab input:focus-visible{outline:3px solid #bb663f;outline-offset:2px}
  .blab input[type=range]{width:100%;min-height:30px;cursor:pointer;display:block;accent-color:#08776c;margin:0}
  .blab .bl-read{margin:14px 0 0;padding:0;border-top:1px solid #d7e5df}
  .blab .bl-result{color:#00655c;font-weight:730;font-size:19px;letter-spacing:-.025em;line-height:1.35;margin:11px 0 6px;display:block}
  .blab .bl-copy{font-size:15px;line-height:1.55;margin:0;color:#294644}
  .blab .bl-tiny,.blab .bl-source{font-size:13px;line-height:1.5;color:#536965;margin:10px 0 0}
  .blab .bl-source a{color:#087166;text-underline-offset:3px;text-decoration:underline}
  .blab .bl-test{margin:18px 0 0;padding:14px 16px;background:#fff8ed;border-radius:15px;border:1px solid #f0dfc7}
  .blab .bl-index{display:flex;gap:8px;align-items:center;justify-content:space-between;font-size:12px;font-weight:700;color:#914220}
  .blab .bl-query{font-weight:650;font-size:15px;line-height:1.52;margin:6px 0 10px;color:#192f34;outline:none}
  .blab .bl-test button[aria-disabled="true"]{cursor:default}
  .blab .bl-test button.bl-yes{border-color:#08776c;background:#e5f6ed;color:#005c53}
  .blab .bl-test button.bl-no{border-color:#b94124;background:#fce5dc;color:#963719}
  .blab .bl-feedback:not(:empty){display:grid;gap:10px;margin-top:12px}
  .blab .bl-tools{display:flex;flex-wrap:wrap;gap:8px}
  .blab .bl-tools button{font-size:13px}
  .blab .bl-set{min-width:0}
  .blab .bl-count{display:flex;gap:4px 12px;flex-wrap:wrap;justify-content:center;color:#24403e;font-size:14px;padding:9px 0 0}
  .blab .bl-count b{color:#075d56}
  .blab .bl-scene{min-width:0}
  .blab .bl-tour{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:9px}
  .blab .bl-tour button{font-size:13px;flex:1 1 auto;padding:7px 9px;min-height:40px;align-items:center;justify-content:center;display:flex;gap:6px}
  .blab .bl-tour button[data-reset]{background:transparent;color:var(--green);border-color:transparent}
  .blab .bl-phase{display:flex;gap:4px;margin-top:12px;min-height:4px}
  .blab .bl-caption{color:var(--muted);font-size:13px;text-align:center;margin-top:6px;line-height:1.4}
  .blab .bl-phase i{flex:1;background:var(--edge);border-radius:3px}
  .blab .bl-phase i.on{background:var(--green)}
  .blab .bl-art svg [data-hot]{cursor:pointer}
  .blab .bl-art svg [data-hot]:hover{filter:brightness(.92)}
  .blab button[data-play][aria-pressed=true]{background:var(--wash);color:var(--green);border-color:var(--green)}
  .blab button[data-pick][aria-disabled=true]:not(.bl-yes,.bl-no){background:transparent;border-color:transparent}
  .blab .bl-tools button{min-height:40px}
  .blab .bl-art svg .bl-fade{animation:bl-in .32s ease-out both}
  .blab .bl-art svg .bl-scale{transform-origin:260px 113px;animation:bl-shift .65s ease-in-out both}
  .blab .bl-art svg .bl-current{animation:bl-track .85s ease-out both}
  @keyframes bl-in{from{opacity:.26;transform:translateY(3px)}to{opacity:1;transform:translateY(0)}}
  @keyframes bl-shift{from{transform:scale(var(--before))}to{transform:scale(1)}}
  @keyframes bl-track{from{stroke-dashoffset:20}to{stroke-dashoffset:0}}
  [data-mode=dark] .blab :is(.bl-query,.bl-label,.bl-copy){color:var(--ink)}
  [data-mode=dark] .blab :is(.bl-tiny,.bl-source){color:var(--muted)}
  [data-mode=dark] .blab :is(.bl-result,.bl-source a,.bl-label output){color:var(--green)}
  [data-mode=dark] .blab .bl-read{border-color:var(--edge)}
  [data-mode=dark] .blab .bl-art{background:linear-gradient(145deg,#e3eee9,#d3e2dd);border-color:var(--edge)}
  [data-mode=dark] .blab .bl-test{background:var(--warn);border-color:var(--edge)}
  [data-mode=dark] .blab .bl-index{color:var(--clay)}
  [data-mode=dark] .blab button:not(.bl-yes,.bl-no,.bl-next,[aria-pressed=true],[data-reset]){color:var(--ink);background:var(--light);border-color:var(--edge)}
  [data-mode=dark] .blab button:not([aria-disabled]):hover{border-color:var(--green)}
  [data-mode=dark] .blab button[aria-pressed=true],[data-mode=dark] .blab .bl-next{background:var(--green);color:var(--paper)}
  [data-mode=dark] .blab input[type=range]{accent-color:var(--green)}
  @container (min-width:650px){.blab .bl-grid{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:24px}.blab .bl-art{padding:14px}}
  @container (max-width:340px){.blab .bl-test{padding:12px}.blab button{font-size:13px;padding:8px 9px}.blab .bl-art{padding:8px 3px}}
  @media (prefers-reduced-motion:reduce){.blab .bl-art svg *{animation:none!important}.blab button{transition:none}}
  `;
  const span=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const text=(x,y,s,size=14,color=ink,w=640,a='middle')=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" text-anchor="${a}" fill="${color}">${s}</text>`;
  const circle=(x,y,r,c,edge='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${edge}" stroke-width="${w}"/>`;
  const rect=(x,y,w,h,c,r=4,edge='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${edge}"/>`;
  const path=(d,c,w=2,fill='none')=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const gradient=(id,a,b)=>`<linearGradient id="${id}" x2=".75" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const figure=(label,h,art)=>`<svg viewBox="0 0 340 ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${art}</svg>`;
  const key=(...entries)=>`<div class="bl-legend">${entries.map(([color,t,sq])=>`<span><i style="--swatch:${color}" class="${sq?'bl-square':''}"></i>${t}</span>`).join('')}</div>`;
  const b=(k,label,options)=>({k,label,options});
  const q=(question,answers,correct,why,set)=>({question,answers,correct,why,set});
  // Hotspots duplicate the native controls so all changes are also available by keyboard.
  const hot=(options,content)=>`<g data-hot='${JSON.stringify(options)}'>${content}</g>`;
  const phase=(name,vars)=>({name,vars});
  const motionIcon=playing=>`<svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor"><path d="${playing?'M3 2h4v12H3zM9 2h4v12H9z':'M3 1l11 7-11 7Z'}"/></svg>`;
  function model(subject,id,title,subtitle,spec) {
    return {subject,id,title,subtitle,href:'',mount(el) {
      const {start,controls,draw,questions,source,scenes}=spec;
      const state={...start};
      let questionIndex=0, answered=false, correct=0, timer=null;
      const root=document.createElement('div');
      root.className='blab';
      root.innerHTML=`<style>${css}</style><div class="bl-grid">
        <div class="bl-scene">
          <div class="bl-art"></div>
          <div class="bl-phase" aria-hidden="true"></div>
          <div class="bl-caption"></div>
          <div class="bl-tour">
            <button type="button" data-play aria-label="Tự chạy từng bước"></button>
            <button type="button" data-step>Bước tiếp →</button>
            <button type="button" data-reset>↺ Đặt lại</button>
          </div>
        </div><div class="bl-set">
        <div class="bl-controls">${controls.map(({k,label,options,range})=>range?
          `<label><span class="bl-label">${label}<output></output></span><input aria-label="${label}" type="range" min="${range[0]}" max="${range[1]}" step="${range[2]}" value="${state[k]}" data-range="${k}"></label>`:
          `<div role="group" aria-label="${label}"><div class="bl-label">${label}</div><div class="bl-buttons">${options.map((v,i)=>`<button type="button" data-key="${k}" data-value="${i}">${v}</button>`).join('')}</div></div>`).join('')}</div>
        <div class="bl-read" aria-live="polite" aria-atomic="true"></div></div></div>
        <div class="bl-test"></div><div class="bl-source">Đọc thêm · <a href="${source[1]}" target="_blank" rel="noopener noreferrer">${source[0]}</a></div>`;
      el.replaceChildren(root);
      const get=s=>root.querySelector(s);
      const phaseIndex=()=>scenes.findIndex(({vars})=>Object.entries(vars).every(([k,v])=>state[k]===v));
      function track(){
        const i=phaseIndex(), playing=timer!==null;
        get('.bl-caption').textContent=i<0?'Đang xem tùy chỉnh':`${i+1} / ${scenes.length} · ${scenes[i].name}`;
        get('.bl-phase').innerHTML=scenes.map((_,j)=>`<i class="${j<=i?'on':''}"></i>`).join('');
        get('[data-play]').innerHTML=motionIcon(playing)+(playing?'Tạm dừng':'Tự chạy');
        get('[data-play]').setAttribute('aria-pressed',playing);
        get('[data-play]').setAttribute('aria-label',playing?'Tạm dừng':'Tự chạy từng bước');
        const next=get('[data-step]');
        next.title=scenes[(i+1)%scenes.length].name;
        next.innerText=i===scenes.length-1?'Bước đầu ↺':'Bước tiếp →';
        next.setAttribute('aria-label',next.innerText+' '+next.title);
      }
      function stop(){
        if(timer!==null){clearTimeout(timer);timer=null;track()}
      }
      function step(auto,i=(phaseIndex()+1)%scenes.length){
        Object.assign(state,scenes[i].vars);
        if(auto)timer=i===scenes.length-1?null:setTimeout(()=>{
          if(!root.isConnected||document.hidden){stop();return}
          step(true);
        },3500);
        refresh();
      }
      function refresh() {
        track();
        root.querySelectorAll('[data-key]').forEach(btn=>btn.setAttribute('aria-pressed',state[btn.dataset.key]===+btn.dataset.value?'true':'false'));
        root.querySelectorAll('[data-range]').forEach(input=>{
          input.value=state[input.dataset.range];
          input.parentElement.querySelector('output').textContent=input.value+' mOsm/L';
          input.setAttribute('aria-valuetext',input.value+' mOsm/L');
        });
        const [art,result,copy,note]=draw(state);
        get('.bl-art').innerHTML=art;
        get('.bl-read').innerHTML=`<strong class="bl-result">${result}</strong><p class="bl-copy">${copy}</p><p class="bl-tiny">${note}</p>`;
      }
      function ask() {
        answered=false;
        const item=questions[questionIndex];
        get('.bl-test').innerHTML=`<div class="bl-index">Thử dự đoán <span>${questionIndex+1} / ${questions.length}</span></div>
        <div class="bl-query" tabindex="-1">${item.question}</div>
        <div class="bl-buttons">${item.answers.map((v,i)=>`<button type="button" data-pick="${i}">${v}</button>`).join('')}</div>
        <div class="bl-feedback" role="status"></div>`;
      }
      function check(n) {
        if(answered) return;
        answered=true;
        const item=questions[questionIndex], ok=n===item.correct;
        if(ok)correct++;
        if(questionIndex===questions.length-1)get('.bl-index').innerHTML=`Đã trả lời cả ${questions.length} câu <span>Đúng ${correct} / ${questions.length}</span>`;
        root.querySelectorAll('[data-pick]').forEach((btn,i)=>{
          btn.setAttribute('aria-disabled','true');
          if(i===item.correct||i===n){
            btn.classList.add(i===item.correct?'bl-yes':'bl-no');
            btn.textContent=(i===item.correct?'✓ ':'× ')+item.answers[i];
          }
        });
        get('.bl-feedback').innerHTML=`<p class="bl-copy"><strong>${ok?'Chính xác.':'Đáp án đúng là “'+item.answers[item.correct]+'”.'}</strong> ${item.why}</p>
          <div class="bl-tools"><button type="button" data-show>Xem trên hình</button>
          <button type="button" class="bl-next" data-next>${questionIndex===questions.length-1?'Luyện lại':'Câu tiếp theo'} →</button></div>`;
      }
      root.addEventListener('input',e=>{
        if(e.target.dataset.range){stop();state[e.target.dataset.range]=+e.target.value; refresh();}
      });
      root.addEventListener('click',e=>{
        const target=e.target.closest('[data-hot]');
        if(target){stop();Object.assign(state,JSON.parse(target.dataset.hot));refresh();return}
        const btn=e.target.closest('button');
        if(!btn) return;
        const d=btn.dataset;
        if('play' in d){
          if(timer!==null){stop();return}
          const i=phaseIndex();
          step(true,i<0||i===scenes.length-1?0:i);return}
        stop();
        if('reset' in d){Object.assign(state,start);refresh();return}
        if('step' in d){step(false);return}
        if(d.key){state[d.key]=+d.value;refresh();}
        if('pick' in d) check(+d.pick);
        if('show' in d){
          Object.assign(state,start,questions[questionIndex].set); refresh();
          get('.bl-scene').scrollIntoView({block:'center'});
          get('[data-step]').focus({preventScroll:true});
        }
        if('next' in d){questionIndex=(questionIndex+1)%questions.length;if(!questionIndex)correct=0;ask();get('.bl-query').focus({preventScroll:true});get('.bl-test').scrollIntoView({block:'nearest'});}
      });
      refresh(); ask();
    }};
  }
  const models=[];

  // Fixed inventory of impermeant particles. The drawing scales radii with V^(1/3).
  models.push(model('T','tham-thau','Nước đi đâu khi có urê?',
    'Giữ nguyên tổng nồng độ bên ngoài, thay một phần chất tan bằng urê rồi so thể tích tế bào.',{
    start:{total:300,u:1},
    scenes:[phase('Chỉ có chất không qua màng',{total:300,u:0}),phase('Thay 50 mOsm/L bằng urê',{total:300,u:1}),phase('Thay 100 mOsm/L bằng urê',{total:300,u:2}),phase('Đẳng trương dù có urê',{total:400,u:2}),phase('Ưu trương',{total:400,u:0})],
    controls:[{k:'total',label:'Tổng nồng độ thẩm thấu ngoài tế bào',range:[250,450,10]},b('u','Trong tổng đó, urê chiếm bao nhiêu mOsm/L?',['0','50','100'])],
    draw({total,u}) {
      const ce=total-50*u, ratio=300/ce, r=53*Math.cbrt(ratio);
      const tone=ce>300?'Ưu trương':ce<300?'Nhược trương':'Đẳng trương';
      function cell(x,radius,insideU) {
        const dots=span(12,i=>{
          const a=i*Math.PI/6,d=radius*(i%2?.78:.59);
          return circle(x+Math.cos(a)*d,113+Math.sin(a)*d,3.5,orange,'#fff',.9);
        });
        const ure=span(insideU,i=>{
          const a=i*2.4,d=radius*(.08+.055*i);
          return rect(x+Math.cos(a)*d-3,110+Math.sin(a)*d,6,6,lilac,1.4);
        });
        return circle(x,113,radius,'#c5e9de',sea,2)+circle(x,113,radius-5,'url(#waterShade)','#75b7ac',1.2)+
          span(48,i=>{
            const a=i*Math.PI/24;
            return circle(x+Math.cos(a)*(radius-2.4),113+Math.sin(a)*(radius-2.4),1.3,'#418e82');
          })+dots+ure;
      }
      const bath=span(2,j=>{
        const x=j?260:80,points=[];
        // Place solutes in fixed bath positions outside the largest possible cell.
        for(let row=0;row<9;row++) for(let col=0;col<9;col++){
          const dx=col*17-68,dy=row*18-72;
          if(dx*dx+dy*dy>71*71&&(Math.abs(dy)>14||Math.abs(dx)<62))points.push([x+dx,113+dy]);
        }
        return rect(x-77,30,154,166,'#eaf4f2',14,'#c8e3db')+
          span(Math.round(total/18),i=>{
            const [cx,cy]=points[i*7%points.length];
            return i<u*3?rect(cx-2.7,cy-2.7,5.4,5.4,lilac,1):circle(cx,cy,2.5,'#c7673d');
          });
      });
      const art=figure('Thể tích cân bằng bằng '+ratio.toFixed(2).replace('.',',')+' lần thể tích ban đầu.',254,
        '<defs>'+gradient('waterShade','#fff','#b7e4db')+'</defs>'+
        text(80,20,'Lúc đầu',15)+text(260,20,'Khi cân bằng',15)+bath+
        cell(80,53,0)+`<g class="bl-scale" style="--before:${53/r}">${cell(260,r,Math.round(2*u*ratio))}</g>`+
        '<circle cx="260" cy="113" r="53" fill="none" stroke="#344e53" stroke-width="1.5" stroke-dasharray="4 5"/>'+
        path('M154 113h31m-7-7 7 7-7 7',ink,2.3)+
        text(80,220,'100% V₀',18,sea,740)+text(260,220,Math.round(100*ratio)+'% V₀',18,sea,740)+
        text(170,244,'Ngoài tế bào · '+total+' mOsm/L',14,ink)+
        hot({u:(u+1)%3},rect(3,30,334,166,'transparent',14)))+
        key([orange,'Chất không qua màng'],[lilac,'Urê',true]);
      const change=ce>300?'Tế bào mất nước và co lại.':ce<300?'Tế bào nhận thêm nước và trương lên.':'Thể tích cuối bằng thể tích ban đầu.';
      const help=u?'Urê qua màng và cân bằng ở hai phía. ':'Chỉ có chất tan không qua màng. ';
      return [art,tone+' · '+(ce===300?'Giữ nguyên':(ce>300?'Giảm ':'Tăng ')+Math.round(Math.abs(100*ratio-100))+'% thể tích'),
        help+'Phần không qua màng ở ngoài là <b>'+total+' − '+(50*u)+' = '+ce+' mOsm/L</b>. Bên trong ban đầu có 300 mOsm/L chất không qua màng. '+change+'<br><b>V / V₀ = 300 / '+ce+' ≈ '+ratio.toFixed(2).replace('.',',')+'</b>.',
        'Chạm hình để đổi phần urê. Viền đứt là kích thước ban đầu. Mô hình lý tưởng giả sử bể ngoài rất lớn, màng cho nước và urê đi qua, bỏ qua chênh áp, vỡ màng và điều hòa thể tích. Các hạt chỉ để minh họa.'];
    },
    questions:[
      q('Ngoài tế bào có tổng cộng 300 mOsm/L, trong đó 100 mOsm/L là urê. Nếu bên trong ban đầu có 300 mOsm/L chất không qua màng, thể tích cuối là bao nhiêu?',['0,67 V₀','V₀','1,5 V₀'],2,'Bên ngoài chỉ còn 200 mOsm/L chất không qua màng. Lấy 300 chia 200 được 1,5. Hai dung dịch cùng nồng độ thẩm thấu ban đầu vẫn có thể khác trương lực.',{total:300,u:2}),
      q('Ngoài tế bào có tổng cộng 350 mOsm/L, gồm 50 mOsm/L urê. So với tế bào ban đầu, dung dịch này thế nào?',['Ưu trương','Đẳng trương','Nhược trương'],1,'Trừ urê đi, nồng độ chất không qua màng là 300 mOsm/L, bằng phía trong ban đầu. Thể tích cuối không đổi.',{total:350,u:1}),
      q('Ngoài tế bào có 400 mOsm/L chất không qua màng, không có urê. Thể tích cuối thay đổi thế nào?',['Giảm 25%','Tăng 25%','Giảm ⅓'],0,'Tỉ số thể tích bằng 300/400 = 0,75. Thể tích còn 75%, tức giảm 25%.',{total:400,u:0})
    ],
    source:['Vujovic, Chirillo & Silverthorn · Learning (by) Osmosis','https://journals.physiology.org/doi/full/10.1152/advan.00094.2018']
  }));

  const genotypes=['AA','Aa','aa'];
  models.push(model('D','phan-li','Từ giao tử đến màu hoa',
    'Ghép hai kiểu gen vào bảng Punnett. Đổi quan hệ trội để xem tỉ lệ nào thay đổi.',{
    start:{p:1,m:1,mode:0,known:0},
    scenes:[phase('Lai hai cây dị hợp',{p:1,m:1,mode:0}),phase('Đổi quan hệ trội',{p:1,m:1,mode:1}),phase('Lai hai cây thuần chủng',{p:0,m:2,mode:1}),phase('Lai phân tích',{p:1,m:2,mode:0})].map(item=>({...item,vars:{...item.vars,known:0}})),
    controls:[b('p','Cây thứ nhất · cột',genotypes),b('m','Cây thứ hai · hàng',genotypes),b('mode','Quan hệ giữa hai alen',['Trội hoàn toàn','Trội không hoàn toàn']),
      b('known','Nhóm cây con được xét',['Tất cả','Chỉ hoa tím'])],
    draw({p,m,mode,known}){
      const a=genotypes[p],d=genotypes[m],count=[0,0,0];
      const flower=(x,y,color,stroke)=>`<g transform="translate(${x} ${y})">`+
        span(5,i=>`<g transform="rotate(${72*i})">${path('M0 0C-6-5-11-15-5-19Q-3-21 0-18Q3-21 5-19C11-15 6-5 0 0Z',stroke,.8,color)}${path('M0-6V-14M0-6L-3-12M0-6L3-12',stroke,.7)}</g>`)+
        circle(0,0,5,'#ffcf68','#b67322')+circle(-1,-1,2,'#fff5c8')+'</g>';
      const cells=span(4,i=>{
        const j=i%2, k=Math.floor(i/2),x=69+133*j,y=54+84*k;
        const gt=[a[j],d[k]].sort().join(''),ix=genotypes.indexOf(gt);
        count[ix]++;
        const col=ix===2?'#fff':(ix===1&&mode)?'#c6ace9':'#7651a3';
        const outside=known&&(ix===2||mode&&ix===1);
        return hot({known:1-known},`<g opacity="${outside ? .35 : 1}">`+rect(x,y,125,77,'#fff',12,known&&!outside?lilac:'#d1e1d9')+
          flower(x+32,y+38,col,ix===2?'#91a7a0':'#61438e')+text(x+85,y+38,gt,22,ink,740)+
          text(x+85,y+58,'25%',14,'#506866')+'</g>');
      });
      const prob=count.map(v=>v*25), purple=count[0]+(mode?0:count[1]), hetero=mode?0:count[1];
      const art=figure('Bảng Punnett cho phép lai '+a+' và '+d+'. '+genotypes.map((gt,i)=>gt+' '+prob[i]+'%').join(', '),233,
        text(33,35,'×',21,sea)+cells+
        span(2,i=>rect(69+133*i,9,125,38,'#d9eee7',10)+text(131+133*i,35,a[i],20,sea,740)+
          rect(9,54+84*i,51,77,'#d9eee7',10)+text(34,99+84*i,d[i],20,sea,740)))+
        key([lilac,'Tím'],...(mode?[['#c6ace9','Tím nhạt']]:[]),['#aebfb9','Trắng']);
      const phen=mode?`Tím ${prob[0]}% · Tím nhạt ${prob[1]}% · Trắng ${prob[2]}%`:`Tím ${prob[0]+prob[1]}% · Trắng ${prob[2]}%`;
      if(known)return [art,purple?`${purple} trong 4 ô cho hoa tím`:'Không có cây hoa tím',
        purple?`<b>P(Aa | tím) = ${hetero}/${purple} ≈ ${Math.round(100*hetero/purple)}%</b><br>Trong ${purple} ô được giữ lại, ${hetero} ô có kiểu gen Aa. ${mode?'Cây Aa có hoa tím nhạt nên không nằm trong nhóm hoa tím.':'Cả cây AA và Aa đều cho hoa tím.'}`:
          'Không thể tính xác suất có điều kiện khi nhóm xét có xác suất bằng 0. Hãy thay kiểu gen của bố mẹ hoặc đổi quan hệ trội.',
        'Tỉ lệ 25% trong từng ô tính trên toàn bộ đời con. Các ô mờ không thuộc nhóm được xét. Chạm một ô để xem lại toàn bộ.'];
      return [art,phen,`<b>AA ${prob[0]}% · Aa ${prob[1]}% · aa ${prob[2]}%</b><br>${mode?'Aa có màu trung gian nên ba kiểu gen cho ba kiểu hình khác nhau.':'Cây Aa cũng tím như AA. Cộng xác suất hai kiểu gen này để tính xác suất hoa tím.'}`,
        'Chạm một ô để chỉ xét hoa tím. Ví dụ giả định một gen, hai alen phân li đều, thụ tinh ngẫu nhiên. Mỗi ô có xác suất ¼, kể cả khi hai hàng hoặc hai cột giống nhau. Bốn ô không đại diện cho bốn cây con cụ thể.'];
    },
    questions:[
      q('Aa × aa, A trội hoàn toàn. Xác suất một cây con có hoa trắng là bao nhiêu?',['25%','50%','75%'],1,'Cây aa luôn cho alen a. Cây Aa cho a với xác suất ½, nên xác suất aa là ½.',{p:1,m:2,mode:0}),
      q('Aa × Aa. Nếu chuyển từ trội hoàn toàn sang trội không hoàn toàn, tỉ lệ kiểu gen Aa thay đổi ra sao?',['Giảm còn 25%','Tăng lên 75%','Vẫn là 50%'],2,'Cách ghép giao tử giữ nguyên. Chỉ có biểu hiện màu của kiểu gen Aa thay đổi.',{p:1,m:1,mode:1}),
      q('Hai cây Aa sinh cây con tím trong trường hợp trội hoàn toàn. Biết cây con đã tím, xác suất nó là Aa bằng bao nhiêu?',['⅔','½','¾'],0,'Trong ba ô có hoa tím, hai ô là Aa và một ô là AA. Khi đã biết cây tím, bỏ ô aa khỏi mẫu số.',{p:1,m:1,mode:0,known:1}),
      q('AA × aa và trội không hoàn toàn. Bao nhiêu phần trăm cây con có màu trung gian?',['0%','50%','100%'],2,'Mọi giao tử của cây thứ nhất đều mang A và mọi giao tử của cây thứ hai đều mang a. Toàn bộ đời con là Aa.',{p:0,m:2,mode:1})
    ],
    source:['OpenStax Biology 2e · Laws of Inheritance','https://openstax.org/books/biology-2e/pages/12-3-laws-of-inheritance']
  }));


  models.push(model('V','vo-te-bao','Bên ngoài màng sinh chất có gì?',
    'Đọc hai lát cắt từ dưới lên. Chọn từng lớp để đối chiếu cấu trúc Gram dương và Gram âm.',{
    start:{layer:0},
    scenes:['Toàn bộ','Màng sinh chất','Peptidoglycan','Màng ngoài','Polymer bề mặt'].map((n,layer)=>phase(n,{layer})),
    controls:[b('layer','Làm nổi bật trên cả hai lát cắt',['Toàn bộ','Màng sinh chất','Peptidoglycan','Màng ngoài','Polymer bề mặt'])],
    draw({layer}){
      const show=(n,art)=>hot({layer:layer===n?0:n},`<g opacity="${!layer||layer===n?1:.2}" class="${layer===n?'bl-fade':''}">${art}</g>`);
      function membrane(x,y,c){
        return rect(x,y,144,23,'#dceae3',2)+span(16,i=>{
          const a=x+i*9+4.5;
          return path(`M${a-1.7} ${y+5}v3l1 2M${a+1.7} ${y+5}v5M${a-1.7} ${y+18}v-5M${a+1.7} ${y+18}v-3l-1-2`,c,1.35)+
            circle(a,y+3,3.55,c)+circle(a,y+20,3.55,c)+circle(a-1,y+2,1,'#ffffff8a')+circle(a-1,y+19,1,'#ffffff8a');
        });
      }
      const wall=(x,y,num)=>span(num,row=>{
        const offset=y+row*13;
        return (row?span(6,i=>path(`M${x+7+22*i} ${offset-7}l5 8`,'#b9572b',1.9)):'')+
          span(12,i=>rect(x+12*i,offset,11,8,i%2?'#c7572d':'#ee994b',2));
      });
      const polymer=(x,y,h,c)=>path(`M${x} ${y}q-5 -10 0 -${h/2}t0 -${h/2}`,c,2.4)+
        span(4,i=>circle(x+(i<2?-2:2),y-h+2+7*i,3.3,c,'#fff',.6));
      const panel=(x,negative)=>{
        const color=negative?lilac:sea;
        return rect(x,34,144,200,'white',11,'#d6e4df')+
          text(x+72,22,negative?'Gram âm':'Gram dương',16,ink,720)+
          rect(x,189,144,44,'#d9eee7',8)+text(x+72,220,'Tế bào chất',14,sea)+
          (negative?text(x+72,127,'Chu chất',13,'#4b6462'):layer===3?text(x+72,79,'Không có màng ngoài',13,ink):'')+
          show(1,membrane(x,174,sea))+show(2,wall(x,negative?138:89,negative?1:6))+
          (negative?show(3,membrane(x,83,lilac)):'')+
          show(4,span(6,i=>polymer(x+12+i*24,negative?86:106+(i%2)*13,negative?36:53+(i%2)*13,color)));
      };
      const art=figure('Hai cấu trúc điển hình. Gram dương có peptidoglycan dày, Gram âm có lớp mỏng giữa hai màng.',247,panel(12,false)+panel(184,true))+
        key([sea,'Màng sinh chất',true],[orange,'Peptidoglycan',true],[lilac,'Màng ngoài',true]);
      const [title,copy]=[
        ['Một màng hay hai màng?','Bắt đầu từ tế bào chất. Cả hai đều có màng sinh chất và lớp peptidoglycan phía ngoài. Ở Gram âm còn có một màng ngoài, nằm xa tế bào chất hơn.'],
        ['Cả hai đều có màng sinh chất','Lớp màu xanh sát tế bào chất kiểm soát trao đổi chất qua màng. Ở Gram âm, lớp này còn được gọi là màng trong.'],
        ['Cùng một loại lưới, khác độ dày','Lưới peptidoglycan góp phần giữ hình dạng tế bào. Lưới này dày ở Gram dương và mỏng hơn ở Gram âm, nơi nó nằm trong khoang chu chất giữa hai màng.'],
        ['Màng ngoài ở Gram âm','Dải tím nằm ngoài lớp peptidoglycan. Mặt ngoài của màng này thường có lipopolysaccharide (LPS). Ở Gram dương điển hình, lưới peptidoglycan dày nằm bên ngoài màng sinh chất và không có màng ngoài.'],
        ['Cùng nhô ra, khác nơi gắn','Bên trái, acid teichoic của thành gắn với peptidoglycan. Bên phải, phần đường của LPS hướng ra ngoài, còn lipid A neo phân tử vào màng ngoài.']
      ][layer];
      return [art,title,copy,'Chạm vào từng lớp để xem chức năng. Chạm lại để xem toàn bộ. Màu biểu thị thành phần, độ dày chỉ mang tính minh họa.'];
    },
    questions:[
      q('Một lớp peptidoglycan mỏng nằm giữa hai màng. Lát cắt này phù hợp với kiểu nào?',['Gram dương','Gram âm','Cả hai'],1,'Ở Gram âm điển hình, lưới peptidoglycan thuộc khoang chu chất giữa màng sinh chất và màng ngoài.',{layer:2}),
      q('Xét từ tế bào chất ra ngoài, lớp đầu tiên ở cả hai kiểu là gì?',['Màng sinh chất','Peptidoglycan','Màng ngoài'],0,'Peptidoglycan nằm ngoài màng sinh chất ở cả hai kiểu. Thành tế bào và màng sinh chất là hai cấu trúc riêng.',{layer:1}),
      q('Trong hình, phần lipid A của LPS nằm ở đâu?',['Lưới peptidoglycan','Màng sinh chất','Màng ngoài'],2,'Lipid A neo LPS vào lớp lá ngoài của màng ngoài Gram âm. Phần đường vươn ra môi trường.',{layer:4})
    ],
    source:['Silhavy, Kahne & Beckwith · The Bacterial Cell Envelope','https://pubmed.ncbi.nlm.nih.gov/20452953/']
  }));

  models.push(model('T','giam-phan','Đếm nhiễm sắc thể qua giảm phân',
    'Theo dõi một tế bào có 2n = 4. Đổi giai đoạn rồi đếm nhiễm sắc thể và phân tử DNA trong từng tế bào.',{
    start:{step:0},
    scenes:['Trước pha S','Sau pha S','Sau giảm phân I','Sau giảm phân II'].map((n,step)=>phase(n,{step})),
    controls:[b('step','Thời điểm quan sát',['Trước pha S','Sau pha S','Sau giảm phân I','Sau giảm phân II'])],
    draw({step}){
      const doubled=step===1||step===2, count=[1,1,2,4][step], n=step<2?4:2, dna=n*(doubled?2:1);
      const chromosome=(x,y,h,c)=>{
        const strand=s=>path(`M${x-8*s} ${y-h}Q${x-9*s} ${y-h*.45} ${x} ${y}T${x+8*s} ${y+h}`,c,7);
        return (doubled?strand(-1)+strand(1):path(`M${x-2} ${y-h}Q${x+3} ${y-h*.3} ${x} ${y}T${x+2} ${y+h}`,c,7))+
          circle(x,y,3.9,'#fff',c,2);
      };
      const art=figure('Tế bào có 2n bằng 4. Hiện có '+count+' tế bào, mỗi tế bào có '+n+' nhiễm sắc thể và '+dna+' phân tử DNA.',239,
        '<defs>'+gradient('cellShade','#fff','#dcefe8')+'</defs>'+
        hot({step:(step+1)%4},'<g class="bl-fade">'+span(count,i=>{
          const x=count===1?170:i%2?249:91,y=count===4?(i<2?64:175):117,r=count===4?49:count===2?74:101;
          return circle(x,y,r,'#e0f2ec','#78b5a7',2.2)+circle(x,y,r-6,'url(#cellShade)','#c8e3d9')+
            (count===1?chromosome(x-62,y,39,sea)+chromosome(x-20,y,39,orange)+chromosome(x+23,y,24,sea)+chromosome(x+61,y,24,orange):
            chromosome(x-18,y,count===4?25:32,i%2?orange:sea)+chromosome(x+18,y,count===4?15:20,i%2?sea:orange));
        })+'</g>'))+
        key([sea,'Nguồn gốc từ mẹ'],[orange,'Nguồn gốc từ bố'])+
        `<div class="bl-count"><b>${n} NST</b><span>${dna} phân tử DNA</span><span>mỗi tế bào</span></div>`;
      const reason=[
        'Hai chiếc dài là một cặp tương đồng. Hai chiếc ngắn là cặp còn lại. Mỗi nhiễm sắc thể (NST) đơn chứa một phân tử DNA.',
        'DNA đã nhân đôi. Hai chromatid chị em còn gắn với nhau tạo thành một NST kép, nên số NST không tăng dù số phân tử DNA gấp đôi.',
        'Các NST tương đồng đã về hai tế bào khác nhau. Mỗi tế bào chỉ còn một chiếc dài và một chiếc ngắn. Cả hai NST đều còn ở dạng kép.',
        'Hai chromatid chị em đã tách ra và trở thành các NST đơn. Mỗi tế bào vẫn có một bộ đơn bội, nhưng lượng DNA giảm một nửa so với sau lần phân bào I.'
      ][step];
      return [art,count+' tế bào · '+['2n, 2C','2n, 4C','n, 2C','n, 1C'][step],
        `<b>Mỗi tế bào có ${n} NST ${doubled?'kép':'đơn'} và ${dna} phân tử DNA.</b> ${reason}`,
        'Chạm tế bào để sang giai đoạn kế tiếp. n là số NST trong một bộ đơn bội. 1C là lượng DNA của bộ đơn bội chưa nhân đôi. Hình chỉ xét DNA trên NST trong nhân, lược bỏ trao đổi chéo và minh họa một cách phân li.'];
    },
    questions:[
      q('Với 2n = 4, tế bào mẹ sau pha S có bao nhiêu NST và phân tử DNA?',['4 và 4','4 và 8','8 và 8'],1,'DNA nhân đôi tạo hai chromatid chị em trên mỗi NST. Có bốn NST kép với tám phân tử DNA.',{step:1}),
      q('Sau giảm phân I, vì sao mỗi tế bào đã đơn bội nhưng lượng DNA vẫn là 2C?',['NST còn ở dạng kép','DNA vừa nhân đôi lần hai','Hai bộ tương đồng còn đủ'],0,'Mỗi cặp tương đồng chỉ còn một đại diện, nhưng hai chromatid chị em vẫn đi cùng nhau.',{step:2}),
      q('Khi kết thúc giảm phân II, mỗi tế bào con của mô hình chứa bao nhiêu phân tử DNA trên NST?',['8','4','2'],2,'Một tế bào có hai NST đơn. Cả bốn tế bào mới chứa tổng cộng tám phân tử DNA.',{step:3})
    ],
    source:['OpenStax Biology 2e · The Process of Meiosis','https://openstax.org/books/biology-2e/pages/11-1-the-process-of-meiosis']
  }));


  models.push(model('D','cat-noi','Một tiền mRNA, hai cách cắt nối',
    'Theo dõi các exon từ đầu 5′ đến đầu 3′. Thử bỏ qua exon giữa rồi tính lại chiều dài mRNA.',{
    start:{skip:0},
    scenes:[phase('Giữ exon 2',{skip:0}),phase('Bỏ qua exon 2',{skip:1})],
    controls:[b('skip','Cách xử lý exon 2',['Giữ exon 2','Bỏ qua exon 2'])],
    draw({skip}){
      const exons=[{n:1,x:25,w:69.6,c:sea},{n:2,x:129.4,w:52.2,c:orange},{n:3,x:228,w:87,c:lilac}];
      const total=skip?270:360, left=170-total*.29;
      let cursor=left;
      const exon=(x,y,e)=>rect(x,y,e.w,34,e.c,5)+text(x+e.w/2,y+22,'E'+e.n,15,'#fff',710);
      const ribbons=exons.map(e=>{
        if(skip&&e.n===2) return '';
        const x=cursor; cursor+=e.w;
        return path(`M${e.x} 82 C${e.x} 125 ${x} 125 ${x} 171 h${e.w} C${x+e.w} 125 ${e.x+e.w} 125 ${e.x+e.w} 82Z`,'none',0,e.c+'26')+
          `<path class="bl-current" d="M${e.x+e.w/2} 82 C${e.x+e.w/2} 125 ${x+e.w/2} 125 ${x+e.w/2} 171" fill="none" stroke="${e.c}" stroke-opacity=".65" stroke-width="1.8" stroke-dasharray="5 5"/>`+
          '<g class="bl-fade">'+exon(x,171,e)+'</g>';
      }).join('');
      const art=figure('Tiền mRNA gồm ba exon. Sản phẩm cắt nối dài '+total+' nucleotide.',245,
        text(170,19,'Tiền mRNA · 500 nt',16,ink,720)+
        text(12,70,'5′',14)+text(328,70,'3′',14)+
        path('M92 65H132M180 65H230','#a4b1b1',4)+
        text(112,57,'60',13,'#526968')+text(205,57,'80',13,'#526968')+
        ribbons+
        exons.map(e=>text(e.x+e.w/2,41,Math.round(e.w/.58),14,e.c)+(e.n===2?hot({skip:1-skip},exon(e.x,48,e)):exon(e.x,48,e))).join('')+
        (skip?rect(123,94,65,24,'#ffefe4',9)+text(155.5,111,'−90 nt',14,orange):'')+
        text(left-14,194,'5′',14)+text(354-left,194,'3′',14)+
        text(170,232,'mRNA · '+total+' nt',17,sea,730))+
        key([sea,'Exon 1',true],[orange,'Exon 2',true],[lilac,'Exon 3',true],['#a4b1b1','Intron',true]);
      return [art,(skip?'120 + 150':'120 + 90 + 150')+' = '+total+' nt',
        (skip?'Exon 1 nối trực tiếp với exon 3. Ngoài hai intron, 90 nucleotide của exon 2 cũng bị loại khỏi sản phẩm này.':'Hai intron dài 60 và 80 nucleotide được loại bỏ. Cả ba exon nối lại theo thứ tự ban đầu.')+
        ' Hai cách cắt nối có thể tạo các mRNA khác nhau từ cùng một loại tiền mRNA.',
        'Chạm E2 trên tiền mRNA để đổi cách cắt nối. Đơn vị nt là nucleotide. Mô hình bỏ qua mũ 5′ và đuôi poly(A). Các exon có thể chứa vùng không dịch mã, nên chưa thể lấy tổng số nt chia ba để suy ra số amino acid.'];
    },
    questions:[
      q('Tiền mRNA dài 500 nt. Bỏ hai intron dài 60 và 80 nt, đồng thời bỏ exon 2 dài 90 nt. Phần còn lại dài bao nhiêu?',['270 nt','360 nt','410 nt'],0,'500 − 60 − 80 − 90 = 270 nt. Cũng có thể cộng trực tiếp exon 1 và exon 3.',{skip:1}),
      q('Nếu giữ cả ba exon, mRNA dài hơn dạng bỏ exon 2 bao nhiêu?',['140 nt','90 nt','230 nt'],1,'Hai intron đều bị bỏ ở cả hai dạng. Chỉ có 90 nt của exon 2 tạo nên chênh lệch.',{skip:0}),
      q('Biết mRNA gồm 360 nt của ba exon, có thể kết luận protein dài chính xác 120 amino acid không?',['Có','Chỉ khi không có intron','Chưa đủ dữ kiện'],2,'Cần xác định vùng dịch mã và vị trí các codon khởi đầu, kết thúc. Exon có thể chứa cả vùng không dịch mã.',{skip:0})
    ],
    source:['OpenStax Biology 2e · Eukaryotic Post-transcriptional Gene Regulation','https://openstax.org/books/biology-2e/pages/16-5-eukaryotic-post-transcriptional-gene-regulation']
  }));

  models.push(model('V','dinh-duong','Năng lượng và carbon đến từ đâu?',
    'Đổi riêng từng nguồn để phân biệt quang dưỡng với hóa dưỡng, tự dưỡng với dị dưỡng.',{
    start:{energy:0,carbon:1},
    scenes:[phase('Quang dị dưỡng',{energy:0,carbon:1}),phase('Quang tự dưỡng',{energy:0,carbon:0}),phase('Hóa tự dưỡng',{energy:1,carbon:0}),phase('Hóa dị dưỡng',{energy:1,carbon:1})],
    controls:[b('energy','Nguồn năng lượng',['Ánh sáng','Phản ứng hóa học']),b('carbon','Nguồn carbon chính',['CO₂','Chất hữu cơ'])],
    draw({energy,carbon}){
      const name=(energy?'Hóa':'Quang')+(carbon?' dị dưỡng':' tự dưỡng'),
        en=(energy?'Chemo':'Photo')+(carbon?'heterotroph':'autotroph');
      const sun=circle(83,67,16,gold,'#dc8b1e',2)+span(10,i=>`<g transform="rotate(${36*i} 83 67)">`+path('M83 43v-5','#de8f20',3)+'</g>');
      const chem=path('M54 74H110M101 66l9 8-9 8',orange,2.5)+
        path('M83 40l-13 20h10l-3 10 18-21H84l4-9Z','#c57f23',1,gold)+
        circle(54,74,8,'#fae7c1',orange,2)+circle(116,74,8,gold,orange,2);
      const organic=path('M239 54l18-10 18 10v22l-18 11-18-11Z',sea,3)+
        [[239,54],[257,44],[275,54],[275,76],[257,87],[239,76]].map(([x,y])=>circle(x,y,5,sea)).join('')+text(257,71,'C',14,sea);
      const co2=path('M233 62h48M233 69h48',sea,2)+span(3,i=>circle(227+i*30,65,12,i===1?sea:'#c4e5d9')+text(227+i*30,70,i===1?'C':'O',13,i===1?'#fff':sea));
      const art=figure('Phân loại theo hai trục nguồn năng lượng và nguồn carbon. Kết quả là '+name,240,
        rect(6,6,154,116,'#fff4de',12,'#efdcba')+rect(180,6,154,116,'#e1f2ec',12,'#c1e4d6')+
        text(83,28,'Năng lượng',15,'#904623')+text(257,28,'Carbon',15,sea)+
        '<g class="bl-fade">'+(energy?chem:sun)+(carbon?organic:co2)+'</g>'+
        text(83,111,energy?'Phản ứng hóa học':'Ánh sáng',14,'#904623')+text(257,111,carbon?'Chất hữu cơ':'CO₂',14,sea)+
        hot({energy:1-energy},rect(6,6,154,116,'transparent',12))+hot({carbon:1-carbon},rect(180,6,154,116,'transparent',12))+
        path('M83 128v12q0 12 12 12h44l-7-7m7 7-7 7',orange,2.5)+
        path('M257 128v12q0 12-12 12h-44l7-7m-7 7 7 7',sea,2.5)+
        circle(170,152,18,'#fff','#c7ded5',1.8)+text(170,159,'+',22)+
        rect(32,182,276,48,'#fff',12,'#d1e1d9')+
        text(158,213,energy?'Hóa':'Quang',21,orange,740,'end')+text(166,213,carbon?'dị dưỡng':'tự dưỡng',21,sea,740,'start'));
      return [art,name+' · '+en,
        (energy?'Phần “hóa” cho biết năng lượng đến từ các phản ứng hóa học. ':'Phần “quang” cho biết năng lượng đến từ ánh sáng. ')+
        (carbon?'Phần “dị dưỡng” cho biết tế bào nhận carbon từ chất hữu cơ.':'Phần “tự dưỡng” cho biết tế bào sử dụng nguồn carbon vô cơ, ở đây là CO₂.'),
        'Chạm vào một trong hai nguồn trên hình để thay đổi riêng nguồn đó. Để phân loại sâu hơn còn cần biết nguồn cho electron. Một số vi sinh vật có thể thay đổi kiểu dinh dưỡng theo điều kiện.'];
    },
    questions:[
      q('Dùng ánh sáng làm nguồn năng lượng và chất hữu cơ làm nguồn carbon. Đây là kiểu nào?',['Quang tự dưỡng','Quang dị dưỡng','Hóa dị dưỡng'],1,'Ánh sáng quyết định phần “quang”. Chất hữu cơ làm nguồn carbon quyết định phần “dị dưỡng”.',{energy:0,carbon:1}),
      q('Một vi sinh vật lấy năng lượng từ phản ứng hóa học và cố định CO₂ làm nguồn carbon chính. Tên gọi là gì?',['Hóa tự dưỡng','Hóa dị dưỡng','Quang tự dưỡng'],0,'Năng lượng hóa học cho phần “hóa”. Carbon từ CO₂ cho phần “tự dưỡng”.',{energy:1,carbon:0}),
      q('Chỉ biết nguồn năng lượng là ánh sáng. Còn thiếu dữ kiện nào để phân biệt quang tự dưỡng và quang dị dưỡng?',['Có màng ngoài không','Kích thước tế bào','Nguồn carbon'],2,'Năng lượng ánh sáng có thể đi cùng CO₂ hoặc chất hữu cơ. Hình minh họa trường hợp carbon đến từ CO₂.',{energy:0,carbon:0})
    ],
    source:['OpenStax Microbiology · Energy, Matter, and Enzymes','https://openstax.org/books/microbiology/pages/8-1-energy-matter-and-enzymes']
  }));
  window.StudioLabs=[...(window.StudioLabs||[]),...models];
})();

;
(function labMore() {
  'use strict';
  // Mỗi mô hình chỉ giữ trạng thái trong phần tử của lần mở hiện tại.
  const css = `
    #model:has(.mx-lab){background:var(--sheet);color:var(--ink);color-scheme:inherit}
    .mx-lab{container-type:inline-size;overflow-wrap:anywhere;line-height:1.55;font-size:15px;
      --mx-n:#156c84;--mx-a:#ac552a;--mx-v:#6c4d9d;--mx-w:#9bd5e5;--mx-y:#efb574;--mx-p:#ccb8ed;--mx-s:#b5dece}
    :root[data-mode=dark] .mx-lab{--mx-n:#8fd9ef;--mx-v:#d7bafd;--mx-a:#ffbb90;--mx-w:#396e81;--mx-y:#945832;--mx-p:#715491;--mx-s:#386457}
    .mx-lab *{box-sizing:border-box}
    .mx-lab .mx-wrap{display:grid;gap:20px;align-items:center}
    .mx-lab .mx-art{background:var(--paper);padding:8px;border:1px solid var(--edge);border-radius:15px;text-align:center}
    .mx-lab svg{display:block;width:100%;height:auto;max-width:510px;margin:auto;font-variant-numeric:tabular-nums}
    .mx-lab svg text{font-family:inherit;letter-spacing:0}
    .mx-lab .mx-caption{color:var(--muted);font-size:13px;margin:3px 4px 6px}
    .mx-lab .mx-knobs{display:grid;gap:10px}
    .mx-lab label,.mx-lab .mx-label{display:block;font-weight:600;line-height:1.4;font-size:14px}
    .mx-lab .mx-label{display:flex;align-items:baseline;justify-content:space-between;gap:8px;flex-wrap:wrap}
    .mx-lab .mx-label output{font-weight:700;color:var(--green);font-variant-numeric:tabular-nums}
    .mx-lab input[type=range]{display:block;padding:0;margin:0;height:32px;accent-color:var(--green);width:100%;cursor:pointer;border:0;background:transparent;box-shadow:none}
    .mx-lab .mx-actions{display:flex;gap:6px;flex-wrap:wrap;margin-top:7px}
    .mx-lab button{flex:auto;cursor:pointer;min-height:40px;background:var(--sheet);color:var(--ink);border-radius:9px;padding:8px 12px;border:1px solid var(--edge);line-height:1.35;font-size:14px;font-weight:600}
    .mx-lab button:hover{border-color:var(--green)}
    .mx-lab button[aria-pressed=true],.mx-lab .mx-primary{background:var(--green);color:var(--sheet);border-color:var(--green)}
    .mx-lab :is(input,button,summary):focus-visible{outline:3px solid var(--green);outline-offset:3px}
    .mx-lab .mx-facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:18px 0 12px}
    .mx-lab .mx-facts div{font-size:13px;color:var(--muted)}
    .mx-lab .mx-facts b{display:block;color:var(--ink);font-size:clamp(16px,3.2cqw,21px);font-variant-numeric:tabular-nums}
    .mx-lab .mx-facts div:first-child b,.mx-lab .mx-good,.mx-lab summary{color:var(--green)}
    .mx-lab details{margin:10px 0 0;padding:0;border:0}
    .mx-lab summary{cursor:pointer;font-weight:650;padding:4px 0;display:list-item}
    .mx-lab ol{padding-left:22px;margin:6px 0 12px}
    .mx-lab li{margin-bottom:5px}
    .mx-lab .mx-trial{margin:12px 0;border-radius:14px;background:var(--light);padding:16px}
    .mx-lab .mx-count{color:var(--clay);display:block;margin-bottom:4px;font-size:14px}
    .mx-lab .mx-proof{margin-top:7px}
    .mx-lab .mx-end{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;font-size:13px}
    .mx-lab .mx-reset{flex:none;background:none;padding:6px 0;border-color:transparent;color:var(--muted)}
    .mx-lab .mx-end a{color:var(--green);text-decoration:underline;text-underline-offset:3px}
    .mx-lab .mx-drift{animation:mx-drift 1.7s linear infinite}
    .mx-bio .mx-knobs{gap:14px}
    .mx-bio .mx-label{font-size:15px}
    .mx-bio .mx-label output{color:var(--green)}
    .mx-bio .mx-facts{border-block:1px solid var(--edge);padding:12px 0;margin:18px 0 14px}
    .mx-bio .mx-facts div{font-size:14px}
    .mx-bio .mx-caption{font-size:14px;line-height:1.45}
    .mx-bio .mx-trial{font-size:16px;line-height:1.5}
    .mx-bio .mx-actions button{min-height:44px}
    .mx-bio button:disabled{opacity:.5;cursor:default}
    .mx-bio .mx-presets{border-top:1px solid var(--edge);padding-top:14px}
    .mx-bio .mx-presets .mx-actions{display:grid;grid-template-columns:repeat(2,1fr)}
    .mx-bio .mx-transport{display:grid;grid-template-columns:46px 1fr 46px;margin:0}
    .mx-bio .mx-transport button{font-size:16px}
    .mx-bio [data-mx-stage]{cursor:pointer}
    .mx-bio [data-mx-stage]:hover circle:first-child{stroke:var(--clay);stroke-width:2.2}
    .mx-bio input[type=range]{margin-top:5px}
    .mx-bio input[type=range]:focus-visible{outline-offset:1px;border-radius:4px}
    .mx-bio .mx-access{position:absolute;clip-path:inset(100%);overflow:hidden;height:1px;width:1px}
    .mx-bio .mx-balance{display:flex;overflow:hidden;height:10px;border-radius:10px;margin:8px 0}
    .mx-bio .mx-split{display:flex;align-items:center;justify-content:space-between;font-size:14px;font-weight:650;gap:12px}
    .mx-bio .mx-hook{flex-wrap:wrap;gap:8px}
    .mx-bio .mx-pause{border:0;color:var(--green);background:none;min-height:36px;padding:4px}
    .mx-bio.mx-paused .mx-drift{animation-play-state:paused}
    @media(prefers-reduced-motion:reduce){.mx-bio .mx-pause{display:none}}
    @container(max-width:405px){.mx-bio .mx-knobs{gap:10px}.mx-bio .mx-actions button{padding:8px}.mx-bio .mx-caption{font-size:13px}}
    @keyframes mx-drift{to{stroke-dashoffset:-20}}
    @media(prefers-reduced-motion:reduce){.mx-lab .mx-drift{animation:none}}
    @container(min-width:638px){.mx-lab .mx-wrap{grid-template-columns:minmax(0,1.5fr) minmax(234px,1fr)}}
    @container(max-width:405px){.mx-lab .mx-facts{display:block}.mx-lab .mx-facts div{display:flex;align-items:baseline;justify-content:space-between;gap:6px}.mx-lab .mx-trial{padding:12px}.mx-lab .mx-art{padding:4px}}
  `;
  const ink='var(--ink)', muted='var(--muted)', green='var(--green)', edge='var(--edge)', paper='var(--paper)';
  const blue='var(--mx-n)', amber='var(--mx-a)', purple='var(--mx-v)', water='var(--mx-w)', ochre='var(--mx-y)', violet='var(--mx-p)', mint='var(--mx-s)';
  const fmt=(x,n=2)=>Number(x.toFixed(n)).toLocaleString('vi-VN',{maximumFractionDigits:n});
  const pct=x=>fmt(x)+'%';
  const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const text=(x,y,t,c=ink,size=15,a='middle',w=630)=>`<text x="${x}" y="${y}" fill="${c}" font-weight="${w}" font-size="${size}" text-anchor="${a}">${t}</text>`;
  const box=(x,y,w,h,fill,r=0,stroke='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${r}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const disc=(x,y,r,c,s='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
  const path=(d,s,w=2,f='none',extra='')=>`<path d="${d}" stroke="${s}" stroke-width="${w}" fill="${f}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
  const trail=(d,c=paper,w=2)=>path(d,c,w,'none','class="mx-drift" stroke-dasharray="3 17" opacity=".9"');
  const svg=(title,h,body)=>`<svg role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 ${h}">${body}</svg>`;
  const range=(k,label,init,min,max,step,unit='',names)=>({k,label,init,min,max,step,unit,names});
  const buttons=(k,label,init,opts)=>({k,label,init,opts});
  const test=(ask,choices,answer,note,next)=>({ask,choices,answer,note,next});
  const compare=(ask,old,value,unit,reason,next)=>test(ask,['Tăng','Giảm','Không đổi'],
    Math.abs(old-value)<1e-7?2:(value>old?0:1),`${fmt(old)} → ${fmt(value)} ${unit}. ${reason}`,next);
  const models=[];
  function add({subject,id,title,subtitle,href,controls,source,render,quiz,playback=false,presets=null,summary='Xem cách suy luận'}) {
    models.push({subject,id,title,subtitle,href,mount(el){
      const root=document.createElement('div');
      const bio='VTD'.includes(subject);
      root.className=bio?'mx-lab mx-bio':'mx-lab';
      const init=Object.fromEntries(controls.map(c=>[c.k,c.init]));
      let s={...init},i=0,prev=null,chosen=null,q;
      let clock=null;
      const last=playback ? controls.find(c=>c.k==='t').max : 0;
      const playbackBar=`<div class="mx-actions mx-transport" role="group" aria-label="Xem từng khung">
        <button type="button" data-mx="back" aria-label="Khung trước">←</button>
        <button type="button" data-mx="play" class="mx-primary">Phát</button>
        <button type="button" data-mx="forward" aria-label="Khung sau">→</button></div>`;
      const presetButtons=presets ? `<div class="mx-presets" role="group" aria-label="${presets.label}">
        <div class="mx-label">${presets.label}</div><div class="mx-actions">${presets.list.map(([name],i)=>`<button type="button" data-mx-preset="${i}">${name}</button>`).join('')}</div></div>` : '';
      root.innerHTML=`<style>${css}</style>
        <div class="mx-wrap"><div class="mx-art"></div>
          <div class="mx-knobs">${controls.map(c=>c.opts?
            `<div role="group" aria-label="${c.label}"><div class="mx-label">${c.label}</div>
              <div class="mx-actions">${c.opts.map((v,n)=>`<button type="button" data-mx-tab="${c.k}" data-val="${n}">${v}</button>`).join('')}</div></div>`:
            `<label><span class="mx-label">${c.label}<output data-mx-out="${c.k}"></output></span>
              <input type="range" aria-label="${c.label}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.init}" data-mx-range="${c.k}"></label>${playback&&c.k==='t'?playbackBar:''}`).join('')}
            ${presetButtons}
            ${id==='ho-hap'?'<div class="mx-flow"></div>':''}
            ${bio?'<span role="status" class="mx-access"></span>':''}
          </div>
        </div>
        <div class="mx-facts"></div>
        <div class="mx-read"></div>
        <details><summary>${summary}</summary><ol></ol></details>
        <div class="mx-trial" aria-live="polite" aria-atomic="true"></div>
        <div class="mx-end"><button class="mx-reset" type="button" data-mx="reset">↺ Đặt lại mô hình</button>
        <a href="${source[1]}" target="_blank" rel="noopener noreferrer">${source[0]} ↗</a></div>`;
      el.replaceChildren(root);
      const get=x=>root.querySelector(x);
      function stop(){
        clearInterval(clock);
        clock=null;
      }
      function draw(){
        const {art,caption,facts,read,steps,flow}=render(s);
        if(playback){
          get('[data-mx=back]').disabled=s.t===0;
          get('[data-mx=forward]').disabled=s.t===last;
          get('[data-mx=play]').textContent=clock!==null?'Ⅱ  Tạm dừng':s.t===last?'↻  Phát lại':'▶  Phát';
        }
        if(presets)presets.list.forEach(([,vals],n)=>{
          get(`[data-mx-preset="${n}"]`).setAttribute('aria-pressed',String(Object.keys(vals).every(k=>s[k]===vals[k])));
        });
        if(flow){
          const pane=get('.mx-flow');
          if(!pane.firstElementChild)pane.innerHTML='<div class="mx-split mx-hook"><b>Dòng H⁺ trở về</b><button class="mx-pause" type="button" data-mx="pause">Ⅱ  Dừng chuyển động</button></div><div class="mx-rate"></div>';
          get('.mx-rate').innerHTML=flow;
          get('.mx-pause').textContent=root.classList.contains('mx-paused')?'▶  Bật chuyển động':'Ⅱ  Dừng chuyển động';
        }
        if(bio)get('.mx-access').textContent=facts.map(([k,v])=>k+' '+v).join(', ');
        get('.mx-art').innerHTML=art+`<div class="mx-caption">${caption}</div>`;
        get('.mx-facts').innerHTML=facts.map(([k,v])=>`<div>${k}<b>${v}</b></div>`).join('');
        get('.mx-read').innerHTML=read;
        get('ol').innerHTML=steps.map(v=>`<li>${v}</li>`).join('');
        controls.forEach(c=>{
          if(c.opts)return;
          const slider=get(`[data-mx-range="${c.k}"]`);
          const val=c.names?c.names[s[c.k]]:fmt(s[c.k])+c.unit;
          slider.value=s[c.k];
          slider.setAttribute('aria-valuetext',val);
          get(`[data-mx-out="${c.k}"]`).textContent=val;
        });
        root.querySelectorAll('[data-mx-tab]').forEach(b=>b.setAttribute('aria-pressed',String(s[b.dataset.mxTab]===+b.dataset.val)));
        // Leave the current question in place during playback to retain keyboard focus.
        if(playback&&q&&chosen===null&&get('[data-mx-pick]')&&q.ask===quiz[i](s).ask)return;
        if(chosen===null)q=quiz[i](s);
        const head=`<strong class="mx-count">Dự đoán · ${i+1}/${quiz.length}</strong>${q.ask}`;
        get('.mx-trial').innerHTML=head+(chosen===null?
          `<div class="mx-actions">${q.choices.map((v,j)=>`<button type="button" data-mx-pick="${j}">${v}</button>`).join('')}</div>`:
          `<div class="mx-proof"><b class="${chosen===q.answer?'mx-good':''}">${chosen===q.answer?'Dự đoán đúng.':'Bạn chọn “'+q.choices[chosen]+'”. Đáp án là “'+q.choices[q.answer]+'”.'}</b> ${q.note}</div>
          <div class="mx-actions"><button type="button" data-mx="undo">Thử lại</button><button type="button" class="mx-primary" data-mx="next">${i===quiz.length-1?'Quay lại câu đầu':'Câu tiếp theo'} →</button></div>`);
      }
      root.addEventListener('input',e=>{
        const key=e.target.dataset.mxRange;
        if(key){if(playback)stop();s[key]=+e.target.value;chosen=null;draw()}
      });
      root.addEventListener('click',e=>{
        // Pointer shortcut to the same five frames as the keyboard-accessible slider.
        const frame=e.target.closest('[data-mx-stage]');
        if(playback&&frame){
          stop();s.t=+frame.dataset.mxStage;chosen=null;draw();return;
        }
        const b=e.target.closest('button');if(!b)return;
        const {mx,mxTab,mxPick,val}=b.dataset;
        if(mx==='pause'){
          root.classList.toggle('mx-paused');
          b.textContent=root.classList.contains('mx-paused')?'▶  Bật chuyển động':'Ⅱ  Dừng chuyển động';
          return;
        }
        if(playback){
          const wasPlaying=clock!==null;
          stop();
          if(mx==='play'||mx==='back'||mx==='forward'){
            chosen=null;
            if(mx==='play'&&!wasPlaying){
              if(s.t===last)s.t=0;
              clock=setInterval(()=>{
                if(!root.isConnected){stop();return}
                s.t++;
                if(s.t>=last)stop();
                draw();
              },1600);
            }else if(mx!=='play')s.t=Math.min(last,Math.max(0,s.t+(mx==='back'?-1:1)));
            draw();
            if(b.disabled)get('[data-mx=play]').focus({preventScroll:true});
            return;
          }
        }
        if(b.dataset.mxPreset!==undefined){
          Object.assign(s,presets.list[+b.dataset.mxPreset][1]);chosen=null;draw();return;
        }
        if(mxTab){s[mxTab]=+val;chosen=null;draw();return}
        if(mx==='reset'){s={...init};chosen=null;i=0;draw();return}
        if(mx==='undo'){s={...prev};chosen=null}
        if(mx==='next'){i=(i+1)%quiz.length;chosen=null}
        if(mxPick!==undefined&&chosen===null){prev={...s};chosen=+mxPick;s={...s,...q.next}}
        draw();
        get('.mx-trial button').focus({preventScroll:true});
      });
      draw();
    }});
  }


  // Minh họa theo thứ tự tương đối, không gắn từng khung với khoảng thời gian thật.
  const stageNames=['Trước nảy chồi','Chồi nhú','Chồi lớn','Hai nhân','Tách tế bào'];
  const notes=[
    'Một tế bào mẹ có nhân được bao bởi màng. Chưa thấy phần lồi trên đường viền bên phải.',
    'Một phần lồi nhỏ xuất hiện ở một phía tế bào mẹ. Chồi còn thông với mẹ qua vùng cổ.',
    'Chồi tăng kích thước trong khi vẫn nối với mẹ qua một eo hẹp. Ở khung này, nhân chưa phân chia xong.',
    'Sau khi nhân phân chia, mỗi phía có một nhân. Hai tế bào chưa tách rời dù vùng cổ đã hình thành vách ngăn.',
    'Tế bào con đã tách khỏi mẹ. Hai tế bào có kích thước khác nhau, mỗi tế bào mang một nhân.'
  ];
  add({
    subject:'V',id:'nam-men',title:'Theo dấu một chồi nấm men',subtitle:'Kéo qua năm thời điểm và đổi lớp quan sát. Lúc nào có hai nhân? Lúc nào hai tế bào tách rời?',
    href:'vi-sinh-vat/chuong/vsv-ch-07.html#vsv-ch-07-muc-1',
    source:['OpenStax · Nảy chồi ở nấm men','https://openstax.org/books/biology/pages/24-1-characteristics-of-fungi'],
    playback:true,
    controls:[range('t','Thời điểm',1,0,4,1,'',stageNames),buttons('layer','Làm nổi bật',0,['Nhân','Vách','Màng'])],
    summary:'Đọc hình từ ngoài vào trong',
    render({t,layer}){
      const nuc=layer===0?purple:muted,wall=layer===1?amber:ochre,mem=layer===2?green:blue;
      const tint=[purple,amber,green][layer];
      const desc=['Nhân','Vách tế bào','Màng sinh chất'][layer];
      const shift=t===0?73:0, nx=t===2?154:119;
      const shell=d=>path(d,wall,15,'url(#mx-cell)')+path(d,paper,6,'url(#mx-cell)')+
        path(d,mem,layer===2?4:1.9,'url(#mx-cell)');
      const nucleus=(x,y,r)=>disc(x,y,r,violet,nuc,layer===0?3.5:1.6)+disc(x,y,r-3.5,'none',nuc,.8)+
        disc(x+r*.18,y-r*.16,r*.31,nuc)+
        path(`M${x-r*.56} ${y-r*.2}q${r*.07} ${r*.83} ${r*.84} ${r*.64}`,nuc,1.25);
      const vacuole=(x,y,r)=>disc(x,y,r,water,blue,1.2)+
        path(`M${x-r*.7} ${y} q0 ${-r*.58} ${r*.52} ${-r*.71}`,paper,2.3);
      const mother='M192 114 C177 36 36 43 36 130 C36 217 177 224 192 146';
      const outline=[
        'Q197 130 192 114Z',
        'C202 141 212 157 227 147 C243 136 237 109 220 108 C205 107 201 119 192 114Z',
        'C210 146 219 177 247 173 C301 165 295 86 246 86 C218 86 209 116 192 114Z',
        'C206 146 217 181 250 181 C321 181 321 79 250 79 C217 79 206 114 192 114Z',
        'Q197 130 192 114Z'
      ];
      const cx=t===4?294:t===2?244:250;
      const daughter='M243 130a51 51 0 1 1 102 0a51 51 0 1 1 -102 0Z';
      let graphic=`<defs><radialGradient id="mx-cell" cx=".42" cy=".34" r=".72">
        <stop stop-color="${paper}"/><stop offset=".75" stop-color="${mint}"/>
        <stop offset="1" stop-color="${water}"/></radialGradient></defs>
        <g transform="translate(${shift} 0)">`+
        shell(mother+outline[t])+(t===4?shell(daughter):'')+
        path('M53 106Q79 55 147 79',paper,3,'none','opacity=".85"')+
        '<g opacity=".34">'+series(38,index=>{
          const a=index*2.4,r=.74+.15*Math.sin(index*4),x=115+75*r*Math.cos(a),y=130+64*r*Math.sin(a);
          return disc(x,y,index%3===0?1.9:1,green);
        })+'</g>'+
        vacuole(81,147,19)+vacuole(88,97,6)+disc(136,165,5,water,blue,1.3)+
        nucleus(nx,124,19)+(t>=3?nucleus(cx,124,15):'');
      if(t>=2)graphic+=vacuole(cx+18,148,9)+disc(cx-20,112,3.5,water,blue,1);
      if(t===3)graphic+=path('M192 114V146',wall,7)+path('M187 114V146 M197 114V146',mem,2.3);
      if(t===4)graphic+=path('M195 117Q200 130 195 143',amber,3);
      graphic+=text(115,29,'Tế bào mẹ',ink,18);
      if(t>0){
        const labelX=t===4?cx:267;
        graphic+=text(labelX,29,t===4?'Tế bào con':'Chồi',green,18);
        if(t<4){
          const bx=[0,220,245,250][t],by=[0,100,78,71][t];
          graphic+=path(`M${labelX} 39V50L${bx} ${by}`,green,1.5)+disc(bx,by,3,green);
        }
      }
      const ex=[nx,31,36][layer],ey=[144,130,130][layer];
      graphic+=path(`M${ex} ${ey} V218 H115`,tint,1.7)+disc(ex,ey,3.4,tint)+
        text(115,241,desc,tint,17);
      if(t>0&&t<4)graphic+=path('M192 154 L221 218 H268',muted,1.5)+disc(192,154,3,muted)+text(268,241,t===3?'Vách ngăn':'Cổ chồi',muted,17);
      if(t===4)graphic+=path('M218 120V218 H286',muted,1.5)+text(286,241,'Đã tách rời',muted,17);
      graphic+='</g>'+path('M54 271H326',edge,2)+path(`M54 271H${54+t*68}`,green,2.7)+
        series(5,j=>`<g data-mx-stage="${j}">`+disc(54+j*68,271,j===t?13:10,j===t?green:paper,j<=t?green:edge,1.6)+
          text(54+j*68,276,j+1,j===t?paper:muted,14)+disc(54+j*68,271,21,'transparent')+'</g>');
      return {art:svg(notes[t]+' Đang làm nổi bật '+desc.toLowerCase()+'.',294,graphic),caption:'Chọn số để xem từng giai đoạn. Thời lượng mỗi khung chỉ để minh họa.',
        facts:[['Khung hình',`${t+1} / 5`],['Số nhân',t<3?'1':'2'],['Khối rời nhau',t<4?'1':'2']],
        read:`<b>${notes[t]}</b> `+['Nhân có màng bao là dấu hiệu tổ chức tế bào nhân thực.','Vách ở phía ngoài cùng, giúp tế bào chịu lực.','Màng sinh chất ở phía trong vách, kiểm soát sự trao đổi chất qua màng.'][layer],
        steps:[
          'Theo đường viền qua nhiều khung. Phần lồi xuất hiện cục bộ rồi lớn dần thành chồi.',
          'So khung 3 với khung 4 để thấy sự khác nhau giữa một nhân và hai nhân. Vách ngăn ở cổ chồi xuất hiện trước lúc hai phần tách hẳn trên hình.',
          'So khung 4 với khung 5. Đếm nhân và đếm các khối đã tách rời là hai cách đếm khác nhau. Số nhân không cho biết số bộ nhiễm sắc thể trong mỗi nhân.',
          'Hình lược giản một kiểu sinh sản của nấm men. Kích thước và màu của vách, màng và bào quan chỉ mang tính minh họa.'
        ]};
    },
    quiz:[
      ()=>test('Khi một chồi vừa nhú, dấu hiệu nào xuất hiện sớm nhất trong chuỗi hình?', ['Hai khối rời nhau','Một chỗ lồi trên mẹ','Hai nhân đã tách'],1,'Khung 2 cho thấy chỗ lồi ở bên phải. Chồi còn nối với tế bào mẹ.',{t:1,layer:1}),
      ()=>test('Trong khung có hai nhân nhưng mẹ và chồi vẫn dính nhau, đếm theo số khối rời nhau được bao nhiêu?', ['Một khối','Hai khối','Ba khối'],0,'Ở khung 4 có vách ngăn tại cổ chồi, nhưng chỉ đến khung 5 mới thấy hai khối rời.',{t:3,layer:0}),
      ()=>test('Từ bên ngoài đi vào, cấu trúc nào giúp chịu lực và cấu trúc nào kiểm soát chất qua màng?', ['Nhân rồi vách','Màng rồi vách','Vách rồi màng'],2,'Đường viền dày bên ngoài là vách. Đường mảnh phía trong biểu diễn màng sinh chất.',{t:2,layer:2}),
      ()=>test('Khi mẹ và con vừa tách, nhìn thấy mỗi tế bào có một nhân. Biết được bội thể của chúng chưa?', ['Chắc chắn n','Chưa đủ dữ kiện','Chắc chắn 2n'],1,'Đơn bội và lưỡng bội nói về số bộ nhiễm sắc thể trong nhân. Cả hai dạng đều có thể chỉ mang một nhân.',{t:4,layer:0})
    ]
  });


  // Mô hình phân bổ thông lượng chuẩn hóa. Không suy ra nồng độ hay điện thế từ lưu lượng.
  const flux=({j,r})=>({pump:j,leak:j*r/100,active:j*(100-r)/100});
  add({
    subject:'T',id:'ho-hap',title:'H⁺ trở về chất nền bằng đường nào?',subtitle:'Tách dòng proton qua ATP synthase khỏi dòng rò. So sánh hai trường hợp tạo ít ATP dù dòng bơm H⁺ khác nhau.',
    href:'sinh-hoc-te-bao/chuong/vn05.html#vn05-muc-6',
    source:['Jastroch và cộng sự · Dòng rò proton','https://pmc.ncbi.nlm.nih.gov/articles/PMC3122475/'],
    presets:{label:'So sánh hai dòng qua enzyme',list:[['A · Bơm 100, rò 50%',{j:100,r:50}],['B · Bơm 50, rò 0%',{j:50,r:0}]]},
    controls:[range('j','Dòng H⁺ bơm ra',100,20,100,10,' đv'),range('r','Tỉ lệ rò',20,0,80,5,'%')],
    summary:'Tách hai dòng H⁺ và đọc giới hạn mô hình',
    render(s){
      const {pump,active,leak}=flux(s);
      function arrow(x,y,end,w,c){
        if(!w)return path(`M${x} ${y}V${end}`,muted,1.5,'none','stroke-dasharray="4 6"');
        const dir=end>y?1:-1,b=3+.14*w,u=end-11*dir;
        return path(`M${x} ${y}V${u}`,c,b)+
          path(`M${x-b*.6-3} ${u}L${x} ${end}L${x+b*.6+3} ${u}Z`,c,1,c)+
          trail(`M${x} ${y}V${u}`,paper,Math.min(b*.38,3));
      }
      const proton=(x,y,color)=>disc(x,y,6,paper,color,1.5)+path(`M${x-2.8} ${y}h5.6m-2.8 -2.8v5.6`,color,1.6);
      const lipid=x=>path(`M${x-2} 118l-2 6l2 6 M${x+2} 118v12 M${x-2} 145l-2 -6l2 -6 M${x+2} 145v-12`,green,1)+
        disc(x,114,4.5,paper,green,1.35)+disc(x,149,4.5,paper,green,1.35);
      const diagram=text(190,24,'Khoang gian màng',ink,18)+
        text(60,55,`↑ ${fmt(pump)}`,blue,19)+text(190,55,`↓ ${fmt(active)}`,green,19)+text(320,55,leak?`↓ ${fmt(leak)}`:'0',amber,19)+
        box(8,109,364,45,mint,4)+series(26,i=>lipid(15+i*14))+
        path('M27 115Q21 89 48 92Q64 77 79 95Q100 95 94 117L91 151Q98 171 73 170Q54 185 42 175Q22 175 27 151Z',blue,2,water)+
        path('M42 106Q36 128 44 159M78 105Q85 128 76 155',blue,2,'none','opacity=".55"')+
        box(159,97,60,69,mint,14,green,2.2)+
        path('M170 108V154M180 108V154M200 108V154M210 108V154',green,1.4,'none','opacity=".6"')+
        // The proton path turns toward the matrix at F₀. F₁ faces the matrix.
        box(187,166,12,27,mint,4,green,2)+
        disc(176,195,14,mint,green,1.8)+disc(211,195,14,mint,green,1.8)+
        disc(193.5,194,16,'var(--wash)',green,1.8)+
        path('M181 191q10 -16 24 -1l-1 -6m1 6h-7M206 198q-11 15 -24 0l1 6m-1 -6h7',green,1.6)+
        arrow(60,201,68,pump,blue)+
        path('M190 70V135Q190 151 171 151H149Q139 151 139 162V180',green,3+.14*active)+
        trail('M190 70V135Q190 151 171 151H149Q139 151 139 162V180',paper,Math.min((3+.14*active)*.38,3))+
        path(`M${134-.084*active} 180H${144+.084*active}L139 192Z`,green,1,green)+
        arrow(320,70,196,leak,amber)+
        proton(60,198,blue)+proton(190,74,green)+(leak?proton(320,74,amber):path('M314 125l12 12m-12 0l12 -12',amber,3))+
        text(60,235,'Bơm H⁺',blue,17)+text(192,235,'ATP synthase',green,17)+text(320,235,'Rò H⁺',amber,17)+
        text(60,257,'Chuỗi hô hấp',muted,15)+text(192,257,'ADP + Pᵢ → ATP',green,15)+text(320,257,leak?'Tỏa nhiệt':'Không rò',muted,15)+
        text(190,290,'Chất nền ty thể',ink,18);
      const flow=`<div aria-hidden="true" class="mx-balance"><span style="background:${green};width:${100-s.r}%"></span><span style="background:${amber};width:${s.r}%"></span></div>
        <div class="mx-split"><span style="color:${green}">Qua enzyme · ${100-s.r}%</span><span style="color:${amber}">Rò · ${s.r}%</span></div>`;
      return {art:svg(`Bơm ra ${pump}, trở về qua ATP synthase ${fmt(active)}, rò ${fmt(leak)} đơn vị dòng proton.`,302,diagram),flow,
        caption:'Màng trong ty thể phân cách hai khoang. Mũi tên càng dày thì dòng H⁺ càng lớn. Số trên hình tính theo đơn vị quy ước.',
        facts:[['Qua ATP synthase',fmt(active)+' đv'],['Đi đường rò',fmt(leak)+' đv'],['Qua enzyme / tổng',pct(100-s.r)]],
        read:`Cứ ${fmt(pump)} đơn vị H⁺ được bơm ra, <b>${fmt(active)} đơn vị trở về qua ATP synthase</b>. `+
          (leak?`Phần còn lại đi đường rò, làm tiêu tán năng lượng của gradient dưới dạng nhiệt.`:'Toàn bộ dòng về đi qua ATP synthase trong trường hợp lý tưởng này.')+
          ' Số trên hình đo dòng proton, không phải số phân tử ATP.',
        steps:[
          'Năng lượng từ dòng electron đi tới O₂ giúp bơm H⁺ từ chất nền qua màng trong vào khoang gian màng. Các mũi tên trên hình chỉ mô tả H⁺.',
          `Giả sử ổn định, H⁺ chỉ trở về theo hai đường. Dòng rò = ${pump} × ${s.r}% = ${fmt(leak)}. Dòng qua ATP synthase = ${pump} − ${fmt(leak)} = ${fmt(active)}.`,
          'Nếu số H⁺ cần cho mỗi ATP giữ nguyên, tốc độ tạo ATP nhờ phosphoryl hóa oxy hóa tỉ lệ với dòng qua ATP synthase. Không tính ATP tạo trực tiếp ở các phản ứng khác.',
          'Hai thanh trượt biểu diễn các giả định để so sánh. Trong tế bào thật, dòng bơm và dòng rò phụ thuộc cả gradient điện hóa. Hai số này chưa đủ để tính điện thế màng hoặc tốc độ tiêu thụ O₂.'
        ]};
    },
    quiz:[
      s=>{const r=s.r<=60?s.r+20:s.r-20;return compare(`Giữ dòng bơm ở ${s.j} đơn vị và đổi phần rò từ ${s.r}% sang ${r}%. Dòng qua ATP synthase sẽ thế nào?`,flux(s).active,flux({...s,r}).active,'đơn vị','Ở cùng dòng bơm, mỗi đơn vị rò thêm làm giảm một đơn vị đi qua enzyme.',{r})},
      s=>{const j=s.j<=80?s.j+20:s.j-20;return compare(`Chuyển dòng bơm từ ${s.j} sang ${j} đơn vị, giữ tỉ lệ rò. Tỉ lệ H⁺ trở về qua ATP synthase thay đổi thế nào?`,100-s.r,100-s.r,'%','Tỉ lệ qua enzyme bằng 100% trừ tỉ lệ rò. Lượng tuyệt đối qua enzyme vẫn đổi.',{j})},
      ()=>test('Dòng bơm là 80 đơn vị, có 25% đi đường rò. Bao nhiêu đơn vị qua ATP synthase?', ['20','60','80'],1,'20 đơn vị đi đường rò và 80 − 20 = 60 đơn vị qua ATP synthase.',{j:80,r:25}),
      ()=>test('Mô hình A bơm 100 đơn vị, rò 50%. Mô hình B bơm 50 đơn vị, không rò. Nếu chi phí H⁺ cho mỗi ATP bằng nhau, bên nào tổng hợp ATP qua enzyme nhanh hơn?', ['A','B','Bằng nhau'],2,'Cả hai đều có 50 đơn vị qua ATP synthase. Hình hiện mô hình A. Cùng một mức sản xuất ATP có thể đi kèm những dòng bơm khác nhau.',{j:100,r:50})
    ]
  });


  // Phép lai phân tích ba điểm với N = 1 000 cá thể, nhập r theo đơn vị phần trăm.
  function linkage({ab,bc,d}){
    const left=ab*10-d,right=bc*10-d,parent=1000-left-right-d;
    return {left,right,parent,ac:(left+right)/10,total:ab+bc};
  }
  add({
    subject:'D',id:'ban-do-gen',title:'Khoảng nào bị bỏ sót trên bản đồ gen?',subtitle:'Đọc 1 000 con lai theo ba dấu chuẩn A, B, C. Che điểm giữa để xem vì sao hai đầu có thể đánh lừa ta.',
    href:'sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-10.html#shpt-ch-10-muc-3',
    source:['TRU · Bản đồ di truyền ba điểm','https://opengenetics.pressbooks.tru.ca/chapter/summary-11/'],
    presets:{label:'Giữ nguyên A–B và B–C',list:[['Không có lớp kép',{d:0}],['Có 20 con kép',{d:20}]]},
    controls:[range('ab','Tái tổ hợp A–B',10,5,20,1,'%'),range('bc','Tái tổ hợp B–C',15,5,20,1,'%'),range('d','Số con tái tổ hợp kép',20,0,40,1,' con'),buttons('hide','Điểm quan sát',0,['A, B và C','Chỉ A và C'])],
    summary:'Đếm các lớp rồi cộng khoảng',
    render(s){
      const {ab,bc,d,hide}=s,{left,right,parent,ac,total}=linkage(s);
      const middle=30+320*ab/total;
      const rows=[
        ['Bố mẹ','ABC / abc',parent,muted],
        ['Đơn A–B','Abc / aBC',left,green],
        ['Đơn B–C','ABc / abC',right,blue],
        ['Kép','AbC / aBc',d,purple]
      ];
      const marker=(x,name,c)=>disc(x,55,13,paper,c,2.4)+text(x,61,name,c,17);
      const interval=(x1,x2,key,c)=>path(`M${x1} 55H${x2}`,c,6)+
        text((x1+x2)/2,27,key,c,16);
      const row=(items,y,shade=false)=>{
        const [group,alleles,count,col]=items;
        return (shade?box(8,y-22,364,41,'var(--wash)',7):'')+
          text(16,y+3,group,ink,16,'start')+
          text(185,y+3,alleles,col,18)+
          text(364,y+3,fmt(count,0),ink,18,'end')+
          box(16,y+12,348,4,edge,2)+box(16,y+12,348*count/1000,4,col,2);
      };
      const map=hide?interval(30,350,`Tái tổ hợp A–C · ${pct(ac)}`,green):
        interval(30,middle,ab+' cM',green)+interval(middle,350,bc+' cM',blue)+marker(middle,'B',purple);
      const graphic=map+marker(30,'A',green)+marker(350,'C',blue)+
        text(16,101,hide?'Nhìn A–C':'Lớp gốc',muted,15,'start')+text(185,101,hide?'Hai đầu':'Giao tử',muted,15)+text(364,101,'Số con',muted,15,'end')+
        (hide?
          row(['Giống bố mẹ','AC / ac',parent+d,purple],134,true)+
          text(18,178,`${parent} bố mẹ + ${d} kép`,purple,16,'start')+
          row(['Tái tổ hợp','Ac / aC',left+right,green],220)+
          text(18,264,`${left} đơn A–B + ${right} đơn B–C`,green,16,'start'):
          series(4,i=>row(rows[i],133+i*45,i===3)))+
        path('M16 296H364',edge,1.3)+text(16,324,hide?'Hai đầu cho tổ hợp mới':'Tổng hai khoảng',ink,16,'start')+
        text(364,324,hide?`${left+right} / 1 000`:`${ab} + ${bc} = ${total} cM`,green,17,'end');
      const alt=hide?`Chỉ thấy hai đầu. ${parent+d} con giống bố mẹ, ${left+right} con tái tổ hợp.`:
        `Pha ABC trên abc. ${parent} con thuộc lớp bố mẹ, ${left} đơn A–B, ${right} đơn B–C, ${d} kép.`;
      return {art:svg(alt,339,graphic),
        caption:hide?'Che B, bốn hàng gộp thành hai nhóm. Các con tái tổ hợp kép được đếm cùng nhóm giống bố mẹ.':'Mỗi hàng gộp hai lớp giao tử đối ứng. Vạch màu cho biết tỉ lệ trên 1 000 con.',
        facts:[['Tổng hai khoảng',total+' cM'],['Tái tổ hợp A–C',pct(ac)],['Kép / tổng',pct(d/10)]],
        read:`Pha bố mẹ là <b>ABC / abc</b>. `+
          (hide?'Khi chỉ nhìn A và C, cả ABC và AbC đều cho AC. Cặp abc và aBc cũng giống hệt nhau ở hai đầu.':'Trong lớp kép AbC và aBc, alen giữa đã đổi so với tổ hợp bố mẹ trong khi hai đầu vẫn đi cùng nhau.')+
          (d?` Bỏ qua ${d} con tái tổ hợp kép làm tần số tính qua hai đầu thấp hơn tổng hai tần số từng khoảng ${fmt(d/5)} điểm phần trăm.`:' Khi không có lớp kép, hai cách tính trùng nhau trong mô hình này.'),
        steps:[
          'Phép lai phân tích giả định ABC/abc × abc/abc, các lớp có sức sống như nhau. Xét các khoảng đủ ngắn để bỏ qua nhiều trao đổi trong cùng một khoảng. Khi đó 1% tái tổ hợp trong một khoảng xấp xỉ 1 cM.',
          `Mỗi con tái tổ hợp kép được tính vào cả hai khoảng. Lớp đơn A–B có ${ab} × 10 − ${d} = ${left} con. Lớp đơn B–C có ${bc} × 10 − ${d} = ${right} con.`,
          `Nhìn riêng A và C, chỉ hai lớp đơn cho tổ hợp mới. rAC = (${left} + ${right}) / 1 000 = ${pct(ac)}.`,
          `Bản đồ cộng hai khoảng dài xấp xỉ ${ab} + ${bc} = ${total} cM. Khi đếm trực tiếp, lấy (${left} + ${right} + 2 × ${d}) / 1 000 × 100 = ${total}.`,
          'Thanh trượt số con kép giữ nguyên tổng từng khoảng và thay đổi các lớp đơn tương ứng. Đây là bảng giả định để luyện cách đếm, không áp đặt hai khoảng độc lập.'
        ]};
    },
    quiz:[
      s=>{const d=s.d<=30?s.d+10:s.d-10;return compare(`Giữ nguyên tần số từng khoảng, đổi số con kép từ ${s.d} sang ${d}. Tỉ lệ tái tổ hợp A–C sẽ thế nào?`,linkage(s).ac,linkage({...s,d}).ac,'%','Mỗi con kép thay thế một lượt ở từng lớp đơn. Hai đầu của nó vẫn mang tổ hợp bố mẹ.',{d,hide:1})},
      ()=>test('Với pha ABC / abc, tổ hợp nào trông giống lớp bố mẹ nếu che B nhưng thực ra tái tổ hợp ở cả hai khoảng?', ['AbC','Abc','ABc'],0,'AbC giữ A và C, chỉ đổi alen giữa. Che B sẽ không phân biệt được AbC với ABC.',{ab:10,bc:15,d:20,hide:1}),
      ()=>test('Có 80 con đơn A–B, 130 con đơn B–C và 20 con kép trên 1 000 con. Khoảng cách cộng A–B–C là bao nhiêu?', ['21 cM','23 cM','25 cM'],2,'Tính (80 + 130 + 2 × 20) / 1 000 × 100 = 25 cM. Đếm 20 con kép một lần chỉ cho 23, sai vì mỗi con kép góp vào hai khoảng.',{ab:10,bc:15,d:20,hide:0}),
      ()=>test('Hai khoảng có tần số tái tổ hợp 10% và 15%. Nếu độc lập, kỳ vọng bao nhiêu con tái tổ hợp kép trong 1 000 con?', ['25 con','15 con','150 con'],1,'Nhân hai xác suất rồi nhân cỡ mẫu. 0,10 × 0,15 × 1 000 = 15 con. Đây là số kỳ vọng, số quan sát trong bảng có thể khác.',{ab:10,bc:15,d:15,hide:0})
    ]
  });
  window.StudioLabs=[...(window.StudioLabs||[]),...models];
})();
