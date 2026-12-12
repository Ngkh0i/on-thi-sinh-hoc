/* Contrasting conceptual outcomes. The host supplies normalized time and playback. */
(function(){
 'use strict';
 const ink='#392a23',teal='#185f57',ochre='#a45621',violet='#6b4d87',sea='#216684',paper='#fff9ef',edge='#d6bf9f',pale='#f9eddc',light='#e6f2e8',pi=Math.PI;
 const rep=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('');
 const n=x=>Math.round(x*100)/100;
 const ease=(t,a=0,b=1)=>{const f=Math.max(0,Math.min(1,(t-a)/(b-a)));return f*f*(3-2*f)};
 const txt=(x,y,s,c=ink,z=17,b=620,align='middle')=>`<text x="${x}" y="${y}" text-anchor="${align}" fill="${c}" font-size="${z}" font-weight="${b}">${s}</text>`;
 const path=(d,c,w=2,fill='none',extra='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" ${extra}/>`;
 const oval=(x,y,rx,ry,f,c='none',w=1)=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`;
 const dot=(x,y,r,f,c='none',w=1)=>oval(x,y,r,r,f,c,w);
 const rect=(x,y,w,h,f,r=5,c='none',sw=1)=>`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}" fill="${f}" stroke="${c}" stroke-width="${sw}"/>`;
 const group=(x,y,content,s=1,r=0,o=1)=>o<.001||s<.001?'':`<g transform="translate(${n(x)} ${n(y)}) rotate(${n(r)}) scale(${n(s)})" opacity="${n(o)}">${content}</g>`;
 const arrow=(x1,y1,x2,y2,c=teal,w=2.5)=>path(`M${x1} ${y1}L${x2} ${y2}`,c,w)+group(x2,y2,path('M-8 -4L0 0 -8 4',c,w),1,180/pi*Math.atan2(y2-y1,x2-x1));

 let seed=0;
 function plate(label,hint,build){
  const name='bvs'+(++seed)+'-';
  const color=k=>'url(#'+name+k+')';
  const use=(key,x,y,s=1,r=0,o=1)=>group(x,y,`<use href="#${name+key}"/>`,s,r,o);
  let defs='';
  function define(key,svg){defs+=`<g id="${name+key}">${svg}</g>`}
  for(const [k,a,b,c] of [
   ['a','#fffefb','#c3eadb','#80bbab'],['b','#fff2b3','#f7be65','#d8893c'],
   ['c','#f6f0ff','#cbb6de','#9277b4'],['w','#ffffff','#bce4f1','#75b7d0'],
   ['g','#ffffdc','#e7da79','#cac158']]){
    defs+=`<radialGradient id="${name+k}" cx=".3" cy=".25" r=".8"><stop stop-color="${a}"/><stop offset=".68" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
  }
  const frame=build({color,define,use}),title=txt(230,27,label,teal,20,710);
  return {
   svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 300" role="img" aria-label="${label}" font-family="Segoe UI,Arial,sans-serif" stroke-linecap="round" stroke-linejoin="round"><title>${label}</title><defs>${defs}</defs><rect width="460" height="300" fill="${paper}"/>${title}<g data-bvs=""></g>${path('M22 254H438',edge,1.2)}${txt(230,282,hint,ink,17,620)}</svg>`,
   draw(root,t){root.querySelector('[data-bvs]').innerHTML=frame(Math.min(1,Math.max(t,0)))}
  };
 }
 function proto(b,nucleus){
  const head=nucleus?(b?'Nhân nhỏ · Dòng di truyền':'Nhân lớn · Hoạt động hằng ngày'):(b?'Không bào khó tống nước':'Không bào co bóp hoạt động');
  const hint=nucleus?(b?'Truyền thông tin qua sinh sản hữu tính':'Điều khiển hoạt động của tế bào'):(b?'Nước vẫn vào, tế bào có xu hướng trương':'Nước dư được đẩy ra ngoài theo nhịp');
  return plate(head,hint,({color,use,define})=>{
   const edgeD='M-147 6C-152 -40 -76 -80 33 -63 C113 -51 154 -23 146 3 Q136 29 65 52 Q-2 71 -73 58 Q-142 47 -147 6Z';
   const mouth=path('M12 60Q39 35 60 18Q73 1 56 4Q36 12 33 28Q32 44 12 60Z','#397c70',1.6,'#edf9ef')+path('M40 30Q47 21 55 15M31 48Q49 32 52 25','#7ca69c',1.1);
   const dots=rep(41,i=>dot(Math.cos(5.3*i)*Math.sqrt(i/44)*138,Math.sin(5.3*i)*Math.sqrt(i/44)*54,.8+i%4*.55,i%2?'#6eb2a4':'#93b783'));
   define('body',path(edgeD,teal,2.1,color('a'))+group(0,0,path(edgeD,'#57a091',.9,'none','stroke-dasharray="3 4"'),.95)+dots+mouth+[[57,-30],[4,36],[-45,31]].map(([x,y])=>dot(x,y,8,'#fff0bf','#b6894a',1)+dot(x-2,y,2.2,'#bd9054')+dot(x+3,y+3,1.8,'#bd9054')).join(''));
   define('big',path('M-32 -9C-26 -31 15 -29 30 -10 Q44 12 23 19Q14 21 4 12C-5 4 -14 23 -27 11Q-36 5 -32 -9Z',violet,1.7,color('c'))+rep(7,i=>dot(-21+i*7,-6-Math.sin(i*.6)*6,2.3,violet)));
   define('small',dot(0,0,10,'#dccfe9',violet,1.5)+path('M-4 -5L4 5M4 -5L-4 5',violet,2));
   define('water',path('M0 -8C-3 -4 -6 -1 -6 2A6 6 0 1 0 6 2C6 -1 3 -4 0 -8Z',sea,1.1,color('w'))+dot(-2,1,1.5,'white'));
   function vacuole(x,y,r){
    return group(x,y,rep(8,i=>group(0,0,path(`M0 0L-3 -14 0 -29 3 -14Z`,sea,1.1,'#bbddea'),1,i*45))+dot(0,0,r,color('w'),sea,1.7)+oval(-r*.3,-r*.3,r*.3,r*.16,'white'));
   }
   // Radial canals remain visible during emptying. Size shows relative water accumulation only.
   return t=>{
    const pulse=t*2.1,phase=pulse%1;
    const r=b&&!nucleus?12+11*ease(t,.1,.85):6+14*ease(phase,0,.62)-15*ease(phase,.65,.83);
    const size=!nucleus&&b?1+.12*ease(t,0,.93):1;
    const cilia=rep(62,i=>{
     const a=i*2*pi/62,cos=Math.cos(a),sin=Math.sin(a),x=146*cos,y=(sin>0?61:65)*sin-(cos>0?12:0)*Math.abs(cos)*sin;
     const k=3*Math.sin(i*.42+t*9*pi);
     return `M${n(x*.94)} ${n(y*.93)}q${n(8*cos+k*sin)} ${n(8*sin-k*cos)} ${n(16*cos-3*sin)} ${n(16*sin+3*cos)}`;
    });
    let body=path(cilia,'#398574',1.4)+use('body',0,0)+vacuole(-94,-6,nucleus?9:r)+vacuole(94,2,nucleus?11:Math.max(7,r-3));
    if(nucleus)body+=oval(b?6:-16,b?15:-10,b?16:43,b?16:33,'none',ochre,2.6);
    body+=use('big',-16,-10)+use('small',6,15);
    if(nucleus){
      body+=rep(3,i=>{
       const f=(t*1.5+i/3)%1;
       return b?group(6,15,path('M-4 -5L4 5M4 -5L-4 5',violet,2),.7+.15*Math.sin(t*pi*4),0,1):group(-39-f*30,-5+32*f,path('M0 0q4 -5 8 0t8 0',ochre,2),.76,25,Math.sin(pi*f));
      });
      return group(230,143,body)+path('M194 115L168 57H120',b?violet:ochre,1.6)+txt(116,61,'Nhân lớn',b?violet:ochre,17,650,'end')+path('M246 164L300 231H331',b?ochre:violet,1.6)+txt(338,237,'Nhân nhỏ',b?ochre:violet,17,650,'start');
    }
    const incoming=rep(5,i=>{
      const p=(t*1.65+.2*i)%1,sign=i%2?1:-1;
      return use('water',230+sign*(195-90*p),148+Math.sin(i*5+p*3)*23,1,sign*70,Math.sin(pi*p));
    });
    const released=b?'':rep(4,i=>{
      const p=(pulse-.68-.061*i+2)%1;
      return p<.37?use('water',136+(i-1.5)*p*38,137-259*p,1,0,Math.sin(pi*p/.37)):'';
    });
    const discharge=b?path('M110 63H165M127 41L149 61M149 41L127 61',ochre,3):arrow(135,115,135,45,sea);
    return group(230,143,body,size)+incoming+discharge+released+txt(173,58,b?'Tống nước giảm':'Nước ra',b?ochre:sea,17,640,'start')+txt(230,241,'Nước vào qua màng',sea,17,620)+arrow(22,146,52,146,sea)+arrow(438,146,408,146,sea);
   };
  });
 }
 function slime(b){
  return plate(b?'Nấm nhầy cộng bào':'Nấm nhầy tế bào',b?'Nhiều nhân trong một khối bào tương':'Các tế bào vẫn giữ màng riêng',({color,use,define})=>{
    const d='M-18 -4Q-30 -18 -11 -20Q-1 -26 6 -17C20 -13 24 -24 23 -7Q13 0 17 10C21 27 3 14 -6 20Q-24 27 -20 7Z';
    define('amoeba',path(d,teal,1.5,color('a'))+dot(0,-1,6,color('c'),violet,1.5)+dot(-6,10,2.5,'#9dbd82')+dot(12,-8,2.4,'#9dbd82'));
    const strand='M45 131Q80 107 108 126L168 151Q212 173 244 128Q291 67 342 124L405 149M101 126Q143 77 172 84T244 128 M157 151Q184 214 242 176Q260 162 244 128M237 180 Q305 218 338 124M336 124L379 70 M336 124L405 88';
    const tube=path(strand,ochre,30)+path(strand,'#efd37b',27)+path(strand,'#ffe8a9',15);
    return t=>{
      if(b){
       const moving=rep(21,i=>{
        const p=t*2*pi+i*.4;
        let [x,y,theta]=[[46,131,-24],[72,119,-9],[106,125,5],[136,137,22],[176,154,24],[210,151,-25],[242,129,-46],[266,104,-30],[302,100,15],[344,126,24],[381,140,24],[142,89,-13],[177,85,15],[211,103,32],[187,188,4],[219,187,-25],[243,170,-49],[274,193,5],[305,182,-35],[359,97,-52],[387,98,-30]][i];
        x+=Math.sin(p)*7*Math.cos(theta*pi/180);y+=Math.sin(p)*7*Math.sin(theta*pi/180);
        return dot(x,y,6.3,color('c'),violet,1.2);
       });
       return tube+path(strand,ochre,1.5,'none',`stroke-dasharray="4 12" stroke-dashoffset="${n(24*Math.sin(t*2*pi))}" opacity=".54"`)+moving+txt(50,61,'Màng ngoài',ochre,16,670,'start')+path('M75 69L91 104',ochre,1.6)+txt(286,59,'Nhân',violet,17,660)+path('M285 64L300 91',violet,1.6)+txt(230,239,'Bào tương thông nhau',ochre,17);
      }
      const merged=ease(t,.04,.85),flow=rep(13,i=>{
       const outer=i>6,step=outer?i-7:i-1;
       const a=step*pi/3+(outer?pi/6:0),d=i===0?0:(outer?87:51),s=.88+.025*Math.sin(t*pi*4+i);
       const x=220+Math.cos(a)*(d+(outer?68:42)*(1-merged)),y=145+Math.sin(a)*(d*.87+(outer?6:4)*(1-merged));
       return use('amoeba',x,y,s,step*37+Math.sin(t*4+i)*6);
      });
      return flow+txt(20,77,'Màng',teal,17,650,'start')+txt(20,99,'riêng',teal,17,650,'start')+path(`M55 104L${n(72+55*merged)} 111`,teal,1.6)+txt(439,191,'Nhân',violet,17,650,'end')+path(`M388 186L${n(354-59*merged)} 184`,violet,1.6);
    };
  });
 }

 function inhibition(b){
  return plate(b?'Lượng P giảm':'Lượng P dồi dào',b?'P rời vị trí điều hòa, dòng qua E tăng lại':'P gắn vị trí điều hòa, dòng qua E giảm',({color,define,use})=>{
    const substrate=path('M-11 -10H11V-2L0 10 -11 -2Z',teal,1.6,color('a'));
    const product=path('M-11 -6L0 -12 11 -6 11 6 0 12 -11 6Z',ochre,1.6,color('b'));
    define('P',product);define('S',substrate);define('I',dot(0,0,10,color('c'),violet,1.3));
    const route=path('M370 148V88Q370 74 355 74H162Q143 74 143 90V102',ochre,1.8,'none','stroke-dasharray="5 5"');
    const bottom=txt(64,223,'Cơ chất S',teal)+txt(250,223,'Chất I',violet)+txt(378,223,'Sản phẩm P',ochre);
    const head=txt(231,58,'Vị trí điều hòa',ochre,16,660)+path('M176 56L120 56V106L132 117',ochre,1.4);
    return t=>{
     const f=ease(t,.05,.59),bound=b?1-f:f;
     const gap=13-10*bound;
     const e=path(`M-36 ${-gap}L-18 ${-gap}Q-9 0 -18 ${gap}H-36Q-50 37 -17 44Q16 51 29 29C59 9 37 -32 12 -33L0 -22 -12 -33Q-44 -41 -36 ${-gap}Z`,teal,2.2,color('a'));
     const enzyme=group(143,151,e+txt(7,11,'E',teal,22,720));
     const swap=b?1-f:f;
     const travel=swap<.24?use('P',370,148-73*swap/.24):swap<.86?use('P',370-227*(swap-.24)/.62,74):use('P',143,74+(swap-.86)*43/.14);
     const stationary=use('S',30,150)+use('S',49,136)+use('S',50,164)+use('I',250,150)+use('P',368,150)+use('P',396,165,1,0,b?.14:.94)+use('P',396,135,1,0,b?.14:.94);
     const met=rep(3,i=>{
        const u=((3.5*t+.01*i+.30*i)%1),x=73+u*281,see=Math.sin(pi*u);
        return use(x<144?'S':x<301?'I':'P',x,149,.8,0,see*(1-.91*bound));
     });
     const fluid=1-.7*bound;
     return route+head+arrow(64,150,93,150,teal,2.4)+arrow(194,150,230,150,teal,2.8*fluid)+arrow(272,150,344,150,teal,2.8*fluid)+bottom+stationary+met+enzyme+travel;
    };
  });
 }
 function nad(b){
   return plate(b?'Lên men rượu':'Hô hấp hiếu khí',b?'Acetaldehyde nhận electron, tạo ethanol':'Electron qua chuỗi hô hấp tới O₂',({define,use,color})=>{
    define('e',dot(0,0,12,teal,'white',1.6)+txt(0,5,'e⁻','white',14,660));
    const head=rect(21,53,116,44,light,22,teal,1.5)+txt(79,81,'NADH',teal,19,700)+arrow(156,75,304,75,teal)+rect(323,53,116,44,'#fff0d8',22,ochre,1.5)+txt(381,81,'NAD⁺',ochre,19,700);
    const route=b?'M119 110Q97 119 100 181':'M119 110Q97 119 84 164';
    const ePath=path(route,teal,1.7,'none','stroke-dasharray="4 5"');
    const water=group(383,168,dot(0,0,13,'#efa694','#a44730',1.5)+dot(-12,-8,7,'#fff','#a44730')+dot(12,-8,7,'#fff','#a44730'));
    const oxy=group(382,167,dot(-9,0,12,'#efa694','#a44730',1.5)+dot(9,0,12,'#efa694','#a44730',1.5));
    return t=>{
     const transfer=ease(t,.05,.78);
     const dots=rep(2,i=>{
      const p=ease(t,.01+i*.12,.78+i*.09),a=ease(p,.02,.25),fade=ease(p,.87,1);
      return use('e',110+i*20-35*a+(b?201:285)*ease(p,.25,1),111+(b?68:63)*a-i*19*a,.8,0,1-fade);
     });
     let frame=head+ePath+dot(155+145*transfer,75,5,teal);
     if(b){
      const shift=ease(t,.46,.84);
      const molecule=(x,alcohol)=>{
        const y=171;
        return path(`M${x-29} ${y}h59`,ink,4)+dot(x-29,y,11,color('a'),teal,1.6)+dot(x,y,11,color('a'),teal,1.6)+dot(x+29,y,11,color('b'),ochre,1.6)
          +(alcohol?dot(x+45,y-5,6,'white',ochre,1.4):path(`M${x+10} ${y-4}h9`,ink,1.6));
      };
      frame+=molecule(100,false)+txt(100,220,'Acetaldehyde',ink,17,660)+arrow(160,171,287,171,ochre)+group(0,0,molecule(357,true),1,0,.25+.75*shift)+txt(357,220,'Ethanol',ochre,18,660)+txt(228,145,'Nhận electron',teal,16,640);
     }else{
      const f=ease(t,.7,.95);
      frame+=rect(25,153,278,32,'#f2dfb5',14)+rep(17,i=>dot(36+16*i,153,5,'#efce88',ochre,1)+dot(36+16*i,184,5,'#efce88',ochre,1))
       +rep(3,i=>{const p=(transfer*3-i),glow=Math.max(0,1-Math.abs(p-.5)*1.35);return group(85+i*78,166,path('M-20 29Q-34 24 -19 7Q-32 -25 -10 -31Q20 -38 22 -21L19 5Q37 31 6 30Z',teal,1.8,color('a'))+dot(0,0,10,teal,'none')+dot(0,0,8*glow,'#ffcc67'))})
       +txt(164,229,'Chuỗi hô hấp',teal,16,660)+arrow(293,167,334,167,teal,2)+group(0,0,water,1,0,f)+group(0,0,oxy,1,0,1-f)+txt(381,224,'O₂ → H₂O',ochre,17,700);
     }
     return frame+dots;
    };
   });
 }

 function evidence(b){
  const aligned=b?80:20,hit=b?76:20,identity=b?95:100;
  return plate('Cùng một truy vấn dài 100 vị trí',b?'Khớp 76 trong 80 vị trí đã căn chỉnh':'Khớp cả 20 vị trí đã căn chỉnh',()=>{
   const grid=rep(100,i=>rect(23+(i%20)*13,64+Math.floor(i/20)*23,9,17,'#f5e7d2',2,edge,.9));
   const mismatches=[4,31,58,64];
   const notes=[[teal,'Khớp'],[ochre,'Khác'],['#f5e7d2','Ngoài đoạn']];
   const key=notes.map(([c,label],i)=>{
    const x=[23,99,178][i];return rect(x,199,12,14,c,2,i===2?edge:c)+txt(x+17,212,label,ink,15,570,'start');
   }).join('');
   return t=>{
    const span=ease(t,.02,.76)*aligned;
    const shown=rep(aligned,i=>{
     const mismatch=b&&mismatches.includes(i),x=23+(i%20)*13,y=64+Math.floor(i/20)*23;
     return group(x,y,rect(0,0,9,17,mismatch?ochre:teal,2)+(mismatch?path('M2 5L7 12M7 5L2 12',paper,1.5):''),1,0,ease(span,i,i+1));
    });
    return grid+shown+key+path('M22 56V50H279V56',ochre,1.3)+path('M296 49V230',edge,1.2)+
     txt(370,74,'Độ phủ',ink,17,650)+txt(370,109,aligned+'%',teal,29,730)+
     path('M317 128H425',edge,1.4)+txt(370,153,'Đồng nhất',ink,17,650)+txt(370,186,identity+'%',ochre,29,710)+txt(370,211,`${hit} / ${aligned}`,ink,16,630);
   };
  });
 }
 function protein(b){
  const amount=b?40:20,portion=b?40:60,protein=b?16:12;
  return plate('Khối lượng protein trong chất khô',`${amount} g × ${portion}% = ${protein} g protein`,({color})=>{
   const grid=rep(40,i=>dot(41+24*(i%10),87+Math.floor(i/10)*25,9.5,paper,i<amount?edge:'#eedfca',1.1));
   const key=dot(43,206,8,teal)+txt(58,212,'Protein',ink,16,580,'start')+dot(143,206,8,color('b'),ochre,1.1)+txt(159,212,'Phần khác',ink,16,580,'start');
   return t=>{
    const f=ease(t,.04,.82);
    const reveal=rep(amount,i=>{
     const isProtein=i<protein;
     return dot(41+24*(i%10),87+Math.floor(i/10)*25,9*ease(f*amount,i-.35,i+1),isProtein?teal:color('b'),isProtein?teal:ochre,1.2);
    });
    const r=39;
    return txt(147,58,'Mỗi hạt ứng với 1 g',ink,16,570)+grid+reveal+key+path('M288 51V232',edge,1.3)
     +dot(368,121,r,paper,edge,10)+`<circle cx="368" cy="121" r="${r}" transform="rotate(-90 368 121)" fill="none" stroke="${teal}" stroke-width="10" stroke-dasharray="${n(portion/100*f*pi*2*r)} 300"/>`
     +txt(368,128,portion+'%',teal,21,710)+txt(368,196,protein+' g',teal,25,720)+txt(368,219,'protein',ink,16,580);
   };
  });
 }
 function mass(b){
  const c=b?6:8,v=b?4:2,grams=c*v;
  return plate('Nồng độ và tổng lượng ethanol',`${c} g/L × ${v} L = ${grams} g ethanol`,()=>{
   const legend=dot(48,227,7,teal)+txt(62,233,'1 g',ink,16,590,'start')+rect(125,219,16,16,light,3,teal,1)+txt(148,233,'1 L',ink,16,590,'start');
   return t=>{
    const phase=ease(t,.03,.78);
    const cells=rep(v,i=>{
      const x=33+i*61;
      return rect(x,80,52,117,light,8,teal,1.4)+rep(c,j=>dot(x+16+20*(j%2),178-Math.floor(j/2)*26,7*ease(phase*v,i+j/c-.075,i+(j+1)/c),teal));
    });
    return cells+legend+txt(33,58,`Tổng thể tích ${v} L`,ink,17,620,'start')
     +path('M292 51V231',edge,1.3)+txt(368,77,'Nồng độ',ink,17,620)+txt(368,111,c+' g/L',ochre,25,690)
     +path('M323 133H415',edge,1.3)+txt(368,167,'Tổng lượng',ink,17,620)+txt(368,203,grams+' g',teal,27,730);
   };
  });
 }
 window.BienCanh=window.BienCanh||{};
 Object.assign(window.BienCanh,{'co-bop':b=>proto(b,false),'hai-nhan':b=>proto(b,true),'nam-nhay':slime,'nguoc':inhibition,'men':nad,'dau-vet':evidence,'khoi-luong':protein,'hieu-suat':mass});
})();
