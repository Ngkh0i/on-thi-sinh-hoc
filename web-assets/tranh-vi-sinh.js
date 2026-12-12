/* Illustrated chapter openings. The palette is shared; each prop belongs to the story. */
(()=>{
'use strict';
const ink='#173e43', sea='#247271', mint='#84b7a1', silk='#fff4e1', light='#ffdc91', gold='#d59143', dark='#733f34', red='#b94f36', peach='#ef9660';
const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const path=(d,fill='none',sw=0,s=ink)=>`<path d="${d}" fill="${fill}" stroke="${s}" stroke-width="${sw}"/>`;
const rect=(x,y,w,h,c,r=0,sw=0,s=ink)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}" stroke-width="${sw}"/>`;
const ov=(x,y,w,h,c,sw=0,s=ink)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}" stroke="${s}" stroke-width="${sw}"/>`;
const group=(t,body,o=1)=>`<g transform="${t}" opacity="${o}">${body}</g>`;
const put=(x,y,body,scale=1,r=0)=>group(`translate(${x} ${y}) rotate(${r}) scale(${scale})`,body);
const panel=(label,colors,paint)=>()=>{
 const id='ngavi'+(++uid);
 const grad=(k,c)=>`<linearGradient id="${id+k}" x1="0" y1="0" x2=".12" y2="1">${c.map((f,j)=>`<stop offset="${j/(c.length-1)}" stop-color="${f}"/>`).join('')}</linearGradient>`;
 const ref=k=>'url(#'+id+k+')';
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 168" role="img" aria-label="${label}" stroke-width="0" stroke-linejoin="round" stroke-linecap="round">
  <defs>${grad('sky',colors)}${grad('sea',[mint,sea,ink])}${grad('wood',[peach,red,dark])}${grad('gold',[silk,light,gold])}
   <radialGradient id="${id}glow"><stop stop-color="#ffdfa2" stop-opacity=".8"/><stop offset="1" stop-color="#ffc958" stop-opacity="0"/></radialGradient>
   <pattern id="${id}grain" patternUnits="userSpaceOnUse" width="7" height="8">${ov(2,3,.65,.65,ink)+ov(6,1,.6,.6,silk)+path('M4 7l1 -1','none',.6,dark)}</pattern>
  </defs>${rect(0,0,480,168,ref('sky'))}${paint(ref)}<g opacity=".14">${rect(0,0,480,168,ref('grain'))}</g></svg>`;
};
let uid=0;
const hills=()=>group('',path('M0 50Q56 24 113 56T248 50T380 32T480 45V115H0Z',sea)+path('M0 45Q44 49 95 66T218 72T352 66T480 47V115H0Z',ink),.54);
const city=()=>rep(20,j=>put(j*26-21,79+9*Math.sin(1.7*j),rect(-15,0,30,40,j%2?ink:sea)+path('M-19 0Q-7 -2 -3 -13h7Q7 -2 19 0Z',ink)+rect(-9,7,6,6,light)+rect(1,7,6,6,j%3?gold:mint)));
const moon=(x,y,r,ref)=>ov(x,y,r*2.75,r*2.75,ref('glow'))+ov(x,y,r,r,silk);
const water=(ref,y=106)=>rect(0,y,480,170-y,ref('sea'))+group('',rep(56,j=>path(`M${(j*137)%484} ${y+3+(j*43)%(167-y)}h${5+j*31%29}`,'none',j%3?1:2,j%3?mint:silk)),.5);
const stars=()=>rep(30,i=>ov(i*73%480,i*37%59,.5+i%2,.6+i%2,silk));
const twigs=(x,y,scale=1,c=ink)=>group(`translate(${x} ${y}) scale(${scale} ${Math.abs(scale)})`,path('M0 0Q19 -42 63 -54M-3 0Q-5 -62 7 -83','none',3,c)+rep(6,j=>put(j*8,-j*8-5,path('M0 0Q9 -14 26 -4Q20 7 0 0Z',c),1-j*.045,j%2?-80:18))+rep(5,j=>put(-3+j,-28-j*11,path('M0 0Q9 -14 26 -4Q20 7 0 0Z',c),.84,j%2?-45:-126)));
const lamp=(x,y,ref,r=1)=>put(x,y,ov(0,0,30,30,ref('glow'))+path('M0 -17V23','none',1.4,dark)+ov(0,0,11,13,ref('gold'),1.5,dark)+ov(0,0,5,13,'none',1,red)+rect(-5,-14,10,3,dark)+rect(-5,11,10,3,dark)+path('M0 14v8m-2 -2 2 -4 2 4','none',2,red),r);
const desk=(r,y=124)=>path(`M0 ${y}H480v50H0Z`,r('wood'))+rep(7,i=>path(`M${(i*147)%455} ${y+3+(i*17)%36}h${59+i*6}`,'none',1.5,dark));
const roundWindow=(x,y,r)=>put(x,y,ov(0,0,49,49,ink)+ov(0,0,45,45,r('gold'),3,sea)+path('M-43 15Q-21 -13 2 15T40 15Q30 44 0 44T-43 15Z',mint)+path('M0 -44V44M-43 0H43M-28 -33v66M28 -33v66M-32 -28h64M-32 28h64','none',3,ink));
const house=r=>stars()+moon(353,40,25,r)+hills()+city()+water(r,103)+
 group('',rep(14,j=>path(`M${339+(j*31)%27} ${106+j*4.5}h${16+j*11%20}`,'none',2.1,light)),.65)+
 ov(192,142,112,11,sea)+
 rep(4,j=>rect(94+j*58,98,9,43,dark,2,2,ink))+
 rect(98,54,174,61,r('wood'),1,2,ink)+
 rep(16,j=>path(`M${103+j*11} 62V110`,'none',1.3,dark))+
 rect(118,67,48,35,light,2,3,ink)+path('M130 68v32M142 68v32M154 68v32M118 79h48M118 91h48','none',2,red)+
 rect(176,65,49,51,ink,1)+rect(179,68,22,44,gold)+rect(203,68,18,44,light)+path('M187 69v43M195 69v43M213 69v43','none',1.4,red)+
 path('M68 52Q95 61 136 21H229Q267 53 302 51Q281 69 241 63H110Q81 66 68 52Z',sea,3)+
 rep(11,j=>path(`M${137+j*9} 25q${(j-5)*4} 24 ${(j-5)*9} 32`,'none',1.2,mint))+
 path('M72 55Q91 65 130 60H250Q285 62 301 51M127 18h109','none',4,dark)+
 rect(70,110,224,10,red,2,2)+path('M79 110V91h29v20M242 110V92h46v18M85 99h23M243 100h44','none',3,ink)+
 lamp(253,77,r,.95)+lamp(96,76,r,.79)+
 path('M175 120q-3 22 20 22t19 -22Z',mint,1.9)+path('M182 125q3 14 17 11','none',2.5,silk)+
 path('M214 123q17 3 23 19M211 128q12 3 14 14','none',2.5,silk)+
 ov(235,145,22,4,'none',1.5,light)+twigs(12,166,1.37)+twigs(460,182,-1.15);
const music=r=>roundWindow(88,61,r)+
 path('M0 0h84Q83 31 33 62Q63 110 47 168H0Z M480 0h-93Q390 47 441 70Q418 106 427 168H480Z',r('wood'),2,dark)+
 path('M40 0Q35 28 17 60Q48 126 20 169 M428 0Q437 52 462 68Q441 114 455 170','none',5,red)+
 path('M0 60l38 4M442 68l38 -4','none',6,light)+desk(r,138)+
 ov(222,151,142,10,dark)+rect(128,116,14,33,dark,3,2)+rect(305,116,14,33,dark,3,2)+
 rect(122,20,205,106,r('wood'),5,3)+rect(115,15,219,10,dark,3,2)+rect(134,30,180,65,ink,5,2,dark)+
 rep(2,j=>rect(160,31+j*51,124,10,gold,5,2,dark))+
 rect(172,36,101,50,r('gold'),1,1,dark)+rep(27,j=>rect(176+(17*j)%92,39+(j*11)%41,4+(j%2)*4,2.2,dark,.9))+
 rep(2,j=>ov(151+j*145,61,10,10,red,2,gold)+ov(151+j*145,61,4,4,gold))+
 path('M117 95H330L344 119H103Z',dark,3)+
 rep(21,j=>rect(111+j*10.8,99,10.8,18,r('gold'),1,.9,dark))+
 rep(20,j=>[2,6].includes(j%7)?'':rect(118+j*10.8,98,7,11,ink,1,1,dark))+rect(101,118,244,8,red,2,2)+
 put(374,109,rect(-35,-23,73,37,dark,5,2)+rect(-30,-18,63,27,red,3,2,gold)+
 rect(-39,6,84,24,ink,4,2)+rect(-36,10,78,16,red,2)+rect(-23,-2,51,17,r('gold'),4,1,dark)+ov(-22,6,6,8,silk,2,dark)+ov(-22,6,2,4,dark)+rect(0,15,9,8,gold,1),1,-6)+
 rep(3,j=>put(360+j*21,66-23*(j%2),ov(0,0,5.5,4,light)+path('M5 0v-17q9 0 8 6','none',2.4,light),1,j%2?18:-7));
const boats=r=>stars()+moon(289,43,30,r)+hills()+city()+water(r,99)+
 group('',rep(12,j=>path(`M${266+j*17%31} ${101+j*5.8}h${26+j*9%37}`,'none',1.6,light)),.5)+
 group('',path('M-10 78q57 -12 132 -5T285 75T510 61V94Q368 82 254 98T-22 90Z',silk),.55)+
 rep(4,j=>put([39,183,305,407][j],[118,143,122,138][j],path('M-67 -24Q-33 -11 63 -20L43 -2Q-12 4 -48 -6Z',ink,1.5,dark)+
 path('M-58 -18L-43 -10Q11 -4 51 -15','none',3,red)+path('M-45 -20V-62L42 -54V-18M-46 -61Q0 -38 42 -54','none',2.5,dark)+
 lamp(-38,-46,r,.92)+lamp(1,-37,r,.82)+lamp(38,-41,r,.88)+path('M-44 3h58M-21 9h46','none',2,light),[.72,1.12,.7,.9][j]))+
 twigs(0,177,.8)+twigs(473,175,-1.2);

const cog=(x,y,r,c)=>put(x,y,rep(12,j=>group('rotate('+(j*30)+')',rect(-3,-24,6,11,c,1.4,1.2)))+ov(0,0,18,18,c,2)+ov(0,0,12,12,ink)+rep(6,j=>group('rotate('+(j*60)+')',rect(-1.6,-13,3.2,13,c)))+ov(0,0,4,4,light,1.6),r/24);
const pin=(x,y,k=1,r=0)=>put(x,y,path('M3 8V-10C3 -19 -8 -18 -8 -10V10Q-8 20 0 20T8 10V-11C8 -27 -13 -26 -13 -11V10','none',5,dark)+path('M3 8V-10C3 -19 -8 -18 -8 -10V10Q-8 20 0 20T8 10V-11C8 -27 -13 -26 -13 -11V10','none',2.8,light),k,r);
const factory=r=>group('',roundWindow(423,33,r)+cog(44,31,49,sea)+cog(115,57,32,mint),.55)+desk(r,124)+
 rect(0,103,480,23,ink,10,2,dark)+rep(24,i=>ov(i*21,114,7,7,mint,2,dark)+ov(i*21,114,2,2,ink))+
 rect(0,97,480,7,peach,1,2,dark)+
 put(119,64,ov(-35,0,23,34,dark,2)+rect(-35,-30,52,60,gold)+rep(8,j=>path(`M${-34+j*7} -29q-13 29 0 57`,'none',2,dark))+ov(14,0,22,34,red,2)+ov(14,0,14,26,peach,1.4,dark)+ov(14,0,7,12,dark))+
 path('M135 64H232','none',3,light)+
 rect(219,11,83,85,r('sea'),8,2)+rect(207,22,28,72,sea,6,2)+rect(184,43,35,39,red,4,3)+
 rect(175,57,19,13,gold,4,2)+cog(246,41,22,gold)+cog(277,65,22,peach)+
 path('M211 89L229 74L267 122','none',8,ink)+path('M211 89L229 74L267 122','none',4,mint)+ov(224,83,6,6,red,2)+pin(266,109,1.5,-30)+
 rep(3,i=>pin(329+47*i,81,.76,i%2===0?-20:36))+
 path('M302 118L416 111L451 166L317 172Z',dark,2)+
 rep(9,i=>pin(326+i*41%93,129+(i*11)%24,.75,i*48))+path('M300 139L442 132L452 173H307Z',red,2,dark)+
 path('M307 141L440 135','none',3,peach)+lamp(18,75,r,1.22);
const train=r=>moon(138,40,33,r)+hills()+city()+rect(0,107,480,61,ink)+
 path('M0 136H480M0 151H480','none',3,gold)+rep(15,j=>path(`M${j*35} 136l-10 15`,'none',2,mint))+
 path('M0 29H480M22 29L0 60M452 29L480 60','none',4,ink)+
 rep(3,j=>put(80+j*154,110,
   rect(-57,-20,114,31,r('wood'),3,2)+rect(-60,6,120,7,gold,2,2)+
   rep(2,i=>ov(-34+68*i,17,13,13,ink,2,gold)+ov(-34+68*i,17,6,6,mint,2,dark))+
   rect(-28,-9,56,8,gold,2,1,dark)+path('M-44 -19v24M44 -19v24','none',3,dark)+
   (j===1?rep(3,i=>put(-35+35*i,-37,rect(-16,-15,32,32,light,2,2,dark)+path('M-13 -12L13 11M13 -12L-13 11','none',2,gold)))+
    put(0,-70,rect(-16,-15,32,32,red,2,2,dark)+path('M-13 -12L13 11M13 -12L-13 11','none',2,light),1.16,-6):''),j===1?1.19:.94))+
 rep(2,j=>put(157+j*154,0,rect(-4,0,8,125,ink)+path('M-12 125h24l-5 -11H-7Z',ink)+lamp(19,50,r,.92)))+
 path('M172 121h-39M304 121h27','none',4,gold);
const tiles=r=>hills()+city()+desk(r,102)+
 put(196,81,rect(-74,-74,148,148,ink,5,3,dark)+rect(-69,-69,138,138,gold,2)+rect(-66,-66,132,132,silk,1)+
 rep(100,j=>{const x=j%10,y=Math.floor(j/10),sun=(x-6.6)**2+(y-2.6)**2<4,fish=y>5&&x>2&&x<7;
 const c=sun?gold:y<4?mint:y<6?(x+y>10?sea:light):fish?red:y%2?ink:sea;
 return rect(-63.6+x*12.8,-63.6+y*12.8,12,12,c,1.3)}),1,-5)+
 put(334,101,path('M-43 -31H21L22 -19H43V36H-35L-43 18Z',silk,3,dark)+
 rep(22,j=>{const x=j%5,y=Math.floor(j/5);return rect(-38+x*15,-26+y*13,13,11,[sea,red,light,mint,ink][(j*2+y)%5],1)}),1.05,16)+
 put(289,61,path('M22 19l55 44','none',15,dark)+path('M22 19l55 44','none',7,gold)+
 ov(0,0,33,33,sea,6,ink)+ov(0,0,32,32,'none',3,gold)+
 group('',rect(-21,-21,19,19,red,2)+rect(1,-21,19,19,light,2)+rect(-21,1,19,19,mint,2)+rect(1,1,19,19,gold,2),.9)+path('M-25 -6Q-22 -21 -7 -25','none',4,silk),1,-23)+
 rep(5,i=>put(47+i*13,124+(i*23)%30,rect(-8,-8,16,16,[mint,light,ink,red,gold][i],1,1,dark),1,i*34))+twigs(469,164,-1.15);
const diamond=(x,y,r,c)=>put(x,y,path('M0 -12L12 0 0 12 -12 0Z',c,1.4,dark)+path('M0 -6L6 0 0 6 -6 0Z',gold)+ov(0,0,2,2,dark),r);
const rug=(x,y,w,h,base,fill)=>put(x,y,rect(-w/2-5,0,w+10,h+4,ink,2)+rect(-w/2,0,w,h,base,2,1.6,dark)+
 rep(19,j=>path(`M${-w*.47+w*.052*j} ${h}v9`,'none',2.5,j%2?light:gold))+
 rect(-w/2+4,5,w-8,h-10,'none',1,3,gold)+rect(-w/2+11,11,w-22,h-22,'none',0,1,silk)+
 rep(4,j=>rep(3,i=>diamond(-w*.26+i*w*.26,h*.21+j*h*.19,h/134,fill===1||i===1?light:mint)))+
 group('',rep(22,j=>path(`M${-w*.46+w*.044*j} 3v${h-6}`,'none',.8,silk)),.33));
const rugs=r=>roundWindow(236,49,r)+desk(r,123)+rect(0,9,480,9,dark)+
 rug(120,17,100,100,red,1)+rug(352,17,163,124,sea,0)+
 put(227,91,rect(-28,45,56,11,dark,3,2)+path('M0 47V-26M-58 -13H58','none',6,ink)+path('M0 47V-26M-58 -13H58','none',3,gold)+
 rep(2,j=>put(-55+j*110,-13,path('M-24 40L0 0L24 40Z','none',1.6,dark)+path('M-27 39H27Q20 57 0 57T-27 39Z',gold,1.75)+path('M-26 40H26','none',2,silk)))+
 ov(0,-13,8,8,red,2)+ov(0,-13,3,3,silk))+
 rep(3,j=>put(33+j*32,147,rect(-10,-25,20,25,j%2?red:light,3,1.5,dark)+rep(5,i=>path(`M-9 ${-22+4*i}h18`,'none',1,gold))+rect(-13,-29,26,6,dark,2)+rect(-13,-3,26,6,dark,2),.85,j*14-10))+twigs(485,177,-1.1);
const radio=r=>roundWindow(377,64,r)+path('M0 20Q33 33 61 13T136 14T218 12T295 14','none',1.2,light)+desk(r,120)+
 put(120,90,rect(-78,-53,151,98,dark,10,3)+rect(-72,-47,139,85,red,6,2,gold)+
 ov(-36,-4,30,30,ink,3,gold)+rep(7,i=>path(`M${-36-Math.sqrt(760-(7*(i-3))**2)} ${-25+i*7}h${2*Math.sqrt(760-(7*(i-3))**2)}`,'none',2.2,mint))+
 rect(4,-30,53,23,light,3,2,dark)+rep(10,j=>path(`M${9+j*4.6} -29v${j%3?7:11}`,'none',1.5,dark))+path('M31 -29v19','none',2.5,red)+
 rep(2,j=>ov(17+27*j,12,10,10,ink,2,gold)+path(`M${17+27*j} 12v-6`,'none',2,light)))+
 put(247,78,ov(0,67,46,9,ink)+rect(-7,28,14,35,gold,3,2)+rect(-23,56,46,11,sea,4,2)+
 path('M-36 -20V0A36 36 0 0 0 36 0V-20','none',7,ink)+path('M-36 -20V0A36 36 0 0 0 36 0V-20','none',3,gold)+
 rect(-27,-58,54,85,r('gold'),25,2.5)+rep(8,j=>rect(-20,-43+7*j,40,3.5,ink,2))+rect(-3,-58,6,83,gold,3,1.4,dark)+
 rep(2,j=>ov(-36+j*72,-14,7,7,red,1.7)+ov(-36+j*72,-14,3,3,light)))+
 put(356,133,path('M-61 -18H56L67 25H-51Z',silk,2,dark)+
 rep(3,j=>rect(-38+31*j,-12,24,29,[mint,light,peach][j],1))+path('M23 -18L54 -18L23 11Z',r('gold'),1,dark),1,-8)+
 put(411,117,path('M-3 -30H3V24L0 36L-3 24Z',red,1.5,dark)+rect(-3,-25,6,4,light),1,36)+lamp(449,47,r,1.2)+path('M449 0V26','none',2,dark);
window.TranhKe=window.TranhKe||{};
Object.assign(window.TranhKe,{
 'co-bop':panel('Căn nhà nổi bên hồ trăng. Túi dưới sàn vừa tống nước thành những gợn sóng.',[ink,'#357d7d','#b1c7a2'],house),
 'hai-nhan':panel('Đàn máy trong rạp hát và cuộn nhạc nhỏ đặt trong hộp nhung.',[ink,sea,mint],music),
 'nam-nhay':panel('Đoàn thuyền đèn lồng cùng rẽ qua lớp sương trên khúc sông đêm.',[ink,sea,peach],boats),
 'nguoc':panel('Cuộn dây, bánh răng và chiếc ghim đồng mắc trên lẫy máy đầu dây chuyền.',[ink,sea,mint],factory),
 'men':panel('Bến hàng có một xe đầy kiện và hai xe trống dưới ánh đèn.',[mint,light,peach],train),
 'dau-vet':panel('Kính lúp soi mảnh tường vỡ bên bản khảm một trăm viên gạch màu.',[silk,light,mint],tiles),
 'khoi-luong':panel('Hai tấm thảm dệt sợi vàng cạnh chiếc cân đĩa của bà Cúc.',[ink,sea,mint],rugs),
 'hieu-suat':panel('Micro, máy thu thanh và tờ bản tin gấp mép trong phòng phát thanh.',[ink,sea,mint],radio)
});
})();
