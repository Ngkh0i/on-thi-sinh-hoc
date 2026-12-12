/* The four stations are narrative beats, not a biological diagram. */
window.PhoNho=function(course,index){
 const shades=[['#c6e1d6','#518a79','#235451','#de773d','#fae4be'],['#f5deb1','#ba8956','#6b482d','#b95637','#fff0cc'],['#cbdbe6','#6b8aa3','#384f6c','#c96856','#fce9c7']];
 const [sky,leaf,ink,tile,cream]=shades[course],sun=[418,321,187,76][index%4];
 const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const tree=(x,y,h)=>`<g transform="translate(${x} ${y}) scale(${h/34})"><path d="M0 -5Q-14 -9 -5 -29Q0 -42 5 -29Q14 -9 0 -5Z" fill="${leaf}" stroke="${ink}"/><path d="M0 0V-24M0 -9l5 -6M0 -15l-4 -6" stroke-width="1.7" stroke="${ink}" fill="none"/></g>`;
 const windows=(n,y,a=-21,d=14)=>times(n,i=>`<path d="M${a+i*d} ${y}v-8a3.5 3.5 0 0 1 7 0v8Z" fill="${ink}"/><path d="M${a+i*d+3.5} ${y-10}v9" stroke="${cream}" opacity=".65"/>`);
 const house=(k,x,y,w,h)=>`<g transform="translate(${x} ${y})" stroke="${ink}" stroke-width="1.3" stroke-linejoin="round">
 <path d="M${-w/2} 0v-${h}h${w}v${h}Z" fill="${k%2?cream:'#fff3dc'}"/>
 <path d="M${-w/2-4} -${h}l10 -14h${w-12}l10 14Z" fill="${k%3===1?leaf:tile}"/>
 <path d="M${-w/2} -${h-3}h${w}" fill="none"/>
 ${h>38?windows(3,-h+19,-w/2+6,(w-19)/2):''}
 <path d="M-6 0v-14a6 6 0 0 1 12 0V0" fill="${ink}"/>
 ${windows(2,-6,-w/2+5,w-17)}</g>`;
 const tower=(x,y)=>`<g transform="translate(${x} ${y})" stroke="${ink}" stroke-width="1.4" stroke-linejoin="round">
 <path d="M-15 0V-81h30V0" fill="${cream}"/><path d="M-19 -81l19 -31 19 31Z" fill="${tile}"/>
 <circle cy="-65" r="11" fill="#fff8e7"/><path d="M0 -73v8l6 3M0 -112v-9" stroke-linecap="round" stroke-width="2" fill="none"/>
 <path d="M0 -120l15 4 -15 4Z" fill="${tile}"/><path d="M-16 -49h32M-7 -41v35M0 -41v35M7 -41v35" stroke-width="2.5"/></g>`;
 const dome=(x,y)=>`<g transform="translate(${x} ${y})" stroke="${ink}" stroke-width="1.6"><path d="M-38 0v-49h76V0" fill="#ffedcf"/>
 <path d="M-35 -49a35 35 0 0 1 70 0Z" fill="${leaf}"/><path d="M-19 -49q2 -35 19 -35t19 35M0 -49v-40M-40 -49h80" fill="none"/>
 <path d="M-22 -49l25 -18 6 8 -18 10" fill="${ink}"/><circle cy="-89" r="3" fill="${tile}"/>
 ${windows(5,-24,-31,14)}<path d="M-8 0v-10a8 8 0 0 1 16 0v10" fill="${tile}"/></g>`;
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 222" aria-hidden="true">
 <rect width="520" height="222" fill="${sky}"/><circle cx="${sun}" cy="55" r="39" fill="#ffedbc"/>
 <path fill="#fff7dd" d="M-10 50h36q9 -13 18 -5 16 -26 36 0 11 -5 20 5Z M294 28h47q12 -11 22 -5 15 -24 37 -1 18 -7 31 6Z M191 76q7 -14 18 -10 15 -21 30 0 15 -3 25 10Z"/>
 <g fill="none" stroke="${ink}" stroke-linecap="round" stroke-width="1.6"><path d="M225 38q7 -2 12 5 3 -8 11 -8M250 52q5 -2 9 3 2 -6 8 -6 M207 26q5 -2 9 3 2 -6 8 -6"/></g>
 <path fill="${leaf}" opacity=".38" d="M0 75Q93 25 180 93T335 75T520 81V189H0Z"/>
 <g fill="${leaf}" opacity=".43">${times(28,j=>`<rect x="${j*20-13}" y="${87+Math.abs(38*Math.sin(j*3.72+index))}" width="23" height="66"/>`)}</g>
 <path fill="${ink}" opacity=".53" d="M0 120 Q86 78 198 128 T374 107 T520 95V180H0Z"/>
 ${tree(5,157,80)}${house(2,33,158,44,48)}${index%2===1?dome(98,157):tower(85,157)}${house(0,142,158,62,41)}
 ${tree(174,157,63)}${house(1,214,158,49,57)}${house(2,262,158,44,45)}
 ${tree(283,160,51)}${index%2===1?tower(333,157):dome(341,157)}
 ${house(0,397,158,43,46)}${tree(420,159,49)}${house(1,457,158,52,65)}${tree(499,159,79)}${tree(520,159,47)}
 <path d="M0 154h520v68H0Z" fill="${cream}"/><path d="M0 164h520M0 169h520" stroke="${ink}" stroke-width="2"/>
 <g class="mn-tram" fill="${tile}" stroke="${ink}" stroke-width="1.6"><circle cx="-18" cy="163" r="4"/><circle cx="18" cy="163" r="4"/>
 <rect x="-32" y="131" width="64" height="30" rx="5"/><path d="M-34 133h68l-5 -5h-58Z" fill="${ink}"/>
 ${times(5,j=>`<rect x="${j*11-26}" y="136" width="8" height="12" rx="1.5" fill="#fff4d4"/>`)}
 <path d="M-30 154h60" stroke="${cream}" stroke-width="3"/><circle cx="28" cy="154" r="2.4" fill="#fffad8"/></g>
 <path d="M0 180h520v42H0Z" fill="${leaf}"/>
 <path d="M0 180h520M0 185h520" stroke="${ink}" stroke-width="2"/>
 <g opacity=".6" stroke="${cream}" stroke-width="2" stroke-linecap="round">${times(24,j=>`<path d="M${(j*57)%504} ${190+(j*13)%32}h${6+(j*11)%32}"/>`)}</g>
 <path d="M317 200h58l-11 9h-33Z" fill="${ink}"/><path d="M346 198h-20l20 -22ZM350 178v20h16Z" fill="#fff3cd"/>
 </svg>`;
};
