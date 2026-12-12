(()=>{

// Tales of Bến Sông, original vector plates. Each instance owns its paint servers.
window.TranhKe = window.TranhKe || {};
const ink='#183d42',dark='#142d35',jade='#286863',green='#508c78',mint='#a8cec0',ivory='#fff4e1',gold='#ffc76b',peach='#f5b984',rust='#bd5134',red='#8c3628',brown='#583b32',sand='#edd1a4';
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const paint=(f,s='none',w=1.4,o=1)=>`fill="${f}" stroke="${s}" stroke-width="${w}" opacity="${o}"`;
const p=(d,...v)=>`<path d="${d}" ${paint(...v)}/>`,l=(d,s=ink,w=1.4,o=1)=>p(d,'none',s,w,o);
const r=(x,y,w,h,f,s='none',rx=0,sw=1.3,o=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" ${paint(f,s,sw,o)}/>`;
const e=(x,y,rx,ry,...v)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${paint(...v)}/>`;
const c=(x,y,d,...v)=>e(x,y,d,d,...v);
const g=(x,y,v,scale=1,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${scale})">${v}</g>`;
const wave=(x,y,w,color=ivory,o=.5)=>l(`M${x} ${y}q${w/3} -1 ${w} 0`,color,1.2,o);
const sky=(x,y,d=29,night=false)=>{
 const air=night?'#3a6571':'#fce5bb',sun=night?'#ffefc7':'#fff4d0';
 return r(0,0,480,168,'url(#sky)')+c(x,y,d*2.5,'url(#glow)')+c(x,y,d,sun)+
 (night?repeat(34,i=>c((i*177+9)%479,(i*53+6)%65,.45+i%3*.3,ivory,'none',0,.7)):'')+
 repeat(3,i=>g([7,199,405][i],[34,13,49][i],p('M-30 0Q-12 -5 3 -4Q8 -12 18 -7Q32 -26 52 -6Q69 -9 75 -3L105 0Z',air,'none',0,night?.42:.76),[1,.61,.84][i]))+
 (night?'':l('M141 20q6 -2 10 4q3 -6 9 -6M163 11q4 -2 7 2q2 -4 6 -4M174 31q5 -2 8 3q3 -5 7 -4',ink,1.65))+
 p('M0 45Q44 26 92 65Q122 55 161 70C196 41 219 41 261 70Q284 71 320 62C362 43 370 17 395 31L466 57L480 45V119H0Z',night?'#39626a':'#93b6a1')+
 p('M0 53Q53 39 124 81Q169 68 203 81Q224 84 268 67Q305 47 345 70Q403 81 456 49L480 44V114H0Z',night?'#284755':'#598d7e');
};
const water=(level=94,focal=286,night=false)=>r(0,level,480,168-level,'url(#river)')+
 repeat(8,i=>wave(focal-15-(i%3)*6,level+4+i*(158-level)/8,18+(i*47%38),gold,.78-i*.056))+
 repeat(43,i=>wave((i*31+60)%490-13,level+(i*17+9)%(168-level),5+i*47%24,i%4?ivory:ink,night?.2:.44));
function house(x,y,z=1,night=false){
 return g(x,y,r(-21,-26,42,26,night?'#305057':sand,ink)+
 p('M-30 -26Q-19 -26 -14 -39H15Q20 -27 30 -26L23 -22H-23Z',night?ink:rust,ink)+
 l('M-22 -27H21M-14 -39H15',night?green:peach,1.5)+r(-4,-18,8,18,ink)+
 repeat(2,i=>r(i*27-17,-17,7,9,night?gold:jade,ink)),z);
}
const village=(y,night=false)=>repeat(15,i=>house(31*i+18,y,.57+(i*17%24)/100,night));
function leaf(x,y,a,z,color){
 return g(x,y,p('M0 0Q-5 -12 0 -23Q10 -10 0 0Z',color)+l('M0 0L1 -15',ink,.65,.55),z,a);
}
const reed=(x,y,z=1)=>g(x,y,repeat(11,i=>leaf(i*2,0,-48+i*9,1+i*37%18/10,[ink,green,jade][i%3])),z);
const tree=(x,y,z=1,tone=jade)=>g(x,y,p('M-2 0Q1 -33 -13 -43L-2 -38L4 -54Q0 -34 3 0Z',ink)+
 e(-7,-46,14,12,tone)+e(7,-45,13,10,tone)+e(0,-57,13,13,tone)+l('M0 -2L0 -52M0 -36l-9 -9M0 -41l9 -9',ink,1.6),z);
const flag=(x,y,z=1,color=rust)=>g(x,y,l('M0 1V-52',ink,2.4)+c(0,-52,2.6,gold,ink)+
 p('M1 -49Q10 -52 22 -46T47 -47L38 -35L45 -27Q29 -23 20 -30Q10 -35 1 -31Z',color,brown,1.1)+l('M6 -46Q13 -48 22 -42T39 -41',gold,2),z);
const paperBoat=(x,y,z,color=ivory)=>g(x,y,e(0,1,36,3,ink,'none',0,.37)+p('M-38 -18L-18 0H19L38 -18L0 -10Z',color,ink,1.3)+
 p('M-19 -10L0 -33L19 -10L0 -6Z',ivory,ink,1.3)+p('M0 -33V-6L19 -10Z',peach)+l('M-38 -18L0 -6L38 -18M0 -6L18 0',brown,1.3),z);
const canoe=(x,y,z=1)=>g(x,y,e(-1,1,73,3,dark,'none',0,.5)+p('M-82 -22Q-11 -5 81 -22L55 -3Q9 5 -63 -2Z',rust,dark,2)+l('M-73 -18Q-10 -5 71 -18',gold,2.2)+l('M-57 -6H51',brown,2.4),z);
const fisher=(x,y,z=1)=>g(x,y,p('M-14 0L-9 -26Q0 -35 7 -25L11 -6L29 -1L30 3Z',jade,dark,2)+
 c(0,-34,8,peach,dark)+p('M-21 -36L-1 -53L21 -37Q2 -32 -21 -36Z',gold,dark,1.9)+
 l('M-4 -22L6 -11L23 -18',ink,9)+l('M-3 -24L7 -13L20 -18',green,5)+c(24,-18,3,peach,ink),z);
let serial=0;
function plate(key,label,art,night=false){
 const id='bs'+key+(++serial)+'-';
 const gradient=(name,a,b)=>`<linearGradient id="${id}${name}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
 const defs=gradient('sky',night?'#123346':'#ec9974',night?'#c47952':'#fff1c9')+gradient('river',night?'#376d72':'#8dc4b4',night?'#102f3d':'#1d6a70')+
 gradient('velvet','#c85637','#652127')+gradient('wood','#f0ab64','#90432d')+
 `<radialGradient id="${id}glow"><stop stop-color="#ffdc8b" stop-opacity=".94"/><stop offset="1" stop-color="#ffe499" stop-opacity="0"/></radialGradient>`+
 `<pattern id="${id}paper" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".55" fill="${dark}" opacity=".18"/><circle cx="5" cy="4" r=".6" fill="${ivory}" opacity=".18"/></pattern>`;
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 168" role="img" aria-label="${label}" stroke-linecap="round" stroke-linejoin="round"><defs>${defs}</defs>${art.replaceAll('url(#','url(#'+id)}<rect width="480" height="168" fill="url(#${id}paper)" pointer-events="none"/></svg>`;
}

const pics={
 plc(){
  const block=repeat(3,j=>repeat(7,i=>r(i*33-11+(j%2)*14,j*12+68,32,11,[sand,'#e8b57f','#f2c991'][(i+j)%3],brown,.8,.55)));
  const sluice=p('M-5 108V63H182V108Z',sand,brown)+block+
  r(-3,60,197,9,rust,brown)+repeat(7,i=>r(-9+i*29,50,16,10,sand,brown,1))+
  p('M116 111V56H214V111Z',sand,brown,2)+r(119,62,92,5,'#c37d54')+
  p('M136 112V94A29 29 0 0 1 194 94V112Z',ink,brown,2)+
  r(142,92,46,17,brown,dark)+repeat(4,i=>l(`M${150+i*10} 93v15`,peach,3))+
  p('M104 53Q120 58 138 36H192Q206 55 226 53Q221 62 201 62H123Q110 61 104 53Z',rust,brown,2)+
  l('M117 55H215M137 36h56',gold,2)+l('M136 51l7 -10M149 51l4 -10M162 51V41M177 51l-3 -10M191 51l-7 -10',red,2)+flag(165,36,.63);
  return plate('plc','Cờ đỏ trên cửa hồ Bến Sông, bên dưới là những thuyền giấy chờ nước lên.',
   sky(341,46,31)+village(99)+tree(421,102,.83)+tree(468,101,1.25)+water(99,348)+sluice+
   p('M0 105H111L127 114H204L211 121L20 127L0 132Z',ink)+
   p('M0 101H107L114 109H129L142 116L21 121L0 124Z',green)+
   paperBoat(222,133,.65)+paperBoat(303,152,1.24)+paperBoat(381,122,.53,gold)+
   reed(7,174,1.56)+reed(67,177,1.07)+reed(453,180,1.4)+reed(410,176,.75));
 },
 akt(){
  const mooring=(x,y,z,marks)=>g(x,y,e(5,7,30,6,dark,'none',0,.53)+r(-19,-52,38,59,'url(#wood)',dark,5,2)+
    l('M-13 -41v43M10 -41v42M15 -42v38',brown,1.7,.6)+
    e(0,-50,22,7,sand,dark,2)+e(0,-50,15,4,brown)+e(0,-50,11,2,peach)+
    repeat(marks,i=>l(`M-18 ${-39+i*10}q18 6 36 0`,i===2?gold:ivory,5))+
    (marks===3?c(0,-16,24,'url(#glow)')+l('M-18 -19q18 6 36 0',gold,5.5):''),z);
  const dock=p('M18 175L302 95L480 93V179Z',brown,dark,2)+repeat(9,i=>p(`M${295+i*35} 94l-269 80h34l266 -80Z`,'url(#wood)',dark,1))+
   l('M31 163L295 92H486',peach,3);
  return plate('akt','Dưới trăng, một con thuyền đi tìm cọc có ba vạch sáng trên cầu cảng.',
   sky(117,42,24,true)+village(85,true)+water(84,116,true)+fisher(98,100,.73)+canoe(112,114,1.05)+
   l('M107 70l38 50',gold,2.6)+l('M139 111l11 15',rust,6)+
   dock+mooring(419,105,.83,2)+mooring(316,123,1.14,3)+mooring(195,148,1.52,2)+
   p('M391 157l3 -28h15l4 27Q402 169 391 157Z',sand,brown,2)+p('M395 129l24 -22l8 4l-18 21Z',jade,ink)+
   p('M420 107l11 -17l11 7l-14 13Z',gold,ink)+l('M397 153l13 -2',rust,5),true);
 },
 no(){
  const lamp=(x,y,z)=>g(x,y,c(0,-13,32,'url(#glow)')+e(1,2,20,2.5,peach,'none',0,.55)+
    p('M-13 -4L-8 -24H8L13 -4L7 0H-7Z','#ffdc80',rust,1.6)+l('M-8 -20H8M-10 -5H10',rust,2)+p('M0 -7q-9 -2 0 -12q8 10 0 12',ivory)+
    l('M-7 7h11M-4 11h11M-5 15h5',gold,1.8,.79),z);
  const lookout=g(83,83,r(-12,-49,24,50,ink)+r(-5,-61,10,18,gold,ink)+
   p('M-17 -58L0 -73L17 -58Z',rust,ink)+r(-19,-46,38,5,brown)+l('M-19 -53v8M18 -53v8M-19 -53h37',ink,2));
  return plate('no','Trên sông sau hồi còi, Linh chèo xuồng vớt những ngọn đèn còn trôi.',
   sky(355,39,20,true)+village(85,true)+lookout+tree(32,89,1.17,ink)+tree(465,88,1.47,ink)+water(84,351,true)+
   lamp(32,106,.51)+lamp(116,98,.48)+lamp(305,95,.56)+lamp(431,105,.62)+
   fisher(210,97,1.07)+canoe(208,115,1.04)+l('M209 62L310 120',peach,3.4)+
   p('M295 118q18 48 33 0Z','#6cb0a2',mint,1.8,.81)+l('M304 122l11 13M324 121l-15 16',mint,1.2)+e(312,118,18,5,'none',gold,2)+
   lamp(78,135,.93)+lamp(158,151,1.33)+lamp(411,145,1.28)+lamp(363,116,.71)+reed(8,183,1.5)+reed(475,178,1.08),true);
 },
 chet(){
  const curtain=p('M0 0H136Q116 62 69 86Q64 108 93 153Q46 170 0 157Z','url(#velvet)',red,2)+
   repeat(5,i=>l(`M${17+i*24} -5Q${12+i*16} 44 ${11+i*14} 86Q${6+i*13} 123 ${6+i*19} 156`,i%2?red:'#ec8d5c',i%2?9:3,.57))+
   p('M-2 71Q31 89 70 79L72 89Q37 97 -2 83Z',gold,brown)+l('M65 86q19 8 12 19',gold,2)+p('M77 101l-6 17l12 2Z',gold)+
   p('M-4 -7H247V0Q161 73 83 26Q14 50 -4 29Z','url(#velvet)',red,1.7)+
   l('M0 25Q26 40 85 20Q151 61 235 0M83 15Q153 43 212 -2',gold,2);
  const coil=(x,y,z)=>g(x,y,p('M-51 1l10 -11H43L52 1Z',rust,brown)+r(-52,0,104,16,sand,brown,5)+c(-46,8,8,peach,brown)+c(-46,8,4,rust,brown)+
   l('M-24 -8L-28 15M26 -8L31 15',jade,4)+l('M-27 -6q-9 -14 -10 -6t13 6q11 -12 12 -5t-12 5',jade,2),z);
  const bell=g(363,27,l('M0 -25V10',gold,1.9)+c(0,34,4,gold,brown)+p('M-16 31 Q-9 27 -10 19A10 10 0 1 1 10 19Q10 27 16 31Z',gold,brown,1.5)+l('M-11 27H11',brown,1.4));
  return plate('chet','Rạp Sao sau buổi diễn. Chuông treo bên cánh gà, còn phông cảnh đã cuộn gọn dưới ánh đèn.',
   r(0,0,480,168,dark)+e(240,71,147,108,'url(#glow)','none',0,.38)+
   repeat(16,i=>l(`M${98+i*18} 0v123`,ink,5,.56))+
   r(0,121,480,47,'url(#wood)')+repeat(13,i=>l(`M${60+i*30} 121l${(i-6)*20} 50`,brown,1,.67))+
   p('M221 -15L129 138H343L259 -15Z',gold,'none',0,.22)+e(235,137,109,16,ivory,'none',0,.44)+
   curtain+`<g transform="translate(480 0) scale(-1 1)">${curtain}</g>`+bell+
   g(157,94,r(-33,0,66,34,brown,dark,3)+r(-36,-5,72,12,rust,dark,2)+l('M-21 -3v36M20 -3v36',gold,5)+r(-5,2,10,13,gold,brown,1.6)+
   p('M-15 -7v-17h32v17Z',ivory,peach)+l('M-15 -24l16 11l16 -11',brown))+
   coil(251,125,1.07)+coil(300,135,.7)+coil(260,109,.87)+r(0,157,480,12,brown)+repeat(13,i=>c(12+i*38,159,5,gold,red)));
 },
};

Object.assign(pics,{
 thoi(){
  const dragon=(x,y,z,color)=>g(x,y,e(5,1,91,4,ink,'none',0,.54)+
    p('M-93 -36Q-74 -18 -49 -16H56Q79 -17 84 -41L101 -36Q91 -6 67 0H-68Z',color,dark,2)+
    l('M-88 -29Q-68 -12 -48 -12H61Q86 -16 91 -32',gold,3)+
    repeat(10,i=>l(`M${-63+i*12} -9q6 9 12 0`,gold,1.9))+
    p('M75 -33L62 -58L85 -48L81 -61L98 -51Q116 -50 122 -38L116 -31L105 -32L111 -24Q99 -24 94 -34Z',color,ink,2.2)+
    p('M76 -44L48 -48L71 -38L51 -35L76 -32Z',gold,red,1.1)+
    c(98,-42,6,ivory,ink)+c(100,-42,2.6,dark)+l('M114 -38q18 -6 19 10',brown,1.9)+
    repeat(4,i=>g(-52+27*i,-16,l('M0 -4l-9 26',brown,2.6)+p('M-8 13l-7 13l7 3l4 -15Z',gold,ink))),z);
  const drum=g(65,106,l('M-26 46L26 -3M26 46L-26 -3',brown,6)+r(-33,-18,66,45,rust,ink,4,2)+
    l('M-24 -14v36M23 -14v36',gold,4)+e(0,23,33,7,rust,brown,1.4)+
    e(0,-18,34,11,sand,brown,1.8)+e(0,-18,22,6,peach,brown)+l('M-30 -54L6 -22M24 -52L-1 -25',ink,3.2)+c(-30,-54,5,rust,ink)+c(24,-52,5,rust,ink));
  return plate('thoi','Sát giờ đua, đôi thuyền rồng trên bến, cạnh trống hội và sợi dây chưa mắc vào móc.',
   sky(314,36,31)+village(90)+water(88,315)+
   l('M0 1Q237 44 480 0',brown,1.8)+repeat(18,i=>p(`M${3+27*i} ${3+Math.round(i*(17-i)*.27)}l17 1l-11 15Z`,[rust,gold,jade][i%3],brown,.65))+
   p('M0 67L54 78L78 99L143 109L116 119L0 121Z',green)+
   dragon(201,101,.91,jade)+dragon(256,144,1.05,rust)+
   l('M481 56Q380 89 310 68',ink,2.4)+l('M481 71Q439 129 407 101q-4 -10 -12 -4q-9 7 3 12',brown,3.6)+
   c(378,105,6,'none',gold,3.6)+
   p('M0 135L126 146L162 168H0Z','url(#wood)',brown)+drum+flag(447,123,1.32)+reed(466,176,1.07));
 },
 co(){
   const pillar=x=>g(x,0,p('M-12 123L-5 26H5L12 123Z',rust,brown,2)+r(-11,25,22,9,red,brown,2)+
     c(0,20,6,gold,brown)+r(-19,119,38,11,sand,ink,1.8)+l('M-3 39L-6 112',peach,2.1));
   const truss=x=>g(x,0,r(0,83,114,9,rust,ink,1)+l('M0 84V60H114V83M0 83L19 60L38 83L57 60L76 83L95 60L114 83',ink,5)+
    l('M0 84V60H114V83M0 83L19 60L38 83L57 60L76 83L95 60L114 83',gold,1.85)+
    repeat(7,i=>c(i*19,60+23*((i+1)%2),3,rust,brown)));
   return plate('co','Hai nhịp cầu và những sợi cáp có vạch sơn trên sông, một thuyền buồm đang tới gần.',
    sky(242,55,45)+village(106)+water(104,254)+
    l('M-1 58L99 29Q155 79 211 73M481 58L381 29Q325 79 269 73',brown,4)+
    truss(-15)+truss(99)+truss(267)+truss(381)+pillar(99)+pillar(381)+
    l('M5 67L99 29L209 61M271 61L381 29L479 67',brown,3.6)+
    repeat(5,i=>l(`M${119+19*i} ${35+5.5*i}l1 -5M${361-19*i} ${35+5.5*i}l-1 -5`,ivory,3.4))+
    p('M239 44Q234 81 203 115H239Z',ivory,brown,1.5)+p('M245 61Q271 74 276 110H245Z',rust,brown,1.5)+
    l('M242 41V132',brown,2.4)+canoe(240,134,.65)+wave(188,144,91)+tree(22,138,1.31)+tree(460,142,1.09)+reed(2,184,1.41)+reed(448,178,1.21));
 },
 proton(){
   const gear=g(301,104,c(0,0,53,brown,dark,2)+c(0,0,47,'#477674',gold,2)+
    repeat(12,i=>g(0,0,p('M-4 -7L-2 -34L-12 -40L-9 -46L6 -39L6 -10Z',rust,dark,1.5)+l('M-2 -13L0 -34L-11 -41',peach,2.3),1,i*30))+
    c(0,0,14,rust,dark,2)+c(0,0,7,gold,dark)+c(0,0,3,brown)+repeat(12,i=>g(0,0,c(0,-50,1.5,gold),1,i*30)));
   const mill=r(337,69,132,74,sand,ink,3,2)+p('M323 71L347 45H464L483 71Z',rust,brown,2)+
    repeat(8,i=>l(`M${347+i*16} 48l-10 19`,red,2))+
    repeat(4,i=>g(362+i*28,82,p('M0 40V9a9 9 0 0 1 18 0V40Z',i===1?gold:ink,brown,2)+l('M9 0V39M0 17H17',brown,2)))+
    r(341,129,138,11,jade,ink);
   const pipe=l('M154 70H192Q208 70 219 84L260 121',dark,28)+
    l('M154 70H192Q208 70 219 84L260 121',jade,22)+l('M157 65H189Q209 65 219 79L260 115',mint,4)+
    repeat(3,i=>g(i===0?177:196+18*i,i===0?70:62+i*17,r(-4,-15,8,30,sand,brown,2),1,i?43:0));
   return plate('proton','Hồ nước cao ở một bên, đường ống đổ xuống bánh tuabin đồng cạnh trạm điện dưới chân núi.',
    sky(309,28,17,true)+p('M0 19L66 6L103 25L157 42L195 6L236 38L277 29L342 90H0Z',ink)+
    p('M0 26L41 14L70 41L111 29L180 47L192 141H0Z',green)+water(129,336,true)+
    r(0,52,157,99,'url(#river)')+repeat(13,i=>wave((i*47)%121,60+i*6,29,mint,.52))+
    p('M141 42H164L207 152H139Z','#8b9580',dark,2)+
    p('M141 42H152L155 152H139Z','#cdc098')+r(137,36,32,9,sand,ink)+
    p('M143 129H186L240 113L271 135H480V168H120Z',ink)+
    tree(205,126,1.19)+tree(239,129,.91,ink)+tree(459,112,1.32,green)+mill+pipe+gear+
    reed(3,183,1.26)+reed(406,177,.87)+wave(190,157,46)+wave(351,152,37),true);
 },
 anh(){
  const pier=x=>g(x,0,r(-30,65,60,37,sand,brown,2)+p('M-39 67L-8 43H11L40 67Z',rust,brown,2)+l('M-29 63H29',gold,2)+
   r(-10,75,20,27,ink)+repeat(2,i=>r(-24+38*i,76,9,14,jade,brown))+r(-44,97,88,7,'url(#wood)',ink)+l('M-36 105v12M36 105v12',brown,5));
  const letter=g(249,99,r(-39,-24,78,51,ivory,brown,4,2)+l('M-38 25L-9 1M38 25L9 1',rust,1.7)+
   p('M-38 -20L0 10L38 -20',sand,brown,1.65)+c(0,7,8,rust,brown)+c(0,7,4.5,'none',peach,1.4),1,-9);
  const twigs=p('M-2 -4Q83 -2 137 -4Q77 5 26 23Q91 8 116 48Q59 16 -3 53Z',ink)+
   repeat(8,i=>leaf(9+16*i,i%2?9:3,195-(i%4)*18,1+i*.057,[ink,jade,green][i%3]));
  return plate('anh','Bưu cục Lá có hai nhà bến. Trên con phà giữa sông là phong thư đóng dấu son.',
   sky(237,37,28)+village(88)+water(86,237)+
   tree(62,99,1.24)+tree(384,102,1.12)+tree(431,102,1.44,ink)+
   p('M-3 85Q37 86 93 106L0 124ZM480 87L402 111L480 122Z',green)+pier(119)+pier(357)+flag(119,44,.62)+flag(357,44,.62,jade)+
   twigs+`<g transform="translate(480 0) scale(-1 1)">${twigs}</g>`+
   letter+canoe(244,132,.96)+wave(188,142,92)+
   reed(23,181,1.13)+reed(449,174,1.08)+repeat(8,i=>g([8,73,102,142,335,371,402,461][i],151+i%3*7,e(0,0,17,5,green,ink,1.3)+l('M-13 0H4',mint,1.1),1,(i%2)*-8)));
 }
});
Object.assign(window.TranhKe,pics);

})();

