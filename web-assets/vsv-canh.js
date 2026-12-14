/* Original didactic plates. All coordinates use the same 680 × 322 drawing area.
   A frame is evaluated from time, not accumulated, so seeking and reverse stepping agree. */
(()=>{
"use strict";
const W=680,H=322,pi=Math.PI,sin=Math.sin,cos=Math.cos;
const ink="var(--ink)",soft="var(--muted)",line="var(--edge)",paper="var(--vc-plate)",a="var(--vc-teal)",b="var(--vc-clay)",c="var(--vc-blue)",gold="var(--vc-gold)",mint="var(--vc-mint)",peach="var(--vc-peach)",blue="var(--vc-cloud)",cream="var(--vc-butter)";
const round=x=>Math.round(x*100)/100, cl=x=>Math.min(1,Math.max(0,x)), ease=t=>cl(t)*cl(t)*(3-2*cl(t)),step=(t,l=0,r=1)=>ease((t-l)/(r-l)),mix=(x,y,t)=>x+(y-x)*t;
const group=(str,tf='',o=1)=>o<=0?'':'<g'+(tf?' transform="'+tf+'"':'')+(o<1?' opacity="'+round(o)+'"':'')+'>'+str+'</g>';
const at=(x,y,d,s=1,angle=0,alpha=1)=>group(d,'translate('+round(x)+' '+round(y)+') rotate('+angle+') scale('+s+')',alpha);
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const path=(d,k=ink,w=2,f='none',ext='')=>'<path d="'+d+'" fill="'+f+'" stroke="'+k+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+ext+'/>';
const ell=(x,y,rx,ry,f,k='none',w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" stroke="'+k+'" stroke-width="'+w+'"/>';
const dot=(x,y,r,f,k='none',w=1)=>ell(x,y,r,r,f,k,w);
const rect=(x,y,w,h,f,stroke='none',r=6,sw=1.5)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'" stroke="'+stroke+'" stroke-width="'+sw+'" rx="'+r+'"/>';
const text=(x,y,str,k=ink,sz=16,weight=580,align='middle')=>'<text '+(/^(?:[0-9. /]+(?: ô)?|[ABC]|[Vv]ùng [AB]|Truy vấn|Mẫu [ABC]|Thời gian|log₁₀ N sống|log N|n \+ n|2n|n)$/.test(str)?'data-given="" ':'')+'x="'+x+'" y="'+y+'" text-anchor="'+align+'" fill="'+k+'" font-size="'+sz+'" font-weight="'+weight+'">'+str+'</text>';
const rule=(x,y,X,Y,k=line,w=1.4,dash='')=>path('M'+x+' '+y+' L'+X+' '+Y,k,w,'none',dash?'stroke-dasharray="'+dash+'"':'');
const arrow=(x,y,X,Y,k=soft,w=2)=>rule(x,y,X,Y,k,w)+at(X,Y,path("M-8 -4L0 0 -8 4",k,w),1,Math.atan2(Y-y,X-x)*180/pi);
const label=(x,y,txt,k=a)=>text(x,y,txt,k,17,680);
const note=(x,y,txt,k=soft)=>text(x,y,txt,k,15,500);
const call=(x,y,X,Y,str,k=ink,align='middle')=>path('M'+x+' '+y+' L'+X+' '+(Y+(Y>y?-18:8)),k,1.35)+dot(x,y,3,k)+text(X,Y,str,k,15.6,620,align);
const grid3=()=>rule(227,30,227,289,line,1.1,'4 7')+rule(453,30,453,289,line,1.1,'4 7');
const dna=(x,y,sz=1,col=c,angle=0)=>at(x,y,path("M-25 0 C-29 -16 -11 -12 -7 -4 S6 18 11 2 S27 -12 25 0 S9 12 5 3 S-7 -17 -12 0 S-25 10 -25 0Z",col,2.2)+path("M-22 0Q-13 -18 0 0T24 1",col,1.3),sz,angle);
const nuc=(x,y,r=10,col=c)=>dot(x,y,r,blue,col,2)+dot(x,y,r*.77,'none',col,1)+dot(x+r*.2,y-r*.18,r*.26,col);
function grains(x,y,w,h,n,k,t=0){
 return group(many(n,i=>{const u=2.39996*i,r=Math.sqrt((i+.5)/n);return dot(round(x+cos(u)*w*r+sin(i+t*6)),round(y+sin(u)*h*r+cos(i+t*5)),1.2+i%3*.36,k)}),'',.58);
}
function rod(x,y,w=104,h=50,t=0,n=1,rot=0,f=mint,k=a){
 const r=h/2;
 let s=rect(-w/2,-r,w,h,f,k,r,3)+rect(-w/2+4,-r+4,w-8,h-8,'none',k,r-4,1.2);
 s+=grains(0,0,w*.4,r*.72,Math.floor(w/6),k,t);
 s+=many(n,i=>dna(n===1?0:w*.22*(i===0?-1:1),0,Math.min(h/42,w/n/62),c,-5+sin(5*t)*3));
 return at(x,y,s,1,rot);
}
function yeast(x,y,rx,ry=rx*1.16,t=0,kern=true){
 let s=ell(x,y,rx,ry,peach,b,3)+ell(x,y,rx-4,ry-4,'none',b,1);
 s+=grains(x,y,rx*.74,ry*.72,12,b,t);
 if(rx>20){
  s+=ell(x-rx*.26,y+ry*.32,rx*.3,ry*.27,cream,gold,1.2);
  s+=at(x+rx*.42,y-ry*.33,path('M-9 0Q-5 -5 -2 0T5 1T9 0',a,2.5),rx/40,48);
 }
 if(kern)s+=nuc(x+rx*.07,y-ry*.12,Math.min(rx*.255,ry*.26));
 return s;
}
function tube(d,w=27,color=c,fill=blue){
 return path(d,color,w+4)+path(d,fill,w)+path(d,color,1,'none','stroke-dasharray="1 12" opacity=".6"');
}
function tips(len,inside){
 // The septa stay fixed; only the new tips extend. Draw the joined walls in two passes.
 const branches=['M493 187 Q519 151 555 156 Q572 162 '+(604+35*len)+' '+(155-22*len),
                 'M546 155 Q571 130 '+(573+19*len)+' '+(110-38*len)];
 if(len>0)branches.push('M572 159 Q'+(572+32*len)+' '+(159+9*len)+' '+(572+30*len)+' '+(159+50*len));
 let s=[27,22].map((w,i)=>branches.map(d=>path(d,i===0?c:blue,w)).join('')).join('');
 s+=rule(517,157,527,175,c,1.8)+rule(553,129,572,136,c,1.8);
 if(inside)s+=nuc(503,178,6.6)+nuc(548,154,6.3)+nuc(592,154-7*len,6.3)+nuc(570+18*len,112-30*len,5.8);
 if(len>.52)s+=nuc(572+30*len,155+45*len,5.6);
 return s;
}
function simplePhage(x,y,s=1,angle=0,loaded=true){
 return at(x,y,path('M0 -35L17 -25V-6L0 4 -17 -6V-25Z',b,2.3,peach)+
 (loaded?dna(0,-15,.48,c):'')+rect(-4,3,8,21,cream,b,1,2)+
 many(4,i=>rule(-5,6+5*i,5,6+5*i,b,1.5))+path("M-11 23H11M-6 24L-16 21 -24 36M6 24L16 21 24 36M0 24V36",b,2),s,angle);
}
function field(i,t){
 const p=step(t,.04,.9),t2=step(t,.12,.88);
 let s=grid3()+label(113,34,i<3?'Mẫu A':'A  ·  Vi khuẩn',a)+label(340,34,i<3?'Mẫu B':'B  ·  Nấm men',b)+label(567,34,i<3?'Mẫu C':'C  ·  Nấm sợi',c);
 let w=i<2?116:i===2?116+40*p:75, x=113;
 if(i<3){
  s+=path('M56 148 C22 '+(116+sin(t*7)*16)+' 45 181 17 '+(166+sin(t*9)*12),a,2.8);
  s+=rod(x,149,w,61,t,0,-3);
  if(i===1)s+=dna(113,149,1.43);
  if(i===2){
   s+=dna(113-34*p,149+3*p,1.16)+at(113+34*p,149-3*p,dna(0,0,1.16),1,0,p);
   s+=path('M111 120 l1 '+(25*p)+'M115 178 l-1 '+(-25*p),a,4);
  }
 }else s+=rod(113-42-6*p,151,78,50,t,1,4)+rod(113+42+6*p,145,78,50,t,1,-8);
 const grow=i<2?0:i===2?.08+.92*p:1;
 s+=yeast(316,155,49,62,t,false);
 if(i>0)s+=nuc(309,147,14);
 if(grow){
  let x=364+grow*23+(i===3?p*18:0), y=133-12*grow;
  s+=yeast(x,y,8+grow*24,8+grow*31,t,false);
  if(grow>.6)s+=nuc(x,y,10*step(grow,.6,1)+1);
 }
 s+=tips(i<2?0:i===2?p:1,i>0);
 if(i===1){
  s+=call(113,150,113,78,"Vùng nhân",c)+call(306,148,303,72,"Nhân",c)+call(504,178,551,226,"Nhân",c);
 }
 if(i===2)s+=arrow(113,71,113,110,a)+arrow(411,70,395,83,b)+arrow(607,107,629,65,c);
 const names=[['Dạng que','Dạng bầu dục','Ống có nhánh'],['DNA ở vùng nhân','Có màng nhân','Có màng nhân'],['Vách ngang','Chồi bên','Đỉnh tiến ra'],['Hai tế bào con','Mẹ và con','Một mạng sợi']][i];
 [a,b,c].forEach((k,j)=>s+=label(113+j*227,266,names[j],k));
 return s+note(340,304,"Ba mô hình điển hình · Hình vẽ không cùng tỉ lệ");
}
function bacteria(i,t){
 let s='',p=step(t);
 if(i===0){
  s+=label(92,32,'Cầu',a)+label(253,32,'Que',a)+label(417,32,'Phẩy',a)+label(580,32,'Xoắn',a);
  s+=dot(92,90,29,mint,a,3)+dot(92,90,24,'none',a,1)+dna(92,90,.7)+rod(254,90,95,50,t,1,-20);
  s+=tube("M395 107Q435 107 430 67",25,a,mint)+tube("M524 96Q540 43 557 90T590 91T627 83",13,a,mint);
  s+=rule(28,155,652,155)+note(340,179,"Cùng là cầu khuẩn, cách xếp có thể khác nhau");
  const pos=[[-16,0],[16,0],[-21,-24],[15,-27],[-9,25],[26,17],[0,0]];
  for(let j=0;j<3;j++){
   const x=123+j*217,n=[2,5,7][j];
   s+=many(n,m=>{
    let [u,v]=j===2?pos[m]:[(m-(n-1)*.5)*28,0];
    if(j===2){u=[-31,30,-16,14,-15,14,0][m];v=[0,0,-25,-25,25,25,0][m];}
    return dot(x+u*(1+.21*(1-p)),234+v*(1+.21*(1-p)),14,peach,b,2)+dot(x+u*(1+.21*(1-p))-4,230+v*(1+.21*(1-p)),2.8,b);
   })+text(x,298,['Đôi','Chuỗi','Chùm'][j]);
  }return s;
 }
 const x=285,y=157,dx=7*sin(pi*t);
 if(i===1){
  s+=rect(94,69,379,176,cream,gold,88,1.7)+many(12,m=>{
   const u=145+m*24;return rule(u,91,u-10+5*sin(m+t*5),52+6*sin(m),a,2.5)+rule(u,226,u+6,255+7*sin(m),a,2.5);
  });
  s+=many(2,m=>path('M438 '+(140+m*17)+' Q486 '+(105+45*sin(t*9+m))+' 528 159 T602 '+(160+42*sin(t*10+1))+' T653 146',a,3.5));
 } 
 s+=rod(x,y,344,140,t,0);
 s+=dna(265,151,2.5,c,-7)+dot(367,176,15,'none',b,2.5);
 if(i===1){
  s+=call(206,58,204,29,"Tua bám",a)+call(115,203,92,289,"Áo đường",gold)+call(543,167,562,96,'Roi',a);
  s+=text(522,273,'Bơi',a,17,650)+arrow(544,267,605+dx,267,a);
 }
 if(i===2){
  s+=call(173,89,163,37,'Vách chịu lực',a)+call(334,91,393,39,'Màng sinh chất',ink);
  s+=rect(259,206,27,33,b,b,8)+rect(270,204,6,36,cream,'none',2);
  s+=many(3,m=>dot(273,275-((t+m/3)%1)*90,4.8,gold));
  s+=text(290,292,'Chất qua màng',b,16,620)+arrow(309,258,309,205,b);
  s+=many(3,m=>{const yy=118+m*38;return dot(612+6*sin(t*9+m),yy,7.5,blue,c,1.4)+arrow(585,yy,482,yy,c)});
  s+=text(543,78,'Nước',c,17,630)+text(543,242,'Áp lực ra ngoài',a,15,600)+arrow(411,165,457,165,a);
 }
 if(i===3){
  s+=call(230,144,216,38,"Vùng nhân",c)+call(368,179,399,270,"Plasmid",b)+call(170,183,132,272,"Ribosome 70S",a);
  s+=path("M481 159q18 -10 37 0t37 0t37 0t37 0",c,2.8);
  const u=508+70*p;
  s+=ell(u,145,25,15,peach,b,2)+ell(u,171,22,9,peach,b,1.8);
  s+=many(3+Math.floor(p*6),m=>dot(u+9*sin(m),128-m*8,4.6,m%2?a:gold));
  s+=text(554,46,"Protein",a,16,630)+text(560,201,"mRNA",c)+text(559,245,"Dịch mã",b,17,670);
 }
 return s;
}
function envelope(i,t){
 let s=grid3(),p=step(t,.02,.82);
 const membrane=(x,y,k)=>many(13,m=>{
  const u=x-90+15*m;
  return rule(u-2,y-6,u-2,y+6,k,1.2)+rule(u+2,y-6,u+2,y+6,k,1.2)+dot(u,y-9,4.3,k)+dot(u,y+9,4.3,k);
 });
 const mesh=(x,y,n,k,other=false)=>many(n,row=>many(11,m=>{
  const u=x-82+16.4*m,v=y+row*13;
  return (m<10?rule(u,v,u+16.4,v,k,1.65):'')+(m%2&&row<n-1?rule(u,v,u,v+13,k,1.6):'')+(other?dot(u,v,4,k):rect(u-5,v-3.5,10,7,m%2?k:paper,k,1.7,1.5));
 }));
 [a,c,b].forEach((k,j)=>{
  const x=113+227*j;
  if(i===1&&j>0||i===2&&j===2)s+=group(rect(x-91,85,182,81,'none',line,8,1.1)+note(x,119,'So sánh ở')+text(x,145,j===1?'bước 3':'bước 4',soft,16,660),'',.85);
  s+=label(x,30,['Gram dương','Gram âm','Nấm men'][j],k)+group(rect(x-100,243,200,44,[mint,blue,peach][j]),'',.65)+text(x,272,"Bào tương",k,15,620);
  s+=membrane(x,228,k);
  if(i===0){
   s+=arrow(x,77,x,185-44*p,k)+label(x,65,"Phía ngoài",k);
   s+=text(x,201,"Một màng",k,15,620);
  }
  if(j===0&&i>=1){
   s+=group(mesh(x,118,7,a),'translate(0 '+(i===1?18*(1-p):0)+')',i===1?.25+.75*p:1);
   s+=text(x,95,'Lưới dày',a,16,650);
   if(i===1)s+=note(x,61,'NAG – NAM');
  }
  if(j===1&&i>=2){
   s+=mesh(x,152,2,a)+text(x,196,'Lưới mỏng',a,16,620);
   s+=group(membrane(x,101,c)+many(5,n=>at(x-60+n*30,89,path('M0 0v-7l-5 -5 5 -5 -5 -5',gold,2))), 'translate(0 '+(i===2?-18*(1-p):0)+')',i===2?.45+.55*p:1);
   s+=text(x,55,'LPS',gold,15,650)+text(x,135,'Màng ngoài',c,15,610);
  }
  if(j===2&&i===3){
   s+=text(x,62,"Mannoprotein",b,15,620)+text(x,194,"Glucan + chitin",b,16,620);
   s+=group(mesh(x,115,4,b,true)+many(6,m=>at(x-76+m*30,100,path("M0 12V-9M0 3L9 -5M0 0L-9 -9",gold,2.8)+dot(-9,-9,3.8,gold)+dot(9,-5,3.8,gold)+dot(0,-11,3.8,gold))),'translate(0 '+(-12*(1-p))+')',.5+.5*p);
  }
 });
 return s+note(340,311,"Lát cắt giản lược · Đọc từ dưới lên");
}
function divide(i,t){
 let s='',p=step(t,.04,.91),u=i===0?.14*p:i===1?.14+.8*p:1;
 s+=text(21,35,"Phân đôi",a,17,680,'start')+text(21,190,"Nội bào tử",b,17,680,'start')+rule(20,155,660,155);
 if(i<2){
  s+=rod(309,85,170+93*u,89,t,0)+dna(309-u*58,86,1.3);
  if(i===1)s+=group(dna(309+u*58,86,1.3),'',step(t,.03,.32));
  s+=path('M309 42v'+round(41*step(u,.28,.99))+'M309 128v-'+round(41*step(u,.28,.99)),a,5);
 }else{
  const gap=i===2?7+26*p:33;
  s+=rod(244-gap,87,125,78,t)+rod(374+gap,87,125,78,t);
 }
 const inside=(x,y,k=1)=>at(x,y,ell(0,0,32,28,peach,b,3)+ell(0,0,25,22,cream,gold,3)+dna(0,0,.73),k);
 if(i===0)s+=rod(309,234,168,88,t,1,0,peach,b);
 else if(i===1){
  s+=rod(309,234,220,94,t,0,0,peach,b)+dna(277,236,1.2)+path('M344 190V'+round(190+88*p),b,4)+group(inside(376,234,.86),'',step(p,.44,1));
 }else if(i===2){
  s+=group(rod(309,234,220,94,t,0,0,peach,b),'',1-p)+inside(376-66*p,234,1+.22*p);
 }else{
  s+=group(inside(309-37*p,234,1.25),'',1-step(t,.27,.92))+group(rod(309+27*(1-p),234,78+94*p,77,t,1,0,peach,b),'',step(t,.13,.7));
 }
 s+=label(569,77,i<2?'1 tế bào':'2 tế bào',a)+label(569,232,i===2?'1 nội bào tử':'1 tế bào',b);
 s+=note(570,101,['DNA ban đầu','Đang chia','Tách ra','Tăng số lượng'][i])+note(570,258,['Dạng sinh dưỡng','Khoang nhỏ','Dạng chống chịu','Sau nảy mầm'][i]);
 if(i===1)s+=arrow(309,10,309,37,a)+arrow(344,163,344,185,b);
 if(i>1)s+=text(75,92,'1 → 2',a,23,650)+text(75,245,'1 → 1',b,23,650);
 return s;
}

function growth(i,t){
 const x=[64,202,348,502,641],names=['Thích nghi','Lũy thừa','Cân bằng','Suy giảm'],colors=[gold,a,c,b],p=step(t);
 const fns=[q=>232-8*q*q,q=>224-131*q,q=>93,q=>93+131*q];
 let s=arrow(55,251,658,251)+arrow(55,251,55,36)+text(27,24,'log₁₀ N sống',ink,16,600,'start')+note(598,278,'Thời gian');
 for(let j=0;j<4;j++){
  let m=(x[j]+x[j+1])/2;
  if(j===i)s+=group(rect(x[j],56,x[j+1]-x[j],190,[cream,mint,blue,peach][j]),'',.81);
  s+=text(m,49,names[j],i===j?colors[j]:soft,15.5,i===j?710:500);
  if(j>0)s+=rule(x[j],62,x[j],248,line,1.4,'4 6');
  const curve=q=>path(many(31,k=>(k?'L':'M')+round(mix(x[j],x[j+1],k*q/30))+' '+round(fns[j](k*q/30))),j===i?colors[j]:soft,j===i?4:2.3);
  s+=group(curve(1),'',j<i?.82:.32);
  if(i===j){
   const X=mix(x[j],x[j+1],p),Y=fns[j](p);
   s+=curve(p)+rule(X,Y,X,247,colors[j],1.4,'3 4')+dot(X,Y,7,colors[j],paper,2);
  }
 }
 let n=[1,2**Math.min(3,Math.floor(t*4)),8,8-Math.floor(t*7)][i];
 s+=text(72,282,'Minh họa',soft,14,520,'start')+text(72,303,'số sống',soft,14,520,'start');
 s+=many(8,k=>group(rod(172+30*k,288,25,14,t,0,-24,mint,a),'',k<n?1:0));
 s+=text(483,300,['Vẫn hoạt động','Mỗi lần × 2','Số ròng ổn định','Mất nhiều hơn sinh'][i],colors[i],16,640);
 return s;
}
function buds(i,t){
 const p=step(t,.03,.91);
 const stage=i===0?p*.14:i===1?.14+p*.72:i===2?.86+.14*p:1;
 const split=i===3?step(t,.3,.95):0, x=252-23*split,y=157,cr=10+56*stage;
 const u=x+75+cr*.80+76*split,v=y-10-stage*4;
 let s=yeast(x,y,88,103,t,false);
 if(stage>.005){
  s+=yeast(u,v,cr,cr*1.02,t,false);
  if(split<.06){
   const z=Math.min(24,cr*.55);
   s+=rect(x+79,v-z,24,z*2,peach,'none',5);
   s+=path('M'+(x+82)+' '+(v-z-4)+'q10 7 20 0 M'+(x+84)+' '+(v+z+4)+'q10 -7 20 0',b,3);
  }
 }
 if(i<2){
  s+=nuc(x+8,y-12,21)+call(x+8,y-12,147,76,"Nhân mẹ",c);
 }else if(i===2){
  const L=x+8,R=mix(L+1,u,p),r=18;
  s+=path('M'+L+' 145H'+R,c,34-14*p)+path('M'+L+' 145H'+R,blue,30-14*p);
  s+=nuc(L,145,r)+group(nuc(R,145,r),'',cl(3*p));
  s+=label(344,29,'Nhân kéo dài qua cổ chồi',c);
 }else{
  s+=nuc(x+8,y-12,18)+nuc(u,v,18);
  if(split<.08)s+=rule(x+85,115,x+85,170,gold,5);
  s+=path('M'+(x+84)+' 128q-5 18 1 36',gold,5);
  s+=call(x+84,160,370,267,"Sẹo chồi",gold);
 }
 if(i===0)s+=arrow(406,87,350,134,b)+label(444,69,'Vị trí chồi',b);
 if(i===1)s+=call(x+89,v+15,392,267,'Cổ chồi',b);
 if(i>=1)s+=text(i===3?u:456,i===3?65:61,i===3?'Tế bào con':'Chồi',b,16.5,640);
 s+=text(x,292,'Tế bào mẹ',b,17,620);
 if(i===3)s+=text(u,292,'Cùng mức bội',c,16,650);
 return s;
}
function feeding(i,t){
 const p=step(t,.04,.88);
 const ext=i===0?p:1,xx=214+115*ext;
 let s=tube('M40 178 Q125 154 210 174 L'+xx+' 174',79,a,mint);
 s+=tube('M125 161Q137 107 67 80',43,a,mint)+ell(132,165,31,33,mint);
 s+=rule(189,136,189,168,a,2.5)+rule(189,180,189,211,a,2.5)+nuc(121,177,13)+nuc(242+(ext-1)*44,167,12);
 s+=grains(126,167,90,26,14,a,t)+many(5,k=>dot(xx+11*sin(k*4+t*5),150+11*k,4.5,cream,gold,1.8));
 let particle=(u,v,r=12)=>at(u,v,path("M-11 0L-5.5 -9.5H5.5L11 0L5.5 9.5H-5.5Z",b,1.9,peach),r/11);
 let enzyme=(u,v)=>at(u,v,path("M0 0L10 -8A13 13 0 1 0 11 7Z",c,2,blue),1,-15);
 if(i<3){
  let t2=i===2?p:0;
  for(let j=0;j<6;j++){
   let x=409+j*39,y=157+11*sin(j*2.4);
   if(j!==5&&t2<.47)s+=rule(x,y,x+39,157+11*sin((j+1)*2.4),b,4);
   s+=particle(x+sin(j*3)*6*t2,y+(-36+12*j)*t2);
  }
  s+=text(511,72,i===2?'Đơn vị nhỏ':'Chuỗi carbohydrate',b,17,650);
 }else{
  s+=rect(351,157,32,32,cream,gold,8,2)+rule(352,173,383,173,a,4);
  s+=many(6,m=>{
   const q=step(t,.02+m*.065,.57+m*.067);
   const outside=step(q,0,.52),inside=step(q,.52,1);
     const x=mix(409+39*m+sin(m*3)*6,367,outside)+(223+18*m-367)*inside;
     const y=mix(157+11*sin(m*2.4)-36+12*m,173,outside)+(m%2?18:-14)*inside;
     return particle(x,y,8);
  });
  s+=arrow(496,221,384,193,b)+text(546,240,'Hấp thu',b,17,680);
  s+=text(535,74,'Đường đơn',b,16,630);
  s+=call(372,182,332,287,'Protein màng',gold);
 }
 if(i===0)s+=arrow(259,105,348,105,a)+text(295,83,'Đầu sợi',a,17,650)+call(187,197,128,272,'Vách ngăn',a);
 if(i===1||i===2){
  s+=many(3,m=>{
   const q=i===1?step(t,.04+m*.1,.66+m*.1):1;
   const release=i===2?step(p,.43,.91):0;
     const bond=428.5+78*m,near=157+5.5*(sin(m*4.8)+sin(m*4.8+2.4));
     return enzyme(mix(307,bond-8,q),mix(168,near+12,q)+Math.sin(pi*q)*32+release*(42+5*m));
  });
  if(i===1)s+=arrow(366,231,444,246,c)+text(535,264,'Enzyme đi ra',c,16,660);
   else s+=text(515,273,'Enzyme có thể dùng lại',c,16,660);
 }
 if(i===2)s+=many(3,m=>path('M'+(426+m*78)+' 115l5 13 7 -12',c,2.7));
 return s+text(114,28,'Trong sợi',a,16,660)+text(563,28,'Ngoài sợi',soft,16,660);
}
function spores(i,t){
 const p=step(t,.06,.91);
 let s='';
 if(i<2){
  s=rule(340,27,340,292,line,1.4,'4 6');
  for(let j=0;j<2;j++){
   const x=170+340*j,active=i===j;
   let fig=tube('M-80 252Q0 231 80 251',12,a,mint)+tube('M0 238V143',13,a,mint);
   if(j===0){
    fig+=dot(0,114,62,cream,gold,3)+many(25,k=>{
     const angle=k*2.399,r=9*Math.sqrt(k+.5);
     return dot(cos(angle)*r,113+sin(angle)*r,active?3+3.5*step(p,k/55,.98):6.3,b,peach,1);
    });
   }else{
    fig+=many(5,m=>{
     let u=32*(m-2);
     return path('M0 153Q'+(u*.82)+' 148 '+u+' 126',a,9)+
     many(4,n=>dot(u+(m-2)*3.6*n,114-18*n,active?1+7*step(p,.14*n,.52+.135*n):8,b,peach,1));
    });
   }
   s+=at(x,0,fig,1,0,active?1:.4)+text(x,30,j===0?'Bào tử kín':'Bào tử đính',active?b:soft,17.5,650);
   s+=note(x,291,j===0?'Trong túi bào tử':'Ngoài tế bào sinh bào tử');
  }
 }else if(i===2){
  const names=['Hai nhân riêng','Hợp nhân','Sau giảm phân'],xx=[108,337,566];
  s+=grid3()+arrow(188,147,263,147)+arrow(412,147,488,147);
  xx.forEach((x,j)=>{
   let f=ell(0,0,66,78,peach,b,3);
   if(j===0)f+=nuc(-22,0,17,c)+nuc(22,0,17,a);
   if(j===1){
    const u=step(t,.02,.52);
    f+=group(nuc(-21*(1-u),0,17,c)+nuc(21*(1-u),0,17,a),'',1-u)+group(nuc(0,0,24,c)+dot(6,5,5,a),'',u);
   }
   if(j===2)f+=many(4,n=>nuc((n%2?1:-1)*23*step(t,.55,.9),(n<2?-1:1)*25*step(t,.6,.93),14,n%2?c:a));
   s+=text(x,42,names[j],ink,16,640)+at(x,146,f,1,0,j?cl(.17+p*2-(j-1)*.88):1)+text(x,263,['n + n','2n','4 nhân n'][j],c,21,670);
  });s+=note(340,309,'Mô hình hữu tính của nấm túi');
 }else{
  s+=text(174,36,"Men bánh mì",a,17,650)+text(500,36,"Một số nấm túi khác",c,17,650);
  s+=ell(174,154,90,87,mint,a,3)+rect(432,55,136,218,blue,c,64,3);
  s+=many(4,j=>{let x=174+(j%2===0?1:-1)*34,y=154+(j<2?-1:1)*32;return dot(x,y,27,cream,gold,2)+nuc(x,y,10)});
  s+=many(8,j=>{
   const q=step(t,.09,.94),x=500+(j%2?-1:1)*26*q,y=91+48*Math.floor(j/2);
   return dot(x,y,15+4*q,cream,gold,2)+nuc(x,y,8);
  });
  s+=text(174,286,"Thường 4 bào tử n",a,16,630)+text(500,300,"Thêm nguyên phân → 8",c,16,630);
 }
 return s;
}

function viruses(i,t){
 let s='',p=step(t,.04,.9);
 if(i===0){
  s+=dot(174,149,79,mint,a,7)+many(18,n=>{
   const v=n*pi/9+t*.1;
   return at(174,149,rule(0,-79,0,-94,a,3)+dot(0,-96,4,a),1,v*180/pi);
  });
  s+=at(174,149,path("M0 -58L49 -29V29L0 58 -49 29V-29Z",b,3,peach)+dna(0,0,1.32,c,p*15));
  s+=call(187,139,331,82,"Bộ gene",c,'start')+call(223,172,321,171,"Capsid",b,'start')+call(209,217,322,243,"Màng bao",a,'start');
  s+=text(174,286,'Ví dụ virus có màng bao',ink,16,610)+rule(461,25,461,298,line,1.6,'3 7');
  s+=simplePhage(565,143,2.25,-9+7*p)+text(565,286,'Ví dụ phage',ink,16,610);
 }else if(i===1){
  s+=rod(337,191,415,159,t,0)+dna(255,196,2.45,a)+simplePhage(391,67,1.18,0,p<.34);
  s+=group(dna(394,59+128*p,.67+.65*p,b),'',step(t,.27,.42));
  s+=text(210,73,"Phage DNA",b,18,640)+arrow(280,68,350,68,b);
  s+=call(245,197,175,299,'DNA chủ',a)+text(515,300,"Tế bào chủ",a,16,630);
  if(p>.55)s+=call(403,187,572,147,"DNA phage",b);
 }else if(i===2){
  const burst=step(t,.63,.95);
  s+=text(340,32,"Sinh tan · Tạo hạt và giải phóng",b,18,650);
  s+=group(rod(333,164,414,167,t,0),'',1-burst*.9);
  s+=many(7,j=>{
   let x=203+91*(j%4)+(j>3?45:0),y=j>3?197:125;
   const f=step(t,j*.04,.32+j*.04);
   return at(x+burst*(x-337)*1.0,y+burst*(y-164)*1.3,
    group(dna(-14,0,.82,b)+many(4,n=>dot(16,n*10-12,4.5,c)),'',1-f)+group(simplePhage(0,0,.81,(j%3-1)*24),'',f));
  });
  s+=note(340,302,'Các phần được lắp thành hạt · Hình biểu diễn một nhánh');
 }else{
  s+=text(340,30,"Tiềm tan · DNA phage đi cùng DNA chủ",a,18,650);
  const host=(x,y)=>rod(x,y,201,97,t,0)+ell(x,y,63,29,'none',a,3.1)+path('M'+(x-26)+' '+(y-26)+'q26 -6 52 0',b,5.8);
  s+=host(129,155)+path("M246 155H303L390 90M303 155L390 217",soft,2.2)+arrow(373,103,391,89)+arrow(375,206,391,218);
  s+=group(host(517,94)+host(517,219),'',.25+.75*p);
  s+=dot(303+86*p,155-65*p,5,b)+dot(303+86*p,155+62*p,5,b)+call(128,129,113,71,"Tiền phage",b);
  s+=note(340,305,'Đoạn màu nâu là vật liệu phage trong nhiễm sắc thể chủ');
 }
 return s;
}
function ciliate(i,t){
 const p=step(t,.04,.96);
 let s=ell(332,163,196,108,blue,c,3)+ell(332,163,189,101,'none',c,1.3);
 s+=many(84,j=>{
  const z=j*pi/42,angle=z+(i===0?.45*sin(t*18+z*5):.15);
  let x=332+196*cos(z),y=163+108*sin(z);
  return rule(x,y,x+14*cos(angle),y+14*sin(angle),c,1.7);
 });
 s+=grains(325,159,172,86,38,c,t);
 s+=path("M346 56C348 99 294 79 290 143 C313 151 321 103 361 102Q392 95 408 61",c,2.6,paper);
 s+=ell(377,188,49,21,peach,b,2)+nuc(427,158,9,b);
 const star=(x,y,sc)=>at(x,y,many(8,j=>at(0,0,path("M-3 -10Q-6 -22 0 -37Q6 -20 3 -10",a,1.3,mint),1,j*45))+dot(0,0,16,mint,a,2),sc);
 s+=star(204,139,i===3?1.13-.84*step(t,.38,.76):.86)+star(462,141,.8);
 if(i===0){
  s+=many(5,j=>{
   const q=cl((t*1.21-j*.12)/.83);
   return dot(411-111*q,19+j*5+89*q*q,5.5,b);
  });
  s+=call(348,96,536,42,'Rãnh miệng',c)+call(143,132,68,91,'Lông bơi',c);
 }
 if(i>0){
  const x=i===1?293-26*p:267,y=i===1?144+41*p:185;
  s+=dot(x,y,22,cream,gold,2.7);
  if(i===2)s+=many(7,j=>dot(x+cos(j*1.73)*(7+32*p),y+sin(j*1.73)*(7+32*p),3.5,b));
  else s+=dot(x,y,7,b);
  if(i<3)s+=call(x-6,y+13,186,305,"Không bào thức ăn",gold);
 }
 if(i===1)s+=call(378,190,420,285,'Nhân lớn',b)+call(427,159,577,202,'Nhân nhỏ',b);
 if(i===2)s+=arrow(303,202,340,227,b)+text(454,307,'Sản phẩm nhỏ',b,15.8,650);
 if(i===3){
  s+=many(5,j=>dot(203-step(t,.3,.84)*(94+j*13),138+8*sin(t*7+j),4.6,c));
  s+=call(203,121,152,41,'Không bào co bóp',a)+text(79,188,'Nước dư',c,16,630);
 }
 return s;
}
function compare(i,t){
 let s='',p=step(t);
 if(i===0){
  s+=label(340,35,"Một dấu hiệu, nhiều ứng viên",a)+rod(128,154,136,66,t,1,10);
  s+=arrow(227,150,433,86,a)+arrow(227,150,433,221,b)+text(329,153,'Dạng que',soft,15,600);
  s+=group(rod(530,87,125,58,t)+rod(530,220,125,58,t,1,-10,peach,b),'',.45+.55*p);
  s+=text(625,92,'A',a,18,700)+text(625,225,'B',b,18,700)+note(340,296,'Hình dạng chỉ giúp khoanh vùng.');
  return s;
 }
 const y=[72,140,208];
 s+=text(345,26,'Cùng một truy vấn dài 100 vị trí',ink,16,640);
 for(let j=0;j<3;j++){
  let n=[100,20,100][j],draw=j===0?100:(j===i?Math.floor(n*p):j<i?n:0);
  s+=text(97,y[j]+5,['Truy vấn','Vùng A','Vùng B'][j],ink,15,640,'end');
  s+=many(100,m=>rect(114+m*4.28,y[j]-13,3.5,26,line,'none',.4));
  s+=many(draw,m=>{
   const diff=j===2&&[27,59,86].includes(m);
   return rect(114+m*4.28,y[j]-13,3.5,26,j===0?soft:diff?b:a,'none',.5)+(diff?dot(116+m*4.28,y[j]-20,3.8,b):'');
  });
  if(!j||j<=i)s+=text(553,y[j]+5,['100 ô',i===1?draw+' / 20':'20 / 20',i===2?(draw-[27,59,86].filter(x=>x<draw).length)+' / 100':'97 / 100'][j],j?a:soft,16,600,'start');
 }
 if(i>1)s+=text(340,257,'Ba chấm đánh dấu ba vị trí khác nhau',b,15.3,560);
 else s+=text(340,250,'80 ô ngoài đoạn A chưa được so',b,16,600);
 return s+text(340,297,i===1?'A · Trùng 100% trên 20% truy vấn':i===2?'B · Trùng 97% trên 100% truy vấn':'A giống hơn trên đoạn ngắn  ≠  đã xác định loài',a,17,670);
}
function logPlate(i,t){
 let s=rule(34,159,647,159),p=step(t);
 const names=[['5','10','20','40'],['10.000','1.000','100','10']];
 for(let j=0;j<2;j++){
  const y=99+j*141,k=j?b:a,f=j?peach:mint;
  s+=text(28,y-57,j?'Giảm theo bậc 10':'Tăng qua phân đôi',k,17,670,'start');
  s+=text(636,y-57,j?'log₁₀(N₀ / N)':'log₂(N / N₀)',soft,16,560,'end');
  for(let z=0;z<=3;z++){
   const x=93+164*z;
   if(z>0){
    s+=arrow(x-111,y,x-54,y,z>i?line:k,2);
    if(i>=z)s+=text(x-83,y-13,j?'÷ 10':'× 2',k,16,680);
    if(i===z)s+=dot(x-111+58*p,y,5,k);
   }
   s+=group(rect(x-47,y-28,94,56,z>i?paper:f,z>i?line:k,13,1.7)+text(x,y+7,names[j][z],z>i?soft:k,20,680),'',z>i?.42:i===z?.55+.45*p:1);
  }
 }
 return s+note(341,303,"Hai dãy số minh họa độc lập · Mỗi mũi tên là một bước");
}
function history(i,t){
 let s="",p=step(t);
 if(i===0){
  s+=many(4,j=>many(6,m=>at(175+m*61+(j%2?30:0),64+53*j,
    path("M0 -35L30 -17V17L0 35L-30 17V-17Z",b,2,j===1&&m===2?cream:peach))));
  s+=at(327,117,ell(0,0,36+5*p,43+5*p,'none',a,3))+text(337,301,'Hooke · Các ô của lát bần',b,17,650);
 }else if(i===1){
  s+=dot(339,139,115,blue,c,2)+dot(339,139,106,'none',c,1);
  s+=many(10,m=>{
   let u=338+sin(m*2.51)*69+13*cos(m+t*6),v=139+cos(m*2.51)*61+24*sin(m+t*4);
   return m%2?rod(u,v,30,16,t,0,m*7):dot(u,v,7.5,peach,b,1.6);
  })+text(340,297,'Leeuwenhoek · Vi sinh vật sống',c,17,650);
 }else if(i===2){
  s+=path('M156 108V160L96 242Q86 258 111 258H272Q300 258 284 240L201 159V108C201 73 219 52 250 112C279 177 350 206 395 116C414 82 413 78 489 80M156 108C156 1 240 -4 280 86C314 158 345 131 369 82C390 39 407 56 489 56',a,3,'none');
  s+=path('M126 207Q173 196 250 207L280 244Q286 253 268 253H114Q94 253 108 236Z','none',0,mint);

  s+=arrow(592,68,501,68,c);
  s+=text(557,42,"Không khí",c,16,610)+text(472,188,'Hạt bụi',b,16,660)+arrow(434,185,355,164,b);
  s+=many(7,m=>{let q=step(t,.06*m,.6+.06*m);return dot(496-180*q+3*m,67+88*step(q,.55,.94)+sin(m*2)*3,3.3,b)});
  s+=text(340,300,"Pasteur · Đường của khí và của bụi",a,17,650);
 }else{
  s+=text(338,40,'Quan sát cùng xuất hiện',ink,17,630)+rod(170,129,111,56,t)+text(170,193,'Tác nhân',a,16.6,600);
  s+=at(497,124,many(7,m=>dot(29*cos(m*2.4),29*sin(m*2.4),16,peach,b,1.7))+dot(0,0,19,peach,b,2)+nuc(0,0,9));
  s+=text(497,193,"Bệnh",b,16.6,620)+rule(245,125,424,125,soft,2,'5 6')+dot(336,125,23,paper,b,2)+text(336,134,'?',b,26,720);
  s+=group(text(338,253,'Đã đủ bằng chứng nhân quả chưa?',a,18,650),'',.36+.64*p)+note(340,296,"Koch · Liên hệ một tác nhân với một bệnh");
 }
 return s;
}
const plates={'nhin-hinh':field,'vi-khuan':bacteria,vach:envelope,'phan-doi':divide,'sinh-truong':growth,'nam-men':buds,'nam-soi':feeding,'bao-tu':spores,virus:viruses,protist:ciliate,'dinh-danh':compare,log:logPlate,'lich-su':history};
window.vsvScenes=Object.freeze({draw:(slug,i,t)=>plates[slug](i,cl(t)),size:'0 0 '+W+' '+H});
})();

