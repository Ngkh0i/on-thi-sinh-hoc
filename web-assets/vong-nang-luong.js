/* Animated carbon accounting. Progress comes from the shared player. */
(() => {
'use strict';
const registry = window.NhoVong ||= {};
const dark='#382e27',teal='#11635d',sea='#28968b',mint='#d6eee2',gold='#a45815',red='#a14129',faint='#d6c9b3',soft='#726454',blue='#385e83';
const step=(a,b,t)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)};
const dot=(x,y,r,c,s='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
const label=(x,y,v,n=16,c=dark,weight=600,a='middle')=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="${a}" font-size="${n}" font-weight="${weight}">${v}</text>`;
const path=(d,c,w=1,fill='none',attrs='')=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${attrs}/>`;
const group=(x,y,content,attrs='')=>`<g transform="translate(${x} ${y})" ${attrs}>${content}</g>`;
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const ball=(x,y,r,c=teal,g=sea)=>dot(x,y+.9,r+.6,'#663e2022')+dot(x,y,r,c)+dot(x,y-r*.11,r*.87,g)+dot(x-r*.26,y-r*.35,r*.26,'#ffffff95');
const move=(s,x,y)=>s.setAttribute('transform',`translate(${x} ${y})`);
const ink=(node,c)=>node.setAttribute('fill',c);
function plate(title,content){
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 365" role="img" aria-label="${title}" font-family="Segoe UI, Arial, sans-serif"><title>${title}</title><rect width="460" height="365" fill="#fff9ef"/>${content}</svg>`;
}
function tally(captions){
 return path('M0 312H460',faint)+captions.map((caption,j)=>{
   const w=460/captions.length;
   return group((j+.5)*w,312,
     (j?path(`M${-w/2} 8v36`,faint):'')+
     label(0,19,caption,15,soft)+
     '<g class="ec-sum">'+label(0,44,'0',22,teal,700)+'</g>');
 }).join('');
}
function updateTotals(root,i,t,results){
 const lines=root.querySelectorAll('.ec-sum');
 const before=results[i],after=results[i+1];
 lines.forEach((e,k)=>{
   const changed=before[k]!==after[k];
   const v=String((t>.58?after:before)[k]);
   if(e.firstChild.textContent!==v)e.firstChild.textContent=v;
   ink(e.firstChild,changed?red:teal);
   e.setAttribute('transform','translate(0 '+(changed?-3*Math.sin(Math.PI*step(.5,.85,t)):0)+')');
 });
}
function runner(container,path,f){
 const l=path.getTotalLength(),p=path.getPointAtLength(f*l);
 move(container,p.x,p.y);
}
function wheel(){
 const marks=['Oxaloacetate','Citrate','Isocitrate','α-keto','Succinyl-CoA','Succinate','Fumarate','Malate'];
 const nC=[4,6,6,5,4,4,4,4];
 const xy=j=>[230+112*Math.sin(j*Math.PI/4),160-112*Math.cos(j*Math.PI/4)];
 const xyLabel=[[230,18],[334,85],[370,165],[334,235],[230,306],[126,245],[90,165],[126,85]];
 let tracks='',nodes='';
 for(let j=0;j<8;j++){
   const [x,y]=xy(j),[u,v]=xy(j+1),[l,m]=xyLabel[j],heading=j===0||j===4?'middle':j<4?'start':'end';
   tracks+=path(`M${x} ${y}A112 112 0 0 1 ${u} ${v}`,faint,3,'none','class="ec-turn"');
   const angle=(j+.58)*Math.PI/4;
   tracks+=`<g transform="translate(${230+112*Math.sin(angle)} ${160-112*Math.cos(angle)}) rotate(${45*(j+.58)})">`+path('M-5 -5L3 0L-5 5',teal,2.7)+'</g>';
   nodes+=`<g class="ec-station">${dot(x,y,18,'#fff9ef',teal,2)}${label(x,y+5.5,nC[j]+'C',15,teal,700)}${label(l,m,marks[j],16,dark,650,heading)}${j===3?label(l,m+18,'glutarate',16,dark,650,heading):''}</g>`;
 }
 const messages=[
 ['Acetyl-CoA','4C + 2C','Kết hợp'],
 ['Đổi cấu trúc','6C → 6C','Giữ đủ 6 carbon'],
 ['Tách CO₂','6C → 5C','+ 1 NADH'],
 ['Tách CO₂','5C → 4C','+ 1 NADH'],
 ['Tạo GTP','4C → 4C','hoặc ATP'],
 ['Oxy hóa','4C → 4C','+ 1 FADH₂'],
 ['Nhận H₂O','4C → 4C','Giữ đủ 4 carbon'],
 ['Tái sinh','4C → 4C','+ 1 NADH']
 ];
 const sums=[[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,1,0,0],[2,2,0,0],[2,2,0,1],[2,2,1,1],[2,2,1,1],[2,3,1,1]];
 const svg=plate('Chu trình acid citric, số carbon của tám chất và sản lượng tích lũy của một vòng',
   dot(230,160,112,'#eef3e7')+dot(230,160,92,'#fffdf6',faint)+tracks+
   '<g class="ec-bead">'+dot(0,0,12,'#e99d4166')+ball(0,0,7,gold,'#f3ac46')+'</g>'+nodes+
   '<g class="ec-center">'+label(230,116,'',19,teal,700)+label(230,146,'',23,dark,700)+label(230,213,'',17,red,700)+'</g>'+
   rep(6,j=>'<g class="ec-atom">'+ball(0,0,10)+'</g>')+tally(['CO₂','NADH','FADH₂','GTP hoặc ATP']));
 return {svg,draw(root,i,t){
  const f=step(.06,.81,t);
  const links=root.querySelectorAll('.ec-turn');
  links.forEach((n,j)=>n.setAttribute('stroke',i===j?gold:j<i?sea:faint));
  runner(root.querySelector('.ec-bead'),links[i],f);
  const dst=(i+1)%8;
  root.querySelectorAll('.ec-station').forEach((n,j)=>{
   const d=j===dst,s=j===i;
   ink(n.children[0],d?teal:s?'#ffe7c0':'#fff9ef');
   n.children[0].setAttribute('stroke',s?gold:teal);
   ink(n.children[1],d?'#ffffff':s?gold:teal);
   ink(n.children[2],d?teal:s?gold:dark);
   if(j===3)ink(n.children[3],d?teal:s?gold:dark);
  });
  root.querySelectorAll('.ec-center text').forEach((n,j)=>{if(n.textContent!==messages[i][j])n.textContent=messages[i][j]});
  const a=nC[i],b=nC[dst];
  root.querySelectorAll('.ec-atom').forEach((n,j)=>{
   const incoming=j>=a,leaving=j<a-b;
   const x=230+22*(j-(a-1)/2)-11*Math.abs(a-b)*f;
   const y=173+(incoming?17*(1-f):leaving?-18*f:0);
   move(n,x+(incoming?-(1-f)*16:0),y);
   n.setAttribute('opacity',j>=Math.max(a,b)?0:incoming?f:leaving?1-f:1);
  });
  updateTotals(root,i,t,sums);
 }};
}
registry.krebs={
 code:'vn05',part:4,title:'Chu trình Krebs',
 lead:'Tính trên một acetyl-CoA. Các chấm chỉ đếm carbon, không đánh dấu nguồn gốc từng nguyên tử.',
 steps:[
 ['Ghép hai khung carbon','Nhóm acetyl 2C kết hợp với oxaloacetate 4C tạo citrate 6C. Bước nối từ pyruvate nằm ngoài vòng này.'],
 ['Sắp xếp lại citrate','Citrate đổi thành isocitrate và vẫn giữ đủ sáu carbon.'],
 ['Lần đầu nhả CO₂','Isocitrate chuyển thành α-ketoglutarate 5C, giải phóng một CO₂ và tạo NADH đầu tiên.'],
 ['Thêm một carbon rời vòng','α-Ketoglutarate chuyển thành succinyl-CoA 4C, đồng thời tạo thêm một CO₂ và một NADH.'],
 ['Tạo GTP hoặc ATP','Khi succinyl-CoA thành succinate, phosphoryl hóa mức cơ chất tạo một GTP hoặc một ATP tùy enzyme.'],
 ['Chuyển electron qua FAD','Succinate thành fumarate. Quy ước ghi một FADH₂, nhưng FAD gắn với enzyme và truyền electron cho ubiquinone.'],
 ['Cộng nước','Fumarate nhận nước thành malate. Đây là biến đổi trên khung 4C.'],
 ['Khép vòng','Malate thành oxaloacetate, tạo NADH thứ ba và phục hồi chất nhận nhóm acetyl cho vòng sau.']
 ],
 question:'Hai CO₂ thoát ra trong vòng đầu có mang đúng hai carbon vừa theo acetyl-CoA vào không?',
 answer:'Không. Hai carbon mới vào vẫn còn trong chất trung gian sau vòng đầu. Số chấm thể hiện lượng carbon, không đánh dấu nguồn gốc từng nguyên tử.',
 make:wheel
};

function calvin(){
 const info=[
  ['3 RuBP + 3 CO₂','15 C + 3 C = 18 C','Rubisco gắn một CO₂ vào mỗi RuBP.'],
  ['6 phân tử 3-PGA','6 × 3 C = 18 C','Ba khung 6C tách thành sáu khung 3C.'],
  ['6 phân tử G3P','6 × 3 C = 18 C','Pha khử dùng 6 ATP và 6 NADPH.'],
  ['1 G3P rời chu trình','18 C − 3 C = 15 C','Năm G3P ở lại để tái sinh chất nhận.'],
  ['3 RuBP được tái sinh','5 × 3 C = 3 × 5 C','Thêm 3 ATP để phục hồi ba chất nhận.']
 ];
 const sums=[[0,0,0],[0,0,0],[0,0,0],[6,6,0],[6,6,1],[9,6,1]];
 const svg=plate('Chu trình Calvin. Ba carbon thu ròng và mười lăm carbon dành cho tái sinh chất nhận.',
  '<ellipse cx="230" cy="146" rx="217" ry="106" fill="#edf5df" stroke="#528567" stroke-width="2"/>'+
  '<ellipse cx="230" cy="146" rx="208" ry="98" fill="#f5f8e9" stroke="#8db698" stroke-width="1.2"/>'+
  [66,394].map(x=>group(x,147,rep(6,i=>`<ellipse cx="0" cy="${16-i*7}" rx="24" ry="6" fill="#b4d6a6" stroke="#79a581" stroke-width="1.4"/>`))).join('')+
  path('M101 84C59 114 65 181 100 205M88 203l12 2-2-12',teal,2.8)+
  path('M359 205C397 173 401 114 359 84M371 85l-12-1 3 12',teal,2.8)+
  '<g class="ec-title">'+label(230,27,'',22,teal,700)+label(230,273,'',21,dark,700)+label(230,298,'',17,dark,500)+'</g>'+
  rep(6,()=>'<g class="ec-pack"><rect x="-42" y="-17" width="84" height="34" rx="17" fill="#f2e0bc" stroke="#a46a2e" stroke-width="1.5"/></g>')+
  rep(18,()=>'<g class="ec-particle">'+ball(0,0,11)+'</g>')+
  '<g class="ec-net">'+label(389,258,'1 G3P',17,gold,700)+'</g>'+
  '<g class="ec-hint">'+label(172,70,'RuBP',15,teal,700)+label(321,71,'CO₂',15,gold,700)+'</g>'+
  tally(['ATP đã dùng','NADPH đã dùng','G3P ròng']));
 function locate(a,j){
  const n=j%6,k=Math.floor(j/6),y=97+k*49;
  if(a===0)return [n===5?331:211+(n-2)*26,y];
  if(a===1)return [230+(n-2.5)*26,y];
  if(a===2||a===3)return [(n<3?169:291)+(n%3-1)*26,y];
  if(j>=15)return [371+(j%3-1)*26,221];
  if(a===4)return [(j%6<3?169:291)+(j%3-1)*26,y];
  return [230+(j%5-2)*26,97+Math.floor(j/5)*49];
 }
 // Numbering in the display follows groups of carbon, not atom labels.
 return {svg,draw(root,i,t){
   const f=step(.08,.85,t);
   root.querySelectorAll('.ec-title text').forEach((n,k)=>{if(n.textContent!==info[i][k])n.textContent=info[i][k]});
   const coords=[];
   root.querySelectorAll('.ec-particle').forEach((n,j)=>{
    const a=locate(i,j),b=locate(i+1,j);
    const drift=i===2?Math.sin(Math.PI*step(.02+.021*j,.46+.026*j,t)):0;
    const x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f-(i===4?13*Math.sin(f*Math.PI)*Math.cos(j):0)-drift*5;
    n.setAttribute('opacity',i===4&&j>=15?1-f:1);
    coords.push([x,y]);move(n,x,y);
    const light=(i===0&&j%6===5&&f<.83)||(i>=3&&j>=15)||drift>.72;
    ink(n.children[1],light?gold:teal);ink(n.children[2],light?'#f0b144':sea);
   });
   root.querySelectorAll('.ec-pack').forEach((n,j)=>{
     let size=3,opacity=1;
     if(i===0){size=5;opacity=1-f}
     if(i===1)opacity=f;
     if(i===4&&j!==5){size=f>.5?5:3;opacity=Math.abs(2*f-1)}
     if(i===4&&j===5)opacity=1-f;
     if(size===5&&j>=3)opacity=0;
     const idx=size===5?(i===0?j*6+2:j*5+2):j*3+1;
     const [x,y]=coords[idx]||[0,0];move(n,x,y);n.setAttribute('opacity',opacity);
     const rect=n.firstChild;
     rect.setAttribute('width',size===5?138:84);rect.setAttribute('x',size===5?-69:-42);
     ink(rect,i>=3&&j===5?'#ffe2ad':i===1||i===2&&f<.5?'#f7e8d1':'#d6eade');
     rect.setAttribute('stroke',i>=3&&j===5?gold:i===1||i===2&&f<.5?'#b48a5b':sea);
   });
   root.querySelector('.ec-net').setAttribute('opacity',i===3?f:i===4?1-f:0);
   root.querySelector('.ec-hint').setAttribute('opacity',i===0?1-f:0);
   updateTotals(root,i,t,sums);
 }};
}
registry.calvin={
 code:'vn06',part:5,title:'Chu trình Calvin',
 lead:'Trong chất nền lục lạp, mỗi chấm là một carbon. Theo tổng số chấm khi cố định ba CO₂.',
 steps:[
 ['Gắn CO₂ vào chất nhận','Ba RuBP, mỗi phân tử 5C, nhận ba CO₂ nhờ Rubisco. Ba sản phẩm 6C chỉ tồn tại thoáng qua.'],
 ['Tách đôi','Mỗi khung 6C không bền tách thành hai phân tử 3-phosphoglycerate (3-PGA).'],
 ['Dùng ATP và NADPH','Sáu 3-PGA được phosphoryl hóa rồi khử thành sáu G3P, vẫn giữ tổng cộng 18 carbon.'],
 ['Rút phần thu ròng','Một G3P tương đương 3 carbon rời vòng. Năm G3P còn lại đủ 15 carbon cho bước tiếp.'],
 ['Phục hồi chất nhận','Năm G3P được sắp xếp lại và dùng thêm ba ATP để tái sinh ba RuBP. Cả lượt tốn 9 ATP và 6 NADPH.']
 ],
 question:'Nếu lấy cả sáu G3P ra, lượt cố định CO₂ tiếp theo thiếu gì?',
 answer:'Sẽ không còn đủ 15 carbon để tái sinh ba RuBP. Ba carbon thu ròng cho biết lượng tăng thêm, không xác định nguồn gốc từng nguyên tử trong G3P.',
 make:calvin
};

function glycolysis(){
 const compounds=['Glucose','G6P','F6P','F1,6BP','G3P + DHAP','2 G3P','2 × 1,3-BPG','2 × 3-PG','2 × 2-PG','2 PEP','2 pyruvate'];
 const notes=[['− 1 ATP','Gắn phosphate'],['0 ATP','Đổi cấu trúc'],['− 1 ATP','Gắn phosphate thứ hai'],['6C → 3C + 3C','Tách đôi'],['DHAP → G3P','Hai phân tử giống nhau'],['+ 2 NADH','Nhận phosphate vô cơ'],['+ 2 ATP','Chuyển phosphate'],['3-PG → 2-PG','Dời phosphate'],['− 2 H₂O','Tách nước'],['+ 2 ATP','Thu ATP lần cuối']];
 const sums=[[0,0,0,0],[1,0,-1,0],[1,0,-1,0],[2,0,-2,0],[2,0,-2,0],[2,0,-2,0],[2,0,-2,2],[2,2,0,2],[2,2,0,2],[2,2,0,2],[2,4,2,2]];
 const y=i=>20+27*i;
 const left=i=>i<4?54:38,right=i=>i<4?54:70;
 const stations=compounds.map((name,i)=>'<g class="ec-fork">'+(i<4?dot(54,y(i),6,mint,teal,1.6):dot(38,y(i),6,mint,teal,1.6)+dot(70,y(i),6,mint,teal,1.6))+
  label(19,y(i)+5,i||'•',14,soft)+label(90,y(i)+5,name,16,soft,600,'start')+'</g>').join('');
 const svg=plate('Mười bước đường phân. Một phân tử sáu carbon chia thành hai phân tử ba carbon.',
   path('M210 12V299',faint)+
   '<rect class="ec-bar" x="5" y="0" width="199" height="25" rx="12.5" fill="#d9eadf"/>'+
   path(`M54 ${y(0)}V${y(3)}L38 ${y(4)}V${y(10)}M54 ${y(3)}L70 ${y(4)}V${y(10)}`,'#90b7aa',3)+stations+
   rep(2,()=>'<g class="ec-track">'+ball(0,0,7,gold,'#f5b84a')+'</g>')+
   '<g class="ec-heading">'+label(335,35,'',17,teal,700)+label(335,69,'',21,dark,700)+label(335,232,'',22,red,700)+label(335,260,'',16,dark,600)+'</g>'+
   '<ellipse cx="335" cy="145" rx="111" ry="60" fill="#fffdf7" stroke="#d4c7af" stroke-width="1.4"/>'+
   rep(6,j=>'<g class="ec-chain">'+ball(0,0,14,teal,sea)+label(0,5,'C',14,'#fff',700)+'</g>')+
   rep(4,()=>'<g class="ec-P">'+path('M0 0v10',gold,2)+dot(0,-6,11,'#ffd48b',gold,1.5)+label(0,-1,'P',14,dark,700)+'</g>')+
   label(335,293,'P = nhóm phosphate',15,soft,500)+tally(['ATP chi','ATP thu','ATP ròng','NADH']));
 const phosphates=[[],[5],[5],[5,0],[5,0],[5,0],[5,0,2,3],[5,0],[4,1],[4,1],[]];
 return {svg,draw(root,i,t){
  const f=step(.08,.82,t);
  const status=[i<3?'ĐẦU TƯ':i<5?'TÁCH VÀ ĐỔI DẠNG':'THU NĂNG LƯỢNG',i<3?'1 khung 6C':'2 khung 3C',...notes[i]];
  root.querySelectorAll('.ec-heading text').forEach((n,k)=>{if(n.textContent!==status[k])n.textContent=status[k]});
  root.querySelector('.ec-bar').setAttribute('y',y(i+1)-13);
  root.querySelectorAll('.ec-fork').forEach((n,j)=>{
    ink(n.lastChild,i+1===j?teal:i===j?gold:soft);
    n.lastChild.setAttribute('font-weight',i+1===j?750:550);
    ink(n.firstChild,j<=i+1?teal:mint);if(j>=4)ink(n.children[1],j<=i+1?teal:mint);
  });
  root.querySelectorAll('.ec-track').forEach((n,j)=>{
    const xx=j?right:left;
    move(n,xx(i)+(xx(i+1)-xx(i))*f,y(i)+27*f);
    n.setAttribute('opacity',j&&i<3?0:1);
  });
  const split=i<3?0:i===3?f:1;
  const px=j=>335+(j-2.5)*30+(j<3?-13:13)*split;
  root.querySelectorAll('.ec-chain').forEach((n,j)=>{
   move(n,px(j),158+((i===1||i===4&&j>=3)?8*Math.sin(Math.PI*f)*Math.cos(j):0));
  });
  root.querySelectorAll('.ec-P').forEach((n,j)=>{
   const a=phosphates[i][j],b=phosphates[i+1][j];
   if(a===undefined&&b===undefined){move(n,335,130);n.setAttribute('opacity',0);return}
   const g=(j>=2||i===9)?f:step(.15,.85,t);
   const fade=a===undefined?g:b===undefined?1-g:1;
   n.setAttribute('opacity',fade);
   move(n,px(a??b)+(px(b??a)-px(a??b))*g,134-22*(1-fade));
  });
  updateTotals(root,i,t,sums);
 }};
}
registry['duong-phan']={
 code:'vn05',part:3,title:'Mười bước đường phân',
 lead:'Tính từ một glucose. Sau bước 5, mỗi bước còn lại diễn ra hai lượt trên hai phân tử G3P.',
 steps:[
 ['Glucose → G6P','Hexokinase dùng một ATP để chuyển glucose thành glucose-6-phosphate.'],
 ['G6P → F6P','Glucose-6-phosphate được sắp xếp lại thành fructose-6-phosphate, vẫn đủ sáu carbon.'],
 ['F6P → F1,6BP','Phosphofructokinase dùng ATP thứ hai để tạo fructose-1,6-bisphosphate.'],
 ['Chia đường 6C','Hai sản phẩm 3C là glyceraldehyde-3-phosphate (G3P) và dihydroxyacetone phosphate (DHAP).'],
 ['Đưa về cùng một dạng','DHAP đổi thành G3P. Từ một glucose, hai G3P cùng đi tiếp.'],
 ['Oxy hóa G3P','Mỗi G3P nhận một phosphate vô cơ và bị oxy hóa thành 1,3-bisphosphoglycerate, tạo một NADH.'],
 ['Lấy lại hai ATP','Mỗi 1,3-BPG chuyển một phosphate cho ADP, tạo ATP và 3-phosphoglycerate (3-PG).'],
 ['Dời phosphate','Phosphate chuyển từ carbon số 3 sang carbon số 2, tạo 2-phosphoglycerate (2-PG).'],
 ['Tạo PEP','Mỗi 2-PG mất một phân tử nước để tạo phosphoenolpyruvate (PEP).'],
 ['Hai pyruvate','Mỗi PEP chuyển phosphate cho ADP, tạo ATP và pyruvate. Tổng thu 4 ATP, trừ 2 ATP đã chi, lãi 2 ATP.']
 ],
 question:'Ở bước 6, hai phosphate được thêm vào mà không phải chi thêm ATP. Chúng đến từ đâu?',
 answer:'Đó là phosphate vô cơ. Bước 6 tạo NADH. Hai bước chuyển phosphate cho ADP để tạo ATP là bước 7 và bước 10, mỗi bước diễn ra hai lượt.',
 make:glycolysis
};
})();

