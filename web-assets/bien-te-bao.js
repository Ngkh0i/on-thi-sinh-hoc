/* Two outcomes per cellular mechanism. The viewer supplies normalized time. */
(()=>{
'use strict';
const paper='#fff9ef',ink='#382b24',leaf='#165c54',sea='#277660',rust='#a14a27',gold='#9a5d17',blue='#365d7d',dust='#81644f',rule='#e2ccb5';
const loop=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('');
const dot=(x,y,r,c,edge='none',w=1.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${edge}" stroke-width="${w}"/>`;
const rect=(x,y,w,h,r,c,edge='none',s=1)=>`<rect x="${x}" y="${y}" rx="${r}" width="${w}" height="${h}" fill="${c}" stroke="${edge}" stroke-width="${s}"/>`;
const line=(d,c=ink,w=1.6,fill='none',attrs='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" ${attrs}/>`;
const text=(x,y,s,c=ink,size=16,weight=600,anchor='middle')=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${c}">${s}</text>`;
const at=(x,y,s,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})">${s}</g>`;
const ease=(t,a,b)=>{const p=Math.max(0,Math.min((t-a)/(b-a),1));return p*p*(3-2*p)};
const span=(t,a,b,c,d)=>ease(t,a,b)*(1-ease(t,c,d));
const round=x=>Math.round(x*100)/100;
const two=Math.PI*2;
let serial=0;
function panel(title,side,summary,render){
 const id='bc-plate-'+(++serial)+'-',moves=[];
 const defs=[['green','#e3f6d9','#7bbda5'],['coral','#ffe0bd','#ed9461'],['blue','#dcf1ff','#8fb8d2'],['gold','#fff5c4','#edb84f'],['red','#ffb791','#c75b38'],['mint','#e5f4e5','#bcdcc9']].map(([k,a,b])=>
 `<radialGradient id="${id+k}" cx=".35" cy=".26" r=".85"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`).join('');
 const paint=name=>`url(#${id}${name})`;
 const [mint,coral,sky,sun,red,fog]=['green','coral','blue','gold','red','mint'].map(paint);
 const tween=(s,fn)=>`<g data-bc="${moves.push(fn)-1}">${s}</g>`;
 const appear=(s,a,b)=>tween(s,t=>[0,0,ease(t,a,b)]);
 const vanish=(s,a,b)=>tween(s,t=>[0,0,1-ease(t,a,b)]);
 const arrow=(x,y,d=0,c=leaf,len=7)=>at(x,y,line(`M${-len} -${len*.58}L0 0L${-len} ${len*.58}Z`,c,1,c),d);
 const lipid=(y,c='#588975',pale='#d6e9ce')=>rect(0,y-12,460,24,0,'#f7e7bf')+
   loop(40,j=>at(j*12-2,y,line('M-3 -9v6l3 3M2 -9v7M-2 9V2M3 9V3l-2 -2',c,1.3)+dot(0,-11,4.7,pale,c,1)+dot(0,11,4.7,pale,c,1)));
 const enzyme=(x,y,label,fill=mint,c=leaf,w=68)=>at(x,y,line(`M${-w/2} 1Q${-w/2} -19 ${-w/4} -15Q-2 -23 6 -13Q${w/2} -23 ${w/2} -1Q${w/2} 18 ${w/4} 15Q0 23 -8 14Q${-w/2} 22 ${-w/2} 1Z`,c,1.5,fill)+text(0,5,label,c,16,700));
 const canvas=render({mint,coral,sky,sun,red,fog,tween,appear,vanish,arrow,lipid,enzyme});
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 460 300" aria-label="${title}. ${side}. ${summary}" font-family="Segoe UI, Arial, sans-serif" stroke-linecap="round" stroke-linejoin="round"><title>${title}. ${side}</title><defs>${defs}</defs>${rect(0,0,460,300,0,paper)}${text(15,24,title,leaf,18,700,'start')}${text(445,24,side,rust,16,650,'end')}${line('M14 34H446',rule,1)}${canvas}${line('M14 264H446',rule,1)}${text(230,287,summary,ink,16,650)}</svg>`;
 let previous,elements;
 return {svg,draw(root,t){
   if(!root.firstElementChild||root.firstElementChild!==previous){
    previous=root.firstElementChild;elements=[...root.querySelectorAll('[data-bc]')].map(e=>[e,moves[+e.dataset.bc]]);
   }
   for(const [node,fn] of elements){
    const [x=0,y=0,o=1,r=0,s=1,sy=s]=fn(t);
    node.setAttribute('transform',`translate(${round(x)} ${round(y)}) rotate(${round(r)}) scale(${round(s)} ${round(sy)})`);
    node.setAttribute('opacity',round(o));node.setAttribute('display',o<.005?'none':'inline');
   }
 }};
}
function plc(b){
 return panel('PLC tách PIP₂',b?'Kênh không mở':'Kênh mở',b?'DAG vẫn ở màng, Ca²⁺ chưa thoát qua kênh.':'IP₃ mở kênh Ca²⁺ trong điều kiện phù hợp.',({mint,coral,sky,sun,red,fog,tween,appear,vanish,arrow,lipid,enzyme})=>{
  const side=line('M-10 -21C-22 -17 -16 0 -18 12Q-14 29 1 18L0 -12Q-2 -24 -10 -21Z',blue,1.7,sky);
  const calcium=dot(0,0,6.8,sun,gold);
  return lipid(59)+text(17,100,'Màng tế bào',dust,15,500,'start')+
   line('M8 194Q89 184 153 192T305 193T451 194V253H8Z','none',0,'#e4f0f3')+
   line('M8 191Q78 180 154 189T305 190T451 191M8 201Q89 190 153 199T305 200T451 201','#6598a3',4)+
   text(20,228,'Lòng lưới',blue,16,650,'start')+text(20,248,'nội chất',blue,16,650,'start')+
   text(20,156,'Bào tương',dust,15,500,'start')+
   enzyme(165,108,'PLC',mint,leaf,59)+
   line('M212 50l-3 8 5 14M226 51l4 8 -5 13',rust,5)+rect(206,65,27,13,4,coral,rust,1.3)+
   appear(text(282,103,'DAG',rust,17,700)+line('M233 77L259 96',rust),.1,.24)+
   tween(dot(0,0,12.5,sky,blue)+loop(3,j=>dot(13*Math.cos(j*two/3),13*Math.sin(j*two/3),5,sun,gold,1.3))+
     text(0,34,'IP₃',blue,16,700),t=>{const p=ease(t,.1,.46);return [217+40*p,93+51*p]})+
   line('M267 155L286 177',blue,2)+
   tween(side,t=>[300-(b?0:ease(t,.42,.57)*9),194])+
   tween(side,t=>[300+(b?0:ease(t,.42,.57)*9),194,1,0,-1,1])+
   (b?appear(line('M291 185l18 18M309 185l-18 18',rust,4),.45,.54):appear(line('M300 203V151',gold,2)+arrow(300,146,-90,gold),.5,.6))+
   text(376,164,'Kênh IP₃R',blue,16)+line('M317 181L343 169',blue)+
   [129,158,187,211,384,396].map((x,i)=>at(x,222+14*(i%2),calcium)).join('')+
   loop(5,j=>tween(calcium,t=>{
    const p=b?0:ease(t,.46+.045*j,.75+.045*j);
    return [300+Math.max(0,1-2*p)*(j-2)*31+Math.max(0,2*p-1)*(18+j*24),233-45*Math.min(1,p*2)-(50+j%2*23)*Math.max(0,p*2-1)]
   }))+text(430,249,'Ca²⁺',gold,16)+
   (!b?appear(text(379,98,'Ca²⁺ ↑',gold,17,700),.68,.8):'');
 });
}
function akt(b){
 return panel('Huy động Akt',b?'PTEN chuyển PIP₃':'PIP₃ tích lũy',b?'Ít PIP₃ hơn, giảm huy động Akt tới màng.':'PIP₃ giúp tập hợp bộ máy hoạt hóa Akt.',({mint,coral,sky,sun,red,fog,tween,appear,vanish,arrow,lipid,enzyme})=>{
  const show=t=>ease(t,.16,.38)*(b?1-ease(t,.56,.79):1);
  const receptor=x=>rect(x-6,50,12,46,5,sky,blue,1.5)+dot(x,53,13,sky,blue)+dot(x,108,15,sky,blue)+dot(x+5,122,5,sun,gold);
  return lipid(74)+receptor(49)+receptor(80)+rect(51,41,27,18,8,sun,gold,1.5)+
   text(64,149,'RTK',blue,16,700)+line('M96 108H115',leaf,2)+arrow(118,108)+enzyme(153,108,'PI3K')+
   text(58,215,'Ras',blue)+text(59,251,'MAPK',blue,16,700)+line('M58 158v30M58 220v9',blue,2)+arrow(58,193,90,blue)+arrow(58,232,90,blue)+
   text(280,56,'Màng tế bào',dust,15,500)+line('M193 108H217',leaf,2)+arrow(217,108)+
   loop(3,j=>at(240+42*j,87,line('M-4 -15v12M4 -15v12',leaf,4)+dot(0,4,10,mint,leaf)+dot(-9,12,5,sun,gold,1)+dot(9,12,5,sun,gold,1)+
    tween(dot(0,0,5.5,sun,gold),t=>{const p=show(t);return [0,18+14*(1-p),p]})))+
   tween(text(0,0,'PIP₂',leaf,16,700),t=>[280,137,show(t)<.5?1:0])+
   tween(text(0,0,'PIP₃',leaf,16,700),t=>[280,137,show(t)>=.5?1:0])+
   (b?appear(enzyme(396,109,'PTEN',coral,rust,74)+line('M390 132Q388 155 326 136',rust,2)+arrow(322,135,198,rust),.4,.58):'')+
   tween(enzyme(0,0,'Akt',sky,blue,66),t=>{const p=ease(t,.27,.55)*(b?1-ease(t,.62,.93):1);return [279-42*p,218-56*p]})+
   tween(enzyme(0,0,'Akt',sky,blue,66),t=>{const p=ease(t,.36,.64)*(b?1-ease(t,.61,.88):1);return [403-82*p,218-55*p]})+
   appear(text(280,251,b?'Huy động giảm':'Huy động tăng',b?rust:leaf,16),.72,.86);
 });
}
function no(b){
 return panel('Sau xung NO',b?'Dọn cGMP chậm':'PDE dọn cGMP',b?'Tín hiệu nội bào có thể kéo dài hơn.':'cGMP giảm khi tốc độ phân giải lớn hơn tạo mới.',({mint,coral,sky,sun,red,fog,tween,appear,vanish,arrow,lipid,enzyme})=>{
  const fast=b?.55:3.8, p=v=>[255+178*v,212-124*Math.exp(-fast*v)];
  const plot=loop(76,i=>(i===0?'M':'L')+p(i/75).map(round).join(' '));
  const cg=dot(0,0,7,mint,leaf,2)+dot(0,0,2.4,paper);
  return text(105,60,'Trong tế bào cơ trơn',ink,15)+line('M217 52v195',rule)+
  text(39,100,'NO',rust,17,700)+line('M21 84L56 104',rust,2.8)+text(132,100,'cGMP',leaf,16,700)+
  loop(12,j=>tween(cg,t=>{const x=j%4*28+62,y=122+24*Math.floor(j/4);
    const q=-Math.log(1-(j+.5)/12)/(fast*1.08);const e=ease(t,Math.max(0,q-.1),q+.06);return [x+(99-x)*e,y+(211-y)*e,1-e*e]}))+
  enzyme(101,212,'PDE',coral,rust)+text(102,251,'GMP',rust,16,700)+
  loop(12,j=>tween(dot(0,0,5,coral,rust),t=>{const phase=-Math.log(1-(j+.5)/12)/(fast*1.08);const q=ease(t,phase+.01,phase+.14);return [102+(j%2?1:-1)*(40+15*Math.floor((j%6)/2))*q,221+(j<6?12:25)*q,q]}))+
  line('M255 72V212H439',dust)+arrow(255,69,-90,dust)+arrow(442,212,0,dust)+text(254,58,'cGMP',leaf,16,650,'start')+
  text(348,239,'Thời gian →',dust,15)+line(plot,'#adccbe',2)+
  loop(25,j=>tween(line('M'+p(j/25).join(' ')+'L'+p((j+1)/25).join(' '),leaf,3.6),t=>[0,0,ease(t,j/27,(j+1)/27)]))+
  tween(dot(0,0,6,sun,gold),t=>p(Math.min(1,t*1.08)))+
  text(414,85,'Minh họa',dust,13,500);
 });
}

function chet(b){
 return panel('Apoptosis',b?'Khởi phát ngoại sinh':'Khởi phát nội sinh','Hai tín hiệu sớm có thể cùng tới caspase thực thi.',({mint,coral,sky,sun,red,fog,tween,appear,vanish,arrow,lipid,enzyme})=>{
  const mito=at(112,91,line('M-82 5C-91 -39 -38 -43 5 -32Q67 -52 81 -11C101 48 45 30 1 33C-46 48 -79 36 -82 5Z',rust,2,coral)+
  line('M-70 4C-74 -24 -51 -33 -48 -13L-42 8Q-38 16 -32 -2L-31 -18Q-27 -27 -17 -18L-11 -3Q-4 13 2 -6L8 -20Q14 -27 22 -18L24 2Q28 13 34 4L40 -22C61 -35 80 3 62 14Q50 23 43 12Q38 10 32 21Q19 29 10 13Q2 6 -8 20Q-23 34 -31 17Q-41 31 -61 21Z',rust,2,'#ffeac6'));
  const receptor=lipid(87)+loop(3,j=>at(323+j*24,85,line('M-7 -25L0 -12 7 -25M0 -12V33',blue,7)+dot(0,35,8,sky,blue)))+text(269,56,'Thụ thể chết',blue,14,650,'middle');
  const muted=s=>`<g opacity=".23">${s}</g>`;
  return (b?muted(mito):mito)+
   `<svg x="231" y="37" width="229" height="98" viewBox="231 37 229 98">${b?receptor:muted(receptor)}</svg>`+
   (b?tween(loop(3,j=>dot((j-1)*24,0,10,sun,gold)),t=>[347,45+12*ease(t,0,.25),ease(t,0,.12)]):
    loop(4,j=>tween(dot(0,0,5.5,sun,gold),t=>{const e=ease(t,.05*j,.25+.05*j);return [71+27*j,120+22*e]})))+
   text(51,51,'Ty thể',rust,15)+text(115,166,'Cytochrome c',b?dust:rust,16)+text(349,159,'Tín hiệu ngoài',b?blue:dust,16)+
   loop(2,j=>{
    const s=j?blue:rust, x=j?345:115;
    const path=line('M'+x+' 172v14',s,2)+arrow(x,188,90,s)+enzyme(x,207,'Caspase '+(j?8:9),j?sky:coral,s,109)+
    line('M'+x+' 228Q'+x+' 243 '+(j?317:143)+' 243',s,2)+arrow(j?314:147,243,j?180:0,s);
    return j===b?appear(path,.26,.53):muted(path)
   })+
   appear(enzyme(230,241,'Caspase thực thi',mint,leaf,163),.53,.79)+
   tween(dot(0,0,5,sun,gold),t=>{const p=ease(t,.46,.75);return [b?345-39*p:115+39*p,229+14*Math.sin(p*Math.PI/2),span(t,.43,.52,.74,.8)]});
 });
}
function thoi(b){
 return panel('Điểm kiểm soát thoi',b?'Đã gắn đúng hai cực':'Một bên chưa gắn',b?'APC/C được phép hoạt hóa, hai chị em tách nhau.':'Tín hiệu kiểm soát còn kìm APC/C.',({mint,coral,sky,sun,red,fog,tween,appear,vanish,arrow,lipid,enzyme})=>{
   const spindle=(x,c)=>at(x,137,loop(10,j=>at(0,0,line('M9 0h12',c,2),j*36))+dot(0,0,10,sun,c,2));
   const chrom=(c,f)=>line('M-13 -26Q-15 -16 0 0Q-13 14 -13 25',c,16)+line('M-13 -26Q-15 -16 0 0Q-13 14 -13 25',f,12)+dot(-4,0,6,sun,gold);
   const slide=t=>b?ease(t,.6,.9)*97:0;
   const left=t=>213-slide(t),right=t=>247+slide(t);
   const fibres=(x,y,d,c)=>loop(3,k=>line(`M${x} ${y+3*(k-1)}L${d} ${y+3*(k-1)}`,c,2,'none','stroke-linecap="butt"'));
   return line('M31 136C31 -2 429 10 429 136C429 264 31 257 31 136Z','#b8caae',2,'#eef4df')+
    line('M58 137Q230 -30 402 137M58 137Q230 308 402 137','#c2daba',2)+
    text(225,58,'Hai chromatid chị em',ink,16)+
    tween(fibres(0,0,1,'#609183'),t=>[58,137,1,0,left(t)-63,1])+
    tween(fibres(0,0,-1,'#609183'),t=>[402,137,1,0,88+(b?ease(t,.01,.32)*62:0)-slide(t),1])+
    spindle(58,leaf)+spindle(402,leaf)+
    tween(chrom(blue,sky),t=>[left(t),137])+
    tween(chrom(rust,coral),t=>[right(t),137,1,0,-1,1])+
    tween(rect(218,133,24,8,4,'#b88750'),t=>[0,0,b?1-ease(t,.48,.59):1])+
    (b?appear(text(230,94,'Tách',leaf,16)+line('M223 108H191M237 108H269',leaf,2)+arrow(188,108,180)+arrow(272,108),.61,.8):
     line('M253 128L281 100H321',rust)+text(315,91,'Chưa gắn',rust,16)+tween(dot(0,0,13,'none',rust,2),t=>[251,137,.8,0,1+.12*Math.sin(4*two*t)]))+
    enzyme(230,204,'APC/C',b?mint:coral,b?leaf:rust,84)+
    (b?appear(text(230,248,'Cohesin được cắt',leaf,16),.56,.78):
    line('M250 150Q266 181 230 177M218 177H242',rust,3)+text(230,248,'Cohesin vẫn giữ hai chị em',rust,16));
 });
}
function co(b){
 return panel('Sarcomere cơ vân',b?'Ca²⁺ trở về kho':'Ca²⁺ gắn troponin C',b?'Vị trí gắn bị che, giảm hình thành cầu nối.':'Khi có ATP, sợi có thể trượt sâu hơn.',({mint,coral,sky,sun,red,fog,tween,appear,vanish,arrow,lipid,enzyme})=>{
   const active=t=>b?1-ease(t,.13,.46):ease(t,.11,.45);
   const pull=t=>b?1-ease(t,.34,.93):ease(t,.44,.91);
   const ca=dot(0,0,6.6,sun,gold,1.4);
   const head=at(0,0,line('M0 0Q1 -31 -21 -36',blue,7)+rect(-28,-43,23,16,7,sky,blue,2));
   return rect(29,44,111,46,19,'#e2eff3','#699fb8',2)+text(77,72,'Kho Ca²⁺',blue,16)+
    loop(12,i=>dot(195+i*20,89,10.4,mint,leaf,1.4))+
    tween(line('M191 0Q223 7 258 0T330 0T418 0',rust,5),t=>[0,90-15*active(t)])+
    tween(enzyme(0,0,'TnC',coral,rust,56),t=>[253,79-16*active(t)])+
    tween(ca,t=>[124+105*active(t),61-10*Math.sin(active(t)*Math.PI)-8*active(t)])+
    text(370,60,'Actin',leaf,16)+
    text(95,131,'Myosin',blue,16)+line('M132 125H247',blue,2)+
    tween(head,t=>[313,147,1,active(t)*56-24])+
    line('M160 149H397',blue,8)+line('M160 149H397','#9dbad2',4)+
    line('M15 164H445',rule,1)+
    loop(2,j=>tween(
      line('M0 -26l4 10 -8 11 8 11 -8 11 4 10',rust,5)+text(0,-34,'Z',rust,16,700)+
      line(`M0 -12h${j?-136:136}M0 12h${j?-136:136}`,leaf,4)+
      loop(12,h=>dot((j?-1:1)*(5+h*11.5),-12,3.9,mint,leaf,1)),
      t=>[j?420-pull(t)*38:40+pull(t)*38,217]))+
    line('M119 217H341',blue,8)+loop(10,j=>at(125+23*j,217,line('M0 0l4 -5M0 0l-4 6',blue,3)))+
    text(230,193,'Sợi dày giữ nguyên độ dài',blue,15)+
    text(230,255,b?'Giảm lực co':'Hai vạch Z xích lại gần',leaf,16);
 });
}

function proton(b){
 return panel('Màng trong ty thể',b?'ATP synthase bị chặn':'H⁺ rò qua màng',b?'Gradient cao cản bơm tiếp, hô hấp chậm lại.':'Gradient yếu đi dù vẫn có dòng electron.',({mint,coral,sky,sun,red,fog,tween,appear,vanish,arrow,lipid,enzyme})=>{
  const h=dot(0,0,6.5,sun,gold,1.3);
  const pump=at(94,145,line('M-37 2Q-47 -42 -9 -37L12 -37Q46 -41 35 0Q42 36 7 39H-11Q-48 37 -37 2Z',leaf,2,mint)+
    line('M-8 25V-22',leaf,3)+arrow(-8,-24,-90));
  const shaft=at(345,145,rect(-21,-26,42,56,14,sky,blue,2)+rect(-7,26,14,32,4,sky,blue,2)+
   loop(3,k=>dot((k-1)*21,58+(k%2)*5,15,sky,blue)));
  return text(17,57,'Khoang gian màng',dust,15,650,'start')+text(444,57,b?'Nhiều H⁺':'Bớt H⁺',gold,16,700,'end')+
   lipid(145)+pump+shaft+
   text(95,204,'Bơm H⁺',leaf,16,650)+text(344,244,'ATP synthase',blue,16)+
   text(18,246,'Chất nền',dust,15,600,'start')+
   loop(16,j=>tween(h,t=>{
     const p=b?ease(t,.05+j*.022,.35+j*.022):1-ease(t,.1+j*.025,.44+j*.025);
     const x=37+(j%8)*53;
     return [x+Math.sin(4*t+j)*6,79+19*Math.floor(j/8)+Math.cos(j+5*t)*4,j%3===1?1:p]
   }))+
   loop(4,j=>at(146+j*31,219+9*(j%2),h))+
   (b?appear(line('M325 122l40 41M365 122l-40 41',rust,5),.02,.2)+
    line('M227 112v62',rust,2,'none','stroke-dasharray="4 5"')+
    text(229,197,'Tích H⁺ ở trên',rust,15):
    rect(211,126,17,38,6,paper)+line('M220 104v91',gold,2)+arrow(220,198,90,gold)+text(159,118,'Rò H⁺',rust,15)+
    loop(4,j=>tween(h,t=>{const p=ease(t,.05+j*.175,.44+j*.175);return [220+24*Math.cos(p*Math.PI)*(1-Math.sin(p*Math.PI)),82+124*p,Math.sin(p*Math.PI)]})))+
   loop(3,j=>tween(h,t=>{const p=ease(t,.04+.21*j,.51+.21*j);return [87+15*Math.cos(p*Math.PI),188-99*p,Math.sin(p*Math.PI)*(b?1-ease(t,.3,.65):1)]}))+
   line('M15 170V120H50',rust,2)+arrow(53,120,0,rust)+text(31,189,'e⁻',rust,16)+
   tween(dot(0,0,6,red,rust),t=>{const p=b?.94*ease(t,0,.88):t*3%1;return [15+Math.max(0,p-.6)*90,169-49*Math.min(1,p/.6),Math.sin(Math.PI*p)]});
 });
}
function anh(b){
 return panel('Quang hợp',b?'Dòng vòng quanh PSI':'Dòng thẳng',b?'Thêm lực tạo ATP, không thêm NADPH hay O₂.':'Tạo NADPH, giải phóng O₂ và hỗ trợ tạo ATP.',({mint,coral,sky,sun,red,fog,tween,appear,vanish,arrow,lipid,enzyme})=>{
  const pigment=(x,y,label,cf,color)=>at(x,y,line('M-35 -11Q-40 -33 -12 -33Q18 -46 31 -27L35 13Q38 35 0 34Q-36 37 -34 16Z',color,2,cf)+text(0,5,label,color,16,700));
  const light=(x)=>tween(at(x,0,line('M-12 44l11 13 -7 4 16 17 -2 -13 9 -2Z',gold,1.5,sun)),t=>[0,(b?23:0)+3*Math.sin(t*7),.8+.2*Math.cos(15*t)]);
  const flow=b?[[264,110],[264,88],[310,62],[171,62],[171,114],[171,181],[264,181],[264,142]]:[[64,189],[64,99],[171,99],[171,181],[264,181],[264,104],[310,62],[367,62]];
  const path='M'+flow.map(p=>p.join(' ')).join('L');
  const h=dot(0,0,5.5,sun,gold);
  const electron=dot(0,0,7,red,rust,1);
  return lipid(135)+text(12,62,'Stroma',dust,15,600,'start')+
   text(11,251,'Lòng thylakoid',dust,15,600,'start')+
   (b?'':light(100)+text(55,213,'H₂O',blue,17)+line('M55 195v-18',blue,2)+arrow(55,176,-90,blue)+appear(text(113,214,'O₂ ↑',blue,16),.12,.27))+
   line(path,leaf,2.6,'none','stroke-dasharray="5 4"')+
   pigment(64,135,'PSII',b?'#eee7db':mint,b?'#938474':leaf)+
   pigment(171,135,'b₆f',sky,blue)+pigment(264,135,'PSI',mint,leaf)+
   (b?text(65,196,'Bỏ qua',dust,15):arrow(132,99,0))+
   light(b?241:245)+arrow(214,181,0)+
   (b?arrow(219,62,180):arrow(365,62,0)+appear(text(407,69,'NADPH',leaf,16),.32,.6))+
   text(302,54,'Fd',leaf,15)+
   rect(376,108,25,49,8,sky,blue,2)+rect(381,89,14,23,3,sky,blue,1.5)+
   enzyme(389,90,'ATP',sun,gold,60)+line('M389 188V160',gold,2)+arrow(389,159,-90,gold)+
   text(389,211,'H⁺',gold,16)+
   loop(5,i=>tween(h,t=>[180+i*34,220+5*Math.sin(two*t+i),ease(t,.12+.09*i,.33+.09*i)]))+
   tween(h,t=>[389,191-83*(3*t%1),Math.sin(Math.PI*(3*t%1))])+
   loop(3,j=>tween(electron,t=>{
     const p=(flow.length-1)*ease(t,.13*j,.69+.13*j),i=Math.min(flow.length-2,Math.floor(p)),a=flow[i],z=flow[i+1];
     return [a[0]+(p-i)*(z[0]-a[0]),a[1]+(p-i)*(z[1]-a[1]),ease(p,0,.33)*(1-ease(p,flow.length-1.5,flow.length-1))];
   }))+
   text(252,252,'H⁺ tích lũy',gold,16);
 });
}
window.BienCanh=window.BienCanh||{};
Object.assign(window.BienCanh,{plc,akt,no,chet,thoi,co,proton,anh});

})();
