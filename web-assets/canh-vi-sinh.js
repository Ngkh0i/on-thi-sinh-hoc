/* Three microscopic views. All moving geometry is a pure function of playback time. */
(() => {
  'use strict';
  const bank=window.SinhCanh=window.SinhCanh||{};
  const teal='#216a61', gold='#d69036', red='#a14b28', ink='#383429';
  const tau=2*Math.PI, sin=Math.sin, cos=Math.cos;
  const n=v=>Math.round(v*100)/100, range=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('');
  const ease=(v,a,b)=>{const x=Math.min(1,Math.max(0,(v-a)/(b-a)));return x*x*(3-2*x)};
  let serial=0;
  const p=(d,stroke,width,fill='none',attr='')=>`<path d="${d}" stroke="${stroke}" stroke-width="${width}" fill="${fill}" ${attr}/>`;
  const g=(transform,data,attr='')=>`<g transform="${transform}" ${attr}>${data}</g>`;
  const circle=(x,y,r,fill,stroke='none',w=1)=>`<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const ellipse=(x,y,u,v,fill,stroke='none',w=1)=>`<ellipse cx="${x}" cy="${y}" rx="${u}" ry="${v}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const tag=(x,y,txt,color=ink,size=14,attr='')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="650" ${attr}>${txt}</text>`;
  const put=(r,k,attr,v)=>r.querySelector('[data-v="'+k+'"]').setAttribute(attr,v);
  const move=(r,k,x,y=0)=>put(r,k,'transform',`translate(${n(x)} ${n(y)})`);
  const op=(r,k,value)=>put(r,k,'opacity',n(value));
  function canvas(label){
    const prefix='vsb'+(++serial)+'-';
    const paint=k=>'url(#'+prefix+k+')';
    const gradient=(k,c,lin=false)=>{
      const type=lin?'linearGradient':'radialGradient';
      return `<${type} id="${prefix+k}" ${lin?'x1="0" y1="0" x2="0" y2="1"':'cx=".34" cy=".27" r=".77"'}>${c.map((col,i)=>`<stop offset="${i/(c.length-1)}" stop-color="${col}"/>`).join('')}</${type}>`;
    };
    const defs=gradient('cyto',['#fffcdd','#e5f0d4','#a8d7bf','#6cad9b'])+gradient('vac',['#f3fff5','#c3e3db','#7eafb2'])+
      gradient('mem',['#fffed8','#70ba99','#256856'])+gradient('sun',['#fff4ad','#f9bf5f','#d77435'])+
      gradient('core',['#ffdb9a','#e99157','#b55d36'])+gradient('tube',['#d7eed9','#f9f8d1','#b4dcc8'],true)+
      gradient('back',['#fffdf6','#fff8ed','#f8ebd9'])+gradient('pore',['#c4dfe4','#739893','#416c69']);
    function wrap(s,extra=''){
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" role="img" aria-label="${label}" font-family="Segoe UI, sans-serif" stroke-linejoin="round" stroke-linecap="round" style="display:block;width:100%;height:auto;color:${ink};background:#fff8ed"><defs>${defs}${extra}</defs><rect width="400" height="300" fill="${paint('back')}"/><g fill="#a9885c" opacity=".16">${range(114,i=>circle(8+(i*83)%389,5+(i*119)%287,i%4===0?1.1:.65,'#a9885c'))}</g>${s}</svg>`;
    }
    return {prefix,paint,wrap};
  }

  bank['vsv-ch-02-03']=()=>{
    const {paint,wrap}=canvas('So sánh màng sinh chất, lớp peptidoglycan và màng ngoài của vi khuẩn Gram dương và Gram âm.');
    const lipid=(x,y,outer=false)=>g(`translate(${x} ${y})`,
      p('M1 0H162V29H1Z','none',0,outer?'#ffe4b2':'#bfe1cc')+
      range(18,i=>{
        const x0=i*9+5;
        return p(`M${x0-1.7} 2v5l1 3-1 3M${x0+1.7} 2v6l.9 3-.4 2M${x0-1.7} 27v-6l1-2-1-3M${x0+1.7} 27v-5l1-3-.8-3`,teal,1)+
          circle(x0,0,4.1,paint(outer?'sun':'mem'),outer?red:teal,.8)+circle(x0,29,4.1,paint('mem'),teal,.8);
      })+g(`translate(${outer?84:46} 0)`,p('M-10 -2Q-3 13 -11 32Q1 36 11 32Q4 14 10 -2Z',teal,1.35,paint('pore'))+
         p('M0 0V31','#e7f5df',3)+ellipse(0,-2,10,4.8,'#95c6b7',teal,1.1)+ellipse(0,-2,5.4,2.6,teal)));
    const mesh=(x,y,rows)=>g(`translate(${x} ${y})`,range(rows,i=>
      g(`translate(0 ${-12*i})`,
        (i===rows-1?'':range(7,j=>p(`M${j*22+12} 0l${i%2?5:-5}-12M${j*22+15} 0l${i%2?5:-5}-12`,red,1)))+
        p('M3 0H157',red,2.3)+
        range(14,k=>ellipse(k*11.55+5.8,0,5.1,3.8,(i+k)%2?'#e98859':paint('sun'),red,.9)))));
    const lps=range(7,i=>g(`translate(${[7,31,54,112,135,151,167][i]} 0) scale(1 ${[.84,1,.6,.86,1,.65,.9][i]})`,
      p('M0 0V-10l-5-6L0-23l-4-8M-5-16l13-4','#6e582f',1.8)+
      [[0,-9],[-5,-16],[0,-23],[-4,-31],[8,-20]].map(([x,y])=>circle(x,y,3.25,paint('sun'),red,.88)).join('')));
    const acid=range(4,i=>g(`translate(${42+39*i} ${166+10*(i%2)})`,
      range(7,k=>p(`M0 ${-k*12}l-4-6 4-6`,teal,1.5)+circle(-4,-k*12-6,2.65,paint('mem'),teal,.75))));
    const brace=(x,y,len)=>p(`M${x+5} ${y}h-5v${len}h5`,red,1.8);
    const svg=wrap(
      p('M200 19V253','#cbb692',1,'none','stroke-dasharray="2 5"')+
      tag(102,31,'Gram dương',teal,17)+tag(299,31,'Gram âm',teal,17)+
      [22,218].map(x=>p(`M${x} 210h161v40h-161Z`,'none',0,'#e4eee0')+
        range(11,i=>circle(x+i*15+6,242+2*sin(i*8),1.3,'#a1b9a0'))).join('')+
      g('',lipid(21,200)+lipid(217,200),'data-v="inner"')+
      g('',mesh(22,178,8)+mesh(218,171,2)+acid,'data-v="pg"')+
      g('',brace(12,90,92)+brace(208,154,22)+tag(103,68,'Dày',red,14)+tag(299,189,'Mỏng',red,14),'data-v="thickness"')+
      g('',lipid(217,99,true)+g('translate(216 99)',lps,'data-v="sugars"')+
        tag(296,56,'LPS',red,14)+p('M290 60L272 69',red,1.1)+circle(272,69,2,red),'data-v="outer"')+
      g('',p('M110 230v28l16 11M290 230v28l-16 11',teal,1.4)+circle(110,230,2.5,teal)+circle(290,230,2.5,teal)+
        tag(200,280,'Màng sinh chất',teal,16),'data-v="name1"')+
      tag(200,280,'Peptidoglycan',red,17,'data-v="name2"')+
      tag(200,280,'Màng ngoài và LPS',red,17,'data-v="name3"')+
      g('',range(2,i=>circle(67+196*i,0,3.8,paint('sun'),red,.9)),'data-v="drift"'));
    return {svg,draw(r,t){
      const second=ease(t,.28,.365),third=ease(t,.62,.705);
      op(r,'inner',1-.28*second);op(r,'pg',.24+.76*second-.17*third);op(r,'outer',.16+.84*third);
      op(r,'thickness',second*(1-third));op(r,'name1',1-ease(t,.28,.32));op(r,'name2',ease(t,.32,.36)*(1-ease(t,.62,.66)));op(r,'name3',ease(t,.66,.7));
      move(r,'drift',0,189+50*(t*5%1));op(r,'drift',(1-second)*sin(Math.PI*(t*5%1)));
      put(r,'sugars','transform',`translate(214 99) skewX(${n(6*sin(t*tau*3))})`);
    }};
  };


  bank['vsv-ch-07']=()=>{
    const {paint,wrap,prefix}=canvas('Chồi nấm men lớn dần. Hai nhân con tách về hai phía của cổ chồi, sau đó tế bào con tách ra.');
    const wall=(stroke,w,fill)=>p('M0 0',stroke,w,fill,'data-cell-outline=""');
    const mito=(x,y,angle,scale)=>g(`translate(${x} ${y}) rotate(${angle}) scale(${scale})`,
      p('M-17 0Q-20-10 -3-7T17 3Q15 13 0 7T-17 0Z',red,1.3,paint('sun'))+
      p('M-12-4l2 6 5-7 2 9 5-6 2 8 4-5 2 6',red,1.2));
    const nucleus=(name)=>g('',ellipse(0,0,23,20,paint('core'),'#8a4934',1.4)+
      ellipse(0,0,20,17,'none','#f8c490',1)+
      p('M-17 4C-20-13-1-15-3-10S-17 5-7 9S4 1 13 12M-2-12Q12-19 16-6T9-5Q2-8 0 4',red,1.35)+circle(7,1,7,'#9e4a33')+
      circle(5,-1,2,'#ffce87'),'data-v="'+name+'"');
    const vac=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,ellipse(0,0,32,38,paint('vac'),'#5a8e87',1.4)+
      p('M-26 0Q-25-24-8-30','#f9fff4',3)+circle(12,16,5,'#c5ebe2')+circle(19,8,2,'#e6f8ea'));
    const dots=(x,y)=>range(84,i=>{
      const a=i*2.39996,r=12+75*Math.sqrt(i/84);
      return circle(x+r*cos(a),y+1.1*r*sin(a),i%4===0?1.8:1.15,i%4===0?'#af8b4a':'#619280');
    });
    const svg=wrap(
      ellipse(129,255,83,9,'#e8d7bc')+g('',ellipse(0,0,45,6,'#e8d7bc'),'data-v="shadow"')+
      wall(teal,9,paint('cyto'))+wall('#84bca2',6,'none')+wall('#e9e4a9',3,'none')+
      g('',dots(128,151)+vac(96,156)+mito(141,84,-16,1.1)+mito(95,222,15,.92)+mito(171,208,-38,.9)+
        p('M62 101Q76 72 104 65M47 153Q46 137 52 122','#ffffe3',4)+
        range(4,i=>p(`M${90+3*i} ${92+i*5}Q${95+i*3} ${82+i*5} ${113+3*i} ${86+i*5}`,teal,1.8))+
        circle(148,228,7,paint('sun'))+circle(138,219,3,paint('sun'))+
        g('',dots(0,0)+vac(19,36,.55)+mito(35,-37,15,.95)+mito(-34,35,75,.65)+p('M-69-23Q-59-65 -20-76','#ffffe3',5),'data-v="daughter"')+
        p('M0 0',red,1.2,'#d98658','data-v="bridge"')+
        nucleus('n1')+nucleus('n2')+
        g('',range(4,i=>circle(i*11,(i%2?1:-1)*6,2.4,paint('sun'),red,.45)),'data-v="vesicles"'),
        `clip-path="url(#${prefix}cut)"`)+
      g('',p('M223 133v36M226 133v36',teal,2.5)+p('M224.5 136v30','#e5c675',2),'data-v="septum"')+
      g('',ellipse(219,151,4.5,15,'#f6dc91',teal,1.4)+ellipse(219,151,2,10,'#6aa190'),'data-v="scar"')+
      tag(126,27,'Tế bào mẹ',teal,16)+
      tag(296,62,'Chồi',teal,16,'data-v="bud"')+tag(305,62,'Tế bào con',teal,16,'data-v="new"')+
      g('',tag(223,279,'Cổ chồi',teal,15)+p('M223 259V166',teal,1.1)+circle(223,166,2.4,teal),'data-v="neck"')+
      g('',tag(223,279,'Hai nhân con',red,15)+p('M204 259L194 204 171 163M242 259L250 212 268 166',red,1.25)+circle(171,163,2,red)+circle(268,166,2,red),'data-v="split"')+
      g('',tag(223,279,'Sẹo chồi',red,15)+p('M223 259L228 206 220 169',red,1.2)+circle(220,169,2.4,red),'data-v="scarName"'),
      `<clipPath id="${prefix}cut">${wall('none',0,teal)}</clipPath>`);
    return {svg,draw(r,t){
      const grow=ease(t,0,.51),b=ease(t,.33,.66),seal=ease(t,.685,.825),free=ease(t,.825,.98);
      const rx=5+50*grow,ry=rx*1.12,half=3.5+13*grow,h=half*(1-.43*seal);
      const mx=128+92*Math.sqrt(1-(half/103)**2),bx=mx+3+7*grow;
      const cx=bx+rx*Math.sqrt(1-(h/ry)**2)+27*free;
      const contour=t<.825?
        `M${mx} ${151+half}A92 103 0 1 1 ${mx} ${151-half} Q224 ${151-h+4} ${bx} ${151-h}A${rx} ${ry} 0 1 1 ${bx} ${151+h}Q224 ${151+h-4} ${mx} ${151+half}Z`:
        `M36 151a92 103 0 1 1 184 0a92 103 0 1 1-184 0ZM${cx-rx} 151a${rx} ${ry} 0 1 1 ${2*rx} 0a${rx} ${ry} 0 1 1-${2*rx} 0Z`;
      r.querySelectorAll('[data-cell-outline]').forEach(e=>e.setAttribute('d',contour));
      put(r,'daughter','transform',`translate(${n(cx)} 151) scale(${rx/96})`);
      put(r,'shadow','transform',`translate(${n(cx)} ${159+ry}) scale(${rx/55})`);
      op(r,'daughter',ease(t,.07,.24));op(r,'shadow',grow);
      const nuc=165+38*ease(t,.18,.4)-45*ease(t,.46,.68);
      const left=151-4*sin(t*tau),right=151+6*sin(t*tau);
      const c2=203+(cx-203)*ease(t,.37,.655);
      const s2=ease(t,.335,.445);
      put(r,'n1','transform',`translate(${n(nuc)} ${n(left)}) scale(${1+.08*sin(t*tau*2)-.11*b})`);
      put(r,'n2','transform',`translate(${n(c2)} ${n(right)}) scale(${.8*s2})`);
      op(r,'n2',s2);
      const w=10*ease(t,.34,.405)*(1-ease(t,.50,.60));
      put(r,'bridge','d',`M${n(nuc)} ${n(left-w)} Q218 ${151-w} ${n(c2)} ${n(right-w)} V${n(right+w)}Q218 ${n(151+w)} ${n(nuc)} ${n(left+w)}Z`);
      op(r,'bridge',Math.min(1,w));
      op(r,'vesicles',(1-ease(t,.2,.31))*ease(t,.02,.07));move(r,'vesicles',173+(t*300)%62,151);
      put(r,'septum','transform',`translate(0 ${151*(1-seal)}) scale(1 ${seal})`);
      op(r,'septum',seal*(1-ease(t,.815,.83)));op(r,'scar',ease(t,.823,.85));
      op(r,'neck',ease(t,0,.1)*(1-ease(t,.29,.34)));op(r,'bud',ease(t,.035,.14)*(1-ease(t,.75,.81)));
      op(r,'new',ease(t,.83,.9));op(r,'scarName',ease(t,.81,.87));op(r,'split',ease(t,.555,.625)*(1-ease(t,.695,.745)));
    }};
  };


  bank['vsv-ch-08']=()=>{
    const {paint,wrap,prefix}=canvas('Sợi nấm dài ra ở đỉnh, phân nhánh thành hệ sợi. Ở sợi có vách ngăn, lỗ giữa vách cho phép bào tương lưu thông.');
    // Parent path precedes each branch in the growth sequence.
    const paths=[
      ['M-10 206C63 204 71 153 140 148S287 177 369 84',-.17,.33,20],
      ['M77 173C118 126 70 67 150 33',.325,.505,15],
      ['M111 58Q97 50 71 34',.445,.56,11],
      ['M111 153C159 178 165 224 209 230S258 221 306 258',.335,.555,17],
      ['M155 198Q155 237 124 268',.44,.605,13],
      ['M196 149C239 135 222 48 301 32',.36,.555,16],
      ['M235 99Q210 62 190 61',.465,.61,12],
      ['M300 133C329 137 341 187 375 193',.375,.535,14],
      ['M224 231Q262 220 266 185',.485,.633,13],
      ['M49 191Q82 212 68 258',.38,.55,14],
      ['M331 153Q351 157 371 135',.47,.63,11],
      ['M254 64Q282 83 295 77',.49,.62,11],
      ['M140 246Q166 249 171 271',.555,.653,10],
      ['M96 114Q68 103 45 117T11 113',.485,.665,13]
    ];
    const branches=paths.map(([d,start,end,w],i)=>{
      const line=(colour,width)=>p(d,colour,width,'none',`pathLength="1" stroke-dasharray="1 1" class="vs-branch-${i}"`);
      return g('',line(teal,w+3.4)+line('#b0d8aa',w+1.1)+line('#daf0cd',w-3.2)+line('#f0f6c9',w*.29)+
        g('',ellipse(-16,0,w*.25,w*.18,paint('core'),red,.7)+circle(1,0,w*.32,paint('sun'),'#ad702c',.9)+
          circle(-8,-2,1.6,gold)+circle(-11,2,1.4,gold),`data-v="tip${i}"`),`data-v="tube${i}"`);
    }).join('');
    const septa=[[44,194,-22],[140,148,-5],[247,148,-7],[312,127,-21],[91,130,-81],[154,196,55],[206,229,0],[252,67,-52]];
    const ring=g('translate(0 0)',circle(258,138,112,'#fffae9',teal,2.5)+circle(258,138,106,'none','#d6c398',1)+
      g('',p('M151 96H365V178H151Z',teal,3,paint('tube'))+p('M147 102H369M147 172H369','#86b295',5)+
        p('M252 101H265V125Q258 134 252 125ZM252 173H265V150Q258 141 252 150Z',teal,1.6,'#95c3a1')+
        p('M257 106V124M257 168V152','#f7efd0',2)+
        ellipse(188,127,14,10,paint('core'),red,1.1)+circle(192,127,3,red)+ellipse(320,152,14,10,paint('core'),red,1.1)+circle(317,153,3,red)+
        range(21,i=>circle(155+(i*73)%206,112+44*(i%4)/3,1.3,'#67a393'))+
        range(9,i=>g('',circle(0,0,2.8,paint('sun'),red,.7),`data-v="flow${i}"`)),`clip-path="url(#${prefix}lens)"`)+
      tag(258,71,'Vách ngăn',teal,15)+p('M258 78V99',teal,1.4)+
      tag(243,214,'Lỗ thông',red,15)+p('M246 195L239 182V149L253 139',red,1.3)+circle(253,139,1.8,red)+
      p('M181 144h39m-7-4 7 4-7 4M285 130h39m-7-4 7 4-7 4',teal,1.6),'data-v="zoom"');
    const svg=wrap(
      g('',branches+range(paths.length-1,i=>{
        const [x,y]=paths[i+1][0].slice(1).split('C')[0].split('Q')[0].split(' ').map(Number);
        return g('',circle(x,y,paths[i+1][3]*.5+1.6,'#d5efca'),'data-v="link'+i+'"');
      })+range(septa.length,i=>{
        const [x,y,a]=septa[i];
        return g(`translate(${x} ${y}) rotate(${a})`,p(`M0 -${i<4?8:6}V-2M0 2V${i<4?8:6}`,teal,2.4)+ellipse(-15,1,4.1,3.1,paint('core'),red,.7),`data-v="cross${i}"`)
      }),'data-v="network"')+
      g('',tag(147,64,'Đỉnh sợi',teal,17)+p('M172 74l19 19',teal,1.3),'data-v="apex"')+
      g('',tag(186,287,'Hệ sợi nấm',teal,16),'data-v="mat"')+
      g('',circle(140,148,14,'none',red,1.9)+p('M135 135L181 55M137 162L187 224',red,1.25,'none','stroke-dasharray="3 4"'),'data-v="guide"')+ring,
      `<clipPath id="${prefix}lens">${circle(258,138,106,ink)}</clipPath>`);
    let curves=[],mounted;
    return {svg,draw(r,t){
      if(mounted!==r||!curves[0]?.path.isConnected){
        mounted=r;curves=paths.map((_,i)=>{
          const strokes=r.querySelectorAll('.vs-branch-'+i),path=strokes[0];
          return {strokes,path,len:path.getTotalLength(),tip:r.querySelector('[data-v="tip'+i+'"]'),group:r.querySelector('[data-v="tube'+i+'"]')};
        })
      }
      const z=ease(t,.655,.743);
      for(let i=0;i<paths.length;i++){
        const [,start,end]=paths[i],q=ease(t,start,end),{strokes,path,len,tip,group}=curves[i];
        group.setAttribute('opacity',q>0?1:0);
        if(i>0)op(r,'link'+(i-1),ease(q,.07,.23));
        if(!q)continue;
        for(const st of strokes)st.setAttribute('stroke-dashoffset',1-q);
        const v=path.getPointAtLength(q*len),u=path.getPointAtLength(Math.max(0,q*len-2));
        tip.setAttribute('transform',`translate(${n(v.x)} ${n(v.y)}) rotate(${n(Math.atan2(v.y-u.y,v.x-u.x)*180/Math.PI)})`);
        if(!i)move(r,'apex',v.x-191,v.y-103);
      }
      [.037,.105,.168,.208,.392,.405,.447,.47].forEach((a,i)=>op(r,'cross'+i,ease(t,a,a+.025)));
      op(r,'apex',ease(t,.02,.085)*(1-ease(t,.275,.34)));op(r,'mat',ease(t,.38,.45)*(1-ease(t,.61,.68)));
      op(r,'guide',ease(t,.63,.68));op(r,'network',1-.55*z);
      op(r,'zoom',z);const factor=.12+.88*z;
      put(r,'zoom','transform',`translate(${140+118*z} ${148-10*z}) scale(${factor}) translate(-258 -138)`);
      for(let i=0;i<9;i++){
        const x=145+227*((t*2.31+i/9)%1);
        move(r,'flow'+i,x,137+sin(x/16+2*i)*Math.min(10,2+Math.abs(x-258)*.23));
      }
    }};
  };
})();

