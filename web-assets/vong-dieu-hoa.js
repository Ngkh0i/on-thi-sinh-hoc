/* Animated textbook plates. The host supplies the step and local time.
   Draw calls are independent so that seeking and reduced motion work at any time. */
(()=>{
'use strict';
const bg='#fff9ef',ink='#362a24',teal='#125e56',amber='#9a580e',rust='#9a4028',blue='#365879',fade='#816d58';
const round=n=>Math.round(n*100)/100;
const loop=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const ease=(t,a=.06,b=.78)=>{let x=Math.max(0,Math.min(1,(t-a)/(b-a)));return x*x*(3-2*x)};
const tx=(x,y,label,c=ink,size=17,weight=600,align='middle')=>`<text x="${x}" y="${y}" text-anchor="${align}" font-size="${size}" font-weight="${weight}" fill="${c}">${label}</text>`;
const path=(d,stroke=ink,w=1,fill='none',attrs='')=>`<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="${fill}" ${attrs}/>`;
const el=(x,y,a,b,fill,stroke='none',w=1)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
const dot=(x,y,r,...args)=>el(x,y,r,r,...args);
const g=(key,body)=>`<g data-dh="${key}">${body}</g>`;
const at=(x,y,body)=>`<g transform="translate(${x} ${y})">${body}</g>`;
const rule=y=>path('M20 '+y+'h420','#d7c6b0',1);
let serial=0;
function plate(title,build){
 const key='dh-'+(++serial)+'-';
 const paint=k=>'url(#'+key+k+')';
 const defs=[['gold','#fff0b1','#e1a13f'],['leaf','#d2f2df','#75bba5'],['rose','#ffdfbd','#e6936c'],['sky','#dfedff','#91b1c7'],['cell','#fffef6','#cfe9d8']].map(([k,a,b])=>
  `<radialGradient id="${key+k}" cx=".34" cy=".26" r=".83"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`).join('');
 const {body,update}=build(paint);
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title}" viewBox="0 0 460 365" stroke-linejoin="round" stroke-linecap="round" font-family="Segoe UI,Arial,sans-serif"><title>${title}</title><defs>${defs}</defs><rect width="460" height="365" fill="${bg}"/>${body}</svg>`;
 let previous,map;
 return {svg,draw(root,i,t){
  if(previous!==root.firstElementChild){
    previous=root.firstElementChild;
    map=Object.fromEntries([...root.querySelectorAll('[data-dh]')].map(e=>[e.dataset.dh,e]));
  }
  const set=(name,x=0,y=0,o=1,rotation=0,scale=1)=>{
   let e=map[name];e.setAttribute('transform',`translate(${round(x)} ${round(y)}) rotate(${round(rotation)}) scale(${round(scale)})`);
   e.setAttribute('opacity',round(o));e.style.display=o<.005?'none':'';
  };
  const label=(name,s)=>{const e=map[name].firstElementChild;if(e.textContent!==s)e.textContent=s};
  update(i,t,set,label,map);
 }};
}

function operons(){
 return plate('Phiên mã lac và trp khi thay đổi tín hiệu',paint=>{
  const dna=loop(29,j=>{const x=20+14.5*j;
   return path(`M${x} 191l5 11`,'#c2a587',2)})+
   path('M18 190H442M18 203H442','#9a7c60',2.8);
  const region=(x,w,title,c,fill)=>at(x,196,
   path(`M${-w/2} -10h${w}v20h-${w}Z`,c,1.5,fill)+'<g paint-order="stroke" stroke="#fff9ef" stroke-width="4">'+tx(0,32,title,c,15)+'</g>');
  const factor=(name,c,fill)=>path('M-35 -5Q-39 -22 -20 -24Q-4 -30 4 -19C23 -29 41 -16 35 -1Q39 14 20 20L12 10H-10L-20 20Q-42 15 -35 -5Z',c,1.9,fill)+tx(0,2,name,c,16,700);
  const body=g('name',tx(22,32,'',rust,22,700,'start'))+g('level',tx(438,31,'',teal,18,700,'end'))+rule(46)+
   g('input',tx(230,72,''))+dna+
   g('rna',path('M0 0',teal,3.8))+g('site',region(70,63,'Vị trí CAP',teal,'#baddcb'))+
   region(162,74,'Promoter',blue,'#c5dbec')+region(252,68,'Operator',rust,'#f9c7a8')+
   path('M302 186H417L430 196L417 206H302Z',amber,1.7,'#f6d68b')+
   '<g paint-order="stroke" stroke="#fff9ef" stroke-width="4">'+g('genes',tx(364,228,'',amber,15))+'</g>'+
   g('cap',factor('CAP',teal,paint('leaf'))+
    g('camp',dot(22,-19,8,paint('gold'),amber,1.2)+tx(-4,-37,'cAMP',amber,15)))+
   g('lac',factor('LacI',rust,paint('rose')))+
   g('trp',factor('TrpR',rust,paint('rose')))+
   g('signal',dot(0,0,9,paint('gold'),amber,1.5)+g('small',tx(15,5,'',amber,15,650,'start')))+
   
   g('pol',path('M-39 -4Q-49 -18 -24 -24Q-5 -43 15 -26Q36 -28 41 -6Q52 19 30 25L17 16L-5 20Q-35 34 -39 -4Z',blue,2,paint('sky'))+tx(0,3,'RNA pol.',blue,15,700))+
   g('rnaName',tx(0,0,'RNA',teal,15,650,'end'))+
   rule(294)+g('note',tx(230,321,'',rust,18,700))+g('reason',tx(230,347,'',ink,16,500));
  const copy=[
   ['Không có lactose   ·   Glucose cao','LacI đang chắn operator','RNA polymerase khó khởi đầu phiên mã.'],
   ['Không có lactose   ·   Glucose thấp','CAP–cAMP hỗ trợ nhưng LacI vẫn bám','Chỉ có tín hiệu hoạt hóa thì chưa đủ.'],
   ['Có lactose   ·   Glucose cao','Allolactose làm LacI giảm bám','Thiếu hỗ trợ từ CAP–cAMP nên chỉ chép ít.'],
   ['Có lactose   ·   Glucose thấp','Gỡ ức chế và tăng hoạt hóa','Hai điều kiện cùng thuận lợi cho phiên mã.'],
   ['Tryptophan khan hiếm','TrpR khó bám operator','Các gene tổng hợp tryptophan được phiên mã.'],
   ['Tryptophan dồi dào','Tryptophan giúp TrpR bám operator','Phiên mã các gene tổng hợp giảm xuống.']
  ];
  return {body,update(i,t,set,label,map){
   const trp=i>=4,active=i===1||i===3,unlocked=i===2||i===3,high=i===3||i===4,show=unlocked||i===4;
   const attach=ease(t,.04,.34), gl=active?ease(t,.12,.5):0;
   const open=i===2?ease(t,.25,.57):i===3||i===4?1:i===5?1-ease(t,.22,.62):0;
   label('name',trp?'Operon trp':'Operon lac');
   label('level',show?(high?'Phiên mã mạnh':'Phiên mã yếu'):'Bị ức chế');
   label('input',copy[i][0]);label('note',copy[i][1]);label('reason',copy[i][2]);
   label('genes',trp?'Gene tổng hợp':'lacZ, Y, A');
   set('site',0,0,+!trp);
   set('cap',70,114+55*gl,+!trp,-7*(1-gl));
   set('camp',0,-10*(1-attach),active?gl:0);
   set('lac',252,169-58*open,+!trp,open*6);
   set('trp',252,169-58*open,+trp,open*6);
   const bind=i===3?1:attach;
   set('signal',277+49*(1-bind),158-58*open-16*(1-bind),unlocked||i===5?bind:0);
   label('small',trp?'Trp':'Allolactose');
   const move=show?ease(t,i===2?.55:.35,.95):0;
   const x=162+move*221,length=198*move;
   set('pol',x,166,1);
   const delta=length/10;
   map.rna.firstElementChild.setAttribute('d',`M${x-17} 170 C${x-28} 215 ${x+25} 249 ${x} 262`+
    loop(10,j=>`q${-delta/2} ${(j%2?1:-1)*9*move} ${-delta} 0`));
   set('rna',0,0,ease(move,0,.1));
   set('rnaName',x-length-6,267,ease(move,.05,.18));
  }};
 });
}

function messenger(){
 return plate('Truyền và tắt tín hiệu qua Gs, cAMP và PKA',paint=>{
  const lipid=x=>at(x,99,path('M-3 -16V-4L-5 -1M3 -16V-1M-3 16V3M3 16V6L5 2','#b88951',1.8)+
   dot(0,-20,5.8,paint('gold'),'#9e7645')+dot(0,20,5.8,paint('gold'),'#9e7645'));
  const helix=(x,y,a,fill,stroke)=>`<g transform="translate(${x} ${y}) rotate(${a})">`+path('M-6 -28Q0 -42 6 -28V28Q0 42 -6 28Z',stroke,1.2,fill)+
   loop(5,i=>path(`M-6 ${-22+i*10}l12 6`,'#FFFFFF',1.25,'none','opacity=".53"'))+'</g>';
  const shape=(x,y,r,c,fill,lab)=>at(x,y,path(`M${-r} -5Q-${r} -25 -8 -22Q7 -31 ${r} -14Q${r+8} 6 ${r-5} 20Q4 31 -8 19Q-${r} 25 -${r} -5Z`,c,1.7,fill)+tx(0,4,lab,c,16,700));
  const body=tx(17,24,'Ngoại bào',fade,14,600,'start')+tx(448,146,'Bào tương',fade,14,600,'end')+
   tx(346,28,'Adenylyl cyclase',teal,17)+path('M346 38V66',teal,1.4)+
   tx(220,62,'GPCR',blue,18,700)+path('M186 63H105L98 73',blue,1.3)+
   path('M0 99H460','#f6dfba',37)+loop(34,i=>lipid(4+i*13.7))+
   at(70,99,loop(7,j=>helix((j-3)*9,j%2?-2:0,j%2?10:-10,paint('sky'),blue)))+
   g('receptor',path('M42 122Q42 138 56 134Q67 129 77 140Q99 150 107 127',blue,4))+
   g('lig',path('M-16 -6Q-9 -20 2 -10C16 -17 25 8 7 13Q-9 18 -16 -6Z',rust,1.7,paint('rose'))+tx(26,5,'Ligand',rust,16,650,'start'))+
   at(317,99,loop(6,i=>helix((i-2.5)*10,0,i%2?6:-6,paint('leaf'),teal)))+
   shape(317,144,38,teal,paint('leaf'),'AC')+
   g('boost',path('M282 131Q243 125 270 167M351 131Q386 139 364 165',amber,3))+
   shape(51,163,25,blue,paint('sky'),'βγ')+
   g('gs',shape(0,0,32,rust,paint('rose'),'Gαs')+
    g('gtp',path('M-20 -13H22Q35 0 22 12H-20Q-34 0 -20 -13',amber,1.4,paint('gold'))+g('token',tx(1,5,'GDP',ink,15))))+
   g('flux',path('M335 177 Q333 210 300 237',teal,2.6,'none','stroke-dasharray="4 6"')+
    path('M302 222L299 237L314 236',teal,2.6))+
   g('source',dot(0,0,10,paint('gold'),amber,1.3)+tx(20,5,'ATP',amber,16,700,'start'))+
   g('cyclic',tx(244,266,'cAMP',teal,17,700))+
   g('pde',tx(347,268,'PDE',rust,16,700)+path('M319 246H375M365 237L375 246L365 255',rust,2)+tx(412,252,'AMP',rust,16,700))+
   loop(5,i=>g('m'+i,dot(0,0,7.3,paint('leaf'),teal,1.6)+dot(-2,-2,2.2,'#fffdfa')))+
   g('cat',shape(68,251,33,blue,paint('sky'),'PKA'))+g('reg',shape(110,251,19,teal,paint('leaf'),'R'))+
   g('status',tx(84,299,'',blue,15,650))+
   rule(313)+g('foot',tx(230,345,'',teal,18,700));
  const line=['Ligand gắn thụ thể ở phía ngoài màng','Gαs nhả GDP rồi nhận GTP','Gαs–GTP hoạt hóa adenylyl cyclase','AC chuyển ATP thành cAMP','cAMP gắn tiểu đơn vị điều hòa R','Gαs thủy phân GTP và trở về βγ','PDE phân hủy cAMP thành AMP'];
  return {body,update(i,t,set,label){
   const u=ease(t),activate=i===0?u:i<5?1:i===5?1-u:0;
   const move=i===2?u:i>2&&i<5?1:i===5?1-ease(t,.3,.92):0;
   const token=i===1||i===5;
   const bound=i===1?t>.4:i>=2&&i<=4||i===5&&t<.4;
   const busy=i===2?ease(t,.65,.85):i===3||i===4?1:i===5?1-ease(t,.04,.35):0;
   const light=i===4?ease(t,.4,.9):i===5?1:i===6?1-ease(t,.35,.92):0;
   set('lig',70+55*(1-activate),16+36*activate);
   set('receptor',0,activate*5);
   set('gs',106+148*move,166-9*move);
   const dz=token?(t<.4?ease(t,.02,.39):1-ease(t,.4,.75)):0;
   set('gtp',25+48*dz,22+5*dz,1-dz);
   label('token',bound?'GTP':'GDP');
   
   set('boost',0,0,busy);
   set('source',381-57*(i===3?u:0),193-22*(i===3?u:0),i===3?1-ease(t,.32,.7):i===2?1:0);
   set('flux',0,0,i===3?1:0);
   const reduce=i===6?ease(t,.02,.9):0;
   set('pde',0,0,i===6?1:0);
   set('cyclic',0,0,i===3?ease(t,.35,.67):i===4||i===5?1:1*(i===6)*(1-reduce));
   for(let j=0;j<5;j++){
    const k=ease(t,.34+j*.047,.7+j*.07), a=i===3?k:i>3?1:0;
    const b=i===4?ease(t,.02+.05*j,.58+.05*j):i>4?1:0;
    const x=313-(32+23*j)*a-b*(52+7*j);
    const y=176+(48+(j%2)*15)*a+b*(j%2?18:3);
    const h=i===6?ease(t,.01+j*.05,.65+j*.07):0;
    set('m'+j,x+(314-x)*h,y+(246-y)*h,a*(1-h));
   }
   set('cat',-16*light,-6*light);
   set('reg',12*light,0);
   label('status',light>.5?'PKA hoạt hóa':'PKA chưa bật');
   label('foot',line[i]);
  }};
 });
}

function cellCycle(){
 return plate('Chu kỳ tế bào lưỡng bội với hai nhiễm sắc thể minh họa',paint=>{
  const pt=(a,r)=>[round(r*Math.cos(a*Math.PI/180)),round(r*Math.sin(a*Math.PI/180))];
  const xy=(a,r)=>pt(a,r).join(' ');
  const ring=[[-90,40,'G₁',teal,'#b7ddc9'],[40,145,'S',amber,'#f5d599'],[145,215,'G₂',blue,'#c1d9e9'],[215,270,'M',rust,'#f1b397']];
  const chrom=(name,c)=>g(name,'<g transform="scale('+(name.endsWith('2')?-1:1)+' 1)">'+path('M-3 -13Q6 0 -3 13',c,7)+
   path('M-4 -13Q5 0 -4 13','#fff9ef80',1.6)+dot(1,0,2.5,'#fff4d9')+'</g>');
  const body=at(230,149,
   dot(0,0,130,'none','#dccab3',1)+
   ring.map(([a,b,s,c,f],j)=>{
    const arc=`M${xy(a+1,107)}A107 107 0 0 1 ${xy(b-1,107)}`;
    const [x,y]=pt((a+b)/2,107);
    return path(arc,f,37,'none','stroke-linecap="butt"')+
     g('on'+j,path(arc,c,37,'none','stroke-linecap="butt"'))+
     g('phase'+j,tx(x,y+7,s,c,22,700));
   }).join('')+
   g('pointer',dot(0,0,9,'#fffaf0',ink,2)+dot(0,0,4,amber))+
   g('body',dot(0,0,77,paint('cell'),teal,1.8)+dot(0,0,70,'none','#71a690',.8)+
    g('nucleus',el(0,0,45,51,paint('sky'),blue,1.2)))+
   g('twins',[-1,1].map(side=>at(side*40,0,dot(0,0,36,paint('cell'),teal,1.8)+el(0,0,21,33,'#e9f2f7',blue))).join(''))+
   g('spindle',[-1,1].map(side=>at(side*59,0,dot(0,0,5,paint('gold'),amber,1.5)+loop(6,k=>path(`M0 0L${xy(60*k,10)}`,amber,1.4)))).join('')+
    loop(4,j=>g('fiber'+j,path('M0 0',amber,1.8))))+
   chrom('a1',rust)+chrom('a2',rust)+chrom('b1',blue)+chrom('b2',blue)+
   g('stop',dot(0,0,11,rust,'#fff9ef',2)+path('M-5 0H5','#fff9ef',3.5)))+
   g('what',tx(230,309,'',ink,20,700))+
   g('why',tx(230,340,'',teal,17,600));
  const facts=[
   ['G₁   ·   2n, 2C','Cyclin–Cdk thúc đẩy chuyển pha'],
   ['Kiểm soát G₁ / S   ·   2n, 2C','DNA hỏng → p53 → p21 kìm cyclin–Cdk'],
   ['Pha S   ·   2n, từ 2C đến 4C','Mỗi NST có thêm một chromatid chị em'],
   ['G₂   ·   2n, 4C','Kiểm tra sao chép trước khi vào M'],
   ['Kỳ giữa   ·   2n, 4C','Thoi chưa gắn đủ → hoãn kỳ sau'],
   ['Kỳ sau   ·   mỗi cực nhận 2n, 2C','Separase cho phép tách các chromatid'],
   ['Hai tế bào con   ·   mỗi tế bào 2n, 2C','Một lần sao chép rồi một lần phân chia']
  ];
  return {body,update(i,t,set,label,map){
   let u=ease(t),ang=[-90,9,40,145,215,239,261,270];
   let theta=ang[i]+u*(ang[i+1]-ang[i]);
   set('pointer',...pt(theta,130));
   const idx=[0,0,1,2,3,3,0][i];
   for(let j=0;j<4;j++){
    set('on'+j,0,0,+(idx===j));
    map['phase'+j].firstElementChild.setAttribute('fill',j===idx?'#fffaf4':ring[j][3]);
   }
   const grow=i===2?u:i>2?1:0, M=i===4?u:i>4?1:0;
   const split=i===5?ease(t,.32,.92):i===6?1:0;
   const pair=i===6?u:0;
   set('body',0,0,1-pair);set('nucleus',0,0,1-M);
   set('twins',0,0,pair);
   set('spindle',0,0,M*(1-pair));
   const blocked=i===1||i===4;
   set('stop',...pt(i===1?40:239,84),blocked?u:0);
   for(let j=0;j<4;j++){
    const side=j%2?1:-1, x=-5*(1-grow)+side*(4+35*split),y=j<2?-18:18;
    set(['a1','a2','b1','b2'][j],x,y,j%2?grow:1,0,1-.19*pair);
    const ready=j!==3||i===5||i===6;
    map['fiber'+j].firstElementChild.setAttribute('d',`M${side*59} 0 Q${side*42} ${y} ${ready?x:side*24} ${y}`);
   }
   label('what',facts[i][0]);label('why',facts[i][1]);
  }};
 });
}

const db=window.NhoVong ||= {};
Object.assign(db,{
 'lac-trp':{
  code:'shpt-ch-03',part:3,title:'Điều hòa lac và trp',
  lead:'Theo dõi hai vị trí trên DNA. Ai đang chắn operator và ai giúp RNA polymerase khởi đầu?',
  steps:[
   ['LacI giữ cửa','Khi thiếu chất cảm ứng, LacI bám operator và cản trở phiên mã các gene sử dụng lactose.'],
   ['Có trợ lực, còn vật cản','Khi glucose thấp, cAMP thường tăng và kết hợp với CAP, nhưng LacI vẫn có thể chặn phiên mã.'],
   ['Gỡ ức chế','Allolactose từ lactose làm LacI giảm bám, còn glucose cao khiến CAP–cAMP ít hoạt hóa. Có ít lượt khởi đầu hơn, chiều dài RNA không đổi.'],
   ['Hai điều kiện gặp nhau','Có chất cảm ứng và glucose thấp giúp RNA polymerase khởi đầu phiên mã mạnh trong mô hình này.'],
   ['Đổi sang hệ trp','Khi thiếu tryptophan, TrpR khó bám operator nên tế bào có thể phiên mã các gene tổng hợp tryptophan.'],
   ['Sản phẩm trở về','Tryptophan đóng vai trò đồng ức chế, giúp TrpR bám operator và giảm phiên mã.']
  ],
  question:'Cả hai hệ đều có phân tử nhỏ gắn vào protein ức chế. Vì sao hiệu ứng lại ngược nhau?',
  answer:'Allolactose làm LacI giảm khả năng bám DNA. Tryptophan lại giúp TrpR bám DNA. Hệ lac còn có ngõ hoạt hóa CAP–cAMP.',
  make:operons
 },
 camp:{
  code:'vn09',part:7,title:'Bật và tắt tín hiệu cAMP',
  lead:'Ligand ở bên ngoài màng. Tín hiệu truyền vào tế bào theo nhánh Gs của thụ thể GPCR.',
  steps:[
   ['Thụ thể nhận tin','Ligand gắn GPCR làm thay đổi cấu dạng thụ thể ở mặt trong màng.'],
   ['Đổi nucleotide','GPCR hoạt hóa giúp Gαs nhả GDP rồi nhận GTP từ bào tương.'],
   ['Gαs tìm đích','Gαs mang GTP tách khỏi cặp βγ trong mô hình này và kích thích adenylyl cyclase (AC).'],
   ['Tạo chất truyền tin thứ hai','Mỗi lượt, AC chuyển một ATP thành một cAMP. Nhiều lượt liên tiếp giúp khuếch đại tín hiệu.'],
   ['Kích hoạt PKA','cAMP gắn tiểu đơn vị điều hòa của PKA, giải phóng hoạt tính kinase của tiểu đơn vị xúc tác.'],
   ['Ngừng kích thích AC','Sau khi ligand rời đi, Gαs thủy phân GTP thành GDP và tái hợp với βγ, trong khi còn cAMP trong bào tương.'],
   ['Dọn tín hiệu còn lại','Phosphodiesterase (PDE) phân hủy cAMP thành AMP làm giảm hoạt hóa PKA.']
  ],
  question:'Gαs đã trở về trạng thái gắn GDP. PKA có tắt ngay tại thời điểm đó không?',
  answer:'Chưa chắc. Kích thích tạo cAMP đã giảm, nhưng cAMP sẵn có vẫn có thể hoạt hóa PKA cho đến khi nồng độ giảm đủ thấp.',
  make:messenger
 },
 'chu-ky':{
  code:'vn08',part:3,title:'Chu kỳ tế bào và điểm kiểm soát',
  lead:'Theo dõi một tế bào lưỡng bội. Hai màu minh họa một cặp NST tương đồng. Độ dài các cung chỉ thứ tự pha.',
  steps:[
   ['G₁ chuẩn bị sao chép','Cyclin phù hợp kết hợp với Cdk và giúp điều khiển hoạt tính kinase để tế bào có thể đi tiếp.'],
   ['Có tín hiệu dừng','Tổn thương DNA có thể làm p53 tăng biểu hiện p21, từ đó kìm hoạt tính cyclin–Cdk và trì hoãn pha S.'],
   ['Pha S nhân đôi DNA','Giả sử điều kiện đã cho phép đi tiếp, lượng DNA tăng từ 2C lên 4C trong khi bộ NST vẫn là 2n.'],
   ['Trước khi vào M','Điểm kiểm soát G₂/M có thể trì hoãn phân bào nếu DNA chưa được sao chép xong hoặc còn tổn thương.'],
   ['Điểm kiểm soát thoi','Một kinetochore chưa gắn thoi có thể giữ các chromatid chị em chưa tách nhau ở kỳ giữa.'],
   ['Cho phép tách chị em','Khi các NST đã gắn thoi đúng và điểm kiểm soát được giải tỏa, separase cho phép tách các chromatid chị em.'],
   ['Mỗi tế bào con trở về 2C','Sau khi chia bào tương, mỗi tế bào con nhận bộ NST 2n với lượng DNA 2C.']
  ],
  question:'Đo được lượng DNA 4C có đủ kết luận tế bào đang ở G₂?',
  answer:'Chưa đủ. Tế bào ở G₂ và kỳ giữa của nguyên phân đều có thể mang 4C DNA. Hình thái NST và thoi phân bào giúp phân biệt.',
  make:cellCycle
 }
});
})();

