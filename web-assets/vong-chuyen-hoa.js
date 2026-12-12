/* Qualitative traces and carbon accounting. All coordinates use the supplied playhead. */
(() => {
  'use strict';
  const ink='#382c25',teal='#0e675d',gold='#955117',plum='#534684',sand='#dcc9b3';
  const n=x=>Math.round(100*x)/100,series=(count,f)=>Array.from({length:count},(_,i)=>f(i)).join('');
  const ease=(t,a=0,b=1)=>{const x=Math.max(0,Math.min(1,(t-a)/(b-a)));return x*x*(3-2*x)};
  const path=(d,c,w,fill='none',extra='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" ${extra}/>`;
  const text=(x,y,v,c=ink,s=17,w=600,a='middle')=>`<text x="${n(x)}" y="${n(y)}" text-anchor="${a}" font-size="${s}" font-weight="${w}" fill="${c}">${v}</text>`;
  const circle=(x,y,r,c,stroke='none',sw=1)=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${c}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const rect=(x,y,w,h,r,f,c='none')=>`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}" fill="${f}" stroke="${c}"/>`;
  const pill=(x,y,w,v,c,bg)=>rect(x-w/2,y-18,w,36,18,bg,c)+text(x,y+6,v,c,17,700);
  const move=(x,y,art,alpha=1)=>alpha<=0?'':`<g transform="translate(${n(x)} ${n(y)})" opacity="${n(alpha)}">${art}</g>`;
  const plate=(name,bg,f)=>({
    svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 365" role="img" aria-label="${name}" font-family="Segoe UI,Arial,sans-serif" stroke-linecap="round" stroke-linejoin="round"><title>${name}</title><rect width="460" height="365" fill="#fff9ef"/>${bg}<g data-motion=""></g></svg>`,
    draw(root,i,t){root.querySelector('[data-motion]').innerHTML=f(i,t)}
  });
  function curve(){
    const names=['Tiềm phát','Lũy thừa','Cân bằng','Suy vong'];
    const graph=(y,c,label,meaning)=>text(24,y,label,c,17,730,'start')+text(437,y,meaning,ink,15,540,'end')
       +rect(24,y+10,412,79,6,'#fffdf9',sand)
       +series(3,k=>path(`M${127+103*k} ${y+10}v79`,sand,1,'none','stroke-dasharray="4 5"'));
    // Each trace has its own vertical scale. Only the horizontal time coordinates align.
    const live=[0,.04,.91,.92,.19],optical=[0,.04,.84,.87,.86];
    const sample=(a,x)=>{
      const k=Math.min(3,Math.floor(x)),t=x-k;
      const z=a===optical&&k===1?Math.pow(t,1.75):t;
      return a[k]+(a[k+1]-a[k])*z;
    };
    const xy=(a,x)=>[n(24+103*x),n((a===live?153:269)-66*sample(a,x))];
    const points=(a,x)=>{
      const m=Math.ceil(x*24);
      return Array.from({length:m+1},(_,j)=>xy(a,Math.min(x,j/24))).map(pair=>pair.join(' ')).join('L');
    };
    const backdrop=graph(74,teal,'log CFU','Đơn vị tạo khuẩn lạc')+graph(190,gold,'OD','Mật độ quang')
      +path('M24 295H434m-8 -5 8 5-8 5','#927d67',1.5)
      +text(433,315,'Thời gian',ink,15,540,'end')
      +text(23,315,'Hai thang đo riêng',ink,15,540,'start');
    return plate('Đọc hai đường CFU và OD trên hai trục riêng dọc theo bốn pha.',backdrop,(i,t)=>{
      const k=i+ease(t,.02,.86),x=24+103*k;
      const header=names.map((v,j)=>rect(23+103*j,12,100,34,9,i===j?teal:'#f1e5d6')
          +text(73+103*j,35,v,i===j?'#fffdf5':ink,16,670)).join('');
      const draw=(a,c)=>{
        const [cx,cy]=xy(a,k);
        const d='M'+points(a,k),row=a===live?84:200;
        return rect(24+103*i,row,103,79,4,i===3?'#f7e1d0':'#e7f0e6')
          +path('M'+points(a,4),'#c1ad97',1.6,'none','stroke-dasharray="4 5"')
          +path(d+'V'+(row+79)+'H24Z','none',0,c,'opacity=".1"')
          +path(d,c,3.6)
          +circle(cx,cy,8+2*Math.sin(t*12),'none',c,1.2)+circle(cx,cy,4.8,c,'#fffaf5',1.7);
      };
      return header+path(`M${x} 164V177 M${x} 279V295`,ink,1.2)
        +draw(live,teal)+draw(optical,gold)
        +text(230,346,['Đầu đường cong, số ròng tăng ít','Đoạn dốc lên trên trục log CFU','Số ròng gần như không đổi','CFU giảm, OD có thể vẫn cao'][i],i===3?gold:teal,18,700);
    });
  }
  function alcohol(){
    const atom=(x,y,c)=>move(x,y,circle(0,0,16.3,c)+circle(-5,-7,4,'#ffffff35')+text(0,6,'C','#fff',17,720));
    const pair=(x,y)=>move(x,y,circle(-8,0,9.5,plum,'#fff9ef',1.5)+circle(8,0,9.5,plum,'#fff9ef',1.5)
      +text(-8,3,'−','#fff',13)+text(8,3,'−','#fff',13));
    const base=rect(17,48,426,172,18,'#fcf1df')
      +path('M24 237H436',sand,1.3)+text(26,258,'Dấu vết electron',plum,16,650,'start');
    return plate('Sáu carbon của glucose phân bố vào hai ethanol và hai carbon dioxide. NAD⁺ được tái sinh.',base,(i,t)=>{
      const a=ease(t,.05,.8);
      const caption=['Một glucose có 6 carbon','Hai pyruvate, mỗi phân tử 3C','Tách một CO₂ ở mỗi nhánh','Acetaldehyde nhận electron','Kiểm lại sáu carbon'][i];
      let art=text(230,31,caption,teal,20,700);
      const split=i===0?0:i===1?a:1,gas=i<2?0:i===2?a:1,red=i<3?0:i===3?a:1;
      const sx=19+split*54;
      if(split<.075)art+=path('M211 128h38','#6b9e8f',4);
      for(const dir of [-1,1]){
        const x=230+dir*(sx+37),y=128+gas*12;
        const x1=x-dir*(37-18.5*gas),x2=x+dir*18.5*gas;
        const x3=x+dir*37*(1-gas),y3=y-66*gas;
        const col=red>.6?'#24705e':teal;
        art+=path(`M${x1} ${y}H${x2}`,'#6b9e8f',4);
        if(gas<.2)art+=path(`M${x2} ${y}H${x3}V${y3}`,'#6b9e8f',4);
        art+=atom(x1,y,col)+atom(x2,y,col)+atom(x3,y3,gas>.2?gold:teal);
        if(i===0){
          for(const cx of [x1,x2,x3]){
            const age=(cx-137)/37;
            const intensity=Math.max(0,1-Math.abs(t*8-1-age));
            art+=move(cx,y,circle(0,0,19,'none',gold,2.4),intensity);
          }
        }
        if(gas>.22){
          art+=move(x3,y3,text(-31,6,'O',gold,18,730)+text(31,6,'O',gold,18,730)
            +path('M-23 -2h5m-5 4h5 M18 -2h5m-5 4h5',gold,1.6),ease(gas,.22,.9));
        }
        if(i&&split>.35){
          const compound=gas<.5?'Pyruvate':red<.6?'Acetaldehyde':'Ethanol';
          art+=move(x,188,text(0,0,compound,ink,17,660)+text(0,21,gas<.5?'3C':'2C',teal,15,630),ease(split,.34,.7));
        }
      }
      if(i===0||split<=.35)art+=text(230,187,'Glucose',ink,18,670);
      if(i===0){
        art+=pill(230,294,130,'2 NAD⁺',plum,'#eee8f6')
          +text(230,343,'Sẵn sàng nhận electron trong đường phân',ink,16,570);
      }else if(i===1||i===3){
        const back=i===3;
        art+=pill(96,294,130,back?'2 NADH':'2 NAD⁺',plum,'#eee8f6')
          +path('M172 294H288m-9 -6 9 6-9 6',plum,2.2)
          +pill(364,294,130,back?'2 NAD⁺':'2 NADH',plum,'#eee8f6');
        const fly=ease(t,.08,.79);
        for(const side of [-1,1]){
          const phase=back?1-fly:fly;
          const y=141+141*phase;
          const x=230+side*(25+72*(1-ease(phase,0,.21)))+((back?95:364)-230-side*25)*ease(phase,.82,1);
          art+=move(x,y,pair(0,0),ease(t,.08,.22)*(1-ease(t,.65,.81)));
        }
        art+=text(230,343,back?'Mỗi NADH nhường một cặp electron':'Mỗi NAD⁺ nhận một cặp electron',ink,16,570);
      }else if(i===2){
        art+=pill(230,294,130,'2 NADH',plum,'#eee8f6')
         +text(230,343,'Bước tách CO₂ chưa tái sinh NAD⁺',ink,16,570);
      }else{
        art+=pill(105,294,122,'2 NAD⁺',plum,'#eee8f6')
          +path('M174 294H252m-9 -6 9 6-9 6',plum,2)
          +circle(177+68*a,294,5,plum)
          +pill(346,294,157,'Đường phân',teal,'#e5f0e7')
          +text(230,343,'4C trong 2 ethanol  +  2C trong 2 CO₂',teal,18,690);
      }
      return art;
    });
  }

  const bank=window.NhoVong=window.NhoVong||{};
  Object.assign(bank,{
    'duong-cong':{
      code:'vsv-ch-06',part:2,title:'Bốn pha qua hai đường đo',
      lead:'Hình minh họa định tính. Đọc xu hướng của từng đường trên thang riêng, chỉ dùng chung trục thời gian.',
      steps:[
        ['Tiềm phát','Đầu đường cong, số đơn vị tạo khuẩn lạc tăng chưa rõ. Tế bào vẫn có thể đang thích nghi.'],
        ['Lũy thừa','Trên trục log CFU, đường tăng gần thẳng gợi ý số đơn vị đang tăng theo hàm mũ.'],
        ['Cân bằng','Đoạn ngang sau pha tăng nhanh cho biết số ròng gần như ổn định. Số mới sinh và số mất đi có thể bù nhau.'],
        ['Suy vong','CFU giảm trong khi OD có thể ít đổi. Các hạt còn tán xạ ánh sáng dù một số tế bào đã mất khả năng tạo khuẩn lạc.']
      ],
      question:'Chỉ có một đoạn OD đi ngang. Có đủ căn cứ để gọi đó là pha cân bằng không?',
      answer:'Chưa đủ. OD phản ánh độ đục, không đếm trực tiếp các đơn vị tạo khuẩn lạc. Cần biết vị trí của đoạn này trên đường cong và diễn biến của CFU.',make:curve
    },
    'nad':{
      code:'vsv-tuan-14',part:2,title:'Carbon và electron đi đâu?',
      lead:'Theo một glucose đi trọn con đường lên men rượu lý tưởng. Các chấm C dùng để đếm carbon, không mô tả đầy đủ cấu trúc phân tử.',
      steps:[
        ['Bắt đầu với 6C','Một glucose có sáu carbon. Để theo dõi electron, hãy nhìn thêm cặp chất mang NAD⁺ và NADH.'],
        ['Đường phân','Glucose cho hai pyruvate, mỗi phân tử có ba carbon. Hai NAD⁺ nhận electron và chuyển thành hai NADH.'],
        ['Nhả CO₂','Mỗi pyruvate giải phóng một CO₂. Phần còn lại là acetaldehyde có hai carbon.'],
        ['Khử acetaldehyde','Hai acetaldehyde nhận electron từ hai NADH và trở thành hai ethanol. NADH bị oxy hóa, tái sinh NAD⁺.'],
        ['Khép vòng chất mang','Bốn carbon vào ethanol, hai carbon vào CO₂. NAD⁺ được dùng lại ở đường phân.']
      ],
      question:'Tách xong hai CO₂, có thể kết luận đã thu hồi đủ hai NAD⁺ chưa?',
      answer:'Chưa. Tách CO₂ giải thích đường đi của carbon. Phải đến bước NADH nhường electron để khử acetaldehyde thành ethanol thì NAD⁺ mới được tái sinh.',make:alcohol
    }
  });
})();

