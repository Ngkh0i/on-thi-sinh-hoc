/* Count sets per nucleus. The controller owns all timing, pause and navigation. */
(() => {
  'use strict';
  let seed=0;
  const ink='#372c26',teal='#09665f',gold='#925619',rust='#a34b2d',blue='#51417b';
  const n=x=>Math.round(100*x)/100,repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const ease=(t,a=0,b=1)=>{const x=Math.max(0,Math.min(1,(t-a)/(b-a)));return x*x*(3-2*x)};
  const tx=(x,y,s,c=ink,size=17,weight=630)=>`<text x="${n(x)}" y="${n(y)}" fill="${c}" font-size="${size}" text-anchor="middle" font-weight="${weight}">${s}</text>`;
  const path=(d,c,w,fill='none',extra='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" ${extra}/>`;
  const oval=(x,y,a,b,f,c='none',w=1)=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(a)}" ry="${n(b)}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`;
  const group=(x,y,f,s=1,r=0,o=1)=>o<.001||s<.001?'':`<g transform="translate(${n(x)} ${n(y)}) rotate(${n(r)}) scale(${n(s)})" opacity="${n(o)}">${f}</g>`;
  const title=(s,c=teal)=>tx(230,31,s,c,20,700);
  const hint=(s)=>tx(230,258,s,ink,17,640);
  function plate(label,labels,artwork){
    const prefix='nvv'+(++seed)+'-';
    const paint=k=>'url(#'+prefix+k+')';
    const use=(key,x,y,s=1,r=0,o=1)=>group(x,y,`<use href="#${prefix+key}"/>`,s,r,o);
    let defs='';
    const def=(key,content)=>{defs+=`<g id="${prefix+key}">${content}</g>`};
    const gradient=(k,a,b,c,lin=false)=>{
      const tag=lin?'linearGradient':'radialGradient';
      defs+=`<${tag} id="${prefix+k}" ${lin?'x1="0" x2="0" y2="1"':'cx=".31" cy=".25" r=".78"'}><stop stop-color="${a}"/><stop offset=".68" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></${tag}>`;
    };
    gradient('a','#fffef8','#c1e9db','#7abcaa');
    gradient('b','#fffdf4','#ffe5a8','#e2a752');
    gradient('c','#fffefb','#e6dff4','#b9afdc');
    // A boundary around each n is intentional. Two separate boundaries are never labelled 2n.
    for(const [k,c,l] of [['e',teal,'n'],['f',gold,'n'],['d',blue,'2n']]){
      const r=k==='d'?26:19;
      def(k,oval(0,0,r+2,r+2,'#fffdf4',c,1.3)+oval(0,0,r,r,c)
        +tx(0,6,l,'#fffdf5',19,700));
    }
    function divide(x,y,t,dx,dy,size=1){
      const split=ease(t,.13,.42),next=ease(t,.45,.76),fade=ease(t,.24,.3);
      const spindle=path(`M${x-dx*split} ${y}H${x+dx*split}`,'#a28eae',2);
      return group(0,0,spindle,1,0,fade*(1-next))
        +use('d',x,y,size*(1-.35*split),0,1-fade)
        +[-1,1].map(dir=>[-1,1].map(side=>{
          const xx=x+dir*dx*split,yy=y+side*dy*next;
          return use(dir===1?'e':'f',xx,yy,size*(.72+.28*next),0,fade*(side===1?1:ease(t,.57,.66)));
        }).join('')).join('');
    }
    const render=artwork({def,use,paint,divide});
    const spacing=420/labels.length;
    const rail=labels.map(([val,txt],i)=>{
      const x=20+spacing*(i+.5);
      return `<g data-mark="${i}">${oval(x,303,28,17,'#fff9ef','#bba98b',1.3)}${tx(x,309,val,ink,17,700)}${tx(x,343,txt,ink,15,550)}</g>`;
    }).join('');
    const arrows=repeat(labels.length-1,i=>{
      const a=20+spacing*(i+.5)+31,b=a+spacing-62;
      return path(`M${a} 303H${b}m-6 -5 6 5-6 5`,'#ad9471',1.6);
    });
    const bg=oval(230,144,190,103,'#fcf2e3')+repeat(23,i=>oval(230+197*Math.cos(i*2.4),144+94*Math.sin(i*2.4),.9+i%3*.65,.9+i%3*.65,'#e4cda9'));
    return {
      svg:`<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}" viewBox="0 0 460 365" font-family="Segoe UI, Arial, sans-serif" stroke-linecap="round" stroke-linejoin="round"><title>${label}</title><defs>${defs}</defs><rect width="460" height="365" fill="#fff9ef"/>${bg}<g data-frame=""></g>${path('M20 273H440','#d9c2a3',1)}${arrows}${rail}</svg>`,
      draw(root,i,t){
        const stage=root.querySelector('[data-frame]');
        if(stage.dataset.frame!==String(i)){
          stage.dataset.frame=i;
          root.querySelectorAll('[data-mark]').forEach((g,j)=>{
            const [pill,amount,caption]=g.children;
            const cur=i===j;
            pill.setAttribute('fill',cur?teal:'#fff9ef');
            pill.setAttribute('stroke',cur?teal:'#bba98b');
            amount.setAttribute('fill',cur?'#fffdf5':ink);
            caption.setAttribute('fill',cur?teal:ink);
            caption.setAttribute('font-weight',cur?750:550);
          });
        }
        stage.innerHTML=render(i,t);
      }
    };
  }
  function yeast(){
    return plate('Nấm men có thể nảy chồi ở cả hai pha n và 2n.',
      [['n','Nảy chồi'],['2n','Hợp nhất'],['2n','Nảy chồi'],['n','Giảm phân']],({def,use,paint,divide})=>{
      for(const [key,color] of [['a',teal],['b',gold],['c',blue]]){
        const cell=oval(0,0,79,71,paint(key),color,2.3)+oval(0,0,73,65,'none',color,1)
        +path('M-63 -21Q-54 -45 -27 -54','#fffdf8',6)
        +oval(-40,15,19,22,'#fffaf5a6',color,1)
        +oval(-45,10,7,9,'#ffffffb0')
        +path('M-28 -37Q-31 -48 -6 -50Q9 -49 5 -42Q2 -34 -13 -36Z','#b4552b',1.3,'#ffbd76')
        +path('M-22 -39l4 -6 6 5 5 -6 5 5','#974622',1.2)
        +repeat(15,i=>oval(55*Math.cos(i*.42),52*Math.sin(i*.42),1.4,1.4,color));
        def('y'+key,cell);
      }
      function bud(t,diploid){
        const k=diploid?'c':'a',core=diploid?'d':'e';
        const a=ease(t,.04,.57),b=ease(t,.40,.76),c=ease(t,.73,.92);
        const mx=173,dx=257+49*a+28*c,dy=137-11*a;
        return title(diploid?'Nguyên phân ở pha lưỡng bội':'Nguyên phân ở pha đơn bội')
          +use('y'+k,mx,141,1.1)
          +use('y'+k,dx,dy,.09+.66*a,0,a)
          +group(0,0,path('M242 137Q255 136 266 134',diploid?'#d9d2ef':'#b0ddd0',31),1,0,a*(1-ease(t,.66,.74)))
          +use(core,mx+12,141,1)
          +use(core,mx+12+(dx-mx-12)*b,141+(dy-141)*b,.52+.27*b,0,ease(t,.54,.61))
          +hint(diploid?'Mẹ 2n  →  mẹ 2n và con 2n':'Mẹ n  →  mẹ n và con n');
      }
      return (i,t)=>{
        if(i===0||i===2)return bud(t,i===2);
        if(i===1){
          const a=ease(t,.02,.48),b=ease(t,.42,.74),c=ease(t,.55,.65);
          return title('Hai tế bào tương thích')
           +use('ya',111+67*a,141,.85,0,1-b)
           +use('yb',349-67*a,141,.85,0,1-b)
           +use('yc',230,141,1.14,0,b)
           +use('e',117+113*a*(.6+.4*b),141,.91,0,1-c)
           +use('f',343-113*a*(.6+.4*b),141,.91,0,1-c)
           +use('d',230,141,.78+.32*c,0,c)
           +hint('Hợp nhất và hợp nhân  →  một nhân 2n');
        }
        const spore=ease(t,.67,.91);
        return title('Từ một nhân 2n về bốn nhân n')
          +oval(230,139,110,91,paint('c'),blue,2.2)+oval(230,139,104,85,'none',blue,1)
          +group(0,0,[-1,1].map(a=>[-1,1].map(b=>oval(230+a*39,139+b*33,33,30,'#fffbeb',gold,1.7)).join('')).join(''),1,0,spore)
          +divide(230,139,t,39,33,1.02)+hint('Bốn bào tử n trong túi điển hình');
      };
    });
  }

  function hypha(){
    return plate('Hai nhân riêng trong cùng bào tương khác một nhân lưỡng bội.',
      [['n','Hai sợi'],['n + n','Nhập chất'],['2n','Hợp nhân'],['n','Giảm phân']],({def,use,paint,divide})=>{
      const tube=(d,k,w)=>path(d,k==='a'?teal:gold,w)+path(d,paint(k),w-5)+path(d,'#ffffff43',w*.57);
      for(const [key,color] of [['a',teal],['b',gold]]){
        def('twig'+key,tube('M-20 214Q30 203 53 153Q64 126 56 82Q53 64 32 55',key,27)
        +tube('M49 90Q65 55 93 56',key,19)
        +tube('M-12 112Q32 127 82 142Q115 150 146 140',key,54)
        +path('M71 115Q81 142 58 160M29 99Q34 119 17 146',color,1.8)
        +path('M52 69l18 -5M25 178l22 15',color,1.4)
        +repeat(13,i=>oval(6+10*i,112+Math.sin(i*.98)*11+i*2.65,2,1.4,color)));
      }
      def('tips',use('twiga',0,0)+group(460,280,'<g transform="rotate(180)">'+use('twigb',0,0)+'</g>'));
      def('joint',oval(230,140,137,87,'#d2e8df',teal,2.3)
        +oval(230,140,136,86,paint('a'))+oval(230,140,131,81,'none',teal,1)
        +path('M119 113Q142 75 194 69','#fffaf3',5)
        +repeat(19,i=>oval(230+121*Math.cos(i*2.4),140+71*Math.sin(i*2.4),1+i%2,1,'#518169')));
      return (i,t)=>{
        const meet=ease(t,.01,.85),fusion=i===0?0:i===1?ease(t,.06,.64):1;
        const dx=i===0?25+22*meet:47;
        const stem=use('tips',0,0)
           +tube(`M111 142Q147 143 ${146+dx} 140`,'a',78)
           +tube(`M349 138Q313 137 ${314-dx} 140`,'b',78);
        const back=stem+use('joint',0,0,1,0,fusion);
        if(i===3)return title('Giảm phân')+back+divide(230,140,t,48,32,1.1)+hint('Mỗi nhân con chỉ mang một bộ');
        const a=i===0?0:i===1?ease(t,.12,.76):1;
        const b=i<2?0:ease(t,.02,.72),c=i<2?0:ease(t,.36,.47);
        const dist=(98-dx*.67-16*a)*(1-b);
        return title(['Mỗi sợi mang nhân đơn bội','Chung bào tương, còn hai nhân','Hai nhân hợp thành một'][i])
         +back
         +use('e',230-dist,140,1.15,0,1-c)
         +use('f',230+dist,140,1.15,0,1-c)
         +use('d',230,140,.9+.42*c,0,c)
         +hint(['Hai tế bào còn tách biệt','Hai ranh giới nhân  →  n + n','Một ranh giới nhân  →  2n'][i]);
      };
    });
  }
  function algae(){
    return plate('Nhánh hữu tính ở tảo nâu Ectocarpus. Hai thế hệ nhiều tế bào.',
      [['2n','Thể bào tử'],['n','Bào tử'],['n','Thể giao tử'],['n','Giao tử'],['2n','Thụ tinh']],({def,use,paint,divide})=>{
      function frond(cx,cy,l,r){
        const chain=repeat(l,j=>{
          const x=2.4*Math.sin(j*.8),y=-16*j;
          return group(x,y,oval(0,0,6.9,9.2,paint('b'),'#88572c',1.2)
            +oval(-1,0,2.7,5,'#b06c21')+oval(2,-3,1.6,2.2,'#f8cd74'));
        });
        return group(cx,cy,chain,1,r);
      }
      def('weed',
       path('M-82 0Q-55 -9 -43 -3Q-29 -14 0 -6Q42 -15 77 -2','#926337',2)+
       path('M-41 -5l-14 11 M-26 -6l-5 13M-3 -5l10 14M42 -4l7 12','#926337',2)+
       frond(-51,-9,6,-22)+frond(-35,-41,5,-44)+frond(-26,-10,10,-7)+frond(-33,-89,5,-30)+
       frond(2,-9,12,4)+frond(9,-107,5,26)+frond(9,-116,5,-16)+frond(24,-11,10,17)+
       frond(42,-70,6,37)+frond(48,-7,5,34)+frond(77,-41,4,4));
      def('zyg',oval(0,0,44,41,paint('b'),gold,2)+oval(0,0,39,36,'none',gold,1)+use('d',0,0,.9));
      function swimmer(x,y,t,s,flip,kind='e'){
        const sway=10*Math.sin(t*18),tail=path(`M-13 -18Q-45 ${-29+sway} -56 -8T-95 ${-12-sway}M-17 -13Q-34 ${11-sway} -65 16T-102 ${8+sway}`,gold,2);
        return group(x,y,group(0,0,tail,1,flip?180:0)
          +oval(0,0,34,28,paint('b'),gold,1.8)+use(kind,0,0,1),s);
      }
      const arrow=(x,y,l)=>path(`M${x} ${y}h${l}m-10 -8 10 8-10 8`,teal,2.2);
      return (i,t)=>{
        const a=ease(t,.03,.87);
        if(i===0||i===2){
          const dip=i===0;
          return title(dip?'Hợp tử  →  thể bào tử':'Bào tử  →  thể giao tử')
            +(dip?use('zyg',92,141,.94):swimmer(100+9*a,140+4*Math.sin(t*6),t,.85,false))
            +arrow(151,139,47)
            +use('weed',314,220,.19+.67*a,2.5*Math.sin(7*t))
            +use(dip?'d':'e',315,162,1,0,ease(t,.45,.76))
            +hint(dip?'Nguyên phân giữ nguyên 2n':'Nguyên phân giữ nguyên n');
        }
        if(i===1){
          return title('Giảm phân trong túi bào tử')
            +use('weed',121,216,.78,2*Math.sin(t*7))
            +use('d',125,161,.95)
            +oval(164,95,14,19,paint('b'),gold,1.8)
            +path('M174 80L262 62M175 110L255 214','#9f8056',1.5,'none','stroke-dasharray="4 4"')
            +oval(325,139,99,90,paint('b'),gold,2)+oval(325,139,93,84,'none',gold,1)
            +divide(325,139,t,37,32,1.1)
            +hint('Thể mẹ 2n  →  các nhân n');
        }
        if(i===3){
          return title('Giao tử hình thành qua nguyên phân')
            +use('weed',83,218,.6,-5+3*Math.sin(t*6))
            +use('weed',377,218,.6,5-3*Math.sin(t*6))
            +use('e',82,168,.95)+use('f',378,168,.95)
            +swimmer(110+99*a,111-18*a,t,.14+.68*a,false)
            +swimmer(350-99*a,158+23*a,t,.14+.68*a,true,'f')
            +hint('Hai thể giao tử n  →  các giao tử n');
        }
        const b=ease(t,.02,.73),merge=ease(t,.47,.61);
        return title('Hai giao tử tương thích hợp nhất')
          +group(0,0,swimmer(132+98*b,108+32*b,t,1,false)+swimmer(328-98*b,172-32*b,t,1,true,'f'),1,0,1-merge)
          +use('zyg',230,140,.65+.85*merge,0,merge)
          +hint('Hợp tử khôi phục hai bộ nhiễm sắc thể');
      };
    });
  }

  const bank=window.NhoVong=window.NhoVong||{};
  Object.assign(bank,{
    'nam-men':{
      code:'vsv-ch-07',part:6,title:'Vòng đời nấm men',
      lead:'Ở nấm men bánh mì, hãy theo dõi số bộ nhiễm sắc thể trong từng nhân, kể cả khi có chồi.',
      steps:[
        ['Chồi ở pha n','Tế bào mẹ đơn bội nguyên phân. Chồi nhận một nhân n dù còn nhỏ hơn mẹ.'],
        ['Từ n đến 2n','Hai tế bào đơn bội tương thích hợp nhất. Sau hợp nhân, hai bộ nhiễm sắc thể cùng nằm trong một nhân 2n.'],
        ['Chồi ở pha 2n','Tế bào lưỡng bội cũng có thể nảy chồi. Nguyên phân giữ cho cả mẹ và con ở mức 2n.'],
        ['Trở lại pha n','Giảm phân tạo bốn nhân n. Trong vòng đời điển hình này, mỗi nhân đi vào một bào tử túi.']
      ],
      question:'Chỉ thấy một chồi nhỏ bám trên tế bào mẹ. Kết luận ngay tế bào mẹ là n được không?',
      answer:'Chưa đủ dữ kiện. Nảy chồi có ở cả pha n và pha 2n. Muốn biết bội thể, cần biết số bộ nhiễm sắc thể trong mỗi nhân.',make:yeast
    },
    'nam-soi':{
      code:'vsv-ch-08',part:3,title:'Nấm sợi và hai lần hợp nhất',
      lead:'Ở vòng đời nấm có pha song nhân, đếm số ranh giới nhân trước khi đếm bộ nhiễm sắc thể.',
      steps:[
        ['Hai sợi riêng','Hai sợi tương thích gặp nhau. Hình phóng to mỗi bên một nhân đơn bội để theo dõi.'],
        ['Hợp bào tương','Khi nhập chất, các nhân đã cùng ở trong một khoang nhưng còn tách biệt. Trạng thái này là n + n.'],
        ['Hợp nhân','Hai nhân n hợp thành một nhân 2n. Đây là lúc pha lưỡng bội bắt đầu.'],
        ['Giảm phân','Nhân lưỡng bội qua giảm phân cho bốn nhân n. Ở một số nấm còn có nguyên phân trước khi tạo bào tử.']
      ],
      question:'Một khoang chứa hai bộ nhiễm sắc thể. Dựa vào đâu để phân biệt n + n với 2n?',
      answer:'Hai nhân riêng, mỗi nhân một bộ, là n + n. Một nhân chung chứa cả hai bộ là 2n. Chỉ đếm tổng số bộ trong khoang sẽ bỏ qua bước hợp nhân.',make:hypha
    },
    'tao-nau':{
      code:'vsv-ch-09-10',part:5,title:'Tảo nâu luân phiên thế hệ',
      lead:'Theo nhánh hữu tính ở Ectocarpus. Hai thế hệ nhiều tế bào có thể trông rất giống nhau.',
      steps:[
        ['Thể bào tử 2n','Hợp tử 2n lớn lên qua nguyên phân thành thể bào tử 2n. Cơ thể lớn thêm nhưng bội thể vẫn giữ nguyên.'],
        ['Từ thể bào tử đến bào tử','Trong túi sinh bào tử, giảm phân từ nhân 2n tạo các nhân n. Theo một bào tử n ở cảnh kế tiếp.'],
        ['Thể giao tử n','Bào tử n tự phát triển qua nguyên phân thành thể giao tử nhiều tế bào, mỗi nhân vẫn là n.'],
        ['Tạo giao tử n','Các thể giao tử đơn bội tạo giao tử qua nguyên phân. Bước này giữ nguyên n.'],
        ['Thụ tinh','Hai giao tử n tương thích hợp nhất thành hợp tử 2n. Hợp tử lại phát triển thành thể bào tử.']
      ],
      question:'Một tế bào n có roi trong vòng đời này có nhất thiết là giao tử không?',
      answer:'Cả hai loại có thể di động. Trong nhánh hữu tính đang xét, bào tử tự phát triển thành thể giao tử, còn hai giao tử hợp nhất thành hợp tử.',make:algae
    }
  });
})();

