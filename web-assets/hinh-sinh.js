/* Three annotated plates. All coordinates, shapes and labels are drawn here. */
(() => {
  'use strict';
  const ink='#302d28', rust='#a74423', fire='#d05a32', pine='#126b61', sea='#23897c', gold='#dca332', paper='#fffaf0';
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const path=(d,f='none',s=ink,w=1,attrs='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" ${attrs}/>`;
  const oval=(x,y,rx,ry,f,s=ink,w=1,attrs='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s}" stroke-width="${w}" ${attrs}/>`;
  const dot=(x,y,r,f,s='none',w=1)=>oval(x,y,r,r,f,s,w);
  const g=(t,content)=>`<g transform="${t}">${content}</g>`;
  const label=(x,y,t,c=ink,a='middle',z=15)=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${z}" fill="${c}" font-family="Segoe UI,Arial,sans-serif" font-weight="600">${t}</text>`;
  const lead=(x,y,d)=>path(`M${x} ${y}${d}`,'none',ink,1.1)+dot(x,y,3,ink,paper,1);
  const flow=(d,c,w=3)=>path(d,'none',c,w)+path(d,'none',paper,Math.max(.8,w*.35),'class="atlas-flux" stroke-dasharray="3 17" opacity=".85"');
  const tip=(x,y,a,c,z=1)=>g(`translate(${x} ${y}) rotate(${a}) scale(${z})`,path('M0 0L-13 -6L-10 0L-13 6Z',c,c,.7));
  const arrow=(x,y,a,length,c,w=3,z=1)=>g(`translate(${x} ${y}) rotate(${a})`,flow('M0 0H'+(length-z*8),c,w)+tip(length,0,0,c,z));
  const halo=(x,y,r)=>dot(x,y,r,'#efe9d9')+oval(x,y,r+8,r+8,'none','#cdbe9f',.8,'stroke-dasharray="3 6"')+repeat(4,i=>g(`translate(${x} ${y}) rotate(${i*90})`,path(`M${r+2} 0h12m-6 -4v8`,'none','#b9a98c',1)));
  let serial=0;
  window.coverArt=(subject)=>{
    const id='plate-'+(++serial)+'-';
    const paint=name=>'url(#'+id+name+')';
    const hatch=paint('lines'),silver=paint('silver'),cold=paint('cool'),hot=paint('warm');
    const gradient=(key,colors,radial=false)=>{
      const type=radial?'radialGradient':'linearGradient';
      return `<${type} id="${id+key}" ${radial?'cx=".32" cy=".25" r=".8"':'x2="0" y2="1"'}>`+colors.map((color,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${color}"/>`).join('')+`</${type}>`;
    };
    const defs=`<defs><pattern id="${id}lines" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 5L5 0" stroke="#382f24" stroke-width=".7" opacity=".42"/></pattern>`+
      gradient('silver',['#a99880','#efe5d2','#fffdf2','#e6d7c1','#ab9982','#d2c4ae'])+
      gradient('cool',['#6eaea3','#cfece0','#9dd6c8','#66ab9e'])+gradient('warm',['#d7673c','#ffc68c','#ffdbad','#e77a50'])+
      gradient('seed',['#fff6b4','#efbe41','#bc7319'],true)+gradient('green',['#e8efad','#91b55e','#486940'],true)+
      gradient('leaf',['#b0c57f','#70996c','#28634f'])+gradient('water',['#eefcf6','#a3ddd4','#459f97'],true)+
      gradient('tower',['#95cbc1','#dbedda','#fff2cc','#f4b888','#e39768'])+'</defs>';
    function lipid(x,y,f,a,s=1){
      return g(`translate(${x} ${y}) rotate(${a}) scale(${s})`,
        path('M-2 5L-2 15L-5 20L-4 26M2 5L3 25','none',ink,1.7)+dot(0,0,5.7,f,ink,1.05)+dot(-1.5,-1.5,1.65,'#ffffffaa'));
    }
    function membrane(){
      const molecule=(x,y,s=1,a=0)=>g(`translate(${x} ${y}) rotate(${a}) scale(${s})`,
        dot(-7,-4.5,4.3,paper,pine,1)+dot(7,-4.5,4.3,paper,pine,1)+dot(0,1,7.3,paint('water'),pine,1.15)+dot(-2,-1.8,1.8,'#fffdf1'));
      const solute=(x,y)=>g(`translate(${x} ${y})`,
        path('M-12 -3L-4 -12L8 -9L12 3L4 12L-8 9Z',paint('seed'),ink,1.3)+
        path('M-12 -3L-1 0L8 -9L-4 -12Z','#ffeabb','none')+
        path('M-1 0L8 -9L12 3L4 12Z',hatch,'none')+path('M-12 -3L-1 0L8 -9M-1 0L4 12','none','#7e5625',1));
      const wall=path('M-14 -9Q-15 -30 -28 -42C-43 -58 -61 -25 -48 -8Q-41 0 -47 15C-56 37 -32 52 -21 34Q-11 16 -14 -9Z',cold,ink,1.65)+
        path('M-32 -37Q-17 -13 -24 16T-38 31M-38 -23Q-44 -17 -34 -6T-37 19','none',pine,1.3)+
        path('M-45 -15Q-52 -33 -35 -39M-41 14Q-48 25 -39 32','none','#def7e9',2.7)+
        path('M-23 33Q-8 5 -19 -28Q-23 -39 -30 -40Q-19 -20 -21 6T-32 37Z',hatch,'none');
      // One repeat of the strip exactly matches the vertical travel of the water molecules.
      const stream=`<style>@media(prefers-reduced-motion:no-preference){.atlas-water{animation:atlasWater 2.2s linear infinite}}@keyframes atlasWater{to{transform:translateY(-46px)}}</style><defs><linearGradient id="${id}fade" x2="0" y2="1"><stop stop-color="white" stop-opacity="0"/><stop offset=".16" stop-color="white"/><stop offset=".84" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient><mask id="${id}pore"><rect x="230" y="73" width="40" height="188" fill="${paint('fade')}"/></mask></defs>`+
        `<g mask="${paint('pore')}"><g class="atlas-water">`+
        repeat(6,i=>molecule(250,76+i*46,.94,0))+'</g></g>';
      return halo(250,160,134)+
        path('M28 127C100 112 170 118 233 130V195C170 183 100 177 28 192ZM267 135C337 147 401 140 472 127V192C401 205 337 212 267 200Z','#f3cd9c','none')+
        repeat(28,i=>{
          const x=34+i*16, a=(i-13.5)*Math.PI/13.5;
          if(x>194&&x<306) return '';
          const y=130+11*Math.sin(a+.3);
          return lipid(x,y,hot,5*Math.cos(a),1.22)+lipid(x,y+65,hot,180+5*Math.cos(a),1.22);
        })+
        path('M215 122Q250 153 285 122V210Q250 190 215 210Z','#cae7da','none')+
        g('translate(250 164)',wall+g('scale(-1 1)',wall))+
        path('M250 256V72','none',pine,4.5)+tip(250,61,-90,pine,1.3)+stream+
        [[46,77],[107,66],[172,90],[209,68],[300,88],[353,63],[407,97],[457,66],[81,251],[399,248]].map(([x,y])=>solute(x,y)).join('')+
        [[77,49],[137,91],[173,50],[208,104],[319,50],[347,100],[431,51],[465,101],[51,225],[120,231],[173,216],[193,257],[111,269],[289,231],[347,255],[373,229],[451,225],[449,268]].map(([x,y],i)=>molecule(x,y,i%2?.78:1,i*53)).join('')+
        label(23,27,'Ngoài tế bào',ink,'start',18)+label(250,39,'Nước đi ra',pine,'middle',19)+
        label(23,307,'Trong tế bào',ink,'start',18)+lead(277,185,'L317 218V281')+label(317,307,'Kênh nước',ink,'middle',18)+
        lead(407,97,'L390 80V38')+label(395,27,'Chất tan khó thấm',rust,'middle',18);
    }
    function peas(){
      const leaf=(x,y,a,s)=>g(`translate(${x} ${y}) rotate(${a}) scale(${s})`,
        path('M0 0C9 -47 48 -50 95 -18C65 -17 53 15 0 0Z',paint('leaf'),ink,1.6)+
        path('M0 0Q24 -23 93 -18Q46 -11 0 0Z',hatch,'none')+
        path('M0 0Q38 -23 92 -18','none','#d2d995',1.7)+
        path('M8 -14Q29 -49 85 -24','none','#c9d991',.8)+
        repeat(7,i=>{const x=10+i*9,y=-x*.48+x*x*.0031;return path(`M${x} ${y}q2 -10 ${4+i*1.5} ${-19+i*1.4}M${x} ${y}q12 2 15 ${8-i*.45}`,'none','#c9d991',.9)}));
      const seed=(x,y,green,s=1)=>g(`translate(${x} ${y}) scale(${s})`,
        path('M-18 -19C-8 -28 9 -29 20 -17Q33 2 19 19C10 30 -10 29 -21 16Q-32 -4 -18 -19Z',paint(green?'green':'seed'),ink,1.5)+
        path('M-18 -12Q-14 -20 -3 -21','none','#fff7c7',2.5)+
        dot(-18,-8,1.4,'#fff7c7')+
        repeat(4,i=>path(`M${9+i*4} ${22-i*4}q${11-i*2} -4 ${11-i*2} -13`,'none',green?'#3d643c':'#9f661d',.65,'opacity=".65"'))+
        path('M-23 10Q-4 32 18 11Q24 4 25 -4Q30 19 6 26Q-15 31 -23 10Z',hatch,'none')+
        g('rotate(-24)',oval(-3,19,6.2,2.5,'#f2dea7',green?'#49613c':'#9f661d',.95)+
        path('M-6 19q3 1 7 0','none',green?'#49613c':'#9f661d',1)));
      const flower=g('translate(377 66) rotate(13)',
        path('M0 7Q-33 16 -42 -10C-58 -36 -31 -53 -7 -40Q14 -56 29 -36Q51 -9 0 7Z',paper,ink,1.3)+
        repeat(7,i=>path(`M-4 4Q${i*8-31} -3 ${i*8-31} ${-28-i%2*4}`,'none','#c69366',.95))+
        path('M0 6C3 -15 16 -29 39 -21Q61 -9 39 6Q23 17 0 6Z','#f7d5ae',ink,1.3)+
        path('M8 1Q28 -26 45 -14M9 3Q28 -19 45 -10M10 5Q29 -13 45 -6','none','#ad7252',.9)+
        path('M-6 5Q1 -16 16 -13T42 2Q2 22 -6 5Z',paper,ink,1.4)+path('M3 6Q19 12 36 3L13 5Z',hatch,'none')+path('M-11 12L-31 5L-11 3L6 -6L1 5L10 11Z',pine,ink,1));
      return halo(247,167,129)+leaf(350,113,73,1.06)+leaf(351,99,32,1.12)+
        path('M252 108Q307 107 341 82T438 91Q487 124 478 76Q475 50 453 65Q440 76 451 83Q463 89 464 76','none',ink,2.1,'class="atlas-vine"')+
        path('M258 118C295 116 338 83 380 76M343 83Q351 100 353 121','none',ink,6)+path('M258 118C295 116 338 83 380 76M343 83Q351 100 353 121','none','#62956b',3.5)+
        flower+leaf(329,87,208,.85)+leaf(326,85,258,.72)+
        g('translate(46 246) rotate(-24)',
          path('M-12 11C33 -8 41 -51 139 -60Q258 -72 319 -13L310 12Q130 -1 -12 11Z',paint('leaf'),ink,1.65)+
          path('M-6 10Q117 -64 313 -8Q291 50 154 53C50 56 43 21 -6 10Z','#b8d699',ink,1.8)+
          path('M7 9Q100 27 294 0Q265 42 148 49Q53 51 7 9Z',hatch,'none')+
          path('M10 8C76 -8 152 -57 280 -25Q241 29 164 31Q94 42 10 8Z','#516b38','none',0,'opacity=".55"')+
          path('M30 2Q115 -53 288 -14M12 9Q103 -64 204 -46M30 17Q92 49 228 30','none','#dce5a6',1.7)+
          repeat(4,i=>path(`M${46+i*51} -12q7 -22 25 -21M${46+i*51} 21q6 15 26 15`,'none','#63844a',1.25))+
          seed(61,3,false,.83)+seed(109,-3,true,.96)+seed(161,-8,false,1.03)+seed(215,-8,false,1.01)+seed(266,-2,true,.87)+
          path('M-10 11Q55 19 171 22Q287 23 314 -15Q280 30 213 40Q88 60 -10 11Z',paint('leaf'),ink,1.5)+
          path('M-6 11Q66 34 164 33T297 5','none','#cde2a2',1.25)+
          path('M289 -36L318 -23L329 -11L316 13L284 27L300 0L286 -8L305 -10Z',paint('leaf'),ink,1.3))+
        lead(187,166,'V62H105')+label(105,49,'Vàng · AA hoặc Aa',rust,'middle',19)+
        lead(285,142,'L311 184V247H385')+label(385,271,'Xanh · aa',pine,'middle',19)+
        path('M41 251Q25 272 50 286T101 288Q121 273 105 268T87 279Q88 284 95 281','none',pine,1.6);
    }
    function envelope(){
      const bilayer=(x,y,outer)=>path(`M${x} ${y}h160v32h-160Z`,outer?'#f7dcab':'#b0d7c6','none')+
        repeat(16,i=>lipid(x+i*10+5,y,outer?hot:cold,0,.65)+lipid(x+i*10+5,y+32,cold,180,.65));
      const mesh=(x,y,n)=>g(`translate(${x} ${y})`,repeat(n,i=>g(`translate(0 ${i*11})`,
        (i===n-1?'':repeat(6,j=>path(`M${11+j*26} 0l${i%2?-6:6} 11M${16+j*26} 0l${i%2?-6:6} 11`,'none',rust,1.25)))+
        path('M1 0H159','none',ink,1.6)+repeat(13,j=>
          oval(j*12.3+6,0,5.6,3.8,(i+j)%2?'#efbd61':'#dc7547',ink,.95)+
          path(`M${j*12.3+3.5} -1q2 -2 5 -1`,'none','#ffdf9f',1)))));
      const sugar=(x,y)=>g(`translate(${x} ${y})`,path('M0 6V-5L-6 -15L0 -24L-5 -32M-5 -15L5 -18','none',ink,1.35)+
        [[-1,-6],[-6,-15],[0,-24],[-5,-32],[6,-18]].map(([cx,cy])=>dot(cx,cy,3.4,'#77ac8d',ink,.85)).join(''));
      const acid=(x,y)=>g(`translate(${x} ${y})`,repeat(7,j=>path(`M0 ${j*-11}l-4 -5 4 -6`,'none',pine,1.65)+dot(-4,-5-j*11,2.9,cold,ink,.95)));
      return halo(254,167,128)+path('M250 44V67M250 189V270','none','#a39779',1.2,'stroke-dasharray="3 5"')+
        [20,320].map(x=>path(`M${x} 216h160v55h-160Z`,'#e3efe4','none')+
          repeat(9,i=>dot(x+10+i*17.5,258+(i%3)*3,1.9,'#8ab8a9'))+bilayer(x,216,false)).join('')+
        mesh(20,121,8)+acid(48,166)+acid(90,155)+acid(129,178)+acid(155,159)+
        path('M320 148H480V209H320Z','#f5e6ca','none')+bilayer(320,110,true)+
        '<g class="atlas-strands" style="transform-origin:0 110px">'+[325,355,385,445,475].map(x=>sugar(x,110)).join('')+'</g>'+
        path('M397 103Q406 115 397 150H421Q412 119 421 103Z',silver,ink,1.4)+
        path('M400 106Q408 125 399 149H404Q413 125 405 106Z',hatch,'none')+
        oval(409,103,12,4,ink)+oval(409,103,6,2,paper)+mesh(320,176,2)+
        label(100,29,'Gram dương',pine,'middle',21)+label(400,29,'Gram âm',pine,'middle',21)+
        label(101,57,'Axit teichoic',ink,'middle',16)+lead(86,84,'V67')+
        label(400,57,'LPS',ink,'middle',16)+lead(385,86,'L399 67')+
        lead(344,126,'H288L272 103H228')+label(250,94,'Màng ngoài',ink,'middle',18)+
        lead(170,143,'L192 171H228')+lead(338,176,'H294L286 171H272')+label(250,161,'Peptidoglycan',rust,'middle',18)+
        lead(155,234,'V274L174 292H211')+lead(345,234,'V274L326 292H289')+label(250,314,'Màng sinh chất',ink,'middle',18);
    }
    const plates={T:[membrane,'Môi trường ngoài có nhiều chất tan khó thấm hơn. Dòng nước ròng qua kênh hướng từ trong ra ngoài tế bào.'],D:[peas,'Hạt đậu vàng có kiểu gen AA hoặc Aa. Hạt xanh có kiểu gen aa. Màu vàng trội hoàn toàn.'],V:[envelope,'Vi khuẩn Gram dương có lớp peptidoglycan dày và axit teichoic. Vi khuẩn Gram âm có lớp peptidoglycan mỏng và màng ngoài chứa lipopolysaccharide (LPS).']};
    const [draw,title]=plates[subject]||plates.V;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 330" width="100%" style="height:auto;display:block" role="img" aria-label="${title}" stroke-linejoin="round" stroke-linecap="round"><title>${title}</title><style>@media(prefers-reduced-motion:no-preference){.atlas-flux{animation:atlasMoving 2.4s linear infinite}.atlas-vine{transform-origin:340px 82px;animation:atlasVine 4s ease-in-out infinite alternate}.atlas-strands{transform-origin:0 102px;animation:atlasSway 3s ease-in-out infinite alternate}}@keyframes atlasMoving{to{stroke-dashoffset:-20}}@keyframes atlasVine{to{transform:rotate(-2deg)}}@keyframes atlasSway{from{transform:skewX(-2deg)}to{transform:skewX(2deg)}}</style>${defs}${draw()}</svg>`;
  };
})();
