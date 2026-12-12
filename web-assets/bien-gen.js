/* Eight comparisons of gene expression and inheritance. The host owns the playhead. */
(()=>{
 'use strict';
 const register=window.BienCanh ||= {};
 const paper='#fff9ef',ink='#392a23',pine='#185f57',sea='#228575',amber='#a45621',gold='#efb85c',rust='#a23e2a',blue='#365c7c',fog='#d9cbb9',pale='#c4e1d6',light='#fff4d7';
 const rep=(n,draw)=>Array.from({length:n},(_,k)=>draw(k)).join('');
 const lerp=(a,b,f)=>a+(b-a)*f;
 const ease=(t,a=0,b=1)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)};
 const path=(d,stroke,w=2,fill='none',extra='')=>`<path d="${d}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="${fill}" ${extra}/>`;
 const round=(x,y,r,fill,s='none',w=1.6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${s}" stroke-width="${w}"/>`;
 const box=(x,y,w,h,r,c,s='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}" stroke-width="1.5"/>`;
 const label=(x,y,t,n=17,c=ink,b=600,align='middle')=>`<text x="${x}" y="${y}" font-size="${n}" font-weight="${b}" fill="${c}" text-anchor="${align}">${t}</text>`;
 const group=(name,body)=>`<g class="bg-${name}">${body}</g>`;
 const at=(x,y,body)=>`<g transform="translate(${x} ${y})">${body}</g>`;
 const pick=(root,key)=>root.querySelector('.bg-'+key);
 const set=(node,d)=>node.setAttribute('d',d);
 function move(node,x=0,y=0,op=1,k=1,rot=0){
   node.setAttribute('transform',`translate(${x} ${y}) rotate(${rot}) scale(${k})`);node.setAttribute('opacity',op);
 }
 const alter=(root,k,text)=>{const el=pick(root,k);if(el.textContent!==text)el.firstElementChild.textContent=text};
 const arrow=(x,y,d,c=sea)=>path(`M${x} ${y}h${d}m-8 -6l8 6 -8 6`,c,2.6);
 const frame=(name,sub,art,answer,note)=>`<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${name}. ${sub}. ${answer}. ${note}" viewBox="0 0 460 300" font-family="Segoe UI,Arial,sans-serif"><title>${name}. ${sub}</title><rect width="460" height="300" fill="${paper}"/>${label(16,28,name,19,pine,720,'start')+label(444,28,sub,17,amber,650,'end')+path('M16 42H444',fog,1.1)+art+path('M16 231H444',fog,1.1)+group('result',label(230,259,answer,20,pine,730)+label(230,284,note,17,ink,550))}</svg>`;
 const done=(r,t)=>move(pick(r,'result'),0,0,ease(t,.5,.84));
 function splice(skip){
  const widths=[90,120,60],starts=[40,172,334];
  const block=(i,cap)=>box(0,-15,widths[i],30,5,[pale,'#ffe1a6','#cddfeb'][i],[pine,amber,blue][i])+label(widths[i]/2,6,cap,16,[pine,amber,blue][i],700);
  const exons=rep(3,i=>at(starts[i],93,block(i,widths[i]+' nt')));
  const tags=group('pieces',rep(3,i=>group('piece',block(i,'E'+(i+1)))));
  const art=label(40,66,'Tiền mRNA',17,ink,650,'start')+
   label(394,66,'E1 · E2 · E3',16,ink,600,'end')+label(22,99,'5′',16)+label(417,99,'3′',16)+
   path('M130 93Q151 62 172 93 M292 93Q313 62 334 93','#a47c58',2.6)+exons+
   group('join',path(skip?'M122 113 Q231 167 345 113':'M122 113 Q151 139 183 113 M278 113 Q310 139 345 113',skip?amber:pine,2.2,'none','stroke-dasharray="5 4"'))+
   label(230,217,'mRNA sau cắt nối',16,ink)+tags;
  return {svg:frame('Cắt nối thay thế',skip?'Bỏ exon 2':'Giữ exon 2',art,skip?'90 + 60 = 150 nt':'90 + 120 + 60 = 270 nt','Chỉ tính ba exon đang xét.'),draw(r,t){
   const g=ease(t,.16,.78),h=ease(t,.1,.48);
   const targets=skip?[155,172,245]:[95,185,305];
   move(pick(r,'join'),0,0,ease(t,.02,.22)*(1-ease(t,.38,.67)));
   Array.from(pick(r,'pieces').children).forEach((p,i)=>{
     const omit=skip&&i===1;
     move(p,lerp(starts[i],targets[i],g),93+79*h,omit?0:ease(t,.24,.46));
   });done(r,t);
  }};
 }
 function histone(compact){
   const nuc=round(0,0,20,'#f8d393',amber,1.8)+rep(4,i=>round(7*(i%2?1:-1),7*(i<2?-1:1),6.4,i%2?'#e6964d':'#fff0c1'))+
   path('M-19 -7C-7 4 8 -17 19 -6M-19 4C-9 17 9 -4 19 5',pine,3.3)+path('M-3 -17 C-1 -24 7 -23 2 -31',amber,2.4);
   const art=label(19,67,'DNA',16,pine,650,'start')+path('M62 62h28',pine,3)+label(442,67,'Ac = nhóm acetyl',16,amber,600,'end')+
     group('link',path('M20 142H440',pine,4))+
     group('nuc',rep(6,()=>group('core',nuc)))+
     group('ac',rep(6,()=>group('mark',round(0,0,12.6,blue)+label(0,5,'Ac',14,'#fff',700))))+
     group('extent',path('',blue,1.8))+
     label(230,217,'Độ trải của cùng một đoạn DNA',17,ink);
   return {svg:frame('Histone',compact?'Giảm acetyl hóa':'Tăng acetyl hóa',art,compact?'Thường khó tiếp cận hơn':'Thường dễ tiếp cận hơn','Cần thêm dữ kiện để kết luận về phiên mã.'),draw(r,t){
     const g=ease(t,.22,.84),spread=compact?1-g:g;
     const span=lerp(232,372,spread),pts=[];
     Array.from(pick(r,'nuc').children).forEach((p,i)=>{
       const s=i%2===0?-1:1,x=230+(i/5-.5)*span,y=147+s*(18-12*spread);
       pts.push([x,y]);move(p,x,y);
       const d=ease(t,.02+i*.037,.38+i*.037),z=compact?1-d:d;
       move(pick(r,'ac').children[i],x+2+7*(1-z),y-40-6*(1-z),z);
     });
     set(pick(r,'link').firstChild,'M21 155 L'+pts.map(v=>v.join(' ')).join(' L')+' L439 129');
     set(pick(r,'extent').firstChild,`M${230-span/2} 184v8h${span}v-8`);
     done(r,t);
   }};
 }
 function micro(decay){
  const ribo=path('M-25 -8Q-35 -25 -11 -31C-5 -39 16 -34 16 -24Q37 -16 24 -2L-16 -2Z',blue,1.8,'#b8d2e3')+path('M-22 5Q-29 20 3 17T24 5Z',blue,1.8,'#d3e6ec');
  const silencer=path('M-32 -11Q-51 -28 -26 -47Q-15 -57 -2 -48C17 -69 54 -33 35 -9L15 -5Z',amber,1.8,'#f2c77d')+label(0,-24,'RISC',16,ink,700)+
   path('M-31 -8H32',rust,4)+rep(10,j=>path(`M${-27+j*6} -8v5`,rust,2));
  const art=group('ligands',label(22,68,'Ribosome',16,blue,650,'start')+label(438,68,'RISC mang miRNA',16,amber,650,'end'))+
   group('break',label(230,84,'Các đoạn RNA còn lại',18,blue,650))+
   group('cap',round(31,140,6,pine))+
   group('mrna',path('M35 140H378',pine,4)+rep(12,j=>path(`M${45+26*j} 140v4`,pine,2.8)))+
   group('tail',rep(9,j=>round(386+j*6.2,140,2.75,amber)))+
   group('ribs',rep(3,()=>group('ribosome',ribo+rep(4,j=>round(-12-j*5,-34-j*5,3.5,rust)))))+
   group('effector',silencer)+group('frag',rep(6,()=>path('M-16 0h32M-7 0v4M8 0v4',pine,3.5)))+
   group('ends',label(22,171,'5′',16)+label(438,171,'3′',16))+
   group('caption',label(230,207,'mRNA',18,pine,700));
  return {svg:frame('Điều hòa bởi miRNA',decay?'Mất mRNA':'Giai đoạn sớm',art,decay?'Bản khuôn giảm dần':'Ít protein mới hơn',decay?'Số mRNA còn nguyên giảm.':'Lượng mRNA có thể tạm thời chưa đổi.'),draw(r,t){
    const h=ease(t,.03,.26),f=decay?ease(t,.46,.8):0;
    move(pick(r,'effector'),326,140-18*(1-h),h*(1-f));
    move(pick(r,'ligands'),0,0,1-f);
    move(pick(r,'break'),0,0,f);
    Array.from(pick(r,'ribs').children).forEach((p,i)=>{
      const u=ease(t,.22+i*.04,.69+i*.04);
      move(p,71+i*76+33*u,140-10*u,1-u*(decay||i>0?1:.27));
    });
    const loss=decay?ease(t,.32,.58):0;
    Array.from(pick(r,'tail').children).forEach((p,i)=>move(p,0,0,1-ease(loss,(8-i)*.08,(9-i)*.08+.25)));
    move(pick(r,'cap'),0,0,1-loss);move(pick(r,'ends'),0,0,1-loss);
    move(pick(r,'mrna'),0,0,decay?1-ease(t,.5,.66):1);
    Array.from(pick(r,'frag').children).forEach((p,i)=>move(p,59+i*56,140+(i%2?1:-1)*19*f,decay?ease(t,.5,.66)*(1-.35*ease(t,.68,.91)):0,1,i%2?19*f:-14*f));
    alter(r,'caption',decay&&t>.61?'mRNA bị phân giải':t>.38?'Dịch mã giảm':'mRNA');
    done(r,t);
  }};
 }

 function trp(low){
  const repressor=path('M-33 -5Q-42 -31 -23 -40Q-15 -44 0 -32Q19 -45 28 -35Q41 -26 33 -3L17 1L9 -8H-8L-18 1Z',amber,1.8,'#f7c77c')+label(0,-14,'TrpR',16,ink,700);
  const trp=path('M0 -8L8 -2L5 7H-5L-8 -2Z',rust,1.7,'#e7805d');
  const enzyme=path('M-39 -9Q-47 -31 -29 -38C-16 -54 -4 -38 8 -38Q36 -47 41 -17Q43 -5 29 0H-32Z',blue,2,'#bddae8')+label(0,-14,'RNA pol.',15,ink,700);
  const art=label(15,68,'TrpR · Chất ức chế',16,amber,650,'start')+at(312,62,trp)+label(442,68,'Tryptophan',16,rust,650,'end')+
    path('M22 150H439M22 156H439',pine,2.4)+rep(8,j=>path(`M${26+6*j} 151v4`,pine,1.6))+
    box(81,143,95,20,4,pale,pine)+box(176,143,74,20,3,'#f5c3ac',rust)+
    path('M262 143H417L433 153L417 163H262Z',amber,1.4,'#f9db93')+
    label(122,187,'Promoter',16,pine)+label(213,187,'Operator',16,rust)+label(346,187,'Các gen trp',16,amber)+
    group('strand',path('',blue,3.5))+group('rna',label(340,99,'RNA mới',16,blue))+
    group('pol',enzyme)+group('repressor',repressor)+group('trp',at(-16,-37,trp)+at(16,-37,trp))+
    group('status',label(230,217,'',17,ink,650));
  return {svg:frame('Operon trp',low?'Ít tryptophan':'Nhiều tryptophan',art,low?'Gỡ ức chế khởi đầu':'Giảm khởi đầu phiên mã',low?'TrpR khó bám vùng vận hành.':'Tryptophan là chất đồng ức chế.'),draw(r,t){
    const u=ease(t,.18,.46),v=low?ease(t,.52,.91):0;
    const x=213+(low?-154*u:0),y=116+(low?5:27)*u;
    move(pick(r,'repressor'),x,y,1,low?1-.12*u:1);
    move(pick(r,'trp'),x+80*(1-ease(t,.02,.26)),y+11*(1-ease(t,.02,.26)),low?0:ease(t,.02,.16));
    const xp=124+266*v;
    move(pick(r,'pol'),xp,143,low?ease(t,.41,.54):1-.58*u);
    const tail=xp-33;
    set(pick(r,'strand').firstChild,`M${tail} 123q-8 -17 -20 -15Q${tail-30} 113 ${tail-44} 104q-12 -10 -23 -4`);
    move(pick(r,'strand'),0,0,ease(v,.15,.58));
    move(pick(r,'rna'),-39, -11,ease(v,.79,.99));
    alter(r,'status',t<.26?'Trạng thái TrpR thay đổi':low?'Vùng vận hành không bị chặn':'Phức hợp TrpR–Trp bám DNA');
    done(r,t);
  }};
 }
 function replace(fast){
  const count=fast?60:10;
  const shape=(x,y,c,o=1)=>path(`M${x-5} ${y-4} q5 -6 8 0q5 1 1 7q-4 4 -8 0Z`,c,1,c,`opacity="${o}"`);
  const old=rep(100-count,i=>shape(157+i%10*16,211-Math.floor(i/10)*16,amber));
  const units=rep(count,()=>shape(0,0,pine));
  const out=rep(count,()=>shape(0,0,amber));
  const art=box(141,52,176,173,14,'#fffdf6',fog)+old+group('out',out)+group('in',units)+
    label(70,77,'Tổng hợp',17,pine,700)+group('plus',label(70,111,'',23,pine,700))+arrow(29,139,84,pine)+
    label(390,77,'Thải bỏ',17,amber,700)+group('minus',label(390,111,'',23,amber,700))+arrow(347,139,84,amber)+
    at(29,184,shape(0,0,pine))+label(43,189,'Mới',17,pine,600,'start')+
    at(355,184,shape(0,0,amber))+label(369,189,'Cũ',17,amber,600,'start');
  return {svg:frame('Đổi mới protein',fast?'Nhanh':'Chậm',art,'Tổng vẫn là 100 phân tử',`${100-count} cũ và ${count} mới sau cùng một khoảng đo.`),draw(r,t){
   const stock=pick(r,'in').children,loss=pick(r,'out').children;
   let n=0;
   for(let i=0;i<count;i++){
     const j=Math.floor(i/10),l=i%10;
     const f=ease(t,.03+.67*(i/count),.21+.67*(i/count));
     const x=157+l*16,y=67+j*16;
     const track=139+(i%3-1)*12;
     const blend=ease(f,.13,.87);
     move(stock[i],lerp(97,x,ease(f,0,.53)),lerp(track,y,ease(f,0,.53)),blend);
     move(loss[i],lerp(x,364,ease(f,.47,1)),lerp(y,track,ease(f,.47,1)),1-blend);
     if(f>=.5)n++;
   }
   alter(r,'plus','+'+n);alter(r,'minus','−'+n);done(r,t);
  }};
 }
 function penetrance(variable){
   const levels=variable?[.24,.67,.89,.35,1,.74,.18,.92,.41,.83]:[1,0,0,1,0,0,1,0,0,1];
   const bloom=c=>rep(7,j=>`<ellipse transform="rotate(${j*360/7})" rx="7.8" ry="13.5" cy="-10" fill="${c}" stroke="${c==='#fffbef'?fog:'#ac4834'}" stroke-width="1.2"/>`);
   const stem=path('M0 19v13Q-3 20 -13 23Q-12 31 0 31 M0 32Q6 20 14 24Q13 32 0 32',sea,1.4,pale);
   const pos=i=>[67+i%5*81,99+Math.floor(i/5)*74];
   const art=label(230,65,'10 cây cùng kiểu gen G',17,ink,600)+
    rep(10,i=>at(...pos(i),stem+bloom('#fffbef')))+
    group('petals',rep(10,()=>group('flower',bloom('#c04448'))))+
    rep(10,i=>at(...pos(i),round(0,0,6.2,gold,amber,1.2)));
   return {svg:frame('Màu hoa',variable?'Cường độ khác nhau':'Chỉ một số có màu',art,variable?'10/10 có màu · độ thấm 100%':'4/10 có màu · độ thấm 40%',variable?'Độ biểu hiện thay đổi từ nhạt đến đậm.':'Sáu cá thể còn lại không biểu hiện màu.'),draw(r,t){
    Array.from(pick(r,'petals').children).forEach((p,i)=>{
      const z=ease(t,.05+i*.045,.39+i*.045);
      move(p,...pos(i),levels[i]*z,.62+.38*z);
    });
    done(r,t);
   }};
 }
 function mosaic(skew){
   const centers=Array.from({length:10},(_,i)=>[95+i%5*67+(i>4?8:0),105+Math.floor(i/5)*61]);
   const indices=skew?[0,1,2,3,5,6,7,8]:[0,1,2,5,6];
   const xGlyph=(x,y,c,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${path('M-6 -10C-3 -4 3 4 6 10M6 -10C3 -4 -3 4 -6 10',c,5)}</g>`;
   const cell=i=>{
     const c=indices.includes(i)?pine:amber;
     const bg=c===pine?'#cae6d8':'#fae1ac';
     return path('M-26 -13Q-14 -31 1 -27C21 -31 34 -13 29 3Q32 22 13 25C-6 34 -27 23 -29 9Q-34 -4 -26 -13Z',c,1.7,bg)+
      round(0,0,17.8,'#fff9f0',c,1.2)+xGlyph(-5,0,c,.86)+round(10,0,3.8,ink);
   };
   const art=xGlyph(18,62,pine,.7)+label(30,68,'X₁ hoạt động',16,pine,650,'start')+
    xGlyph(169,62,amber,.7)+label(181,68,'X₂ hoạt động',16,amber,650,'start')+
    round(320,62,4,ink)+label(332,68,'X bất hoạt',16,ink,650,'start')+
    group('clones',rep(10,i=>group('cell',cell(i))))+
    label(230,218,'Dòng tế bào trong cùng một mô',16,ink,600);
   return {svg:frame('Bất hoạt X',skew?'Thể khảm lệch':'Thể khảm cân bằng',art,skew?'8 tế bào dùng X₁ · 2 dùng X₂':'5 tế bào dùng X₁ · 5 dùng X₂','Chỉ xét gen chịu bất hoạt trên X.'),draw(r,t){
    Array.from(pick(r,'clones').children).forEach((p,i)=>{
      const first=indices.includes(i),primary=i===0||i===4;
      const f=ease(t,.04,.82),g=ease(f,0,.93);
      const x=lerp(first?170:290,centers[i][0],g),y=lerp(131,centers[i][1],g);
      move(p,x,y,primary?1:ease(f,.08,.48),primary?1:.38+.62*g);
    });
    done(r,t);
   }};
 }
 function cross(norm){
   const obs=norm?20:12;
   const art=label(230,68,'1.000 giao tử · Hai khoảng 10% và 20%',17,ink)+
    label(230,96,'1.000 × 0,10 × 0,20 = 20',19,pine,700)+
    label(17,140,'Kỳ vọng',17,pine,650,'start')+label(17,202,'Thực tế',17,amber,650,'start')+
    group('bars',rep(2,j=>group('row',rep(20,()=>box(-6,-18,12,36,3,j?gold:sea,j?amber:pine)))))+
    group('exp',label(422,142,'',20,pine,700))+group('obs',label(422,204,'',20,amber,700))+
    path('M98 107v111',ink,1.5)+path('M398 107v111',fog,1.3,'none','stroke-dasharray="3 4"');
   return {svg:frame('Trao đổi chéo kép',norm?'Đúng kỳ vọng':'Thấp hơn kỳ vọng',art,`I = 1 − ${obs}/20 = ${norm?'0':'0,4'}`,norm?'Dữ liệu phù hợp với giả định độc lập.':'Số quan sát thấp hơn kỳ vọng 40%.'),draw(r,t){
      const rows=pick(r,'bars').children;
      [20,obs].forEach((n,j)=>{
       let shown=0;
       Array.from(rows[j].children).forEach((p,i)=>{
         const f=ease(t,.04+.31*j+.02*i,.14+.31*j+.02*i);
         move(p,106+i*15,134+62*j,i<n?f:0,.24+.76*f);
         if(i<n&&f>.5)shown++;
       });
       alter(r,j?'obs':'exp',String(shown));
      });
      done(r,t);
   }};
 }
 Object.assign(register,{'noi':splice,'histone':histone,'mirna':micro,'trp':trp,'luan-chuyen':replace,'tham':penetrance,'bat-hoat-x':mosaic,'can-tro':cross});

})();
