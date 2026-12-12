
/* Eight miniature scenes for the genetics stories. No fonts required. */
(()=>{
 const ink='#183e40',deep='#112f35',sea='#347872',jade='#70a497',seafoam='#b8d4b5',ivory='#fff4e1',gold='#f3bf61',rust='#b94932',wood='#663d2b';
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const g=(x,y,body,s=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${body}</g>`;
 const path=(d,fill='none',stroke='none',w=1.6)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
 const line=(d,c=ink,w=1.6)=>path(d,'none',c,w);
 const circle=(x,y,r,f,s='none',w=1.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
 const ellipse=(x,y,rx,ry,f)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"/>`;
 const rect=(x,y,w,h,fill,r=0,s='none',sw=1.5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${s}" stroke-width="${sw}"/>`;
 const f=n=>'url(#'+n+')';
 const grad=(id,a,b,vertical=false)=>`<linearGradient id="${id}" x2="${vertical?0:1}" y2="${vertical?1:0}"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
 const defs=()=>`<defs>${grad('sky','#c2ddcf','#ffe5b2',true)}${grad('dusk','#173d4a','#e57e54',true)}${grad('paper','#fff7e2','#e9b971',true)}${grad('red','#ed8952','#9f3929')}${grad('brass','#ffde88','#c37536')}${grad('green','#619d8a','#17504f')}${grad('dark','#346661','#153439',true)}${grad('wall','#325c58','#1c3a40')}${grad('panel','#c7794e','#733923',true)}${grad('lit','#f4be6080','#fff2c900')}
 <radialGradient id="glow"><stop stop-color="#ffdd7a" stop-opacity=".92"/><stop offset="1" stop-color="#fbb84d" stop-opacity="0"/></radialGradient>
 <pattern id="fleck" width="53" height="43" patternUnits="userSpaceOnUse">${repeat(20,i=>circle((i*29+7)%53,(i*17+1)%43,i%3?.55:.82,i%2?'#623c2099':'#fff2ccad'))}</pattern></defs>`;
 function frame(key,desc,body){
   return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 168" role="img" aria-label="${desc}" stroke-linejoin="round" stroke-linecap="round">
    <title>${desc}</title>${defs()}${body}<rect width="480" height="168" opacity=".22" fill="url(#fleck)"/></svg>`.replaceAll('id="','id="trgen-'+key+'-').replaceAll('url(#','url(#trgen-'+key+'-');
 }
 const sun=(x,y,r)=>circle(x,y,r*1.8,f('glow'))+circle(x,y,r,'#ffedb2');
 const stars=(n=22)=>repeat(n,i=>circle((i*139+41)%480,(i*53+9)%93,i%2?.85:1.3,'#ffedbe'));
 const glint=(x,y,s=1)=>g(x,y,path('M0-9Q1-1 6 0Q1 1 0 9Q-1 1-6 0Q-1-1 0-9Z',ivory),s);
 const birds=(x,y)=>g(x,y,line('M0 2q6 -2 9 4q3 -7 9 -6M26 15q4 -3 7 2q2 -6 7 -5M46 -3q5 -1 7 2q3 -6 8 -5',ink,1.6));
 const mountain=()=>path('M0 83Q34 76 55 47T102 38L121 51Q135 28 166 60T250 63Q269 59 289 44T333 53L361 67Q378 36 397 50T480 38V103H0Z','#99b9a8')+path('M0 61Q53 17 97 75Q115 58 148 77T225 70T333 76Q350 52 375 69T423 54T480 75V113H0Z',jade);
 const boat=(x,y,s=1)=>g(x,y,path('M-41 -9Q-6 -1 43 -10L34 0Q3 6 -31 0Z',ink)+line('M-37 -7Q-1 1 39 -8',gold,1.5)+path('M-22 -7q6 -26 38 -12l4 12Z',f('brass'),wood)+line('M-13 -16v8m10 -12v12m10 -12v12',rust)+circle(27,-18,4,wood)+path('M22 -11l5 -6l5 9H21Z',rust)+path('M18 -20l8 -6l10 5Z',ivory,ink,1)+line('M21 -14L43 5',wood,2),s);
 const ripples=(fill=sea,level=90)=>rect(0,level,480,170-level,fill)+repeat(33,i=>line(`M${(13+i*137)%467} ${level+4+(i*23)%(166-level)}h${5+(i*7)%25}`,i%3?'#ffe9b674':'#173d4055',i%2?1.4:2.1));
 const house=(x,y,s=1,tone='#ebc685')=>g(x,y,rect(-23,-32,46,32,tone)+path('M-28 -32Q-21 -31 -17 -43H17Q22 -31 28 -32L22 -28H-22Z',rust,wood,1)+rect(-5,-18,10,18,ink,4)+repeat(2,i=>rect(-17+i*28,-22,6,10,ink,1)+rect(-16+i*28,-21,4,7,gold)),s);
 const petals=(x,y,r,c=ivory,n=5)=>g(x,y,repeat(n,i=>g(0,0,ellipse(0,-6,4.5,7.4,c),1,i*360/n))+circle(0,0,3.4,gold),r/13);
 const leaves=(x,y,s=1,r=0,c=sea)=>g(x,y,line('M0 0Q16 -42 52 -57',c,2)+repeat(5,i=>g([5,11,18,26,37][i],[-12,-24,-33,-42,-49][i],path('M0 0Q-12 -6 -8 -25Q6 -15 0 0Z',i%3?c:jade),.85+i*.05,i%2?101:-7)),s,r);
 const table=()=>rect(0,130,480,40,f('panel'))+line('M0 132H480M0 151H480M40 140h38m223 19h60M30 161h21','#efa970',1.5);
 const reel=(x,y,r)=>g(x,y,circle(0,0,21,ink,deep,2)+circle(0,0,17,sea,ivory,1.3)+repeat(5,i=>g(0,0,circle(0,-11,4.6,deep),1,i*72))+circle(0,0,4,gold),r/21);
 const lantern=(x,y,s=1,c=f('red'),top=0)=>line(`M${x} ${top}V${y-19*s}`,wood,1.4)+g(x,y,circle(0,0,39,f('glow'))+rect(-8,-21,16,6,ink,2)+ellipse(0,0,21,17,c)+ellipse(0,0,12,17,'#ffbd5266')+line('M0 -17V16M-4 -16Q-26 0-4 16M4 -16Q26 0 4 16','#8e4029',1)+rect(-8,15,16,4,ink,2)+line('M0 19v10M-2 20l-1 9M2 20l1 9',gold,1.7),s);
 const scenes={};

 scenes.noi=()=>{
   const curtain=g(0,0,path('M0 0H110Q87 79 36 91Q61 117 67 170H0Z',f('red'),wood,2)+line('M25 0Q31 52 16 87M68 0Q67 58 27 87M100 0Q78 53 34 85M20 93Q46 123 41 172','#88291c',5)+line('M49 0Q48 42 23 84M82 0Q70 49 31 85M29 95Q47 117 58 160','#fcaf66',2.5)+path('M0 82Q22 93 38 83L42 91Q22 101 0 92Z',gold,wood));
   const screen=g(202,19,rect(-6,-6,235,116,deep,4)+rect(-1,-1,225,106,ivory,2)+`<defs><clipPath id="cinema"><rect width="480" height="168"/></clipPath></defs><g transform="scale(.46458 .619)" clip-path="url(#cinema)">${rect(0,0,480,168,f('sky'))+sun(349,52,30)+mountain()+ripples()+house(64,101,1.2)+house(111,101,.87)+boat(281,129,1.43)+birds(172,28)+leaves(8,138,1.4)}</g>`+rect(-6,106,235,5,gold));
   const strip=g(264,140,rect(-8,-4,217,43,deep)+repeat(6,i=>rect(1+i*35,3,30,26,i%2?'#bc583c':sea,2))+repeat(24,i=>rect(i*9,-2,5,3,ivory)+rect(i*9,31,5,3,ivory)),.95,4);
   const machine=g(97,110,path('M-9 18H9L38 62H27L0 30L-21 60H-35Z',deep)+line('M-14 -4L-27 -44M22 -8L29 -59',wood,8)+reel(-25,-42,24)+reel(33,-50,31)+rect(-38,-19,87,44,f('dark'),8,deep,2)+rect(-31,-13,58,30,'#467467',4)+path('M44 -10L73 -19V10L44 3Z',gold,wood,2)+ellipse(72,-5,4,14,ivory)+circle(-17,2,9,ink)+circle(-17,2,5,gold)+line('M-11 1l17 5',ivory,2)+circle(9,7,3,deep));
   return frame('noi','Máy chiếu và cuộn phim đưa hình chuyến đò lên màn ảnh rạp Sao Mai.',rect(0,0,480,168,f('wall'))+screen+path('M168 103L202 19V122Z','#ffdd7f9c')+path('M166 103L425 19V123Z','#ffeba03d')+circle(169,105,37,f('glow'))+line('M0 134H480',wood,4)+curtain+`<g transform="translate(480 0) scale(-.7 1)">${curtain}</g>`+strip+machine+glint(182,95,.58)+glint(149,32,.6));
 };
 scenes.histone=()=>{
   const shelf=repeat(3,j=>g(0,j*54,rect(0,0,480,55,ink)+repeat(29,i=>rect(4+i*17,7+(i*15+j*7)%15,14,43-(i*15+j*7)%15,[sea,wood,jade,rust,'#c2844e'][i%5],2,deep,.95)+rect(8+i*17,28,6,12,'#d9b77a'))+rect(0,48,480,5,wood)));
   const scroll=g(239,79,rect(-104,-64,208,128,f('paper'),3,wood,2)+rect(-97,-57,194,114,'none',2,rust,1)+path('M-95 -22Q-34 -57 6 -25Q73 21 95 -37V-12Q47 27 17 5T-95 -4Z',jade)+line('M-94 -15Q-34 -49 5 -15Q60 19 95 -22',ivory,2)+house(-57,35,.58)+house(-30,35,.55)+house(50,-17,.6)+path('M-10 45Q-21 17 8 22T27 -3Q6 -40 36 -42','none',rust,2.5)+circle(36,-42,4,'#ba4931',ivory)+g(61,30,line('M-14 0H14M0 -15V15',wood,1)+circle(0,0,10,'none',wood,1.4)+path('M-4 3L0 -19L4 3L0 17Z',rust))+repeat(2,i=>g(i?106:-106,0,rect(-6,-75,12,150,wood,4)+rect(-12,-67,24,134,f('brass'),6,wood)+line('M-6 -62V63',ivory,1.4)+repeat(3,j=>rect(-14,-47+j*39,28,11,j===1?sea:rust,3,ink,1.4)))),1,-4);
   const lamp=g(72,130,circle(0,-46,67,f('glow'))+ellipse(0,7,29,5,'#321a19a8')+path('M-20 4L-4 -8L-2 -25H2L4 -8L20 4Z',f('brass'),wood)+path('M-10 -23Q-22 -36 -10 -45L-11 -68H11L10 -45Q22 -36 10 -23Z','#fff5c992',ivory,1.7)+path('M0 -27Q-9 -34 4 -50Q10 -34 0 -27',gold,ivory,2)+ellipse(0,-23,18,4,f('brass')));
   return frame('histone','Trong kho cũ, một ngọn đèn soi tấm bản đồ bến nước giữa hai trục cuốn có kẹp.',shelf+rect(0,0,480,168,'#10283640')+table()+scroll+lamp+leaves(447,118,1.26,-37)+leaves(479,114,1.1,-96)+path('M398 108h53q10 37 -9 41h-35q-19 -6-9 -41',f('green'),ink)+line('M399 118h52',gold,4)+glint(318,32,.77));
 };
 scenes.mirna=()=>{
  const bakery=rect(0,0,480,168,f('paper'))+rect(11,11,180,118,wood,7)+rect(18,18,166,110,f('sky'))+house(44,105,1.3)+house(101,102,1.6)+house(155,102,1.1)+line('M21 91H184M77 10V121M134 10V121',wood,6)+rect(290,14,177,98,f('dark'),9)+line('M290 86H467',wood,8)+rect(302,91,154,25,ink)+repeat(10,i=>g(i*48,0,path('M1 0H49L48 25Q24 47 0 25Z',i%2?rust:ivory,wood,1.1)));
  const bread=(x,y,r,a)=>g(x,y,rect(-11,-46,22,83,f('brass'),11,wood)+repeat(4,j=>line(`M-5 ${j*17-33}l10 8`,ivory,4)),r,a);
  const slip=(x,y,a,tint)=>g(x,y,rect(-28,-35,56,72,tint,2,wood)+repeat(5,j=>line(`M-17 ${-13+j*8}h${j===4?21:33}`,sea,1.9))+line('M-17 -24H2',rust,4),1,a);
  const baker=g(241,85,path('M-44 50Q-41 12 0 10Q39 12 47 50Z',sea,ink)+rect(-22,22,47,26,ivory,4)+line('M-14 22V6M18 22V6',ivory,4)+circle(0,-14,33,ink)+ellipse(0,-7,25,25,'#e4a272')+path('M-28 -7Q-9 -9 -6 -24Q6 -4 26 -10V-28H-28Z',ink)+path('M-28 -23L-34 -39Q-54 -51 -33 -61Q-25 -66 -18 -62Q-7 -83 11 -65Q36 -76 39 -52Q38 -44 30 -40L30 -24Z',ivory,ink)+line('M-30 -33Q-8 -36 30 -33M-13 -45l2 11M10 -45v10','#cda365',2)+circle(-10,-4,2,deep)+circle(10,-4,2,deep)+line('M-4 6q4 4 9 0',wood,1.4)+ellipse(16,2,5,2.5,'#cf6c4b'));
  const basket=g(73,136,ellipse(0,-16,54,18,wood)+bread(-25,-28,1.13,-27)+bread(-9,-33,1,-10)+bread(9,-33,1.1,11)+bread(21,-32,.95,31)+path('M-55 -17Q0 -7 55 -17L40 23H-40Z',f('brass'),wood)+repeat(4,i=>line(`M${-48+i*3} ${-10+i*8}q${48-i*3} 10 ${96-i*6} 0`,rust,1.7)));
  return frame('mirna','Người thợ bánh bên thúng bánh mì và xấp công thức có mảnh giấy nhỏ ghép sát một dòng.',bakery+baker+table()+basket+slip(159,122,-13,ivory)+slip(391,99,13,'#f6d499')+slip(352,101,-7,ivory)+g(369,116,rect(-23,-6,46,13,rust,2,wood)+repeat(5,i=>line(`M${i*8-16} -3v5`,gold,2)),1,-7)+glint(395,109)+ellipse(239,150,59,7,wood)+bread(222,139,.68,80)+bread(265,137,.63,72)+petals(440,130,12));
 };
 scenes.trp=()=>{
   const doors=rect(0,0,480,168,f('dark'))+repeat(13,i=>rect(i*39-11,0,37,169,i%2?'#36645b':'#2c5753',3,deep,2))+repeat(2,j=>g(0,39+j*88,rect(0,-8,480,16,ink,2,deep)+repeat(10,i=>circle(22+i*49,0,3,gold))))+rect(234,0,8,168,deep);
   const lock=g(239,83,path('M-64 -35L-46 -50H46L64 -35V35L46 50H-46L-64 35Z',f('panel'),deep,4)+rect(-51,-39,102,78,ink,12,gold,2)+circle(0,0,37,wood,gold,3)+circle(0,0,29,deep)+path('M-6 0a11 11 0 1 1 12 0l5 19h-22Z',gold)+repeat(4,i=>circle((i%2?1:-1)*42,(i<2?-1:1)*28,3.4,gold)));
   const ring=g(127,92,circle(0,0,64,f('glow'))+circle(0,0,36,'none',wood,17)+circle(0,0,36,'none',f('brass'),12)+path('M-20 -29Q4 -44 24 -24','none',ivory,3.5)+path('M-17 -45L-9 -57H10L17 -45L0 -30Z',f('red'),gold,3)+line('M-7 -55L0 -34L7 -55M-15 -45H15',ivory,1.2)+glint(10,-55,1.2),1,17);
   const bars=repeat(2,j=>g(j?480:0,0,rect(-17,0,69,168,f('red'),4,deep)+line('M42 0V168',gold,4)+repeat(3,k=>petals(22,k*52+31,12,gold))));
   return frame('trp','Một chiếc nhẫn vàng chạm đá đỏ đặt cạnh chốt cửa xưởng của Trí.',doors+bars+lock+ring+leaves(477,163,1.4,-100)+leaves(451,175,1.6,-67)+lantern(365,53,.85)+glint(93,113));
 };

 scenes['luan-chuyen']=()=>{
   const bridge=path('M-5 126Q234 28 485 126V153Q235 55 -5 153Z',wood,deep,2)+line('M-5 121Q234 23 485 121M-5 130Q234 32 485 130',rust,4)+line('M-5 101Q234 3 485 101',gold,3)+repeat(16,i=>{const x=i*32;return line(`M${x} ${49+Math.pow(x-240,2)*.00086}v25`,wood,5)})+repeat(2,i=>g(127+i*224,0,rect(-8,102,16,60,ink)+line('M-6 123l22 -26M6 123l-27 -28',ink,5)));
   return frame('luan','Đèn đỏ giăng thành chuỗi trên một cây cầu cong. Đốm sáng in trên sông khi đêm xuống.',rect(0,0,480,168,f('dusk'))+stars(58)+sun(292,31,20)+repeat(14,i=>house(i*37,120,.72+.35*(i%3),sea))+ripples(ink,117)+bridge+line('M0 0Q110 61 238 -9Q382 60 480 1',deep,2)+repeat(9,i=>{const x=20+i*55,y= i<4? [13,26,23,10][i]:[0,5,22,27,14][i-4];return lantern(x,y+25,.7,i%2?f('brass'):f('red'),y)})+boat(234,147,1.34)+lantern(415,79,1.84)+lantern(45,89,1.46,f('brass'))+leaves(0,168,1.2,11));
 };
 scenes.tham=()=>{
   const shirt=(x,y,c,s,r,bloom)=>g(x,y,line('M0 -5v-16m-20 28L0 -5L22 7',wood,2.8)+path('M-8 -5L-26 3L-41 36L-29 41L-20 26L-25 89L0 94L25 89L20 26L29 41L41 36L26 3L8 -5V-11H-8Z',c,deep,1.8)+line('M-8 -10Q-8 7 14 8V78M-20 80Q0 88 21 80',gold,2)+leaves(-13,71,.5,-15,seafoam)+glint(-13,19,.48)+petals(4,41,17,bloom)+petals(-9,53,6,ivory)+circle(13,14,2,ivory)+circle(13,21,2,ivory),s,r);
   return frame('tham','Những chiếc áo trong sân khấu thêu hoa cùng kiểu, sắc hoa đậm nhạt khác nhau.',rect(0,0,480,168,f('dark'))+stars(60)+path('M132 0H210L308 168H55Z','#ffe09e21')+path('M280 0H345L450 168H172Z','#fff5bd1f')+line('M0 5Q237 72 480 5',gold,2.7)+circle(239,70,106,f('glow'))+shirt(45,35,f('green'),.97,8,'#f8ab58')+shirt(134,52,f('paper'),1.04,-6,'#e38955')+shirt(345,52,f('paper'),1.04,4,rust)+shirt(437,37,f('green'),.96,-6,'#fed591')+shirt(239,59,f('red'),1.15,0,ivory)+leaves(-10,160,1.1,23)+leaves(481,160,1.35,-91)+glint(194,89)+glint(290,62,.7));
 };
 scenes['bat-hoat-x']=()=>{
   const flower=(x,y,r,c)=>g(x,y,repeat(5,i=>g(0,0,path('M0 -2Q-10 -10 0 -17Q10 -10 0 -2Z',c),1,i*72))+circle(0,0,3,gold),r/17);
   const pot=(x,y,s,c,pattern)=>g(x,y,ellipse(0,3,48,8,'#3f1b1688')+path('M-22 -96Q-10 -78 -22 -72Q-60 -57 -30 0H30Q60 -57 22 -72Q10 -78 22 -96Z',f('paper'),wood,2.2)+ellipse(0,-96,24,5,ink)+ellipse(0,-96,16,2.7,wood)+line('M-20 -74Q0 -70 20 -74M-32 -6Q0 -2 32 -6M-39 -57Q0 -49 39 -57M-36 -19Q0 -13 36 -19',c,3)+(pattern?flower(0,-36,16,c)+flower(-25,-36,9,c)+flower(25,-36,9,c):repeat(3,i=>g(-24+i*24,-36,path('M-10 0L0 -15L10 0L0 15Z',c)+path('M-4 0L0 -6L4 0L0 6Z',ivory))))+line('M-31 -50Q-37 -40 -31 -26',ivory,3),s);
   const stamp=(x,y,c,r,bloom)=>g(x,y,path('M-9 -12L-6 -24Q-20 -36 0 -40Q20 -36 6 -24L9 -12Z',f('panel'),wood)+rect(-19,-15,38,22,c,3,wood)+rect(-19,3,38,7,ink,2)+ (bloom?flower(0,-5,8,ivory):path('M0 -13L9 -5L0 2L-9 -5Z',ivory)),1,r);
   return frame('bat','Hai con dấu hoa và hình thoi cạnh những bình gốm men ngà có hoa văn xanh và đỏ.',rect(0,0,480,168,f('wall'))+circle(240,15,123,'#e4b871')+circle(240,15,110,'#f6d996')+table()+leaves(42,59,1.3,4)+leaves(445,79,1.1,-110)+pot(39,139,.9,ink,0)+pot(445,137,.83,rust,1)+pot(135,136,1.16,rust,1)+pot(341,132,1.2,ink,0)+pot(235,143,.95,rust,1)+stamp(72,149,rust,11,true)+stamp(396,148,ink,-8,false)+glint(260,72,.76));
 };
 scenes['can-tro']=()=>{
   const ticket=(x,y,r)=>g(x,y,path('M-52 -26H52V-7Q40 0 52 7V26H-52V7Q-40 0 -52 -7Z',ivory,wood,2)+rect(-40,-21,80,42,'none',2,sea)+line('M15 -21v42',sea,1.4)+circle(-18,0,13,'none',rust,2)+circle(6,-2,12,'none',ink,2)+path('M-26 0h15l-4 5h-8Z',rust)+path('M-18 -9l6 7h-6Z',rust)+line('M22 -12h12m-12 7h12m-12 7h12',wood,2),1,r);
   const whistle=(x,y,r)=>g(x,y,path('M-10 -13H43V-1L11 6A15 15 0 1 1 -10 -13Z',f('brass'),wood,1.8)+rect(8,-13,10,6,ink)+circle(-4,1,9,'#efad4f',wood,1)+circle(-4,1,5,'none',ivory)+circle(-21,0,5,'none',wood,2),1,r);
   return frame('can','Hai bến phà ven sông, tấm vé mang hai dấu và chiếc còi đồng trên quầy gỗ.',rect(0,0,480,168,f('sky'))+sun(319,39,24)+mountain()+ripples(sea,90)+birds(172,22)+house(49,91,1.6)+house(429,94,1.6)+repeat(2,i=>g(i?408:11,92,rect(-18,-3,80,7,wood,2)+line('M-12 2v18M31 2v21M55 2v15',wood,5)))+boat(141,112,1.05)+boat(346,104,.74)+table()+leaves(-4,166,1.3,7)+leaves(468,164,1.1,-91)+ticket(210,126,-13)+ticket(255,121,9)+line('M332 143q-11 -19 -31 0q-5 14 14 14h28',rust,3)+whistle(349,137,-13)+glint(353,116,.91));
 };
 window.TranhKe=window.TranhKe||{};
 Object.assign(window.TranhKe,scenes);
})();
