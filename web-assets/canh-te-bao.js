/* Cell biology. The player supplies normalized time, including pauses and seeking. */
(() => {
'use strict';
const scenes = window.SinhCanh ||= {};
let count=0;
const ink='#3d3027', blue='#145968', pine='#105c53', rust='#a44023', gold='#925009';
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const TAU=Math.PI*2, minmax=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=minmax(x);return x*x*(3-2*x)};
const seg=(t,a,b)=>ease((t-a)/(b-a)),fade=(t,a,b,d=.14)=>minmax(Math.min(t-a,b-t)/d);
const dot=(x,y,r,color,extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" ${extra}/>`;
const ellipse=(x,y,w,h,color,extra='')=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${color}" ${extra}/>`;
const path=(d,c,w=1,extra='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" ${extra}/>`;
const group=(tr,s,extra='')=>`<g transform="${tr}" ${extra}>${s}</g>`;
const move=(x,y)=>`translate(${x} ${y})`;
const tag=(n,s='')=>`<g data-cell="${n}">${s}</g>`;
const txt=(x,y,s,sz=15,c=ink,b=650,extra='')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" font-weight="${b}" fill="${c}" ${extra}>${s}</text>`;
const tip=(x,y,a,c)=>group(`translate(${x} ${y}) rotate(${a})`,`<path d="M0 0L-9 -5 -7 0 -9 5Z" fill="${c}"/>`);
const iconH=dot(0,0,8.4,'url(#@proton)','stroke="#b26216" stroke-width=".9"')+path('M-3.6 0H3.6 M0 -3.6V3.6','#67370a',1.65);
const pigment=[['film','#dff9e9','#a2d9ca','#57a799'],['gold','#fff4ba','#faca6d','#d68937'],['proton','#fff8b7','#ffd463','#f4a531'],['deep','#8bccba','#2a9281','#14605a'],['rust','#ffcb9d','#e7804c','#ac4827'],['aqua','#eaffff','#77d8e2','#229bb7'],['plum','#e3cde7','#aa8bbc','#70517c']];
function scene(label,body,paint){
 const id='cell-bio-'+(++count)+'-';
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" role="img" aria-label="${label}" width="400" height="300" style="display:block;width:100%;height:auto;background:#fff8ed;font-family:'Segoe UI',Arial,sans-serif" stroke-linecap="round" stroke-linejoin="round">
 <defs>${pigment.map(([name,a,b,c])=>`<radialGradient id="@${name}" cx=".37" cy=".28" r=".8"><stop stop-color="${a}"/><stop offset=".7" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`).join('')}
 <pattern id="@flecks" width="89" height="71" patternUnits="userSpaceOnUse">${rep(47,i=>dot((i*43)%89,(i*i*3+11*i)%71,i%3*.18+.26,i%2?'#9c6933':'#553d23','opacity=".115"'))}</pattern></defs>
 <rect width="400" height="300" fill="#fff8ed"/><rect width="400" height="300" fill="url(#@flecks)"/>${body}</svg>`.replaceAll('@',id);
 let prev,nodes;
 return {svg,draw(root,t){
  const svgNode=root.querySelector('svg');
  if(prev!==svgNode){prev=svgNode;nodes=Object.fromEntries([...root.querySelectorAll('[data-cell]')].map(n=>[n.dataset.cell,n]))}
  if(svgNode)paint(nodes,minmax(t));
 }};
}
const transform=(node,tr,op=1)=>{node.setAttribute('transform',tr);opacity(node,op)};
const opacity=(node,v)=>node.setAttribute('opacity',minmax(v));
const outline=(color,w=1.2)=>`stroke="${color}" stroke-width="${w}"`;
const pentagon=`<path d="M0 -5 5 -1 3 4 -3 4 -5 -1Z" fill="url(#@gold)" stroke="#985a19" stroke-width="1"/><path d="M-2.7 -1 0 -3 2 -.8" fill="none" stroke="#ffefbd"/>`;
const organelles=rep(16,i=>{
 const a=i*2.39996,r=12+Math.sqrt(i)*13;
 return group(move(r*Math.cos(a),r*Math.sin(a))+' rotate('+i*47+')',pentagon)
});
scenes.vn03=()=>{
 const wall=dot(0,0,73,'url(#@film)',outline(pine,2))+dot(0,0,67,'none',outline('#428979',1.2))+
 rep(68,i=>group('rotate('+(i*360/68)+')',dot(0,70,1.6,'#237d70')+dot(0,70,.65,'#e3f6e4')))+organelles;
 const arrows=rep(4,i=>group('rotate('+i*90+')',path('M-7 -103V-59',blue,2.2)+tip(-7,-57,90,blue)+path('M7 -59V-103',blue,2.2)+tip(7,-105,-90,blue)));
 const body=tag('label',txt(134,28,'Nhược trương',19,pine,700))+
 group(move(134,149),rep(15,i=>tag('out'+i,group(move(110*Math.cos((i*5%16+.5)*TAU/16),100*Math.sin((i*5%16+.5)*TAU/16)),pentagon)))+
 tag('cell',wall)+dot(0,0,73,'none','stroke="#774927" stroke-width="1.3" stroke-dasharray="3 5" opacity=".85"')+
 tag('arrows',arrows)+rep(16,i=>tag('water'+i,dot(0,0,4.2,'url(#@aqua)',outline(blue,.9))))+
 rep(4,i=>group('rotate('+i*90+')',tag('net'+i,path('M0 -105V-58',blue,3.1)+tip(0,-55,90,blue)))) )+
 path('M252 37V253','#dfccb3')+
 txt(324,53,'Dịch ngoài',15,ink)+tag('conc',txt(324,83,'250',27,gold,710))+txt(324,103,'mOsm/L',14,gold,510)+
 path('M274 122H374','#dfccb3')+txt(324,150,'Thể tích',15,ink)+tag('pct',txt(324,181,'100%',27,pine,710))+
 `<rect x="271" y="201" width="106" height="10" rx="5" fill="#e8dfd1"/><rect data-cell="bar" x="271" y="201" width="85" height="10" rx="5" fill="#248576"/>`+
 path('M355.8 196V216','#674d3d',1.5)+txt(354,233,'100%',13,ink,540)+
 group(move(60,278),dot(0,0,4.4,'url(#@aqua)',outline(blue)))+txt(89,283,'H₂O',15,blue)+group(move(139,278),pentagon)+txt(185,283,'Chất tan',14,gold)+path('M238 278h25','#774927',1.5,'stroke-dasharray="3 4"')+txt(314,283,'Ban đầu',14,ink);
 return scene('Ba tế bào giống nhau có nồng độ ban đầu 300 mOsm/L trong ba dịch khác nhau.',body,(n,t)=>{
   const k=Math.min(2,Math.floor(3*t)),s=t*3-k,q=seg(s,.04,.85),diff=[1,0,-1][k],vol=1+.2*q*diff;
   n.label.firstChild.textContent=['Nhược trương','Đẳng trương','Ưu trương'][k];
   n.conc.firstChild.textContent=[250,300,375][k];
   n.pct.firstChild.textContent=Math.round(vol*100)+'%';
   n.bar.setAttribute('width',84.8*vol);
   transform(n.cell,'scale('+Math.cbrt(vol)+')');
   for(let i=0;i<15;i++) opacity(n['out'+i],i<[10,12,15][k]?1:0);
   for(let i=0;i<4;i++) transform(n['net'+i],diff<0?'translate(0 -160) scale(1 -1)':'',diff?(1-seg(q,.46,.58))*.96:0);
   opacity(n.arrows,diff ? .7*seg(q,.58,.83) : .7);
   for(let i=0;i<16;i++){
    const inward=i%2===0;
    const drift=diff*(inward?1:-1)*.65;
    const p=(i*.217 +2.5*(s+drift*(s-s*s+s*s*s/3)))%1;
    const a=(i+.5)*TAU/16+.024*Math.sin(4*p+i);
    const r=47+53*(inward?1-p:p);
    transform(n['water'+i],move(r*Math.cos(a),r*Math.sin(a)),fade(p,0,1,.12))
   }
 });
};
function membrane(x,y,n,angle=0,scale=1){
 const one=path('M-1.7 0L-2 8l1 3 -1.8 7M1.6 0l1 8 -1.2 3 1.4 7','#bd834e',1.5)+dot(0,0,3.8,'url(#@gold)',outline('#9e672f',.8));
 return group(move(x,y)+' rotate('+angle+') scale('+scale+')',`<rect x="-5" y="-20" width="${n*10}" height="40" fill="#f8e2b8"/>`+
 rep(n,i=>group(move(10*i,-20),one)+group(move(10*i,20)+' scale(1 -1)',one)));
}
scenes.vn05=()=>{
 const pump=`<path d="M-33 -19Q-30 -47 -11 -37L0 -27Q21 -50 28 -32Q40 -8 26 15C40 44 13 51 2 29C-23 50 -42 31 -32 5Z" fill="url(#@deep)" stroke="#17594e" stroke-width="2"/>`+
 path('M-21 -27Q-13 -16 -21 2T-19 27M20 -26Q11 -9 19 3T18 31','#a4e0ca',3.5)+path('M0 -28V26','#0e544b',16)+path('M0 -27V26','#f5edc4',11);
 const synth=`<rect x="-38" y="-27" width="71" height="54" rx="15" fill="#237976" stroke="#105c53" stroke-width="2"/>`+
 rep(6,i=>`<rect x="${-34+i*10}" y="-29" width="9.9" height="58" rx="5" fill="url(#@deep)" stroke="#126762"/>`)+
 path('M-19 -28V28','#f8de9d',7)+path('M0 27V65','#145e59',11)+path('M32 10Q49 42 25 65','#235f54',6)+
 tag('rotor',rep(4,i=>tag('stripe'+i,path('M0 -22v43','#eff9d1',2.5))))+
 group(move(0,70),ellipse(0,0,37,26,'#395e60')+rep(6,i=>tag('lobe'+i,ellipse(0,0,16,14,'url(#@deep)',outline(pine,1.4))))+dot(0,0,13,'url(#@gold)',outline('#8b5527',1.6))+tag('blade',path('M0 0l0 -8M0 0l7 4M0 0l-7 4','#a0612d',3.1)));
 const body=`<path d="M0 0H400V133H0Z" fill="#e0f1e9" opacity=".72"/>`+
 txt(200,23,'Khoang gian màng',16,pine)+
 membrane(5,126,40)+group(move(97,126),pump)+group(move(282,126),synth)+
 path('M97 191V71',rust,2.4)+tip(97,68,-90,rust)+
 tag('down',path('M263 70V164',rust,2.4)+tip(263,168,90,rust))+
 txt(36,82,'Bơm H⁺',14,pine)+txt(315,88,'ATP synthase',14,pine)+
 txt(37,175,'e⁻',20,blue)+path('M53 166L71 148',blue,1.8)+tip(74,145,-45,blue)+
 tag('electron',dot(0,0,7,blue)+path('M-3 0h6','#fff',1.7))+
 txt(94,273,'Chất nền ty thể',15,pine)+
 rep(9,i=>tag('h'+i,iconH))+rep(2,i=>tag('pump'+i,iconH)+tag('return'+i,iconH))+
 tag('pair',txt(0,0,'ADP + Pᵢ',16,gold,720))+
 tag('product',`<rect x="-29" y="-16" width="58" height="32" rx="16" fill="#fce1a0" stroke="#bd762b"/>`+txt(0,6,'ATP',18,'#783411',730))+
 tag('turn',path('M319 208Q309 231 281 231',rust,1.9)+tip(277,231,185,rust));
 return scene('Màng trong ty thể. Proton được bơm ra rồi quay về qua enzyme ATP synthase.',body,(n,t)=>{
   const spin=Math.max(0,t-.34)*2.8,rest=seg(t,.31,.40),first=(t*6)%1;
   transform(n.electron,move(42+37*first,164-25*first),fade(first,0,1));
   opacity(n.down,rest);opacity(n.turn,rest*(1-seg(t,.715,.75)));
   for(let i=0;i<9;i++){
     const start=[.32,.2,.09,.11,.16,.22,.26,.29,.31][i];
     transform(n['h'+i],move(26+i*43+5*Math.sin(t*16+i),48+7*Math.cos(t*18+i*12)),seg(t,start-.09,start));
   }
   for(let i=0;i<2;i++){
     const a=(t*3.9+i*.5)%1,u=(spin*1.7+i*.5)%1;
     transform(n['pump'+i],move(97,202-148*a),fade(a,0,1,.1));
     transform(n['return'+i],move(263-u*u*28,54+117*u),rest*fade(u,0,1,.11));
   }
   for(let i=0;i<4;i++){
      const f=(spin+i*.25)%1;transform(n['stripe'+i],move(20*Math.cos(f*3.14)-4,0),fade(f,0,1,.18)*.6);
   }
   for(let i=0;i<6;i++){
     const a=(i/6)*TAU;
     transform(n['lobe'+i],move(Math.cos(a)*24,Math.sin(a)*14)+' scale('+(1+.08*Math.sin(2*a+spin*TAU))+')')
   }
   transform(n.blade,'rotate('+spin*360+')');
   const q=seg(t,.55,.76),r=seg(t,.75,.96);
   transform(n.pair,move(182+49*q,217-14*q),seg(t,.49,.59)*(1-seg(t,.68,.76)));
   transform(n.product,move(302+49*r,225+32*r)+' scale('+(.65+r*.35)+')',seg(t,.73,.79));
 });
};

/* One homologous pair, no crossing over. Each strand retains its colour and identity. */
scenes.vn08=()=>{
 const chromosome=i=>{
   const a=i<2?'#146e67':'#b8532d',b=i<2?'#74d5c1':'#ffae73';
   const d='M-7 -38 C-13 -26 1 -12 -3 0 C0 13 -14 27 -9 38';
   return tag('strand'+i,path(d,a,12)+path(d,b,6,'opacity=".8"')+path(d,'white',1.3,'opacity=".47"')+dot(-3,0,5,'url(#@gold)',outline('#89471d',1.2)));
 };
 const pole=rep(8,i=>group('rotate('+i*45+')',path('M0 -3V-8','#a67631',1.4)))+dot(0,0,3.8,'#b06a32');
 const skin=(name)=>`<path data-cell="${name}" fill="url(#@film)" stroke="#237566" stroke-width="2.8"/>`;
 const body=tag('title',txt(200,31,'Cặp tương đồng',19,pine,700))+
 group(move(200,150),tag('mem',skin('mother'))+
 rep(2,i=>tag('daughter'+i,skin('child'+i)))+
 rep(4,i=>tag('end'+i,dot(0,0,45,'url(#@film)',outline('#237566',2.6))+dot(0,0,33,'none','stroke="#367b74" stroke-width="1" stroke-dasharray="3 4" opacity=".7"')))+
 tag('threads',rep(4,i=>`<path data-cell="line${i}" stroke="#387976" stroke-width="1.5" fill="none"/>`)+rep(4,i=>tag('star'+i,pole)))+
 rep(4,chromosome))+
 tag('footer',txt(200,282,'2n = 2',16,ink,660));
 function skinPath(r,x,y){
  // A smooth two-lobed cross section. The analytical end caps meet the independent circles.
  const k=Math.min(x,r*.55),m=Math.min(r*.55,y);
  return `M0 ${-y} C${k} ${-y} ${x-k} ${-r} ${x} ${-r}
   C${x+.56*r} ${-r} ${x+r} ${-.56*r} ${x+r} 0
   C${x+r} ${.56*r} ${x+.56*r} ${r} ${x} ${r}
   C${x-k} ${r} ${m} ${y} 0 ${y}
   C${-m} ${y} ${-x+k} ${r} ${-x} ${r}
   C${-x-.56*r} ${r} ${-x-r} ${.56*r} ${-x-r} 0
   C${-x-r} ${-.56*r} ${-x-.56*r} ${-r} ${-x} ${-r}
   C${-x+k} ${-r} ${-k} ${-y} 0 ${-y} Z`;
 }
 return scene('Một cặp nhiễm sắc thể tương đồng qua hai lần giảm phân.',body,(n,t)=>{
   const k=Math.min(2,Math.floor(t*3));
   n.title.firstChild.textContent=['Cặp tương đồng','Giảm phân I','Giảm phân II'][k];
   n.footer.firstChild.textContent=['2n = 2  ·  NST kép','Tách cặp tương đồng','Tách chromatid chị em'][k];
   const p=seg(t,.31,.56),q=seg(t,.67,.9),merger=seg(t,.595,.63),done=seg(t,.93,.966);
   const h=seg(t,.37,.61),v=seg(t,.75,.943),theta=seg(t,.616,.71);
   const radius=96-h*34;
   n.mother.setAttribute('d',skinPath(radius,16+h*68,radius*(1-h*.996)));
   opacity(n.mem,1-merger);
   const centers=[-84,84];
   for(let i=0;i<2;i++){
     const r=62-17*v;
     n['child'+i].setAttribute('d',skinPath(r,v*57,r*(1-v*.996)));
     transform(n['daughter'+i],move(centers[i],0)+' rotate(90)',merger*(1-done));
   }
   const dx=46-25*seg(t,0,.26)+63*p;
   const scale=1-.29*h-.17*v;
   const axis=(1-seg(t,.565,.612))+seg(t,.661,.708)*(1-seg(t,.9,.946));
   opacity(n.threads,axis*.84);
   for(let i=0;i<4;i++){
    const side=i<2?-1:1,top=i%2===0?-1:1;
    transform(n['end'+i],move(side*84,top*57),done);
    const ang=(1-h)*(side*8*Math.cos(t*12))+90*theta;
    const x=side*dx+top*1.6*(1-theta),y=top*(2*theta+55*q);
    transform(n['strand'+i],move(x,y)+' rotate('+ang+') scale('+(-top*scale)+' '+scale+')');
    const xx=theta<.5?side*(90+36*h):side*84,yy=theta<.5?0:top*(49+39*v);
    transform(n['star'+i],move(xx,yy),i%2||theta>.5?1:0);
    const a=theta<.5?xx:xx+top*7,b=theta<.5?top*36:yy;
    n['line'+i].setAttribute('d',`M${xx} ${yy}Q${a} ${b} ${x} ${y}M${xx} ${yy}Q${(a+x)/2} ${(b+y)/2} ${x} ${y}`);
   }
 });
};
})();
