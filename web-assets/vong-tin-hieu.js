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
const g=(key,body)=>`<g data-th="${key}">${body}</g>`;
const at=(x,y,body)=>`<g transform="translate(${x} ${y})">${body}</g>`;
const rule=y=>path('M20 '+y+'h420','#d7c6b0',1);
let serial=0;
function plate(title,build){
 const key='tin-hieu-'+(++serial)+'-';
 const paint=k=>'url(#'+key+k+')';
 const defs=[['gold','#fff0b1','#e1a13f'],['leaf','#d2f2df','#75bba5'],['rose','#ffdfbd','#e6936c'],['sky','#dfedff','#91b1c7'],['cell','#fffef6','#cfe9d8']].map(([k,a,b])=>
  `<radialGradient id="${key+k}" cx=".34" cy=".26" r=".83"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`).join('');
 const {body,update}=build(paint);
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title}" viewBox="0 0 460 365" stroke-linejoin="round" stroke-linecap="round" font-family="Segoe UI,Arial,sans-serif"><title>${title}</title><defs>${defs}</defs><rect width="460" height="365" fill="${bg}"/>${body}</svg>`;
 let previous,map;
 return {svg,draw(root,i,t){
  if(previous!==root.firstElementChild){
    previous=root.firstElementChild;
    map=Object.fromEntries([...root.querySelectorAll('[data-th]')].map(e=>[e.dataset.th,e]));
  }
  const set=(name,x=0,y=0,o=1,rotation=0,scale=1)=>{
   let e=map[name];e.setAttribute('transform',`translate(${round(x)} ${round(y)}) rotate(${round(rotation)}) scale(${round(scale)})`);
   e.setAttribute('opacity',round(o));e.style.display=o<.005?'none':'';
  };
  const label=(name,s)=>{const e=map[name].firstElementChild;if(e.textContent!==s)e.textContent=s};
  update(i,t,set,label,map);
 }};
}

function feedback(){
 return plate('Phản hồi âm trong nhánh chuyển hóa A đến D',paint=>{
  const dIcon=path('M-21 0L-11 -18H11L21 0L11 18H-11Z',rust,2,paint('rose'))+tx(0,6,'D',rust,18,700);
  const arrow=x=>at(x,98,path('M-30 0H30M21 -8L30 0L21 8',teal,2.3));
  const activeSite=dot(0,0,16,paint('leaf'),teal,1.6)+tx(0,6,'A',teal,18,700);
  const pocket='M50 19L38 0L50 -19';
  const enzyme=(site)=>path('M-60 -18C-73 -44 -43 -53 -22 -47Q-8 -61 11 -46Q52 -51 50 -19'+
   (site?'L38 0L50 19':'Q63 0 50 19')+
   'Q51 56 13 44Q-15 62 -34 45C-55 52 -68 31 -60 18C-23 22 -23 -22 -60 -18Z',teal,2,paint('leaf'));
  const rows=[['E₁ thường',rust],['E₁ mất vị trí gắn D',blue]];
  const body=path('M418 73C418 8 102 8 102 69',rust,1.8,'none','stroke-dasharray="5 6"')+
   g('halt',path('M87 69H117',rust,5))+
   at(42,98,activeSite)+arrow(102)+arrow(230)+arrow(358)+
   at(166,98,path('M-21 0L0 -22L21 0L0 22Z',blue,2,paint('sky'))+tx(0,6,'B',blue,18,700))+
   at(294,98,path('M-22 15L0 -23L22 15Z',amber,2,paint('gold'))+tx(0,9,'C',amber,17,700))+
   at(418,98,dIcon)+
   loop(3,j=>tx(102+j*128,86,['E₁','E₂','E₃'][j],j===0?rust:teal,17,700)+g('flow'+j,dot(0,0,6,paint('gold'),amber,1.5)))+
   g('back',dIcon)+
   path('M91 109L50 150M114 109L174 150','#b9a98e',1.1,'none','stroke-dasharray="3 5"')+
   path('M12 149H214M12 287H214','#dac9b0',1)+
   at(103,218,
    g('normal',enzyme(true))+g('other',enzyme(false))+
    g('shut',path('M-60 18Q-76 0 -60 -18Q-21 -18 -21 0Q-22 20 -60 18',teal,1.7,paint('gold')))+
    g('docking',path(pocket,rust,3))+
    tx(0,7,'E₁',teal,24,700))+
   g('a',activeSite)+g('d',dIcon)+
   g('site',tx(108,309,'',rust,16))+
   tx(334,151,'Tốc độ A → B',ink,18,700)+
   tx(334,170,'Đơn vị/phút · số giả định',fade,14,500)+
   rows.map(([name,c],j)=>at(242,198+66*j,tx(0,0,name,c,16,650,'start')+
    path('M0 20H145','#eddfcc',12)+g('bar'+j,path('M0 20H145',c,12))+
    g('value'+j,tx(193,27,'',c,20,700,'end')))).join('')+
   rule(322)+g('note',tx(230,348,'',teal,17,650));
  const notes=['Dòng phản ứng bình thường','Khi D tích lũy, tín hiệu trở về E₁','E₁ thường giảm hoạt tính rõ rệt','Mất chỗ gắn D, tốc độ vẫn gần mức đầu','D giảm, hoạt tính E₁ gần như phục hồi'];
  return {body,update(i,t,set,label,map){
   const f=ease(t),blocked=i===2?f:i===3?1:i===4?1-f:0;
   const travel=i===1?f:i>1?1:0;
   const control=i===3?ease(t,0,.4):0;
   const active=blocked*(1-control);
   set('back',418-316*travel,69-190*travel*(1-travel),i===1?ease(t,0,.14)*(1-ease(t,.56,.72)):0,0,.7);
   set('halt',0,0,i===1?ease(t,.62,.9):blocked);
   for(let k=0;k<3;k++){
    const u=(t*(i===2||i===3?1:3)+k/3)%1;
    set('flow'+k,72+128*k+60*u,98,Math.sin(Math.PI*u)*(1-.46*blocked));
   }
   set('normal',0,0,1-control);set('other',0,0,control);
   set('docking',0,0,1-control);set('shut',0,0,active);
   set('d',198-36*active,218,i===1?travel:i>1&&i<4?1:i===4?1-f:0);
   set('a',25+(26-27*active)*(i===0?f:1),218,1,0,.79);
   label('site',i===3?'Không còn chỗ gắn D':'Cơ chất A  ·  Vị trí gắn D');
   for(let j=0;j<2;j++){
    const speed=60+blocked*([22,56][j]-60)-(i===4?f*[3,2][j]:0);
    label('value'+j,Math.round(speed).toString());
    map['bar'+j].firstElementChild.setAttribute('d','M0 20H'+round(145*speed/60));
   }
   label('note',notes[i]);
  }};
 });
}

function apoptosis(){
 return plate('Apoptosis qua ty thể hoặc thụ thể chết và điểm gặp tại caspase thực thi',paint=>{
  const lipid=x=>at(x,88,
   path('M-2 -9V-2M2 -9L4 -1M-3 2V11M2 2V11','#9c7441',1.3)+
   dot(0,-11,4.5,paint('gold'),amber)+dot(0,11,4.5,paint('gold'),amber));
  const chain=(x,d)=>at(x,268,path(`M0 0q${d*12} -15 ${d*24} 0t${d*24} 0t${d*24} 0`,blue,3)+
   loop(7,j=>dot(d*12*j, j%2?(j===3?8:-8):0,6,paint('sky'),blue,1.3)));
  const body=tx(110,21,'Nội sinh',rust,19,700)+tx(350,21,'Ngoại sinh',teal,19,700)+
   el(110,82,78,37,paint('rose'),rust,1.7)+
   path('M48 79Q54 58 71 60C86 58 68 87 81 88S88 53 99 55S106 95 118 85S113 53 130 57S140 87 151 80S145 62 159 66C194 86 148 107 141 100S143 80 132 87S129 110 113 108S107 91 97 94S93 108 80 103S44 96 48 79Z',rust,1.8,'#ffe4b9')+
   tx(110,40,'Ty thể',rust,14,650)+
   loop(5,j=>g('cyt'+j,dot(0,0,4.5,paint('gold'),rust,1.5)))+
   tx(110,166,'Cytochrome c',rust,16)+
   path('M266 88H434','#f8e4bf',19)+loop(16,j=>lipid(267+j*11))+
   loop(3,j=>at(326+j*23,88,
    path('M-5 24V-13Q-19 -16 -13 -31L0 -22L13 -31Q19 -14 5 -13V24Q0 32 -5 24Z',teal,1.5,paint('leaf'))))+
   g('ligand',path('M-32 -5Q-27 -15 -14 -8Q-1 -23 12 -9Q25 -15 34 -4Q40 13 21 13Q10 6 -1 14Q-11 6 -23 13Q-41 8 -32 -5Z',blue,1.8,paint('sky')))+
   g('signal',path('M325 115Q350 139 375 115',teal,5)+dot(350,125,6,paint('gold'),amber))+
   tx(350,166,'Thụ thể chết',teal,16)+
   path('M110 178Q113 202 161 202M152 194L161 202L152 210',rust,2)+
   path('M350 178Q347 202 299 202M308 194L299 202L308 210',teal,2)+
   g('left',dot(0,0,6,paint('rose'),rust,1.5))+g('right',dot(0,0,6,paint('leaf'),teal,1.5))+
   g('active',el(230,201,64,37,'#ffe9b4'))+
   tx(230,194,'Caspase',ink,17,700)+tx(230,215,'thực thi',ink,17,700)+
   g('cut',path('M230 228V255M224 247L230 255L236 247',ink,2))+
   g('pieces',g('p1',chain(226,-1))+g('p2',chain(234,1))+
    g('split',path('M224 266L236 264L224 275L236 274',rust,2.5)))+
   g('cell',dot(0,0,47,paint('cell'),teal,1.8)+g('core',el(0,0,25,23,paint('sky'),blue,1.5)))+
   loop(5,j=>g('crumb'+j,dot(0,0,15+j%2*4,paint('cell'),teal,1.6)+el(1,0,6+j%2*2,7,paint('sky'),blue)))+
   g('early',tx(230,304,'',blue,16,650))+
   rule(315)+g('note',tx(230,345,'',ink,17,650));
  const notes=['Dấu sớm A · Ty thể giải phóng cytochrome c','Dấu sớm B · Ligand gắn thụ thể chết','Hai đường có thể hội tụ tại cùng một đích','Caspase cắt nhiều protein đích','Tế bào co nhỏ, chất nhiễm sắc cô đặc','Tế bào phân thành các mảnh có màng bao'];
  return {body,update(i,t,set,label){
   const f=ease(t),left=i===1?.32:1,right=i===0?.32:1;
   for(let j=0;j<5;j++){
    const v=i===0?ease(t,.02+.035*j,.6+.08*j):1;
    set('cyt'+j,71+j*19+5*Math.sin(Math.PI*v+j),108+5*Math.sin(j*.82)+v*(20+j%2*11),left);
   }
   set('ligand',350+64*(i===0?1:i===1?1-f:0),i===0?44:i===1?44+9*f:53,right);
   set('signal',0,0,i===1?f:i>=2?1:0);
   set('left',110+51*f*f,178+24*(2*f-f*f),i===2?1:0);
   set('right',350-51*f*f,178+24*(2*f-f*f),i===2?1:0);
   set('active',0,0,i===2?ease(t,.49,.88):i>2?1:0);
   set('cut',0,0,i===3?1:0);
   set('pieces',0,0,i<=3?1:0);
   set('p1',i===3?-24*f:0,0);set('p2',i===3?24*f:0,0);
   set('split',0,0,i===3?f:0);
   set('cell',230,268,i===4?1:i===5?1-f:0,0,i===4?1-.32*f:.68);
   set('core',0,0,1,0,i===4?1-.41*f:.59);
   for(let j=0;j<5;j++)set('crumb'+j,230+(j-2)*45*f,268+(j%2?15:-7)*f,i===5?f:0);
   label('early',i===3?'Protein đã cắt':i<3?'Protein đích':'');
   label('note',notes[i]);
  }};
 });
}
Object.assign(window.NhoVong ||= {},{
 'phan-hoi':{
  code:'vn04',part:7,title:'Sản phẩm cuối kìm bước đầu',
  lead:'Trong nhánh A → B → C → D, theo dõi riêng tốc độ tạo B. Hình phóng to minh họa một giả thuyết về E₁.',
  steps:[
   ['Dòng qua nhánh','Hai dạng E₁ có cùng tốc độ ban đầu là 60 đơn vị/phút khi lượng enzyme và cơ chất A như nhau.'],
   ['D quay về E₁','Khi sản phẩm D tích lũy, nó có thể gắn một vị trí điều hòa riêng trên E₁, khác nơi tiếp nhận cơ chất A.'],
   ['Bước đầu chậm lại','Trong mô hình này, hoạt tính E₁ thường giảm khi D gắn vào, khiến tốc độ tạo B giảm từ 60 xuống 22.'],
   ['Vì sao đúng E₁?', 'Dạng E₁ mất vị trí gắn D vẫn đạt 56 đơn vị/phút, ủng hộ vai trò của vị trí này trong phản hồi.'],
   ['Khi lượng D giảm','Tốc độ của E₁ thường trở về 57, gần mức ban đầu, phù hợp với tác dụng ức chế có thể đảo ngược.']
  ],
  question:'Chỉ thấy D tăng cùng lúc với tốc độ tạo B giảm có đủ chứng minh D gắn trực tiếp E₁?',
  answer:'Chưa. So sánh với E₁ mất chỗ gắn D giúp kiểm tra tính đặc hiệu, còn sự phục hồi giúp đánh giá tính thuận nghịch. Liên kết trực tiếp cần bằng chứng riêng.',
  make:feedback
 },
 apoptosis:{
  code:'vn09',part:5,title:'Hai đường khởi phát apoptosis',
  lead:'Hãy đọc hình như hai bộ phim đặt cạnh nhau. Mỗi phim có thể đi đến cùng một kết cục từ một tín hiệu sớm khác nhau.',
  steps:[
   ['Từ bên trong','Ở nhánh nội sinh, cytochrome c từ khoang gian màng của ty thể đi ra bào tương và góp phần khởi động caspase.'],
   ['Từ mặt tế bào','Ở nhánh ngoại sinh, ligand gắn thụ thể chết trên màng tế bào, qua đó có thể hoạt hóa caspase khởi phát.'],
   ['Cùng một đích','Mỗi nhánh có thể hoạt hóa caspase thực thi qua các khâu trung gian được lược bớt trong hình.'],
   ['Cắt protein đích','Caspase thực thi cắt nhiều protein tế bào, góp phần tạo ra các thay đổi về cấu trúc.'],
   ['Thay đổi hình thái','Tế bào thường co nhỏ, chất nhiễm sắc cô đặc và màng vẫn còn nguyên vẹn ở giai đoạn sớm.'],
   ['Phân mảnh','Các mảnh có màng bao có thể được tế bào khác dọn dẹp.']
  ],
  question:'Hai tế bào đều có caspase thực thi hoạt hóa. Tín hiệu sớm nào giúp truy lại điểm bắt đầu?',
  answer:'Cytochrome c thoát khỏi ty thể gợi nhánh nội sinh. Thụ thể chết được hoạt hóa gợi nhánh ngoại sinh. Các nhánh có thể tương tác nên dấu muộn riêng lẻ chưa phân biệt được.',
  make:apoptosis
 }
});
})();
