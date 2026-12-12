/* Direction at one fork and two alternative fates of a secretory protein. */
(() => {
 'use strict';
 const db=window.NhoVong ||= {};
 const ink='#362a24',navy='#365979',dark='#115d55',teal='#218b7d',amber='#a55213',orange='#e7a346',brick='#a63e28';
 const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
 const phase=(a,b,t)=>ease((t-a)/(b-a));
 const blend=(a,b,f)=>a+(b-a)*f;
 const rep=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('');
 const circle=(x,y,r,c,b='none',w='1')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${b}" stroke-width="${w}"/>`;
 const shape=(d,s,w=1,c='none',attr='')=>`<path d="${d}" stroke="${s}" fill="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${attr}/>`;
 const word=(x,y,v,n=17,c=ink,w=600,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${n}" font-weight="${w}" fill="${c}">${v}</text>`;
 const group=(name,content)=>`<g class="mv-${name}">${content}</g>`;
 const q=(root,className)=>root.querySelector('.mv-'+className);
 function move(node,x,y,opacity=1,rotate=0){node.setAttribute('transform',`translate(${x} ${y}) rotate(${rotate})`);node.setAttribute('opacity',opacity)}
 const write=(root,name,content)=>{const node=q(root,name).firstChild;if(node.textContent!==content)node.textContent=content};
 const svg=(title,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 365" font-family="Segoe UI,Arial,sans-serif" role="img" aria-label="${title}"><title>${title}</title><rect width="460" height="365" fill="#fff9ef"/>${body}</svg>`;
 const tag=(x,y,c,name)=>shape(`M${x} ${y-5}h20`,c,6)+word(x+29,y,name,16,ink,600,'start');
 const arrow=(x,y,dx,c)=>shape(`M${x} ${y}h${dx}m${-Math.sign(dx)*8} -6l${Math.sign(dx)*8} 6l${-Math.sign(dx)*8} 6`,c,2.8);
 function dna(){
  const cap=shape('M-20 -13Q-8 -27 6 -18C26 -22 24 -5 14 -1L5 1C-1 7 -3 9 -16 6Q-33 -2 -20 -13Z','#75482d',1.7,'#efc68e')+
   shape('M-14 -12Q-8 -15 1 -12M8 -14Q15 -15 15 -11','#fff1ce',3);
  const staticArt=
   group('heading',word(230,29,'',21,dark,700))+
   shape('M28 45H432','#dfc7ab')+
   group('bases',rep(37,()=>shape('', '#93acbc',3)))+
   group('old',shape('',navy,6)+shape('',navy,6))+
   group('new',rep(4,()=>shape('',teal,6)))+
   group('tail',shape('',teal,6))+
   group('primer',rep(3,()=>shape('',amber,6)))+
   group('point',rep(3,()=>circle(0,0,4.2,'#fff9ef',teal,2.4)))+
   group('enzyme',cap)+group('end',word(0,0,'3′',18,dark,750))+
   word(22,94,'3′',18,navy,700)+word(22,240,'5′',18,navy,700)+
   word(22,119,'5′',18,dark,700)+word(22,215,'3′',18,dark,700)+
   group('top5',word(0,0,'5′',18,navy,700))+
   group('bot3',word(0,0,'3′',18,navy,700))+
   group('top3',word(0,0,'3′',18,dark,700))+
   group('bot5',word(0,0,'5′',18,dark,700))+
   group('top',word(105,72,'Liên tục',17,dark,700)+arrow(153,66,52,teal))+
   group('bot',word(133,263,'Gián đoạn',17,dark,700)+arrow(74,257,-36,teal))+
   group('advance',word(99,169,'Chạc tiến',16,navy,700)+arrow(149,164,39,navy))+
   group('glue',rep(3,()=>circle(0,0,9,'#fcbe4b65',amber,2)))+
   group('sub',word(230,298,'',17,ink,600))+
   shape('M22 317H438','#dec8ae')+
   tag(23,345,navy,'Khuôn cũ')+tag(170,345,teal,'DNA mới')+tag(320,345,amber,'Mồi RNA');
  const headings=['Hai khuôn ngược chiều','Kéo dài theo chạc','Một đoạn chạy ngược chạc','Thêm đoạn Okazaki','Thay mồi và nối mạch','Hai phân tử DNA con'];
  const explain=['Một chạc mở sang phải.','DNA polymerase chỉ thêm vào đầu 3′.','Mồi ở gần chạc, đầu 3′ chạy sang trái.','Các đoạn đều tổng hợp theo chiều 5′ → 3′.','Ligase hàn kín chỗ đứt trên khung DNA.','Mỗi DNA con có một mạch cũ và một mạch mới.'];
  const strand=(node,x,u,y)=>node.setAttribute('d',u-x>0.05?`M${x} ${y}H${u}`:'');
  const point=(node,x,y)=>{node.setAttribute('cx',x);node.setAttribute('cy',y)};
  return {svg:svg('Tại một chạc DNA mở sang phải, mạch mới phía trên kéo dài liên tục và mạch mới phía dưới được tổng hợp từng đoạn.',staticArt),
   draw(root,i,t){
    const f=phase(.06,.87,t);
    const fork=[blend(196,300,f),300,300,blend(300,406,phase(.02,.43,t)),406,blend(406,507,f)][i];
    const lead=[92,blend(92,216,f),216,blend(216,322,phase(.03,.55,t)),322,blend(322,414,f)][i];
    const near=x=>phase(fork-76,fork,x);
    const top=x=>88+63*near(x),low=x=>234-57*near(x);
    const lanes=q(root,'old').children;
    [top,low].forEach((fn,j)=>lanes[j].setAttribute('d','M'+rep(94,k=>(42+k*4)+' '+fn(42+k*4)+' ')));
    const a=i<2?202:i===2?blend(180,101,phase(.19,.9,t)):101;
    const b=i<3?309:i===3?blend(287,207,phase(.52,.91,t)):207;
    const finish=i===4?phase(.07,.55,t):i>4?1:0;
    const last=i===5?phase(.22,.86,t):0;
    const p1=i===2?phase(.03,.19,t):i>2?1:0;
    const p2=i===3?phase(.41,.52,t):i>3?1:0;
    const ranges=[
       [42,lead,114],[42,80,208],
       [blend(a,80,finish),180,208],
       [blend(b,180,finish),287,208]
    ];
    const parts=q(root,'new').children;
    ranges.forEach((v,j)=>strand(parts[j],...v));
    const primers=q(root,'primer').children;
    strand(primers[0],80,blend(101,80,finish),208);
    strand(primers[1],202-22*p1,blend(202,180,finish),208);
    strand(primers[2],309-22*p2,i===5?Math.max(287,Math.min(309,414-127*last)):309,208);
    const completion=q(root,'tail').firstChild;
    strand(completion,414-127*last,414,208);
    const bars=q(root,'bases').children;
    for(let k=0;k<37;k++){
      const x=48+10*k,d=near(x);
      const bottom=x<=101||(x>=(p1===1?a:202-22*p1)&&x<=206)||(x>=(p2===1?b:309-22*p2)&&x<=309)||(i===5&&x>=414-127*last);
      const y1=top(x),y2=low(x);
      if(d>.99)bars[k].setAttribute('d',`M${x} ${y1}V${y2}`);
      else bars[k].setAttribute('d',`M${x} ${y1}v${x<=lead?26:9}M${x} ${y2}v${bottom?-26:-9}`);
    }
    const tips=q(root,'point').children;
    [lead,a,b].forEach((x,j)=>{
     point(tips[j],x,j===0?114:208);
     tips[j].setAttribute('opacity',j===0||j===1&&i===2&&p1>.99||j===2&&i===3&&p2>.99?1:0);
    });
    const polX=i===1?lead:i===2?a:b;
    move(q(root,'enzyme'),polX,i===1?103:219,i===1||i===2&&p1>.96||i===3&&p2>.96?1:0,i===1?0:180);
    move(q(root,'end'),polX-3,191,i===2&&p1>.96||i===3&&p2>.96?1:0);
    move(q(root,'top3'),lead+19,127,1);
    move(q(root,'top5'),438,top(414)+6);
    move(q(root,'bot3'),438,low(414)+6);
    move(q(root,'bot5'),438,214,last);
    q(root,'advance').setAttribute('opacity',i===5?1-f:i===0?f:1);
    const clamps=q(root,'glue').children;
    [80,180,287].forEach((x,j)=>{
     point(clamps[j],x,208);
     clamps[j].setAttribute('opacity',j===2?0:i===4?phase(.55,.76,t):0);
    });
    write(root,'heading',headings[i]);write(root,'sub',explain[i]);
   }
  };
 }
 db['sao-chep']={
   code:'shpt-ch-02',part:2,title:'Chạc sao chép DNA',
   lead:'Theo một chạc đi sang phải. Hai mạch mới được vẽ lần lượt để dễ nhìn, trong tế bào chúng được tổng hợp phối hợp.',
   steps:[
    ['Tách hai mạch khuôn','Khuôn phía trên chạy 3′ → 5′ từ trái sang phải. Khuôn phía dưới chạy ngược chiều.'],
    ['Tổng hợp liên tục','Ở mạch trên, DNA polymerase kéo dài đầu 3′ của mạch mới sang phải, cùng hướng chạc tiến.'],
    ['Đặt mồi gần chạc','Ở mạch dưới, một mồi RNA cung cấp đầu 3′. Đoạn DNA mới kéo dài sang trái, xa chạc.'],
    ['Lặp lại ở phần vừa mở','Chạc tiến thêm làm lộ khuôn mới. Một mồi khác khởi đầu đoạn Okazaki kế tiếp, vẫn theo chiều 5′ → 3′.'],
    ['Khép các chỗ đứt','Sau khi mồi được loại bỏ và phần thiếu được điền bằng DNA, ligase nối các đoạn liền kề.'],
    ['Nhận diện bán bảo tồn','Mỗi DNA con có một mạch cũ và một mạch mới. Hình chỉ minh họa một vùng DNA.']
   ],
   question:'Đoạn Okazaki mọc sang trái trên hình. Có phải DNA polymerase đang tổng hợp 3′ → 5′?',
   answer:'Không. Mũi tên sang trái mô tả hướng trên hình, còn chiều hóa học luôn là 5′ → 3′ vì nucleotide được gắn vào đầu 3′.',
   make:dna
 };

 function quality(){
   const wall='M-12 77C85 57 142 77 224 65C298 54 320 103 304 152C287 207 214 171 185 190C149 211 58 176 -12 209';
   const vesicle=circle(0,0,32,'#ecf7ed','#1c796d',3)+circle(0,0,27,'none','#7daf9c',2);
   const chaperone=shape('M-52 11Q-74 -8 -51 -21Q-40 -30 -29 -17L-24 -4Q-27 10 -39 4L-41 14Z','#8a481b',2,'#f5cc86')+shape('M-50 -11Q-44 -17 -38 -10','#fff6d7',3);
   const protein=rep(15,j=>group('unit',circle(0,0,5.6,j%4===1?'#f3b96b':j%3===1?'#a5ded4':'#45a99d',dark,1.5)+circle(-1.3,-2,1.5,'#fffffba0')));
   const golgi=rep(5,k=>{
    const x=384+k*12,y=133;
    return shape(`M${x} ${y-45}q-17 5 -8 26q10 21 -2 44q-12 28 5 27q11 1 9 -15q-3 -9 5 -26q7 -19 -5 -39q10 -19 -4 -17Z`,'#915531',1.4,k%2?'#f1b876':'#f2ce94');
   })+circle(401,71,7,'#edc084','#915531')+circle(425,196,6,'#f1b876','#915531');
   const chamber=rep(4,k=>`<rect x="${245+k*16}" y="${246+(k===1||k===2?3:0)}" width="17" height="${k===1||k===2?34:40}" rx="6" fill="${k%2?'#819bb7':'#9ebbd6'}" stroke="#344f72" stroke-width="1.7"/>`)+
      shape('M237 266h80','#2f5270',6)+shape('M237 266h80','#a7bfd3',2);
   const scene=group('title',word(230,28,'',21,dark,700))+
     shape(wall,teal,8,'#e3f2e9')+shape(wall,'#a4d4be',3)+
     word(71,55,'Lưới nội chất',16,dark,700)+word(393,54,'Golgi',16,amber,700)+golgi+
     word(36,230,'Bào tương',16,navy,650,'start')+
     pathChannel()+chamber+word(278,305,'Proteasome',16,navy,650)+
     group('receptor',word(156,178,'Chaperone',15,amber,650))+
     group('clamp1',chaperone)+group('clamp2',chaperone)+
     group('sack',vesicle)+group('route',arrow(208,128,51,dark))+
     group('ERAD',word(203,230,'ERAD',16,brick,700)+arrow(190,243,33,brick))+
     group('trace',shape('',dark,5))+
     protein+
     group('summary',word(230,344,'',17,ink,650))+
     shape('M20 318H440','#dbc7ae');
   function pathChannel(){
     return shape('M116 191v18M153 191v18',dark,12)+shape('M116 191v18M153 191v18','#69ab92',6)+shape('M126 198h16','#e3f2e9',10);
   }
   const lab=['Một chuỗi chưa đạt','Chaperone hỗ trợ gấp lại','Ngả A · Gấp đúng','Ngả B · Vẫn sai cấu hình','Phân cắt ở bào tương'];
   const note=['Protein chưa đạt được giữ ở lưới nội chất.','Chuỗi còn cơ hội đạt cấu hình phù hợp.','Túi vận chuyển đưa protein về Golgi.','ERAD đưa chuỗi lỗi ra bào tương.','Proteasome cắt chuỗi thành các đoạn ngắn.'];
   return {svg:svg('Hai ngả sau kiểm soát gấp protein tại lưới nội chất. Gấp đúng rồi tới Golgi, hoặc chuyển ra bào tương để phân hủy.',scene),draw(root,i,t){
     const f=phase(.07,.88,t);
     write(root,'title',lab[i]);write(root,'summary',note[i]);
     const clamped=i===0?f:i===1?1-phase(.54,.87,t):i===3?1-phase(.03,.29,t):0;
     move(q(root,'clamp1'),154-12*(1-clamped),125,clamped);
     move(q(root,'clamp2'),154+12*(1-clamped),125,clamped,180);
     q(root,'receptor').setAttribute('opacity',clamped);
     const transport=i===2?phase(.07,.86,t):0;
     const cx=154+184*transport,cy=125-20*Math.sin(Math.PI*transport);
     move(q(root,'sack'),cx,cy,i===2?phase(.51,.79,t):0);
     q(root,'route').setAttribute('opacity',i===2?1-phase(.12,.32,t):0);
     q(root,'ERAD').setAttribute('opacity',i===3?f:i===4?1:0);
     const pts=[];
     root.querySelectorAll('.mv-unit').forEach((n,j)=>{
       const angle=j*1.72;
       const s=(j-7)/7;
       const fold=i===0?0:i===1?f:i===2?1:0;
       const dist=6+j*.98;
       let x=cx+blend(42*s,Math.cos(angle)*dist,fold);
       let y=cy+blend(15*Math.sin(j*.98+f*2.8)+7*Math.cos(j*.5),Math.sin(angle)*dist,fold);
       let opacity=1;
       if(i===3){
         const g=phase(.12+j*.022,.57+j*.022,t);
         x=blend(x,135+5*Math.sin(angle),g);
         y=blend(y,183,g);
         const h=phase(.47+j*.015,.73+j*.015,t);
         x=blend(x,135+3*Math.cos(angle),h);
         y=blend(y,230,h);
         const end=phase(.68,.99,t);
         x=blend(x,211-j*5.8,end);
         y=blend(y,265+6*Math.sin(j*.88),end);
       }
       if(i===4){
        const transit=phase(.04+j*.015,.76+j*.015,t);
        const frag=Math.floor(j/3),k=j%3;
        x=blend(211-j*5.8,398-k*9-9*frag,transit);
        y=blend(265+6*Math.sin(j*.88),266,phase(.04,.32,t))+phase(.53,.96,transit)*(-40+frag*20+Math.sin(j*2)*4);
        opacity=x>246&&x<307?.18:1;
       }
       move(n,x,y,opacity);
       pts.push([x,y]);
     });
     q(root,'trace').firstChild.setAttribute('d',pts.map(([x,y],j)=>(j===0||i===4&&(j%3===0||x>243&&x<330)?'M':'L')+x+' '+y).join(' '));
   }};
 }
 db['gap-cuon']={
  code:'shpt-ch-06',part:3,title:'Gấp lại hay phân hủy?',
  lead:'Theo một protein của đường tiết trong lưới nội chất (ER). Hai ngả A và B là hai khả năng thay thế nhau.',
  steps:[
   ['Tạm giữ','Một chuỗi chưa gấp đúng có thể được giữ lại trong ER thay vì vào túi vận chuyển.'],
   ['Gấp lại','Chaperone hỗ trợ chuỗi gấp lại. Nếu đạt cấu hình phù hợp, protein có thể qua khâu kiểm soát.'],
   ['A · Đạt yêu cầu','Protein gấp đúng rời ER trong túi hướng về Golgi. Nhìn thấy nó trong túi chưa chứng minh được hoạt tính ở đích.'],
   ['B · Xét lại từ lúc còn sai','Nếu protein vẫn sai cấu hình, một khả năng là ERAD, con đường đưa protein lỗi khỏi ER để thải bỏ.'],
   ['Phân hủy','Trong ngả ERAD minh họa, proteasome ở bào tương phân giải chuỗi. Proteasome là phức hợp protein, khác với bào quan lysosome.']
  ],
  question:'Có 20 phân tử bị giữ ở ER, sau đó còn 8 và không có phân tử mới vào nhóm. Cả 12 phân tử còn lại đã được tiết ra chưa?',
  answer:'Chưa thể kết luận. Tổng số rời nhóm là 12, gồm cả khả năng gấp đạt và bị phân giải. Cần biết lượng protein trưởng thành tới đích.',
  make:quality
 };
})();

