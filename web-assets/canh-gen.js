/* Three molecular and family-trait timelines. The scene player supplies every timestamp. */
(() => {
  'use strict';
  const stories = window.SinhCanh ||= {};
  const paper='#fff8ed',ink='#423229',teal='#115f59',rust='#9f421f',ochre='#9a6418',slate='#394f72';
  const clamp=v=>Math.max(0,Math.min(1,v));
  const ease=(t,a,b)=>{ const n=clamp((t-a)/(b-a));return n*n*(3-2*n) };
  const lerp=(a,b,t)=>a+(b-a)*t;
  const f=v=>+v.toFixed(2);
  const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
  const tr=(x,y,s=1,a=0)=>'translate('+f(x)+' '+f(y)+') rotate('+f(a)+') scale('+s+')';
  const path=(d,fill='none',line=ink,width=1,extra='')=>`<path d="${d}" fill="${fill}" stroke="${line}" stroke-width="${width}" ${extra}/>`;
  const oval=(x,y,rx,ry,fill,line='none',width=1,extra='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${line}" stroke-width="${width}" ${extra}/>`;
  const circ=(x,y,r,...a)=>oval(x,y,r,r,...a);
  const group=(id,body,transform='',extra='')=>`<g ${id?'data-gene="'+id+'"':''} transform="${transform}" ${extra}>${body}</g>`;
  const text=(x,y,label,color=ink,size=15,align='middle',weight=600)=>`<text x="${x}" y="${y}" fill="${color}" text-anchor="${align}" font-family="Segoe UI,Arial,sans-serif" font-weight="${weight}" font-size="${size}">${label}</text>`;
  const box=(x,y,w,h,r,fill,line='none',width=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${line}" stroke-width="${width}"/>`;
  let serial=0;
  function plate(title,make) {
    const key='shpt-art-'+(++serial)+'-', paint=name=>'url(#'+key+name+')';
    const tones={gold:['#fff7af','#ffce47','#b77819'],jade:['#e1f279','#94be48','#3f753c'],peach:['#ffcf95','#e07f4f','#94371f'],mint:['#d3f3e0','#66bca6','#17645e'],ivory:['#f8f4dc','#e2dcc0','#c9ab81']};
    const defs=Object.entries(tones).map(([n,[a,b,c]])=>
      `<radialGradient id="${key+n}" cx=".34" cy=".24" r=".78"><stop stop-color="${a}"/><stop offset=".57" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`).join('');
    const bg=box(0,0,400,300,0,paper)+
      group('',circ(200,150,121,'#f7efdf')+circ(200,150,128,'none','#b89568',.85,'stroke-dasharray="1 5"')+
      repeat(24,i=>group('',path('M200 17v'+(i%6?3:7),'none','#ad946f',.9),'rotate('+i*15+' 200 150)')),'','opacity=".7"');
    const {art,animate}=make(paint);
    let scope,items,first;
    return {
      svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300" style="width:100%;height:auto;display:block" role="img" aria-label="${title}" stroke-linecap="round" stroke-linejoin="round"><defs>${defs}</defs>${bg}${art}</svg>`,
      draw(root,t){
        if(scope!==root||!root.contains(first)){
          scope=root;items=new Map([...root.querySelectorAll('[data-gene]')].map(e=>[e.dataset.gene,e]));
          first=items.values().next().value;
        }
        function attr(k,n,v){const e=items.get(k);if(e.getAttribute(n)!==String(v))e.setAttribute(n,v)}
        animate(clamp(t),(k,...args)=>attr(k,'transform',tr(...args)),(k,v)=>attr(k,'opacity',f(clamp(v))),attr);
      }
    };
  }

  stories['shpt-ch-03']=()=>plate('Cắt nối tiền mRNA. Đầu 5′ của intron tạo vòng tại điểm nhánh. Hai exon nối liền nhau.',()=>{
    const exon=(i,name,shade,left)=>group(i,box(left?-94:0,-19,94,38,7,shade,ink,1.2)+
      repeat(13,k=>path('M'+((left?-94:0)+6+7*k)+' -14v4','none','#ffffff',1.6,'opacity=".55"'))+
      text(left?-47:47,7,name,'#fffdf2',16)+text(left?-109:109,6,left?'5′':'3′',shade,17));
    const scaffold=path('M-74 29Q-107 10 -92 -17Q-89 -40 -62 -43Q-58 -67 -28 -59Q-10 -97 26 -77Q59 -82 68 -46Q101 -39 97 -12Q111 19 72 34Q66 57 30 54Q-5 69 -17 50Q-53 64 -74 29Z','#e0ecdf','#7b9d94',1.3)+
      repeat(18,i=>group('',oval(0,-68,10,4,'#cadaac','#8b9d70',.6),'rotate('+i*20+')','opacity=".56"'));
    const line=(id,color,w,extras='')=>path('M0 0','none',color,w,'data-gene="'+id+'" '+extras);
    const cord=line('outer','#7c3e21',13)+line('body','#df9157',10)+line('bars','#ffe5a4',5,'stroke-dasharray=".8 6"');
    const art=group('machine',scaffold)+
      group('rope',cord+group('branch',circ(0,0,7,'#ffdc68',rust,2)+circ(0,0,2.5,rust)))+
      exon('left','Exon 1',teal,true)+exon('right','Exon 2',slate,false)+
      group('pre',text(200,47,'Tiền mRNA',ink,19)+text(111,91,'Intron',rust,17)+line('intronMark',rust,1.4))+
      group('hint',text(274,71,'Điểm nhánh',ochre,15,'start')+line('guide',ochre,1.25))+
      group('complex',text(200,263,'Spliceosome',teal,16)+path('M200 244V218','none',teal,1.3)+circ(200,218,2.6,teal))+
      group('marker',text(261,56,'Intron đã cắt',rust,15,'start')+path('M254 52H229','none',rust,1.3)+circ(229,52,2,rust))+
      group('joined',box(196,159,8,36,1,'#ffd977',ink)+path('M200 204V222','none',teal,1.5)+text(200,245,'mRNA sau cắt nối',teal,18))+
      group('bond',circ(0,0,11,'none','#bc792b',1.8));
    const strand=[129,177,140,159,152,151,166,157,183,167,192,199,215,183,224,176,236,177,254,191,271,177];
    const arch=[152,177,152,146,138,115,169,91,202,62,250,101,233,141,228,151,218,156,234,158,248,177];
    const lasso=[210,153,159,158,150,110,173,92,200,70,246,93,232,123,225,143,210,153,225,156,240,177];
    return {art,animate(t,m,o,a){
      const bend=ease(t,.04,.38),cut=ease(t,.398,.58),join=ease(t,.69,.858),lift=ease(t,.649,.9);
      const u=arch.map((v,i)=>lerp(lerp(strand[i],v,bend),lasso[i],cut));
      const d=u.map((v,i)=>({0:'M',2:'C',8:'C',14:'Q',18:'Q'}[i]||' ')+f(v)).join('');
      for(const k of ['outer','body','bars'])a(k,'d',d);
      const bx=u[16],by=u[17];
      m('left',129+23*bend+8*cut+40*join,177);
      m('right',271-23*bend-8*cut-40*join,177);
      m('branch',bx,by);m('rope',-7*lift,-72*lift,1,-2*lift);
      a('guide','d','M297 79L'+f(bx+9)+' '+f(by-5));
      o('machine',ease(t,.15,.35)*(1-ease(t,.66,.89)));
      m('machine',200,150,1+.02*Math.sin(t*22));
      a('intronMark','d','M116 99L'+f(u[6]-10)+' '+f(u[7]-4));
      o('pre',1-ease(t,.279,.347));o('hint',ease(t,.28,.37)*(1-ease(t,.6,.66)));
      o('complex',ease(t,.24,.39)*(1-ease(t,.62,.76)));
      o('marker',ease(t,.84,.92));o('joined',ease(t,.84,.90));
      const pulse=ease(t,.58,.66);
      m('bond',bx,by,1+1.5*pulse);o('bond',Math.sin(pulse*Math.PI));
    }};
  });

  stories['shpt-ch-05']=()=>plate('Kéo dài chuỗi peptide. tRNA vào vị trí A, nhận chuỗi peptide và dịch sang P khi ribosome tiến một bộ ba trên mRNA.',paint=>{
    const large=path('M94 193Q70 175 91 137Q91 101 132 99Q146 69 184 84Q202 53 233 82Q282 72 294 120Q337 161 299 193Z',paint('ivory'),'#a88e62',1.3)+
      path('M97 138Q96 108 133 105Q149 80 177 88','none',paper,4)+
      repeat(3,i=>path('M'+(112+63*i)+' 192V128q25 -34 50 0v64','#fff9ed','#b5a278',1.1,'opacity=".67"'));
    const small=path('M95 218H305Q326 258 274 260Q261 276 224 261Q150 274 117 257Q87 254 95 218Z',paint('ivory'),'#a88e62',1.2);
    const outline=large+small+repeat(3,i=>circ(137+i*63,240,15,[paper,'#fdd9bc','#c7eddf'][i],ink)+text(137+i*63,246,'EPA'[i],[ink,rust,teal][i],17));
    const rna=path('M31 208H369','none','#92692f',8)+path('M31 208H369','none','#f8bb4c',5)+
      repeat(5,i=>group('',repeat(3,k=>box(-22+16*k,-9,12,17,3,'#ffda77',ochre,1.3)),tr(74+i*63,208)))+
      text(17,214,'5′',ink,15)+text(383,214,'3′',ink,15)+text(50,245,'mRNA',ochre,15);
    const carrier=(key,tone,color)=>group(key,
      path('M-5 106V133L-14 130C-33 124 -32 151 -15 146L-5 143V162C-18 172 -15 189 0 189C15 189 18 172 5 162V143L14 146C34 151 33 124 14 130L5 133V105Z',paint(tone),color,2)+
      repeat(3,i=>path('M-4 '+(112+7*i)+'h8M-4 '+(149+5*i)+'h8','none',color,1.1))+
      circ(-17,138,4,paper,color)+circ(17,138,4,paper,color)+oval(0,177,7,5,paper,color)+
      repeat(3,k=>box(-21+16*k,187,10,10,2,color,ink,1)));
    const bead=(tone,r=10)=>circ(0,0,r,paint(tone),ink,1.25)+oval(-3,-4,3.2,1.7,'#fffdf0','none',0,'opacity=".7"');
    const art=group('rib',outline)+rna+carrier('p','peach',rust)+carrier('a','mint',teal)+group('aa',bead('mint',11))+
      path('M0 0','none',ink,3,'data-gene="backbone"')+repeat(4,i=>group('bead'+i,bead(i===2?'peach':'gold')))+
      group('lead',text(20,46,'Chuỗi peptide',rust,15,'start')+path('M122 43h32','none',rust,1.4)+circ(153,43,2,rust))+
      group('new',text(384,25,'Amino acid',teal,15,'end')+path('M325 32v12','none',teal,1.3))+
      group('car',text(14,127,'tRNA',rust,15,'start')+path('M32 136L101 157H184','none',rust,1.1)+circ(184,157,2.5,rust))+
      group('tick',path('M200 275v10m0-5h63m-6-6 6 6-6 6','none',teal,2)+text(185,285,'1 bộ ba',teal,15,'end'))+
      group('spark',repeat(8,i=>group('',path('M0 -17v-6','none',ochre,2),'rotate('+i*45+')')));
    return {art,animate(t,m,o,a){
      const get=ease(t,.036,.3),transfer=ease(t,.375,.57),step=ease(t,.69,.88),leave=ease(t,.87,.992);
      m('rib',63*step,0);
      m('p',200-56*leave,-58*leave,1,15*leave);
      o('p',1-leave);
      const ax=lerp(324,263,get),ay=lerp(-36,0,get);
      m('a',ax,ay);m('aa',ax,95+ay);
      const newChain=[[200,95],[187,77],[194,56],[176,43]],later=[[242,89],[227,72],[232,52],[215,37]];
      let d='';
      newChain.forEach(([x,y],i)=>{
        const n=ease(t,.353+i*.02,.563+i*.02),xx=f(lerp(x,later[i][0],n)+Math.sin(t*22+i)*i*.75),yy=f(lerp(y,later[i][1],n)-Math.sin(n*Math.PI)*11);
        d+=(i?'L':'M')+xx+' '+yy;m('bead'+i,xx,yy);
      });
      a('backbone','d',d+(transfer>.87?'M242 89L263 95':''));
      const p=ease(t,.548,.693);o('spark',Math.sin(p*Math.PI));m('spark',253,92,.75+p*.55);
      o('lead',1-ease(t,.35,.5));o('new',1-ease(t,.055,.19));o('car',1-ease(t,.58,.67));
      o('tick',ease(t,.67,.75));
    }};
  });

  stories['shpt-ch-07']=()=>plate('Hai cây đậu Aa cho giao tử A và a. Bốn tổ hợp đồng xác suất, ba kiểu gen và hai màu hạt.',paint=>{
    function seed(green=false){
      const c=green?'#47682e':'#99611c';
      return oval(1,3,17,16,'#65421d','none',0,'opacity=".13"')+
        path('M-17 -2C-17 -25 21 -20 17 0C18 21 -13 23 -17 -2Z',paint(green?'jade':'gold'),c,1.3)+
        path('M-12 -4Q-10 -13 -1 -12','none','#fffde3',2.4,'opacity=".75"')+
        path('M8 2Q5 8 10 9','none',c,1.7)+path('M10 3Q8 5 11 7','none',paper,1);
    }
    const plant=path('M-10 -19Q-34 -32 -55 -12Q-26 12 -10 -19Z','#80b378',teal,1.3)+
      path('M-11 -18Q-27 -21 -49 -13M-8 -12Q-21 -34 5 -40Q24 -49 28 -35T16 -29Q12 -35 21 -35','none',teal,1.5)+
      path('M-11 -20Q-6 -29 7 -18Q36 -32 53 -7Q29 4 7 -17Z','#adc774',teal,1.3)+
      path('M-7 -5q3 -7 1 -18M8 -17Q34 -18 45 -11','none',teal,1.2);
    const adult=group('',plant+group('',seed(),tr(0,4,1.16)))+text(0,49,'Aa',ink,22);
    const gamete=(id,upper)=>group(id,circ(0,0,16,upper?'#cfece2':'#fbe0c1',upper?teal:rust,1.5)+
      text(0,6,upper?'A':'a',upper?teal:rust,19));
    const art=group('cross',text(200,125,'×',rust,30)+text(200,216,'Hai cây dị hợp',ink,19)+text(200,244,'Vàng trội hoàn toàn',ochre,15))+
      group('chart',box(158,95,184,158,13,'#fffefa','#ceb692',1.3)+path('M250 95V253M158 174H342','none','#ccb991',1.3)+text(250,280,'Mỗi ô có xác suất ¼',ink,15))+
      group('left',adult)+group('right',adult)+
      repeat(4,i=>path('M0 0','none','#b29574',1.5,'data-gene="thread'+i+'" stroke-dasharray="3 4"'))+
      repeat(4,i=>gamete('allele'+i,i%2===0))+
      group('chance',[62,146,254,338].map(x=>text(x,238,'½',ink,18)).join('')+text(200,271,'Xác suất mỗi loại giao tử',teal,15))+
      repeat(4,i=>group('child'+i,seed(i===3)+text(0,34,['AA','Aa','Aa','aa'][i],i===3?teal:ink,17)))+
      group('match',box(254,178,84,71,10,'none',teal,2.7));
    return {art,animate(t,m,o,a){
      const phase=ease(t,.165,.4),split=ease(t,.32,.485),grid=ease(t,.58,.755);
      const yy=lerp(111,70,phase),scale=1.35-.41*phase-.26*grid;
      const lx=lerp(104,57,grid),ly=lerp(yy,166,grid),rx=lerp(296,250,grid),ry=lerp(yy,35,grid);
      m('left',lx,ly,scale);m('right',rx,ry,scale);o('cross',1-ease(t,.22,.30));
      for(let i=0;i<4;i++){
        const second=i>1,letter=i%2,sign=letter===0?-1:1;
        const center=second?296:104, sx=second?rx:lx,sy=second?ry:ly;
        const x=lerp(center+sign*42*split,second?204+92*letter:126,grid);
        const y=lerp(128+68*split,second?67:135+79*letter,grid);
        const k='thread'+i;
        a(k,'d','M'+f(sx+(second?sign*14*grid:23*grid))+' '+f(sy+56-55*grid)+'L'+f(x)+' '+f(y));
        m('allele'+i,x,y,.5+.5*split);o('allele'+i,split);o(k,split);
        const show=ease(t,.736+i*.047,.802+i*.047);
        m('child'+i,204+letter*92,129+Math.floor(i/2)*79,.72+.28*show);o('child'+i,show);
      }
      o('chart',ease(t,.69,.783));o('chance',ease(t,.40,.49)*(1-ease(t,.57,.64)));o('match',ease(t,.95,.992));
    }};
  });
})();
